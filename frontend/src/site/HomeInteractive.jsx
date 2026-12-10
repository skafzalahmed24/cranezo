import React, { useEffect, useRef, useState } from 'react';
import craneMobileImg from '../assets/site/crane-mobile.jpg';
import craneTowerImg from '../assets/site/crane-tower.jpg';
import craneCrawlerImg from '../assets/site/crane-crawler.jpg';
import craneTruckImg from '../assets/site/crane-truck.jpg';
import faqLiftImg from '../assets/site/faq-lift.jpg';
import { CRANE_TYPES, STEPS } from './siteConfig';

const FLEET_PHOTOS = {
  mobile: craneMobileImg,
  tower: craneTowerImg,
  crawler: craneCrawlerImg,
  truck: craneTruckImg,
  lift: faqLiftImg,
};

// the All Terrain crane has its own photo here, so it does not repeat the Mobile Crane's
const photoFor = (c) => FLEET_PHOTOS[c.id === 'all-terrain' ? 'lift' : c.photoKey];

const SHOW_FOR_MS = 6000;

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

/** All crane types listed beside a large photo. It moves on by itself until the visitor picks one. */
export const CraneShowcase = ({ onBookCrane }) => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  const listRef = useRef(null);
  const active = CRANE_TYPES[index];
  const auto = inView && !picked && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // on narrow screens the list is a sideways strip: keep the shown crane visible in it
  useEffect(() => {
    const list = listRef.current;
    const item = list.children[index];
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2, behavior: 'smooth' });
  }, [index]);

  const pick = (i) => {
    setIndex((i + CRANE_TYPES.length) % CRANE_TYPES.length);
    setPicked(true);
  };

  return (
    <div
      ref={ref}
      className={`cz-show cz-reveal ${held ? 'held' : ''}`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
    >
      <div className="cz-show-list" ref={listRef} role="tablist" aria-label="Crane categories">
        {CRANE_TYPES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`cz-show-item ${i === index ? 'active' : ''}`}
            onClick={() => pick(i)}
          >
            <span className="cz-show-name">
              <b>{c.name}</b>
              <small>{c.capacity}</small>
            </span>
            <i className="fa-solid fa-arrow-right cz-show-go" aria-hidden="true" />
            {/* the bar fills while this crane is shown, then the next one takes over */}
            {i === index && auto && (
              <span
                className="cz-show-bar"
                style={{ animationDuration: `${SHOW_FOR_MS}ms` }}
                onAnimationEnd={() => setIndex((n) => (n + 1) % CRANE_TYPES.length)}
              />
            )}
          </button>
        ))}
      </div>

      <div className="cz-show-stage" role="tabpanel">
        {CRANE_TYPES.map((c, i) => (
          <img
            key={c.id}
            src={photoFor(c)}
            className={i === index ? 'on' : ''}
            alt={i === index ? `${c.name} working on a construction site` : ''}
            loading="lazy"
          />
        ))}

        <div className="cz-show-top">
          <span className="cz-show-pill"><i className="fa-solid fa-bolt" aria-hidden="true" /> {active.short}</span>
          <div className="cz-show-arrows">
            <button type="button" onClick={() => pick(index - 1)} aria-label="Previous crane"><i className="fa-solid fa-arrow-left" aria-hidden="true" /></button>
            <button type="button" onClick={() => pick(index + 1)} aria-label="Next crane"><i className="fa-solid fa-arrow-right" aria-hidden="true" /></button>
          </div>
        </div>

        <div className="cz-show-info" key={active.id}>
          <h3>{active.name}</h3>
          <p>{active.text}</p>

          <dl className="cz-show-specs">
            <div><dt>Capacity</dt><dd>{active.capacity}</dd></div>
            <div><dt>Max reach</dt><dd>{active.reach}</dd></div>
            <div><dt>Terrain</dt><dd>{active.terrain}</dd></div>
          </dl>

          <div className="cz-show-foot">
            <div className="cz-show-tags">
              {active.idealFor.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <button type="button" className="cz-btn cz-btn-primary" onClick={() => onBookCrane(active.name)}>
              Book this crane <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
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
