/**
 * Commit limpo: o projeto consumidor nunca deve commitar `.env` nem os artefatos
 * que o Izanagi e os adaptadores de CLI escrevem. `ensureGitignore` grava um bloco
 * marcado no `.gitignore`, idempotente, sem tocar no que o usuário escreveu, e sem
 * esconder documento autoral (AGENTS.md/CLAUDE.md sem o rodapé de proveniência).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { ensureGitignore, GITIGNORE_BEGIN, GITIGNORE_END } from '../../installer.js';
import { DEFAULT_ORCHESTRATOR_MODE, GENERATED_MARKER } from '../../exporters.js';

function tmpProject(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'izanagi-gitignore-'));
}

test('ensureGitignore: cria bloco com segredos e artefatos existentes do framework', () => {
  const dir = tmpProject();
  fs.mkdirSync(path.join(dir, '.agents'));
  fs.mkdirSync(path.join(dir, '.claude', 'agents'), { recursive: true });
  fs.mkdirSync(path.join(dir, '.cursor', 'rules'), { recursive: true });
  fs.writeFileSync(path.join(dir, '.cursor', 'rules', 'izanagi-core.mdc'), 'x');
  fs.writeFileSync(path.join(dir, 'CLAUDE.md'), `# x\n\n> ${GENERATED_MARKER}: init\n`);
  fs.writeFileSync(path.join(dir, 'opencode.json'), '{}');

  const listed = ensureGitignore(dir, ['opencode.json']);
  const gi = fs.readFileSync(path.join(dir, '.gitignore'), 'utf-8');

  for (const entry of ['.env', '.env.*', '!.env.example', '*.pem', '.agents/', '.claude/agents/', '.cursor/rules/izanagi-*', 'CLAUDE.md', 'opencode.json']) {
    assert.ok(gi.split('\n').includes(entry), `faltou ${entry}`);
  }
  assert.ok(!gi.includes('.codex/'), 'pasta inexistente não entra');
  assert.ok(listed.includes('.agents/'));
});

test('ensureGitignore: preserva conteúdo do usuário, é idempotente e não esconde doc autoral', () => {
  const dir = tmpProject();
  fs.writeFileSync(path.join(dir, '.gitignore'), 'node_modules/\ndist/\n');
  fs.writeFileSync(path.join(dir, 'AGENTS.md'), '# Meu AGENTS.md escrito à mão\n');

  ensureGitignore(dir);
  const first = fs.readFileSync(path.join(dir, '.gitignore'), 'utf-8');
  ensureGitignore(dir);
  const second = fs.readFileSync(path.join(dir, '.gitignore'), 'utf-8');

  assert.equal(first, second, 'segunda execução não muda nada');
  assert.ok(first.startsWith('node_modules/\ndist/\n'), 'linhas do usuário ficam intactas no topo');
  assert.equal(first.split(GITIGNORE_BEGIN).length, 2, 'um bloco só');
  assert.ok(first.includes(GITIGNORE_END));
  assert.ok(!first.split('\n').includes('AGENTS.md'), 'AGENTS.md autoral não é ignorado');
});

test('ensureGitignore: atualiza só o bloco quando o framework ganha artefato novo', () => {
  const dir = tmpProject();
  fs.writeFileSync(path.join(dir, '.gitignore'), 'build/\n');
  ensureGitignore(dir);
  fs.mkdirSync(path.join(dir, '.opencode'));
  fs.appendFileSync(path.join(dir, '.gitignore'), 'coverage/\n');
  ensureGitignore(dir);
  const gi = fs.readFileSync(path.join(dir, '.gitignore'), 'utf-8');
  assert.ok(gi.split('\n').includes('.opencode/'));
  assert.ok(gi.includes('build/') && gi.includes('coverage/'));
  assert.equal(gi.split(GITIGNORE_BEGIN).length, 2);
});

test('modo padrão traz a regra de commit limpo sem carregar o marcador de arquivo gerado', () => {
  assert.match(DEFAULT_ORCHESTRATOR_MODE, /Commit limpo/);
  assert.match(DEFAULT_ORCHESTRATOR_MODE, /git rm --cached/);
  // Se o texto citasse o marcador, um CLAUDE.md autoral com o bloco global seria
  // tratado como gerado e reescrito pelo próximo export.
  assert.ok(!DEFAULT_ORCHESTRATOR_MODE.includes(GENERATED_MARKER));
});

test('exportToClaude: com instalação global presente, o projeto não duplica agentes, skills nem comandos', async () => {
  const { exportToClaude, hasGlobalClaudeInstall } = await import('../../exporters.js');
  const { getPackageDir } = await import('../../installer.js');
  const home = tmpProject();
  assert.equal(hasGlobalClaudeInstall(home), false);
  fs.mkdirSync(path.join(home, '.claude', 'agents'), { recursive: true });
  fs.mkdirSync(path.join(home, '.claude', 'skills', 'find-skills'), { recursive: true });
  fs.writeFileSync(path.join(home, '.claude', 'agents', 'orchestrator.md'), `x\n> ${GENERATED_MARKER}\n`);
  fs.writeFileSync(path.join(home, '.claude', 'skills', 'find-skills', 'SKILL.md'), 'x');
  assert.equal(hasGlobalClaudeInstall(home), true);

  const slim = tmpProject();
  exportToClaude(slim, { sourceDir: getPackageDir(), globalHome: home });
  assert.ok(!fs.existsSync(path.join(slim, '.claude', 'agents')));
  assert.ok(!fs.existsSync(path.join(slim, '.claude', 'skills')));
  assert.ok(fs.existsSync(path.join(slim, 'CLAUDE.md')));

  const full = tmpProject();
  exportToClaude(full, { sourceDir: getPackageDir() });
  assert.ok(fs.existsSync(path.join(full, '.claude', 'agents', 'orchestrator.md')));
  assert.ok(fs.statSync(path.join(slim, 'CLAUDE.md')).size < fs.statSync(path.join(full, 'CLAUDE.md')).size);
});

test('measureContextCost: soma frontmatter por escopo e conta CLAUDE.md', async () => {
  const { measureContextCost } = await import('../../cli/commands/budget.js');
  const home = tmpProject();
  const proj = tmpProject();
  fs.mkdirSync(path.join(home, '.claude', 'skills', 'a'), { recursive: true });
  fs.writeFileSync(path.join(home, '.claude', 'skills', 'a', 'SKILL.md'), '---\nname: a\ndescription: "x"\n---\n' + 'corpo '.repeat(500));
  fs.writeFileSync(path.join(home, '.claude', 'CLAUDE.md'), 'y'.repeat(400));
  const rows = measureContextCost(proj, home);
  assert.equal(rows[0].tokens, 100);
  assert.equal(rows[1].items, 1);
  assert.ok(rows[1].chars < 60, 'corpo da skill não conta');
  assert.equal(rows[4].items, 0);
  assert.deepEqual(rows[1].largest.map((x) => x.name), ['a']);
  assert.deepEqual(rows[0].largest, []);
});

test('exportToClaude: agente pede o servidor do Chrome por curinga, não nome a nome', async () => {
  const { exportToClaude, CLAUDE_CHROME_TOOLS } = await import('../../exporters.js');
  assert.deepEqual(CLAUDE_CHROME_TOOLS, ['ToolSearch', 'mcp__claude-in-chrome__*']);
  const proj = tmpProject();
  fs.mkdirSync(path.join(proj, 'agents'), { recursive: true });
  fs.writeFileSync(
    path.join(proj, 'agents', 'qa-agent.json'),
    JSON.stringify({ id: 'qa', name: 'QA', role: 'qa', description: 'testes', system_prompt: 'x' }),
  );
  exportToClaude(proj);
  const md = fs.readFileSync(path.join(proj, '.claude', 'agents', 'qa.md'), 'utf-8');
  const tools = /^tools: (.*)$/m.exec(md)?.[1] ?? '';
  assert.match(tools, /mcp__claude-in-chrome__\*/);
  assert.doesNotMatch(tools, /mcp__claude-in-chrome__navigate/);
});
