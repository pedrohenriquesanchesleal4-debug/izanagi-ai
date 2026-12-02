import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { globalSetupHint } from '../../global-setup.js';
import { getPackageDir } from '../../installer.js';

const version = JSON.parse(fs.readFileSync(path.join(getPackageDir(), 'package.json'), 'utf-8')).version as string;

function tempHome(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'izn-hint-'));
}

test('globalSetupHint avisa quando o setup global nunca rodou (postinstall bloqueado)', () => {
  const home = tempHome();
  const hint = globalSetupHint({ home });
  assert.ok(hint, 'deve avisar');
  assert.match(hint!, /izanagi setup/);
  fs.rmSync(home, { recursive: true, force: true });
});

test('globalSetupHint avisa versão velha e fica quieto quando está em dia', () => {
  const home = tempHome();
  fs.mkdirSync(path.join(home, '.izanagi'), { recursive: true });
  fs.writeFileSync(path.join(home, '.izanagi', 'VERSION'), '0.0.1\n');
  assert.match(globalSetupHint({ home })!, /v0\.0\.1/);
  fs.writeFileSync(path.join(home, '.izanagi', 'VERSION'), `${version}\n`);
  assert.equal(globalSetupHint({ home }), null);
  fs.rmSync(home, { recursive: true, force: true });
});
