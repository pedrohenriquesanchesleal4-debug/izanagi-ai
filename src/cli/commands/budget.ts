import fs from 'fs';
import os from 'os';
import path from 'path';
import { TraceStore } from '../../runtime/observability/tracer.js';
import { ExecutionBudget, type TokenTelemetry } from '../../runtime/token/execution-budget.js';

export interface ContextCost {
  label: string;
  path: string;
  items: number;
  chars: number;
  tokens: number;
  /** Os itens mais pesados do escopo (nome e caracteres), do maior para o menor. */
  largest: Array<{ name: string; chars: number }>;
}

const approxTokens = (chars: number): number => Math.ceil(chars / 4);

function sizeOf(file: string): number {
  try { return fs.statSync(file).size; } catch { return 0; }
}

/** Frontmatter (name + description) é o que a CLI mantém sempre carregado por skill/agente. */
function frontmatterChars(file: string): number {
  try {
    const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fs.readFileSync(file, 'utf-8'));
    return m ? m[1].length : 0;
  } catch { return 0; }
}

function scanDir(label: string, dir: string, pick: (entry: string) => string): ContextCost {
  const sizes: Array<{ name: string; chars: number }> = [];
  if (fs.existsSync(dir)) {
    for (const e of fs.readdirSync(dir)) {
      const f = pick(path.join(dir, e));
      if (fs.existsSync(f) && fs.statSync(f).isFile()) sizes.push({ name: e.replace(/\.md$/, ''), chars: frontmatterChars(f) });
    }
  }
  const chars = sizes.reduce((sum, x) => sum + x.chars, 0);
  const largest = [...sizes].sort((a, b) => b.chars - a.chars).slice(0, 5);
  return { label, path: dir, items: sizes.length, chars, tokens: approxTokens(chars), largest };
}

/** Custo fixo de contexto (carregado em toda sessão), por escopo: global e projeto. */
export function measureContextCost(projectRoot: string, home: string = os.homedir()): ContextCost[] {
  const docCost = (label: string, file: string): ContextCost => {
    const chars = sizeOf(file);
    return { label, path: file, items: chars > 0 ? 1 : 0, chars, tokens: approxTokens(chars), largest: [] };
  };
  return [
    docCost('CLAUDE.md global', path.join(home, '.claude', 'CLAUDE.md')),
    scanDir('skills globais (frontmatter)', path.join(home, '.claude', 'skills'), (d) => path.join(d, 'SKILL.md')),
    scanDir('agentes globais (frontmatter)', path.join(home, '.claude', 'agents'), (f) => f),
    docCost('CLAUDE.md do projeto', path.join(projectRoot, 'CLAUDE.md')),
    scanDir('skills do projeto (frontmatter)', path.join(projectRoot, '.claude', 'skills'), (d) => path.join(d, 'SKILL.md')),
    scanDir('agentes do projeto (frontmatter)', path.join(projectRoot, '.claude', 'agents'), (f) => f),
  ];
}

function contextReport(asJson: boolean): void {
  const rows = measureContextCost(process.cwd());
  const total = rows.reduce((s, r) => s + r.tokens, 0);
  if (asJson) {
    console.log(JSON.stringify({ rows, totalTokens: total }, null, 2));
    return;
  }
  console.log('\n\x1b[36m=== Custo fixo de contexto (toda sessão) ===\x1b[0m');
  for (const r of rows) {
    console.log(`  ${r.label.padEnd(34)} ${String(r.items).padStart(4)} itens  ~${String(r.tokens).padStart(5)} tokens`);
  }
  console.log(`  ${'TOTAL'.padEnd(34)} ${''.padStart(10)}  ~${String(total).padStart(5)} tokens`);
  const heavy = rows
    .flatMap((r) => r.largest.map((x) => ({ ...x, label: r.label })))
    .sort((a, b) => b.chars - a.chars)
    .slice(0, 8);
  if (heavy.length > 0) {
    console.log('\n  Mais pesados (frontmatter inteiro: description, tools e o resto do cabeçalho):');
    for (const h of heavy) {
      console.log(`    ${h.name.padEnd(30)} ~${String(approxTokens(h.chars)).padStart(4)} tokens  \x1b[90m${h.label}\x1b[0m`);
    }
  }
  const dupSkills = rows[1].items > 0 && rows[4].items > 0;
  const dupAgents = rows[2].items > 0 && rows[5].items > 0;
  if (dupSkills || dupAgents) {
    console.log('\n\x1b[33mAviso:\x1b[0m skills/agentes existem no escopo global e no do projeto. Rode \x1b[36mizanagi init\x1b[0m de novo: com a instalação global, o projeto fica enxuto.');
  }
  console.log('\x1b[90mEstimativa: 4 caracteres por token. Corpo das skills só entra quando a skill ativa.\x1b[0m\n');
}

