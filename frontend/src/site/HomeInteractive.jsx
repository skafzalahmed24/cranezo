import React, { useEffect, useRef, useState } from 'react';
import craneMobileImg from '../assets/site/crane-mobile.jpg';
import craneTowerImg from '../assets/site/crane-tower.jpg';
import craneCrawlerImg from '../assets/site/crane-crawler.jpg';
import craneTruckImg from '../assets/site/crane-truck.jpg';
import { CRANE_TYPES, STEPS } from './siteConfig';

const FLEET_PHOTOS = {
  mobile: craneMobileImg,
  tower: craneTowerImg,
  crawler: craneCrawlerImg,
  truck: craneTruckImg,
};

/** Animates a numeric target smoothly when it enters the viewport */
export const CountUp = ({ to, suffix = '' }) => {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || started.current) return undefined;
    if (!('IntersectionObserver' in window)) {
      const id = requestAnimationFrame(() => setVal(to));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting || started.current) return;
      started.current = true;
      const start = performance.now();
      const dur = 1050;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        setVal(Math.round(to * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.disconnect();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <strong ref={ref}>{val}{suffix}</strong>;
};

/** Photographic tabbed crane showcase with Font Awesome icons & bespoke crane photos */
export const CraneShowcase = ({ onBookCrane }) => {
  const [activeId, setActiveId] = useState(CRANE_TYPES[0].id);
  const [showAll, setShowAll] = useState(false);

  const visibleTabs = showAll ? CRANE_TYPES : CRANE_TYPES.slice(0, 4);
  const active = CRANE_TYPES.find((c) => c.id === activeId) || CRANE_TYPES[0];

  return (
    <div className="cz-svc-wrap">
      <div className="cz-svc-tabs cz-reveal" role="tablist" aria-label="Crane categories">
        {visibleTabs.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === activeId}
            className={`cz-svc-tab ${c.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(c.id)}
          >
            <i className={c.faIcon} aria-hidden="true" />
            <span>{c.name}</span>
          </button>
        ))}
        <button
          type="button"
          className={`cz-svc-tab cz-svc-all ${showAll ? 'active' : ''}`}
          onClick={() => setShowAll((v) => !v)}
        >
          <i className="fa-solid fa-layer-group" aria-hidden="true" />
          <span>{showAll ? 'Less Types' : 'All 7 Types'}</span>
          <i className={`fa-solid ${showAll ? 'fa-chevron-up' : 'fa-arrow-right'}`} aria-hidden="true" />
        </button>
      </div>

      <div className="cz-svc-card cz-reveal" key={active.id}>
        <div className="cz-svc-media">
          <img
            src={FLEET_PHOTOS[active.photoKey]}
            alt={`${active.name} working on a construction site`}
            loading="lazy"
          />
          <span className="cz-svc-pill">
            <i className="fa-solid fa-bolt" aria-hidden="true" /> {active.short}
          </span>
        </div>

        <div className="cz-svc-body">
          <h3>{active.name}</h3>
          <p className="cz-svc-desc">{active.text}</p>

          <div className="cz-svc-specs">
            <div className="cz-spec-box">
              <span className="cz-spec-ic"><i className="fa-solid fa-weight-hanging" aria-hidden="true" /></span>
              <div>
                <small>Capacity</small>
                <b>{active.capacity}</b>
              </div>
            </div>
            <div className="cz-spec-box">
              <span className="cz-spec-ic"><i className="fa-solid fa-arrows-up-down-left-right" aria-hidden="true" /></span>
              <div>
                <small>Max Reach</small>
                <b>{active.reach}</b>
              </div>
            </div>
            <div className="cz-spec-box">
              <span className="cz-spec-ic"><i className="fa-solid fa-mountain-sun" aria-hidden="true" /></span>
              <div>
                <small>Terrain</small>
                <b>{active.terrain}</b>
              </div>
            </div>
          </div>

          <div className="cz-svc-tags">
            {active.idealFor.map((tag) => (
              <span key={tag}>
                <i className="fa-solid fa-circle-check" aria-hidden="true" /> {tag}
              </span>
            ))}
          </div>

          <div className="cz-svc-actions">
            <button
              type="button"
              className="cz-btn cz-btn-primary"
              onClick={() => onBookCrane(active.name)}
            >
              Book Now <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
            <span className="cz-svc-tip">{active.tip}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Connected 4-step timeline with animated active highlight */
export const StepTimeline = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((s) => (s + 1) % STEPS.length), 3600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="cz-timeline-wrap cz-reveal">
      <div className="cz-timeline-track" aria-hidden="true">
        <div
          className="cz-timeline-fill"
          style={{ width: `${(active / (STEPS.length - 1)) * 100}%` }}
        />
      </div>

      <ol className="cz-timeline">
        {STEPS.map((s, i) => {
          const isNow = i === active;
          const isPast = i < active;
          return (
            <li key={s.title} className={`cz-tl-item ${isNow ? 'now' : ''} ${isPast ? 'past' : ''}`}>
              <button type="button" onClick={() => setActive(i)}>
                <span className="cz-tl-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="cz-tl-detail" key={active}>
        <i className={STEPS[active].icon} aria-hidden="true" />
        <span>
          <strong>Step {active + 1}:</strong> {STEPS[active].detail}
        </span>
      </div>
    </div>
  );
};
