import { useEffect, useState } from 'react';
import { STORIES, THEMES, KINDS, storyById } from './data/literature.js';
import { load, save } from './lib/storage.js';
import { today } from './lib/plans.js';
import LitArt from './LitArt.jsx';
import CrossProgress from './CrossProgress.jsx';

// Christian Literature, laid out like a library: tabs for each kind of story, a featured work, the library as a
// grid or a list, browsing by theme, and your reading. Each story says honestly what kind of story it is, where it
// was first written down, its Scripture, and how historical it is.
// #stories lists them; #stories/kind/<kind> opens one kind; #stories/story/<id> opens one story.

const READ_KEY = 'abramstree.storiesRead';
const TAB_ICON = {
  all: <path d="M3 6.5c3-1.4 6-1.4 9 .5 3-1.9 6-1.9 9-.5V19c-3-1.4-6-1.4-9 .5-3-1.9-6-1.9-9-.5zM12 7v12.5" />,
  tradition: <path d="M12 3v18M7 7.5h10M8.5 4.5h7M8 16l8-2" />,
  early: <><path d="M6 4h12v16H6z" /><path d="M12 7v10M9 9.5q6-3 6 1t-6 1M9 10l6 6M15 10l-6 6" /></>,
  books: <><path d="M6 3.5h11a1 1 0 0 1 1 1V20H7a1 1 0 0 1-1-1z" /><path d="M8.5 3.5V20M12.5 8v5M10.5 10h4M18 10h2v3h-2" /></>,
  legend: <><path d="M12 3l7 3v6q0 6-7 9-7-3-7-9V6z" /><path d="M12 7v10M8.5 11h7" /></>,
  folk: <ellipse cx="12" cy="12.5" rx="6" ry="8" />,
};
const Ico = ({ k }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{TAB_ICON[k]}</svg>;
const Kind = ({ kind }) => <span className={`kind ${kind}`} title={KINDS[kind].note}>{KINDS[kind].label}</span>;
const excerpt = (t, n) => (t.length > n ? `${t.slice(0, n - 2).replace(/\s+\S*$/, '')}…` : t);
const themeName = (id) => THEMES.find((t) => t.id === id).name;

function Story({ s, onRead }) {
  useEffect(() => { onRead(s.id); }, [s.id]);
  return (
    <article className="story-page">
      <a className="back" href="#stories">‹ All works</a>
      <div className="story-head">
        <LitArt story={s} className="lit-art story-art" />
        <div>
          <p className="eyebrow">{themeName(s.theme)}</p>
          <h1>{s.title}</h1>
          <Kind kind={s.kind} />
        </div>
      </div>
      <div className="ptext"><p>{s.story}</p></div>
      <h3>Where it comes from</h3><p>{s.source}</p>
      <h3>Scripture</h3><p>{s.scripture}</p>
      <h3>{s.kind === 'books' ? 'Its place in the Church' : 'Is it history?'}</h3><p>{s.history}</p>
      <p className="muted small">{KINDS[s.kind].label}: {KINDS[s.kind].note} Retold for AbrahamsTree.</p>
    </article>
  );
}

export default function Stories({ route = {} }) {
  const [read, setRead] = useState(() => load(READ_KEY, {}));
  const [theme, setTheme] = useState('');
  const [view, setView] = useState('grid');
  const [open, setOpen] = useState(() => (globalThis.matchMedia?.('(min-width: 760px)').matches ? 'theme' : ''));
  useEffect(() => { save(READ_KEY, read); }, [read]);
  const markRead = (id) => setRead((r) => (r[id] ? r : { ...r, [id]: today() }));

  const story = route.kind === 'story' ? storyById(route.id) : null;
  if (story) return <div className="lit-page"><Story s={story} onRead={markRead} /></div>;

  const kind = route.kind === 'kind' && KINDS[route.id] ? route.id : '';
  const list = STORIES.filter((s) => (!kind || s.kind === kind) && (!theme || s.theme === theme));
  const day = Math.floor(Date.parse(today()) / 86400000);
  const featured = STORIES[day % STORIES.length];
  const readCount = Object.keys(read).filter((id) => storyById(id)).length;
  const nextUnread = STORIES.find((s) => !read[s.id]);

  return (
    <div className="lit-page">
      <nav className="lit-tabs" aria-label="Kinds of literature">
        <a href="#stories" className={!kind ? 'on' : undefined}><Ico k="all" />All Works</a>
        {Object.entries(KINDS).map(([k, v]) => (
          <a key={k} href={`#stories/kind/${k}`} className={kind === k ? 'on' : undefined}><Ico k={k} />{v.label}</a>
        ))}
      </nav>

      <div className="lit-layout">
        <aside className="lit-left">
          <section className="side-box">
            <h2 className="side-head">☰ Browse Literature</h2>
            <button className="side-toggle" aria-expanded={open === 'theme'} onClick={() => setOpen(open === 'theme' ? '' : 'theme')}>By Theme <span aria-hidden="true">⌄</span></button>
            {open === 'theme' && (
              <ul className="side-list">
                <li><button className={!theme ? 'on' : undefined} onClick={() => setTheme('')}>All themes</button></li>
                {THEMES.map((t) => <li key={t.id}><button className={theme === t.id ? 'on' : undefined} onClick={() => setTheme(t.id)}>{t.name}</button></li>)}
              </ul>
            )}
            <button className="side-toggle" aria-expanded={open === 'kind'} onClick={() => setOpen(open === 'kind' ? '' : 'kind')}>By Kind <span aria-hidden="true">⌄</span></button>
            {open === 'kind' && (
              <ul className="side-list">{Object.entries(KINDS).map(([k, v]) => <li key={k}><a href={`#stories/kind/${k}`}>{v.label}</a></li>)}</ul>
            )}
          </section>
        </aside>

        <div className="lit-center">
          {!kind && !theme && (
            <>
              <h2 className="divider"><span>Featured Work</span></h2>
              <a className="lit-featured" href={`#stories/story/${featured.id}`}>
                <LitArt story={featured} className="lit-art feat-art" />
                <span className="lf-body">
                  <Kind kind={featured.kind} />
                  <b>{featured.title}</b>
                  <span>{excerpt(featured.story, 170)}</span>
                  <span className="profile-btn">Read Now <span aria-hidden="true">→</span></span>
                </span>
              </a>
            </>
          )}
          <div className="lib-head">
            <h2>{kind ? KINDS[kind].label : 'Library of Christian Literature'}{theme && <small> · {themeName(theme)}</small>}</h2>
            <div className="view-toggle" role="group" aria-label="View">
              <button aria-pressed={view === 'grid'} className={view === 'grid' ? 'on' : undefined} onClick={() => setView('grid')} aria-label="Grid">▦</button>
              <button aria-pressed={view === 'list'} className={view === 'list' ? 'on' : undefined} onClick={() => setView('list')} aria-label="List">☰</button>
            </div>
          </div>
          {kind && <p className="muted">{KINDS[kind].note}</p>}
          <div className={view === 'grid' ? 'lib-grid' : 'lib-list'}>
            {list.map((s) => (
              <a key={s.id} href={`#stories/story/${s.id}`} className="lib-card">
                <LitArt story={s} />
                <span className="lc-body">
                  <b>{s.title}</b>
                  <span className="lc-kind">{KINDS[s.kind].label}{read[s.id] && ' · ✓ read'}</span>
                  {view === 'list' && <span className="lc-ex">{excerpt(s.story, 150)}</span>}
                </span>
              </a>
            ))}
          </div>
          {!list.length && <p className="muted">No stories of this kind in that theme.</p>}
        </div>

        <aside className="lit-right">
          <section className="side-box">
            <h2 className="side-head plain">ⓘ About This Section</h2>
            <p>Stories Christians have told for centuries about God, Christ and the Holy Spirit beyond the pages of the Bible: the Church's holy traditions, early Christian writings, ancient books outside the Bible like the Book of Enoch, legends of the saints and folk customs. Each one says honestly what kind of story it is.</p>
          </section>
          <section className="side-box">
            <h2 className="side-head plain">📖 Your Reading</h2>
            <p className="small"><b>{readCount}</b> of {STORIES.length} stories read</p>
            <CrossProgress percent={Math.round((readCount / STORIES.length) * 100)} label="Stories read" />
            {nextUnread && <a className="primary" href={`#stories/story/${nextUnread.id}`}>{readCount ? 'Read the next' : 'Start reading'} →</a>}
          </section>
          <section className="side-box">
            <h2 className="side-head plain">🔗 Quick Links</h2>
            <ul className="quick-links">
              <li><a href="#saints">Lives of the Saints ›</a></li>
              <li><a href="#pray/library">Prayer Library ›</a></li>
              <li><a href="#timeline">Biblical Timeline ›</a></li>
              <li><a href="#calendar">Church Calendar ›</a></li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
