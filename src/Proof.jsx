import { useState } from 'react';
import { PROOFS, PROOF_KINDS, PROOF_LIMITS, proofById } from './data/proof.js';

// Proof: discoveries that confirm the people, places and events of the Bible, and the ancient copies that show its
// text was handed down faithfully. #proof lists them by kind; #proof/find/<id> opens one.

const EMBLEM = {
  kings: <path d="M5 17h14l1-9-4.5 3.5L12 5l-3.5 6.5L4 8zM5 20h14" />,
  events: <path d="M4 20h16M6 20V9l3-3 3 3 3-3 3 3v11M10 20v-5h4v5" />,
  places: <><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  gospels: <path d="M12 3v18M7 8h10M5 21h14" />,
  witnesses: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M15 9l-6 6M9 9h6v6" opacity="0" /><path d="M8.5 9h7M8.5 12h7M8.5 15h4" /><path d="M5 17a3 3 0 0 1 3-3h11" /></>,
  text: <><path d="M6 4h9l3 3v13H6z" /><path d="M9 10h6M9 13h6M9 16h4" /></>,
};
const Emblem = ({ kind }) => <svg className={`proof-emblem k-${kind}`} viewBox="0 0 24 24" aria-hidden="true">{EMBLEM[kind]}</svg>;
const readLink = ([book, chapter]) => <a key={`${book}${chapter}`} className="chip" href={`#bible/${book}/${chapter}`}>📖 {book} {chapter}</a>;

function Find({ p }) {
  const w = p.kind === 'witnesses';
  return (
    <article className="proof-page">
      <a className="back" href="#proof">‹ All discoveries</a>
      <div className="proof-head">
        <Emblem kind={p.kind} />
        <div>
          <p className="eyebrow">{PROOF_KINDS[p.kind].label} · {p.objectDate}</p>
          <h1>{p.title}</h1>
        </div>
      </div>
      <p className="proof-summary">{p.summary}</p>
      <dl className="proof-facts">
        <dt>What it confirms</dt><dd>{p.confirms}</dd>
        <dt>{w ? 'Handed down' : 'Found'}</dt><dd>{p.found}</dd>
        <dt>{w ? 'Written by' : 'By'}</dt><dd>{p.by}</dd>
        <dt>Where it is now</dt><dd>{p.where}</dd>
        <dt>The research</dt><dd>{p.research}</dd>
        {p.note && <><dt>Still debated</dt><dd>{p.note}</dd></>}
      </dl>
      <p className="proof-read">{p.read.map(readLink)}</p>
    </article>
  );
}

export default function Proof({ route = {} }) {
  const [kind, setKind] = useState('');
  const [q, setQ] = useState('');
  const one = route.kind === 'find' ? proofById(route.id) : null;
  if (one) return <div className="proof"><Find p={one} /></div>;
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const text = (p) => `${p.title} ${p.summary} ${p.confirms} ${p.by} ${p.where} ${p.read.map((r) => r.join(' ')).join(' ')}`.toLowerCase();
  const list = PROOFS.filter((p) => (!kind || p.kind === kind) && words.every((w) => text(p).includes(w)));

  return (
    <div className="proof">
      <p className="proof-intro">
        {PROOFS.length} discoveries and records that confirm the people, places and events of the Bible: finds by archaeologists,
        universities and museums, ancient writers outside the Bible, and ancient copies that show its words were handed down
        faithfully. Each one says who found it, where it is now and where the research was published.
      </p>
      <input className="proof-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder="Search the discoveries (e.g. Pilate, Jeremiah, Dead Sea, Acts 18)…" aria-label="Search the discoveries" />
      <div className="chips" role="group" aria-label="Kind of discovery">
        <button className={!kind ? 'chip on' : 'chip'} onClick={() => setKind('')}>All</button>
        {Object.entries(PROOF_KINDS).map(([k, v]) => (
          <button key={k} className={kind === k ? 'chip on' : 'chip'} onClick={() => setKind(k)}>{v.label}</button>
        ))}
      </div>
      {kind && <p className="muted">{PROOF_KINDS[kind].note}</p>}
      <p className="muted small">{list.length} shown</p>
      {!list.length && <p className="muted">Nothing matches that search.</p>}
      <div className="proof-grid">
        {list.map((p) => (
          <a key={p.id} className="proof-card" href={`#proof/find/${p.id}`}>
            <span className="pc-top"><Emblem kind={p.kind} /><span className="pc-date">{p.objectDate}</span></span>
            <b>{p.title}</b>
            <span className="pc-confirms">{p.confirms}</span>
            <span className="pc-by">{p.by.split(/[;,]/)[0]} · {p.found.split(',')[0]}</span>
          </a>
        ))}
      </div>
      <section className="side-box proof-limits">
        <h2 className="side-head plain">ⓘ What archaeology can and cannot prove</h2>
        {PROOF_LIMITS.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
      </section>
    </div>
  );
}
