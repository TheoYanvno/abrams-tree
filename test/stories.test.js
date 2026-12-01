import test from 'node:test';
import assert from 'node:assert';
import { STORIES, THEMES, KINDS, storyById, storiesIn } from '../src/data/literature.js';
import { SAINTS, HOW_SAINTS, saintById } from '../src/data/saints.js';

test('every story is complete, marked with its kind, and in a theme', () => {
  const ids = new Set();
  for (const s of STORIES) {
    assert.ok(!ids.has(s.id), s.id); ids.add(s.id);
    assert.ok(KINDS[s.kind], `${s.id} kind`);
    assert.ok(THEMES.some((t) => t.id === s.theme), `${s.id} theme`);
    for (const k of ['title', 'story', 'source', 'scripture', 'history']) assert.ok(s[k]?.length > 10, `${s.id} ${k}`);
  }
  for (const t of THEMES) assert.ok(storiesIn(t.id).length >= 2, t.id);
  assert.strictEqual(storyById('helen-cross').kind, 'tradition');
  assert.ok(STORIES.length >= 30);
});

test('every saint has a life, the story of their glorification, a feast and dates', () => {
  const ids = new Set();
  for (const s of SAINTS) {
    assert.ok(!ids.has(s.id), s.id); ids.add(s.id);
    for (const k of ['name', 'kind', 'lived', 'feast', 'place', 'life', 'how', 'known']) assert.ok(s[k]?.length > 2, `${s.id} ${k}`);
    assert.ok(s.life.length > 150 && s.how.length > 60, s.id);
  }
  assert.strictEqual(saintById('seraphim').how.includes('1903'), true);
  assert.ok(SAINTS.length >= 35 && HOW_SAINTS.length >= 4);
});
