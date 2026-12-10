import React, { useEffect, useRef, useState } from 'react';
import { CRANE_TYPES } from './siteConfig';
import { AppButton } from './AppButton';
import './pickers.css';

/** yyyy-mm-dd in the visitor's own time zone */
export const toIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromIso = (iso) => new Date(`${iso}T00:00`);
const nice = (iso, options) => fromIso(iso).toLocaleDateString('en-IN', options || { day: 'numeric', month: 'short', year: 'numeric' });

/** A search-bar field that opens a panel below it; clicking elsewhere or pressing Escape closes it */
function Field({ icon, label, value, empty, panelClass, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div className={`cz-sp-field cz-pick ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className="cz-pick-btn" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <i className={`${icon} cz-sp-ic`} aria-hidden="true" />
        <span className="cz-pick-text">
          <span>{label}</span>
          <b className={empty ? 'empty' : ''}>{value}</b>
        </span>
        <i className="fa-solid fa-chevron-down cz-pick-caret" aria-hidden="true" />
      </button>
      {open && <div className={`cz-pop ${panelClass}`} role="dialog" aria-label={label}>{children(() => setOpen(false))}</div>}
    </div>
  );
}

export const CraneSelect = ({ value, onChange }) => (
  <Field icon="fa-solid fa-truck-pickup" label="Crane Type" value={value} panelClass="cz-pop-cranes">
    {(close) => CRANE_TYPES.map((c) => (
      <button
        key={c.id}
        type="button"
        className={`cz-opt ${c.name === value ? 'on' : ''}`}
        aria-pressed={c.name === value}
        onClick={() => { onChange(c.name); close(); }}
      >
        <span><b>{c.name}</b><small>{c.capacity} · {c.terrain}</small></span>
        <i className="fa-solid fa-circle-check" aria-hidden="true" />
      </button>
    ))}
  </Field>
);

const Calendar = ({ value, onPick }) => {
  const today = toIso(new Date());
  const [month, setMonth] = useState(() => { const d = value ? fromIso(value) : new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const year = month.getFullYear();
  const m = month.getMonth();
  const lead = (month.getDay() + 6) % 7; // the week starts on Monday
  const days = new Date(year, m + 1, 0).getDate();
  const atStart = toIso(month) <= today;
  const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return toIso(d); };

  return (
    <>
      <div className="cz-cal-quick">
        {[['Today', 0], ['Tomorrow', 1], ['In a week', 7]].map(([label, n]) => (
          <button key={label} type="button" onClick={() => onPick(inDays(n))}>{label}</button>
        ))}
      </div>
      <div className="cz-cal-head">
        <button type="button" disabled={atStart} onClick={() => setMonth(new Date(year, m - 1, 1))} aria-label="Previous month"><i className="fa-solid fa-chevron-left" aria-hidden="true" /></button>
        <b>{month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b>
        <button type="button" onClick={() => setMonth(new Date(year, m + 1, 1))} aria-label="Next month"><i className="fa-solid fa-chevron-right" aria-hidden="true" /></button>
      </div>
      <div className="cz-cal-grid" key={`${year}-${m}`}>
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <span key={d}>{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <i key={`gap-${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const iso = toIso(new Date(year, m, i + 1));
          return (
            <button
              key={iso}
              type="button"
              disabled={iso < today}
              className={`${iso === value ? 'on' : ''} ${iso === today ? 'today' : ''}`}
              aria-label={nice(iso)}
              aria-pressed={iso === value}
              onClick={() => onPick(iso)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </>
  );
};

export const DateSelect = ({ value, onChange }) => (
  <Field
    icon="fa-regular fa-calendar"
    label="Date"
    value={value ? nice(value, { weekday: 'short', day: 'numeric', month: 'short' }) : 'Pick a date'}
    empty={!value}
    panelClass="cz-pop-cal"
  >
    {(close) => <Calendar value={value} onPick={(iso) => { onChange(iso); close(); }} />}
  </Field>
);

/** What the visitor searched for, with the way to continue: the app */
export const SearchResult = ({ result, onClose }) => {
  const crane = CRANE_TYPES.find((c) => c.name === result.craneType) || CRANE_TYPES[0];
  return (
    <div className="cz-found" role="status">
      <div className="cz-found-text">
        <b>{crane.name}</b>
        <div className="cz-found-chips">
          <span><i className="fa-solid fa-location-dot" aria-hidden="true" />{result.location}</span>
          <span><i className="fa-regular fa-calendar" aria-hidden="true" />{nice(result.date)}</span>
          <span><i className="fa-solid fa-weight-hanging" aria-hidden="true" />{crane.capacity}</span>
          {result.note && <span><i className="fa-regular fa-clock" aria-hidden="true" />{result.note}</span>}
        </div>
        <small>See nearby owners and live estimates in the Cranezo app.</small>
      </div>
      <AppButton>Get the App</AppButton>
      <button type="button" className="cz-found-x" onClick={onClose} aria-label="Close"><i className="fa-solid fa-xmark" aria-hidden="true" /></button>
    </div>
  );
};
