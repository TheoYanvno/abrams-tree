import { test } from 'node:test';
import assert from 'node:assert';
import { emptyStudy, setMark, studySummary, nextPrayer, crossFills } from '../src/lib/prayerStudy.js';
import { LIBRARY } from '../src/data/library.js';

test('marking prayers studied and learned by heart', () => {
  let s = setMark(emptyStudy(), LIBRARY[0].id, 'heart', '2026-12-02');
  assert.ok(s.studied[LIBRARY[0].id], 'learning by heart counts as studied');
  assert.strictEqual(nextPrayer(s, LIBRARY).id, LIBRARY[1].id);
  s = setMark(s, LIBRARY[0].id, 'studied', null);
  assert.deepStrictEqual(s, emptyStudy(), 'unmarking studied clears by heart too');
  s = setMark(s, LIBRARY[2].id, 'studied', '2026-12-02');
  assert.deepStrictEqual(studySummary(s, LIBRARY), { studied: 1, heart: 0, total: LIBRARY.length, percent: Math.round(100 / LIBRARY.length) });
});

test('crosses fill with gold one after another', () => {
  assert.deepStrictEqual(crossFills(0), Array(10).fill(0));
  assert.deepStrictEqual(crossFills(100), Array(10).fill(1));
  assert.deepStrictEqual(crossFills(35).map((x) => +x.toFixed(2)), [1, 1, 1, 0.5, 0, 0, 0, 0, 0, 0]);
});
