import { useState } from 'react';
import { HOURS, hourById, currentHour } from './lib/prayers.js';
import Library from './Library.jsx';

const hhmm = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

/** Pray now (the hour of prayer it is, with its verse and prayers) and the Prayer Library. */
export default function Prayers({ route = {} }) {
  const [hourId, setHourId] = useState(() => (route.kind === 'hour' && hourById(route.id) ? route.id : currentHour(hhmm(new Date())).id));
  const hour = hourById(hourId);
  const inLibrary = route.kind === 'library' || route.kind === 'prayer';

  return (
    <>
      {inLibrary && <Library route={route} />}
      <section className="card" aria-labelledby="hour">
        <h2 id="hour">Pray now</h2>
        <div className="hours" role="tablist" aria-label="Hours of prayer">
          {HOURS.map((h) => (
            <button key={h.id} role="tab" aria-selected={h.id === hourId} className={h.id === hourId ? 'chip on' : 'chip'} onClick={() => setHourId(h.id)}>
              {h.name} <span className="muted">{h.time}</span>
            </button>
          ))}
        </div>
        <blockquote>{hour.verse.text} <cite>{hour.verse.ref}</cite></blockquote>
        {hour.prayers.map((p) => (
          <div key={p.title} className="prayer">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </section>

      {!inLibrary && <Library route={route} />}
    </>
  );
}
