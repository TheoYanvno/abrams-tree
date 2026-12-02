import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { VERSES, verseFor, verseText } from '../src/data/verses.js';

const BIBLE = JSON.parse(gunzipSync(readFileSync(new URL('../tools/data/web.json.gz', import.meta.url))).toString('utf8'));
const web = (book, c, a, b) => BIBLE[book][c].flatMap(([, segs]) => segs).filter(([n]) => n >= a && n <= b).map(([, t]) => t).join(' ');

test('every verse of the day is word for word the World English Bible', () => {
  assert.ok(VERSES.length >= 31);
  for (const [book, c, a, b, label, text] of VERSES) assert.strictEqual(text, web(book, String(c), a, b), label);
});

test('a verse for every day, with stray quotation marks tidied', () => {
  assert.strictEqual(verseFor('2026-12-01')[4], 'Psalm 119:105');
  assert.ok(verseFor('2026-12-31'));
  assert.strictEqual(verseText('“Come to me.'), 'Come to me.');
  assert.strictEqual(verseText('He said, “I am.'), 'He said, “I am.”');
});
