import { useEffect, useMemo, useRef, useState } from 'react';
import { BASEMAP, PLACES, FULL, project, placeById, zoomAt, pan, clampView } from './lib/map.js';
import { bookById, superbookLink } from './lib/books.js';
import { peopleOf } from './data/history.js';
import { eventsByPeriod, plateFor, related, route, placesIndex } from './lib/atlas.js';

// The Biblical Atlas & Timeline: the map takes most of the page, the events of one period run along a timeline
// under it, and the chosen event is told on the right (where, when, who, and the chapter to read). Choosing an event
// on the timeline lights its place on the map, and the period's journey is drawn as a dotted route.
// #atlas is the combined view; #atlas/events lists every event; #atlas/places lists every place. #map and #timeline
// still open the full map and the timeline on their own.

const COLORS = ['#a08a5a', '#c56a4a', '#d6a33a', '#7aa05a', '#4f8a8a', '#3f6a9a', '#8a5aa0', '#a04a6a', '#6a6a8a', '#b07a3a', '#5a8a6a', '#9c2a22', '#3a7ab0'];
const GROUPS = eventsByPeriod();
const dore = (p) => (p ? `dore/${String(p.n).padStart(3, '0')}.jpg` : 'img/map.jpg');
const ref = (e) => `${bookById(e.book).label.replace(/ \(.*\)/, '')} ${e.chapter}`;

export function AtlasTabs({ current }) {
  const tabs = [['atlas', '#atlas', 'Map & Timeline'], ['map', '#map', 'Interactive Map'], ['timeline', '#timeline', 'Biblical Timeline'],
    ['events', '#atlas/events', 'Major Events'], ['places', '#atlas/places', 'Places Index']];
  return (
    <nav className="atlas-tabs" aria-label="Biblical Atlas & Timeline">
      {tabs.map(([id, href, label]) => <a key={id} href={href} className={current === id ? 'on' : undefined}>{label}</a>)}
    </nav>
  );
}

function fit(points) {
  if (!points.length) return FULL;
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const w = Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...ys) - Math.min(...ys)) * FULL.w / FULL.h, 90) * 1.5;
  return clampView({ x: (Math.min(...xs) + Math.max(...xs)) / 2 - w / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 - (w * FULL.h / FULL.w) / 2, w });
}

function AtlasMap({ events, selected, onPick }) {
  const pts = useMemo(() => route(events), [events]);
  const ids = useMemo(() => new Set(events.map((e) => e.place)), [events]);
  const [view, setView] = useState(() => fit(pts));
  useEffect(() => { setView(fit(pts)); }, [pts]);
  const svg = useRef(null);
  const drag = useRef(null);
  const [px, setPx] = useState(560);                        // the map's width on screen
  useEffect(() => {
    const el = svg.current; if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => setPx(el.clientWidth || 560)); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const unit = view.w / px;                                 // one screen pixel, so labels stay readable at any zoom
  const ratio = () => view.w / (svg.current?.clientWidth || FULL.w);
  useEffect(() => {
    const el = svg.current;
    const onWheel = (e) => { e.preventDefault(); const r = el.getBoundingClientRect(); setView((v) => zoomAt(v, e.deltaY > 0 ? 1.25 : 0.8, v.x + (e.clientX - r.left) * ratio(), v.y + (e.clientY - r.top) * ratio())); };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  });
  const down = (e) => { drag.current = { x: e.clientX, y: e.clientY, moved: false }; };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) d.moved = true;
    drag.current = { ...d, x: e.clientX, y: e.clientY };
    setView((v) => pan(v, -dx * ratio(), -dy * ratio()));
  };
  const up = () => setTimeout(() => { drag.current = null; }, 0);
  const pick = (id) => { if (!drag.current?.moved) onPick(id); };
  const line = pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="map-wrap atlas-map">
      <svg ref={svg} className="map" viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} role="img" aria-label="Map of the places of this period"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
        <rect x="0" y="0" width={FULL.w} height={FULL.h} className="sea" />
        {BASEMAP.land.map((d, i) => <path key={`h${i}`} d={d} className="coast-shade" fillRule="evenodd" strokeWidth={7 * unit} />)}
        {BASEMAP.land.map((d, i) => <path key={i} d={d} className="land" fillRule="evenodd" strokeWidth={1.1 * unit} />)}
        {BASEMAP.lakes.map((l, i) => <path key={i} d={l.d} className="lake" strokeWidth={0.8 * unit} />)}
        {BASEMAP.rivers.map((r, i) => <path key={i} d={r.d} className="river" strokeWidth={1.3 * unit} />)}
        {pts.length > 1 && <polyline points={line} className="journey" strokeWidth={2 * unit} strokeDasharray={`${6 * unit} ${4 * unit}`} />}
        {PLACES.filter((p) => !ids.has(p.id)).map((p) => { const q = project(p); return <circle key={p.id} cx={q.x} cy={q.y} r={1.6 * unit} className="far-dot" />; })}
        {[...ids].map((id) => {
          const p = placeById(id); const q = project(p); const on = id === selected;
          return (
            <g key={id} className={`place${on ? ' on' : ''}`} onClick={() => pick(id)} role="button" tabIndex={0} aria-label={p.name}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPick(id)}>
              {on ? <path d={`M${q.x} ${q.y - 9 * unit}l${2.6 * unit} ${6 * unit}h${6.4 * unit}l${-5.2 * unit} ${4 * unit}l${2 * unit} ${6.4 * unit}l${-5.8 * unit} ${-4 * unit}l${-5.8 * unit} ${4 * unit}l${2 * unit} ${-6.4 * unit}l${-5.2 * unit} ${-4 * unit}h${6.4 * unit}z`} className="star" strokeWidth={0.8 * unit} />
                : <circle cx={q.x} cy={q.y} r={3.6 * unit} strokeWidth={1 * unit} className="city" />}
              <text x={q.x + 6 * unit} y={q.y + 3.5 * unit} fontSize={(on ? 12 : 10) * unit} strokeWidth={2.4 * unit}>{p.name}</text>
            </g>
          );
        })}
      </svg>
      <div className="zoom">
        <button onClick={() => setView((v) => zoomAt(v, 0.8))} aria-label="Zoom in">+</button>
        <button onClick={() => setView((v) => zoomAt(v, 1.25))} aria-label="Zoom out">−</button>
        <button onClick={() => setView(fit(pts))} aria-label="Fit this period">⤢</button>
      </div>
      <div className="map-key" aria-hidden="true">
        <b>Map Key</b>
        <span><i className="k-star">★</i> Chosen place</span>
        <span><i className="k-city" /> Place in this period</span>
        <span><i className="k-route" /> Journey in story order</span>
        <span><i className="k-river" /> River</span>
      </div>
    </div>
  );
}