/**
 * `izanagi budget <run-id>`: para onde foi o orçamento daquele run. Com `--context`,
 * mede o custo fixo de contexto (CLAUDE.md, frontmatter de skills e agentes) por escopo.
 *
 * Lê a telemetria persistida no trace (Token Economy Engine): tokens por fase,
 * custo estimado, cache, paralelismo, escaladas de modelo, retries e passos de
 * degradação aplicados. Sem run-id, mostra o run mais recente.
 */
export function budgetCommand(baseDir: string, args: string[]): void {
  const asJson = args.includes('--json');
  if (args.includes('--context')) {
    contextReport(asJson);
    return;
  }
  const runId = args.find((a) => !a.startsWith('-'));
  const store = new TraceStore({ baseDir });

  const trace = runId ? store.load(runId) : store.list(1)[0];
  if (!trace) {
    console.error(`\x1b[31mErro:\x1b[0m ${runId ? `run "${runId}" não encontrado` : 'nenhum run registrado ainda'}.`);
    console.error('Rode \x1b[36mizanagi trace\x1b[0m para ver as execuções disponíveis.');
    process.exitCode = 1;
    return;
  }

  const telemetry = trace.telemetry as unknown as TokenTelemetry | undefined;

  if (asJson) {
    console.log(JSON.stringify({
      runId: trace.runId,
      mode: trace.mode ?? null,
      task: trace.task,
      durationMs: trace.durationMs,
      phases: trace.budget ?? null,
      telemetry: telemetry ?? null,
      verification: trace.verification ?? null,
    }, null, 2));
    return;
  }

  console.log(`\n\x1b[36m=== Orçamento do run ${trace.runId} ===\x1b[0m`);
  console.log(`\x1b[1mTarefa:\x1b[0m ${trace.task}`);
  console.log(`\x1b[1mModo:\x1b[0m ${trace.mode ?? '\x1b[90mlegado (sem Commander)\x1b[0m'}   \x1b[1mDuração:\x1b[0m ${trace.durationMs}ms\n`);

  if (trace.budget) {
    console.log('\x1b[1mTokens por fase:\x1b[0m');
    for (const [phase, usage] of Object.entries(trace.budget)) {
      const total = usage.spent + usage.remaining;
      const pct = total > 0 ? Math.round((usage.spent / total) * 100) : 0;
      const bar = '█'.repeat(Math.round(pct / 5)).padEnd(20, '░');
      console.log(`  ${phase.padEnd(11)} ${bar} ${usage.spent}/${total} (${pct}%)`);
    }
    console.log('');
  }

  if (!telemetry) {
    console.log('\x1b[90mSem telemetria de economia: este run foi executado antes do Token Economy Engine ou pelo caminho legado.\x1b[0m\n');
    return;
  }

  console.log('\x1b[1mToken Economy:\x1b[0m');
  console.log(`  entrada          ${telemetry.inputTokens}`);
  console.log(`  saída            ${telemetry.outputTokens}`);
  console.log(`  total            ${telemetry.totalTokens} / ${telemetry.budgetTokens} (teto)`);
  console.log(`  economizado      ${telemetry.savedTokens} \x1b[90m(respostas servidas do cache local)\x1b[0m`);
  console.log(`  custo estimado   $${telemetry.estimatedCostUsd.toFixed(6)}${telemetry.maxCostUsd !== undefined ? ` / $${telemetry.maxCostUsd.toFixed(4)} (teto)` : ''}`);
  const cacheTotal = telemetry.cacheHits + telemetry.cacheMisses;
  console.log(`  cache local      ${telemetry.cacheHits}/${cacheTotal}${cacheTotal > 0 ? ` (${Math.round((telemetry.cacheHits / cacheTotal) * 100)}%)` : ' \x1b[90m(desligado)\x1b[0m'}`);
  console.log(`  cache do provider ${telemetry.providerCachedTokens} tokens de prompt`);
  console.log(`  contexto poupado ${telemetry.contextCharsSaved} chars \x1b[90m(Context Resolver)\x1b[0m`);
  console.log(`  tarefas paralelas ${telemetry.parallelTasks}`);
  console.log(`  escaladas        ${telemetry.modelEscalations}   retries ${telemetry.retries}   tools ${telemetry.toolCalls}   agentes ${telemetry.agentsUsed}`);
  if (telemetry.degradationsApplied.length > 0) {
    console.log(`  \x1b[33mdegradação\x1b[0m       ${telemetry.degradationsApplied.join(' > ')}`);
  }
  console.log(`\n\x1b[90m${ExecutionBudget.formatTelemetry(telemetry)}\x1b[0m`);

  if (trace.verification && trace.verification.length > 0) {
    console.log('\n\x1b[1mVerificação por tarefa:\x1b[0m');
    for (const v of trace.verification) {
      const color = v.status === 'VERIFIED' ? '\x1b[32m' : v.status === 'FAILED' ? '\x1b[31m' : '\x1b[33m';
      console.log(`  ${color}${v.status.padEnd(10)}\x1b[0m ${v.nodeId.padEnd(18)} score ${v.score.toFixed(2)}  \x1b[90m${v.reason}\x1b[0m`);
    }
  }
  console.log('');
}
