import { test } from 'node:test';
import assert from 'node:assert';
import { SAINTS, BLURBS, saintById } from '../src/data/saints.js';
import { saintFeasts, mainFeast, nextFeast, comingSaints, saintsOn, category, grouped, CATEGORIES } from '../src/lib/saints.js';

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
  assert.deepStrictEqual(comingSaints('2026-12-02', 3).map((x) => x.s.id), ['porphyrios', 'nicholas', 'spyridon']);
  assert.deepStrictEqual(saintsOn('2026-12-20').map((s) => s.id).sort(), ['ignatius', 'john-kronstadt']);
});

test('sorting by feast, category and A to Z keeps every saint once', () => {
  for (const by of ['feast', 'category', 'az', 'none']) {
    const all = grouped(SAINTS, by).flatMap((g) => g.saints);
    assert.strictEqual(all.length, SAINTS.length, by);
  }
  assert.strictEqual(grouped(SAINTS, 'feast')[0].title, 'January');
  assert.strictEqual(grouped(SAINTS, 'az')[0].saints[0].id, 'anthony');
});
