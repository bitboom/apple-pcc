import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('Korean whitepaper prose check passes', () => {
  const result = spawnSync(process.execPath, ['scripts/check-korean-whitepaper-prose.mjs'], {
    cwd: process.cwd(),
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});
