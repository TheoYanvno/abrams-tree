// Writes the app's own content (saints, prayers, literature, lessons, feasts, book introductions) to
// tools/data/content.json, so the Python tools can read it: build_search_index.py and check_references.py.
// Run it with `npm run search-index` or `npm run check-refs`, which call it first.
import { writeFile } from 'node:fs/promises';
import { SAINTS, BLURBS } from '../src/data/saints.js';
import { LIBRARY } from '../src/data/library.js';
import { STORIES, KINDS } from '../src/data/literature.js';
import { PROOFS, PROOF_KINDS } from '../src/data/proof.js';
import { LESSONS, INTROS } from '../src/data/study.js';
import { ORTHODOXY } from '../src/data/orthodoxy.js';
import { VERSES } from '../src/data/verses.js';

const content = {
  saints: SAINTS.map((s) => ({ ...s, blurb: BLURBS[s.id] || '' })),
  prayers: LIBRARY.map(({ id, title, text, origin, saint, how, scripture }) => ({ id, title, text, origin, saint, how, scripture })),
  proofs: PROOFS.map((p) => ({ ...p, kindLabel: PROOF_KINDS[p.kind].label })),
  stories: STORIES.map((s) => ({ ...s, kindLabel: KINDS[s.kind].label })),
  lessons: LESSONS.map(([title, text, ref], i) => ({ week: i + 1, title, text, ref })),
  intros: Object.entries(INTROS).map(([book, text]) => ({ book, text })),
  feasts: [ORTHODOXY.pascha, ...ORTHODOXY.feasts.map(([, n, t, r]) => [n, t, r]), ...ORTHODOXY.otherFeasts.map(([, n, t, r]) => [n, t, r])]
    .map(([name, text, refs]) => ({ name, text, refs: Array.isArray(refs) ? refs.flat().join('; ') : refs || '' })),
  verses: VERSES.map(([book, chapter, from, to, label]) => ({ book, chapter, from, to, label })),
};
await writeFile(new URL('./data/content.json', import.meta.url), JSON.stringify(content));
console.log(`Wrote tools/data/content.json: ${content.saints.length} saints, ${content.prayers.length} prayers, ${content.stories.length} stories, ${content.proofs.length} discoveries.`);