function EventPanel({ event, period, onPick }) {
  const [tab, setTab] = useState('overview');
  useEffect(() => setTab('overview'), [event.id]);
  const place = placeById(event.place);
  const p = plateFor(event);
  const here = GROUPS.flatMap((g) => g.events).filter((e) => e.place === event.place);
  return (
    <aside className="atlas-panel" aria-live="polite">
      <div className="ap-card">
        <img className="ap-img" src={dore(p)} alt={p ? `${p.title}, engraving by Gustave Doré` : ''} />
        <h2>{event.title}</h2>
        <p className="ap-ref">{ref(event)}</p>
        <div className="ap-tabs" role="tablist">
          {[['overview', 'Overview'], ['period', 'The times'], ['place', 'The place']].map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : undefined} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        {tab === 'overview' && (
          <ul className="ap-facts">
            <li><b>When:</b> {period.name}, {period.years}</li>
            <li><b>Where:</b> {place.name}</li>
            <li><b>God's people:</b> {peopleOf(period.id)}</li>
            <li><b>Scripture:</b> {ref(event)}</li>
            {p && <li><b>Picture:</b> {p.title}, Gustave Doré</li>}
          </ul>
        )}
        {tab === 'period' && <div className="ap-text"><p><b>In power:</b> {period.power}</p><p><b>Rulers:</b> {period.rulers}</p><p><b>Culture:</b> {period.culture}</p></div>}
        {tab === 'place' && (
          <div className="ap-text">
            <p>{here.length === 1 ? `This is the one event at ${place.name} on the map.` : `${here.length} events on the map happened at ${place.name}:`}</p>
            {here.length > 1 && <ul className="ap-here">{here.map((e) => <li key={e.id}><button className="link" onClick={() => onPick(e)}>{e.title}</button> <span className="muted">{ref(e)}</span></li>)}</ul>}
          </div>
        )}
        <div className="ap-actions">
          <a className="primary" href={`#bible/${event.book}/${event.chapter}`}>📖 Read {ref(event)}</a>
          <a className="ghost" href={superbookLink(event.book, event.chapter)} target="_blank" rel="noreferrer">SuperBook</a>
        </div>
      </div>
      <div className="ap-card">
        <h3 className="ap-related-h">🔗 Related</h3>
        <div className="ap-related">
          {related(event).map((e) => (
            <button key={e.id} onClick={() => onPick(e)}><img src={dore(plateFor(e))} alt="" loading="lazy" /><b>{e.title}</b><span>({ref(e)})</span></button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function MajorEvents() {
  return (
    <div className="atlas-list">
      {GROUPS.map(({ period, events }, gi) => (
        <section key={period.id} className="card">
          <h2><span className="swatch" style={{ background: COLORS[gi] }} /> {period.name} <small className="muted">{period.years}</small></h2>
          <ol className="ev-list">{events.map((e) => <li key={e.id}><a href={`#atlas/event/${e.id}`}>{e.title}</a> <span className="muted">{ref(e)} · {placeById(e.place).name}</span></li>)}</ol>
        </section>
      ))}
    </div>
  );
}

function PlacesIndex() {
  return (
    <section className="card">
      <h2>Places Index</h2>
      <p className="muted">Every place on the map, with the events that happened there.</p>
      <ul className="places-idx">
        {placesIndex().map((p) => {
          const first = GROUPS.flatMap((g) => g.events).find((e) => e.place === p.id);
          return <li key={p.id}><a href={`#atlas/event/${first.id}`}>{p.name}</a> <span className="muted">{p.count} event{p.count > 1 ? 's' : ''}</span></li>;
        })}
      </ul>
    </section>
  );
}

export default function Atlas({ route: r = {} }) {
  const all = GROUPS.flatMap((g) => g.events);
  const start = r.kind === 'event' ? all.find((e) => e.id === Number(r.id)) : null;
  const [gi, setGi] = useState(() => (start ? GROUPS.findIndex((g) => g.events.includes(start)) : 1));
  const group = GROUPS[gi];
  const [eventId, setEventId] = useState(() => (start ? start.id : group.events[0].id));
  const event = group.events.find((e) => e.id === eventId) || group.events[0];
  const strip = useRef(null);
  const choosePeriod = (i) => { setGi(i); setEventId(GROUPS[i].events[0].id); };
  const pickEvent = (e) => { const i = GROUPS.findIndex((g) => g.events.includes(e)); setGi(i); setEventId(e.id); };
  useEffect(() => {                                       // bring the chosen event into the middle of the strip, without moving the page
    const box = strip.current; const el = box?.querySelector('.on')?.parentElement;
    if (box && el) box.scrollTo?.({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
  }, [eventId]);

  const head = (
    <header className="atlas-banner">
      <svg className="compass-rose" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" /><path d="M20 2l3 15 15 3-15 3-3 15-3-15-15-3 15-3z" fill="currentColor" /></svg>
      <div><h1>Biblical Atlas &amp; Timeline</h1><p>Explore the lands of the Bible, follow its events in order, and see how Scripture, people and places connect through time.</p></div>
    </header>
  );
  if (r.kind === 'events') return <>{head}<AtlasTabs current="events" /><MajorEvents /></>;
  if (r.kind === 'places') return <>{head}<AtlasTabs current="places" /><PlacesIndex /></>;

  return (
    <>
      {head}
      <AtlasTabs current="atlas" />
      <div className="atlas-layout">
        <aside className="atlas-left">
          <section className="side-box">
            <h2 className="side-head">⏳ Time Periods</h2>
            <ul className="period-list">
              {GROUPS.map(({ period, events }, i) => (
                <li key={period.id}>
                  <button className={i === gi ? 'on' : undefined} onClick={() => choosePeriod(i)} aria-pressed={i === gi}>
                    <span className="swatch" style={{ background: COLORS[i] }} /><span>{period.name}<small>{events.length} events</small></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </aside>
        <div className="atlas-center">
          <AtlasMap events={group.events} selected={event.place} onPick={(id) => setEventId(group.events.find((e) => e.place === id).id)} />
          <section className="atlas-timeline" aria-label={`Timeline: ${group.period.name}`}>
            <div className="at-head">
              <button onClick={() => choosePeriod(Math.max(0, gi - 1))} disabled={gi === 0} aria-label="Earlier period">←</button>
              <h2>Timeline: {group.period.name} <small>({group.period.years.replace(/\s*\(.*\)/, '')})</small></h2>
              <button onClick={() => choosePeriod(Math.min(GROUPS.length - 1, gi + 1))} disabled={gi === GROUPS.length - 1} aria-label="Later period">→</button>
            </div>
            <ol className="at-strip" ref={strip}>
              {group.events.map((e, i) => (
                <li key={e.id}>
                  <button className={e.id === event.id ? 'on' : undefined} onClick={() => setEventId(e.id)} aria-pressed={e.id === event.id}>
                    <img src={dore(plateFor(e))} alt="" loading="lazy" />
                    <span className="at-n">{i + 1}. {ref(e)}</span>
                    <span className="at-t">{e.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <EventPanel event={event} period={group.period} onPick={pickEvent} />
      </div>
    </>
  );
}
