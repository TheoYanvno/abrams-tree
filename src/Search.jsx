import { useEffect, useState } from 'react';
import { prepare, search } from './lib/search.js';

// Search everything: the whole Bible (World English Bible) and the app's prayers, saints, literature, lessons and
// feasts. The index is built ahead of time by tools/build_search_index.py and loaded the first time you search.

const KINDS = [['', 'Everything'], ['bible', 'Scripture'], ['prayer', 'Prayers'], ['saint', 'Saints'], ['story', 'Literature'], ['proof', 'Proof'], ['lesson', 'Lessons'], ['feast', 'Feasts']];
const EXAMPLES = ['How do I overcome fear?', 'comfort in grief', 'prayer for the sick', 'forgiveness', 'St. Nicholas', 'the good shepherd'];
let cached = null;

async function loadIndex(onProgress) {
  if (cached) return cached;
  const res = await fetch('search/index.json');
  if (!res.ok) throw new Error('The search index could not be loaded.');
  const reader = res.body?.getReader();
  if (!reader) { cached = prepare(await res.json()); return cached; }
  const parts = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length; onProgress(got);
  }
  const all = new Uint8Array(got); let at = 0;
  for (const p of parts) { all.set(p, at); at += p.length; }
  cached = prepare(JSON.parse(new TextDecoder().decode(all)));
  return cached;
}

export default function Search() {
  const [q, setQ] = useState(() => new URLSearchParams(location.hash.split('?')[1] || '').get('q') || '');
  const [kind, setKind] = useState('');
  const [ix, setIx] = useState(cached);
  const [bytes, setBytes] = useState(0);
  const [error, setError] = useState('');
  useEffect(() => {
    if (ix || !q.trim()) return;
    let live = true;
    loadIndex((n) => live && setBytes(n)).then((x) => live && setIx(x)).catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [q, ix]);
  const results = ix && q.trim() ? search(ix, q, { kind, limit: 50 }) : [];

  return (
    <section className="card search-page">
      <label className="saint-search big-search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        <span className="sr-only">Search the Bible, prayers, saints and more</span>
        <input type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a question or search a word, a verse or a saint" />
      </label>
      <div className="hours" role="group" aria-label="Show">
        {KINDS.map(([k, label]) => <button key={k} className={kind === k ? 'chip on' : 'chip'} onClick={() => setKind(k)}>{label}</button>)}
      </div>
      {!q.trim() && (
        <p className="muted">Try: {EXAMPLES.map((e, i) => <span key={e}>{i > 0 && ' · '}<button className="link inline" onClick={() => setQ(e)}>{e}</button></span>)}</p>
      )}
      {error && <p className="error">{error}</p>}
      {q.trim() && !ix && !error && <p className="muted">Loading the search index… {bytes ? `${(bytes / 1048576).toFixed(1)} MB` : ''}</p>}
      {ix && q.trim() && (
        <>
          <p className="muted small">{results.length ? `${results.length === 50 ? 'Top 50' : results.length} results.` : `Nothing found for “${q}”.`} Questions also look for words that mean much the same (fear: afraid, courage, dismayed).</p>
          <ol className="results">
            {results.map((r) => (
              <li key={r.url + r.title}>
                <span className={`kind k-${r.kind}`}>{ix.kinds[r.kind]}</span>
                <a href={r.url}>{r.title}</a>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
