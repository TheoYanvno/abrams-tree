import { useState } from 'react';
import { STORIES, THEMES, KINDS, storyById, storiesIn } from './data/literature.js';

// Christian Literature: the traditions, early writings, legends and folk stories about God, Christ and the Holy
// Spirit, each marked with what kind of story it is, where it was first written down, its Scripture, and how
// historical it is. #stories lists them by theme; #stories/story/<id> opens one.

const Kind = ({ kind }) => <span className={`kind ${kind}`} title={KINDS[kind].note}>{KINDS[kind].label}</span>;

function Story({ s }) {
  return (
    <article className="study">
      <a className="back" href="#stories">‹ All stories</a>
      <h3>{s.title}</h3>
      <p><Kind kind={s.kind} /> <span className="muted">{THEMES.find((t) => t.id === s.theme).name}</span></p>
      <div className="ptext"><p>{s.story}</p></div>
      <h4>Where it comes from</h4><p>{s.source}</p>
      <h4>Scripture</h4><p>{s.scripture}</p>
      <h4>Is it history?</h4><p>{s.history}</p>
      <p className="muted small">{KINDS[s.kind].label}: {KINDS[s.kind].note} Retold for AbrahamsTree.</p>
    </article>
  );
}

export default function Stories({ route = {} }) {
  const [kind, setKind] = useState('');
  const story = route.kind === 'story' ? storyById(route.id) : null;
  if (story) return <section className="card library"><Story s={story} /></section>;
  return (
    <section className="card library" aria-labelledby="stories">
      <h2 id="stories">Christian Literature</h2>
      <p className="muted">The stories Christians have told for centuries about God, Christ and the Holy Spirit, beyond the pages of the Bible: the Church's holy traditions, early Christian writings, legends of the saints and folk customs. Each one says honestly what kind of story it is.</p>
      <div className="hours" role="group" aria-label="Kind of story">
        <button className={kind === '' ? 'chip on' : 'chip'} onClick={() => setKind('')}>All</button>
        {Object.entries(KINDS).map(([k, v]) => (
          <button key={k} className={kind === k ? 'chip on' : 'chip'} onClick={() => setKind(k)}>{v.label}</button>
        ))}
      </div>
      {THEMES.map((t) => {
        const list = storiesIn(t.id).filter((s) => !kind || s.kind === kind);
        return list.length ? (
          <div key={t.id}>
            <h3>{t.name}</h3>
            <ul className="plist">{list.map((s) => (
              <li key={s.id}><a href={`#stories/story/${s.id}`}><b>{s.title}</b> <Kind kind={s.kind} /><span className="muted">{s.story.slice(0, 110).replace(/\s+\S*$/, '')}…</span></a></li>
            ))}</ul>
          </div>
        ) : null;
      })}
      <p className="muted small">{STORIES.length} stories, retold in AbrahamsTree's own words.</p>
    </section>
  );
}
