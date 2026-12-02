import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
import { stem, tokens, decode, prepare, search } from '../src/lib/search.js';

test('words are cut down as the Python tool cuts them', () => {
  assert.deepStrictEqual(['fears', 'feared', 'fearing', 'worries', 'stopped', 'calls'].map(stem), ['fear', 'fear', 'fear', 'worry', 'stop', 'call']);
  assert.deepStrictEqual(tokens('How do I overcome fear?', new Set(['how', 'do', 'i'])), ['overcome', 'fear']);
  assert.deepStrictEqual(decode([3, 2, -30, 10]), [[3, 1], [5, 3], [15, 1]]);
});

const FILE = new URL('../public/search/index.json', import.meta.url);
test('the built index finds Scripture, prayers and saints by meaning', { skip: !existsSync(FILE) }, () => {
  const ix = prepare(JSON.parse(readFileSync(FILE, 'utf8')));
  const fear = search(ix, 'How do I overcome fear?', { limit: 30 });
  assert.ok(fear.some((r) => r.kind === 'bible' && /afraid|fear/i.test(r.text)));
  assert.ok(search(ix, 'Nicholas').some((r) => r.kind === 'saint' && r.url === '#saints/saint/nicholas'));
  assert.ok(search(ix, 'lamp to my feet', { kind: 'bible' })[0].title === 'Psalms 119:105');
  assert.ok(search(ix, 'prayer for the sick', { kind: 'prayer' }).length > 0);
});
