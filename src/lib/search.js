// Searching the index that tools/build_search_index.py builds (public/search/index.json): the whole World English
// Bible and the app's prayers, saints, literature, lessons, feasts and book introductions. Words are cut down the
// same way the Python tool cuts them, ranked with BM25, and a word from one of the index's topics also brings in the
// other words of that topic at a lower weight, so "fear" finds "afraid" and "courage" too. Pure functions.

const SUFFIXES = [['iness', 'y'], ['ies', 'y'], ['ied', 'y'], ['ing', ''], ['ed', ''], ['ly', ''], ['es', ''], ['s', '']];

// Words people use to ask, which say little about what they are looking for: they count for less.
const SOFT = new Set(['overcome', 'deal', 'handle', 'help', 'find', 'get', 'way', 'stop', 'feel', 'cope', 'know', 'need', 'want', 'make', 'live', 'thing', 'life', 'good', 'bad', 'god', 'lord', 'day'].map((w) => stem(w)));

/** The light stemmer of build_search_index.py, word for word. */
export function stem(word) {
  let w = word;
  for (const [suf, rep] of SUFFIXES) {
    if (w.endsWith(suf) && w.length - suf.length >= 3) { w = w.slice(0, w.length - suf.length) + rep; break; }
  }
  if (w.length > 4 && w.at(-1) === w.at(-2) && !'ls'.includes(w.at(-1))) w = w.slice(0, -1);
  return w;
}

/** The words of a text as the index stores them. */
export function tokens(text, stop) {
  const out = [];
  for (const m of text.toLowerCase().replace(/’/g, "'").matchAll(/[a-z]+(?:'[a-z]+)?/g)) {
    const w = m[0].split("'")[0];
    if (w.length > 1 && !stop.has(w)) out.push(stem(w));
  }
  return out;
}

/** Read one word's list back into [entry, weight] pairs (see encode() in the Python tool). */
export function decode(list) {
  const out = [];
  let at = 0;
  for (const n of list) {
    if (n < 0) out[out.length - 1][1] = -n / 10;
    else { at += n; out.push([at, 1]); }
  }
  return out;
}

/** Make the index ready to search: a Set of stop words, and each topic word pointing to its topic's words. */
export function prepare(index) {
  const topicOf = new Map();
  for (const t of index.topics) for (const w of t) topicOf.set(w, t);
  const avg = index.lengths.reduce((a, b) => a + b, 0) / index.lengths.length;
  return { ...index, stopSet: new Set(index.stop), topicOf, avg };
}

/**
 * Search: the best `limit` results as { kind, title, url, text, score }, optionally only of one kind
 * ('bible', 'prayer', 'saint', 'story', 'lesson', 'feast', 'intro').
 */
export function search(ix, query, { kind = '', limit = 40 } = {}) {
  const words = [...new Set(tokens(query, ix.stopSet))];
  const weights = new Map();
  const strong = words.filter((w) => !SOFT.has(w));
  for (const w of words) {
    const main = SOFT.has(w) && strong.length ? 0.25 : 1;
    weights.set(w, Math.max(weights.get(w) || 0, main));
    for (const t of ix.topicOf.get(w) || []) if (!weights.has(t)) weights.set(t, 0.35);
  }
  const N = ix.docs.length, k1 = 1.2, b = 0.75;
  const scores = new Map();
  const hits = new Map();
  for (const [w, qw] of weights) {
    const list = ix.terms[w];
    if (!list) continue;
    const post = decode(list);
    const idf = Math.log(1 + (N - post.length + 0.5) / (post.length + 0.5));
    for (const [d, tf] of post) {
      if (kind && ix.docs[d][0] !== kind) continue;
      const s = qw * idf * (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * ix.lengths[d] / ix.avg));
      scores.set(d, (scores.get(d) || 0) + s);
      if (qw >= 1) hits.set(d, (hits.get(d) || 0) + 1);
    }
  }
  // An entry with more of the words actually typed comes first; the app's own pages get a small lift over single verses.
  const ranked = [...scores].map(([d, s]) => [d, s * (1 + (hits.get(d) || 0)) * (ix.docs[d][0] === 'bible' ? 1 : 1.15)]);
  ranked.sort((x, y) => y[1] - x[1]);
  return ranked.slice(0, limit).map(([d, score]) => {
    const [k, title, url, text] = ix.docs[d];
    return { kind: k, title, url, text, score: Math.round(score * 100) / 100 };
  });
}
