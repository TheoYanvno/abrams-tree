import { test } from 'node:test';
import assert from 'node:assert';
import { spawnSync } from 'node:child_process';

// Runs tools/check_references.py (through tools/py.mjs), which checks every Scripture reference against the WEB.
const hasPython = ['python3', 'python', 'py'].some((c) => !spawnSync(c, ['--version'], { shell: process.platform === 'win32' }).error);

test('every Scripture reference in the content is in the World English Bible', { skip: !hasPython && 'Python 3 not installed' }, () => {
  spawnSync('node', ['tools/export_content.mjs']);
  const r = spawnSync('node', ['tools/py.mjs', 'tools/check_references.py'], { encoding: 'utf8' });
  assert.strictEqual(r.status, 0, r.stdout + r.stderr);
});
