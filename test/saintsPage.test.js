import { test } from 'node:test';
import assert from 'node:assert';
import { SAINTS, BLURBS, saintById } from '../src/data/saints.js';
import { saintFeasts, mainFeast, nextFeast, comingSaints, saintsOn, category, grouped, sortName, CATEGORIES } from '../src/lib/saints.js';

test('every saint has a card line and a category', () => {
  for (const s of SAINTS) {
    assert.ok(BLURBS[s.id]?.length > 20, s.id);
    assert.ok(CATEGORIES.includes(category(s)), s.id);
  }
  assert.strictEqual(category(saintById('ignatius')), 'Martyrs');
  assert.strictEqual(category(saintById('nicholas')), 'Holy Hierarchs');
  assert.strictEqual(category(saintById('seraphim')), 'Monastics');
});

test('feast days, fixed and moving', () => {
  assert.deepStrictEqual(saintFeasts(saintById('nicholas'), 2026).map((f) => f.date), ['2026-12-06', '2026-05-09']);
  assert.deepStrictEqual(saintFeasts(saintById('elizabeth'), 2027).map((f) => f.date), ['2027-07-05']);
  assert.ok(saintFeasts(saintById('mary-egypt'), 2027).some((f) => f.date === '2027-04-18'));   // Fifth Sunday of Lent
  assert.ok(saintFeasts(saintById('raphael'), 2027).some((f) => f.date === '2027-11-06'));      // first Saturday of November
  assert.strictEqual(mainFeast(saintById('theotokos')), 'August 15');
  assert.strictEqual(nextFeast(saintById('basil'), '2026-12-02').date, '2027-01-01');
});

test('the saints whose feasts come next, and who is remembered on a day', () => {
  const next = comingSaints('2026-12-02', 5);
  assert.strictEqual(next[0].f.date, '2026-12-02');
  assert.ok(next.some((x) => x.s.id === 'porphyrios'));
  assert.ok(next.every((x, i) => i === 0 || next[i - 1].f.date <= x.f.date));
  assert.ok(['ignatius', 'john-kronstadt'].every((id) => saintsOn('2026-12-20').some((s) => s.id === id)));
});

test('sorting by feast, category and A to Z keeps every saint once', () => {
  for (const by of ['feast', 'category', 'az', 'none']) {
    const all = grouped(SAINTS, by).flatMap((g) => g.saints);
    assert.strictEqual(all.length, SAINTS.length, by);
  }
  assert.strictEqual(grouped(SAINTS, 'feast')[0].title, 'January');
  const az = grouped(SAINTS, 'az').flatMap((g) => g.saints).map(sortName);
  assert.ok(az.every((n, i) => i === 0 || az[i - 1].localeCompare(n) <= 0));
});
