import test from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { CATEGORIES, LIBRARY, SOURCES, HOW_TO_PRAY, KINDS, categoryById, prayerById, prayersIn, homeOf, searchLibrary }
  from '../src/data/library.js';

const WEB = JSON.parse(gunzipSync(readFileSync(new URL('../tools/data/web.json.gz', import.meta.url))).toString('utf8'));
const passage = (book, ch, from, to) => (WEB[book][ch] || []).flatMap(([, vs]) => vs).filter(([n]) => n >= from && n <= to).map(([, t]) => t).join(' ');
const plain = (s) => s.replace(/[“”"‘’']/g, '').replace(/\s+/g, ' ').trim();

test('the sixteen categories of the reference, each with at least three prayers', () => {
  assert.deepStrictEqual(CATEGORIES.map((c) => c.name), ['Daily Prayers', 'Health & Healing', 'Financial Hardship', 'Work & Education',
    'Marriage & Family', 'Mental & Emotional', 'Protection', 'Scriptural Prayers', 'Repentance', 'Grief & Loss', 'Saints & Intercession',
    'Liturgical Seasons', 'Travel & Safety', 'Thanksgiving', 'Spiritual Growth', 'Evening & Sleep']);
  for (const c of CATEGORIES) assert.ok(prayersIn(c.id).length >= 3, c.id);
  assert.strictEqual(categoryById('grief').icon, '🕯️');
});

test('every prayer has its text and all four study notes', () => {
  const ids = new Set();
  for (const p of LIBRARY) {
    assert.ok(!ids.has(p.id), `duplicate ${p.id}`); ids.add(p.id);
    assert.ok(p.cats.length && p.cats.every((c) => categoryById(c)), p.id);
    assert.ok(KINDS[p.kind], p.id);
    for (const k of ['text', 'origin', 'saint', 'how']) assert.ok(p[k]?.length > 20 || (k === 'text' && p.text.length > 10), `${p.id} ${k}`);
    assert.ok(p.scripture.length >= 2 && p.scripture.every(([r, n]) => r && n), `${p.id} scripture`);
  }
  assert.ok(LIBRARY.length >= 48);
});

test('Scripture prayers are the World English Bible word for word', () => {
  const scripture = LIBRARY.filter((p) => p.kind === 'scripture');
  assert.ok(scripture.length >= 15);
  for (const p of scripture) {
    assert.ok(p.ref && p.web, p.id);
    assert.ok(plain(passage(...p.web)).includes(plain(p.text)), `${p.id} differs from the WEB`);
  }
});

test('written prayers say they were written for AbrahamsTree', () => {
  for (const p of LIBRARY.filter((x) => x.kind === 'written')) assert.match(p.origin, /Written for AbrahamsTree/);
});

test('lookups, the book home of a prayer, and search', () => {
  assert.strictEqual(prayerById('jesus-prayer').title, 'The Jesus Prayer');
  assert.strictEqual(homeOf(prayerById('psalm-23')), 'grief');
  assert.strictEqual(searchLibrary('jesus prayer')[0].id, 'jesus-prayer');
  assert.ok(searchLibrary('Panteleimon').some((p) => p.id === 'for-the-sick'));
  assert.deepStrictEqual(searchLibrary('   '), []);
  assert.ok(SOURCES.length === 3 && SOURCES.every((s) => s.url.startsWith('https://')));
  assert.ok(HOW_TO_PRAY.length >= 5);
});
