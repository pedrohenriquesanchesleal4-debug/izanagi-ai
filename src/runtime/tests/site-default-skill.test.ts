import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getPackageDir } from '../../installer.js';
import {
  selectRelevantSkillsWithProvenance,
  LEGACY_SKILL_ALIASES,
  isSiteTask,
  siteDefaultOptedOut,
  SITE_DEFAULT_SKILL,
} from '../skills/runtime.js';

const WEB_CHAIN = [
  'memoria-projeto', 'design-directions', 'impeccable', 'ui-ux-pro-max', 'frontend',
  'react-next-practices', 'emil-kowalski', 'motion-design', 'web-perf-seo',
  'accessibility-reviewer', 'anti-ai-slop', 'qa',
];

test('design entra primeiro em pedido de site mesmo fora da chain', () => {
  const r = selectRelevantSkillsWithProvenance(WEB_CHAIN, 'cria uma landing page para uma cafeteria', 8);
  assert.equal(r.selected[0].alias, SITE_DEFAULT_SKILL);
  assert.equal(r.selected[0].reason, 'domain-policy');
  assert.ok(r.selected.length <= 8);
  assert.equal(r.selected.filter((s) => s.alias === SITE_DEFAULT_SKILL).length, 1, 'sem duplicata');
});

test('design não duplica quando já está na chain nem quando é explícita', () => {
  const chain = [...WEB_CHAIN, SITE_DEFAULT_SKILL];
  const r = selectRelevantSkillsWithProvenance(chain, 'site institucional de advocacia', 8, [SITE_DEFAULT_SKILL]);
  assert.equal(r.selected[0].alias, SITE_DEFAULT_SKILL);
  assert.equal(r.selected.filter((s) => s.alias === SITE_DEFAULT_SKILL).length, 1);
});

test('pedido explícito de outra direção tira a política padrão', () => {
  assert.equal(siteDefaultOptedOut('landing bem simples, sem animação'), true);
  assert.equal(siteDefaultOptedOut('site no estilo da Apple'), true);
  assert.equal(siteDefaultOptedOut('landing estilo brutalista para meu estúdio'), true);
  assert.equal(siteDefaultOptedOut('portfólio parecido com o do Lando Norris'), true);
  assert.equal(siteDefaultOptedOut('site inspirado no Linear'), true);
  assert.equal(siteDefaultOptedOut('landing usando o meu design system'), true);
  assert.equal(siteDefaultOptedOut('landing premium para barbearia'), false, 'sem estilo pedido segue o padrão');
  const r = selectRelevantSkillsWithProvenance(WEB_CHAIN, 'landing bem simples sem animação', 8);
  assert.ok(!r.selected.some((s) => s.reason === 'domain-policy'));
});

test('nó sem skill visual não recebe skill de design', () => {
  const r = selectRelevantSkillsWithProvenance(['database', 'security-privacy'], 'backend do site da loja', 8);
  assert.ok(!r.selected.some((s) => s.alias === SITE_DEFAULT_SKILL));
});

test('isSiteTask reconhece landing, portfólio e página de vendas, e ignora API', () => {
  assert.equal(isSiteTask('quero um portfólio para fotógrafo'), true);
  assert.equal(isSiteTask('página de vendas do meu curso'), true);
  assert.equal(isSiteTask('criar endpoint REST de pedidos'), false);
});

test('o padrão de site é a skill design', () => {
  assert.equal(SITE_DEFAULT_SKILL, 'design');
});

test('alias legado signature-experience vira design e não duplica', () => {
  assert.equal(LEGACY_SKILL_ALIASES['signature-experience'], 'design');
  const chain = ['signature-experience', ...WEB_CHAIN];
  const r = selectRelevantSkillsWithProvenance(chain, 'landing para uma cafeteria', 8, ['signature-experience']);
  assert.equal(r.selected[0].alias, 'design');
  assert.equal(r.selected.filter((s) => s.alias === 'design').length, 1);
  assert.ok(!r.selected.some((s) => s.alias === 'signature-experience'), 'o nome antigo não sobra na seleção');
});

