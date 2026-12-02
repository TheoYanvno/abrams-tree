import { useEffect, useState } from 'react';
import { CATEGORIES, LIBRARY, prayersIn } from './data/library.js';
import { emptyStudy, setMark, studySummary, nextPrayer } from './lib/prayerStudy.js';
import { route } from './lib/book.js';
import { load, save } from './lib/storage.js';
import { today } from './lib/plans.js';
import CrossProgress from './CrossProgress.jsx';
import ConfirmReset from './ConfirmReset.jsx';

// Study the prayers: the next prayer to learn with its words and a link to its study notes, a mark for "studied"
// and for "learned by heart", and every category with how many of its prayers you have studied.

const KEY = 'abramstree.prayerStudy';

export default function PrayerStudy() {
  const [state, setState] = useState(() => load(KEY, emptyStudy()));
  const [open, setOpen] = useState(null);
  useEffect(() => { save(KEY, state); }, [state]);
  const sum = studySummary(state, LIBRARY);
  const next = nextPrayer(state, LIBRARY);
  const mark = (id, field) => setState((s) => setMark(s, id, field, s[field][id] ? null : today()));

  return (
    <>
      <section className="card study-progress" aria-labelledby="pstudy">
        <h2 id="pstudy">Studying the prayers</h2>
        <CrossProgress percent={sum.percent} label="Prayers studied" />
        <p className="progress-line"><b>{sum.studied}</b> of {sum.total} prayers studied · <b>{sum.heart}</b> learned by heart</p>
        <ConfirmReset what="the prayers" detail={`This clears the ${sum.studied} prayers marked studied and the ${sum.heart} learned by heart.`} onReset={() => setState(emptyStudy())} />
      </section>

      {next ? (
        <section className="card" aria-labelledby="nextp">
          <p className="kicker-sm">Next prayer to study</p>
          <h2 id="nextp">{next.title}</h2>
          <div className="ptext">{next.text.split('\n').map((l, i) => <p key={i}>{l}</p>)}</div>
          <p className="muted small">Read it slowly, then read its notes: how it came about, its Scripture and its saint.</p>
          <div className="row">
            <a className="ghost" href={route('pray', 'prayer', next.id)}>Read its study notes ›</a>
            <button className="primary" onClick={() => mark(next.id, 'studied')}>Mark as studied</button>
          </div>
        </section>
      ) : <section className="card"><h2>Every prayer studied 🎉</h2><p>Keep learning them by heart, one at a time.</p></section>}

      <section className="card" aria-labelledby="pcats">
        <h2 id="pcats">All the prayers</h2>
        <p className="muted small">Tap a category to see its prayers. Mark each one studied, and learned by heart once you can say it without the book.</p>
        <ul className="pcat-list">
          {CATEGORIES.map((c) => {
            const list = prayersIn(c.id);
            const done = list.filter((p) => state.studied[p.id]).length;
            const isOpen = open === c.id;
            return (
              <li key={c.id}>
                <button className="pcat-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : c.id)}>
                  <span aria-hidden="true">{c.icon}</span><span className="pcat-name">{c.name}</span>
                  <span className="pcat-count">{done}/{list.length}</span>
                  <span className="mini-bar"><span style={{ width: `${(done / list.length) * 100}%` }} /></span>
                </button>
                {isOpen && (
                  <ul className="pstudy-list">
                    {list.map((p) => (
                      <li key={p.id}>
                        <a href={route('pray', 'prayer', p.id)}>{p.title}</a>
                        <span className="marks">
                          <button className={`mark${state.studied[p.id] ? ' on' : ''}`} aria-pressed={!!state.studied[p.id]} onClick={() => mark(p.id, 'studied')}>{state.studied[p.id] ? '✓ Studied' : 'Studied'}</button>
                          <button className={`mark${state.heart[p.id] ? ' on' : ''}`} aria-pressed={!!state.heart[p.id]} onClick={() => mark(p.id, 'heart')}>{state.heart[p.id] ? '✓ By heart' : 'By heart'}</button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
