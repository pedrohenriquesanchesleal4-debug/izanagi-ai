import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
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