test('nó de app com o nome antigo ainda recebe design', () => {
  const r = selectRelevantSkillsWithProvenance(['signature-experience', 'frontend'], 'polir o dashboard de vendas', 8, ['signature-experience']);
  assert.ok(r.selected.some((s) => s.alias === 'design'));
});

test('resolver mantém signature-experience como alias de design', () => {
  const resolver = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'core', 'skill-resolver.json'), 'utf-8'));
  assert.equal(resolver.aliases['design'], 'skills/design/SKILL');
  assert.equal(resolver.aliases['signature-experience'], 'skills/design/SKILL');
  assert.ok(fs.existsSync(path.join(process.cwd(), 'skills', 'design', 'SKILL.md')));
  assert.ok(!fs.existsSync(path.join(process.cwd(), 'skills', 'signature-experience')), 'a pasta antiga não coexiste com o alias');
});

// Fluxos C1 a C11 da skill design: pedido de movimento em app (não é "site") também
// precisa achar a skill por relevância, senão ela vira skill solta que nenhum nó carrega.
const APP_CHAIN = ['memoria-projeto', 'frontend', 'react-next-practices', 'tdd', 'qa', 'design', 'emil-kowalski'];

for (const pedido of [
  'revisa as animações do drawer, está engasgando',
  'o app parece lento, tem animação demais',
  'me dá 3 variações do card de preços para eu escolher',
  'a página pula quando a fonte carrega, CLS alto',
  'anima o bottom sheet no Expo com Reanimated',
]) {
  test(`design é selecionada por relevância em pedido de movimento: "${pedido}"`, () => {
    const r = selectRelevantSkillsWithProvenance(APP_CHAIN, pedido, 4);
    const design = r.selected.find((s) => s.alias === 'design');
    assert.ok(design, `design deveria entrar; selecionadas: ${r.selected.map((s) => s.alias).join(', ')}`);
    assert.ok(design.score > 0);
  });
}

test('pedido de biblioteca de toast acha emil-kowalski', () => {
  const r = selectRelevantSkillsWithProvenance(APP_CHAIN, 'qual biblioteca uso para toast? o sonner não aparece', 3);
  assert.ok(r.selected.some((s) => s.alias === 'emil-kowalski'), r.selected.map((s) => s.alias).join(', '));
});

test('aliases dos fluxos do Emil apontam para design e emil-kowalski no resolver', () => {
  const resolver = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'core', 'skill-resolver.json'), 'utf-8'));
  for (const a of ['animate', 'review-animations', 'improve-animations', 'find-animation-opportunities', 'remove-animations', 'prototype', 'apple-design', 'animate-expo', 'fix-layout-shift', 'animation-vocabulary']) {
    assert.equal(resolver.aliases[a], 'skills/design/SKILL', a);
  }
  for (const a of ['pick-ui-library', 'ask-sonner']) {
    assert.equal(resolver.aliases[a], 'skills/emil-kowalski/SKILL', a);
  }
});

test('modo padrão de toda CLI manda pedido-verbo de interface para os fluxos da design', async () => {
  const { DEFAULT_ORCHESTRATOR_MODE } = await import('../../exporters.js');
  assert.match(DEFAULT_ORCHESTRATOR_MODE, /Parte C do `references\.md`/);
  assert.match(DEFAULT_ORCHESTRATOR_MODE, /scripts\/shifts\.cjs/);
  assert.match(DEFAULT_ORCHESTRATOR_MODE, /lista curada de `emil-kowalski`/);
});

test('rankSkills: uma entrada por skill e, no empate, quem cobre mais do pedido', async () => {
  const { SkillResolver } = await import('../routing/resolver.js');
  const r = new SkillResolver({ baseDir: getPackageDir() });
  const review = r.rankSkills('revisa as animações do src/Dropdown.css: essas animações estão certas?', 6);
  assert.equal(review[0]?.alias, 'design', `veio ${review.map((s) => s.alias).join(', ')}`);
  const files = review.map((s) => s.path);
  assert.equal(new Set(files).size, files.length, 'alias repetido da mesma skill');
  assert.equal(r.rankSkills('cria um vídeo programático com remotion', 3)[0]?.alias, 'remotion-video');
});
