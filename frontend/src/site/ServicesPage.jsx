import React, { useState } from 'react';
import { PageTop } from './InfoPages';
import { AppButton } from './AppButton';
import { SITE, CRANE_TYPES, FAQ } from './siteConfig';
import { CRANE_DETAILS } from './servicesContent';
import mobileImg from '../assets/site/crane-mobile.jpg';
import towerImg from '../assets/site/crane-tower.jpg';
import crawlerImg from '../assets/site/crane-crawler.jpg';
import truckImg from '../assets/site/crane-truck.jpg';
import './services.css';

const PHOTOS = { mobile: mobileImg, tower: towerImg, crawler: crawlerImg, truck: truckImg };

const SPECS = [
  ['capacity', 'Capacity', 'fa-solid fa-weight-hanging'],
  ['reach', 'Reach', 'fa-solid fa-up-long'],
  ['terrain', 'Terrain', 'fa-solid fa-mountain-sun'],
  ['setup', 'Setup time', 'fa-solid fa-stopwatch'],
];

const enquiry = (name) => `https://wa.me/91${SITE.phone}?text=${encodeURIComponent(`Hello Cranezo, I want to enquire about a ${name}.`)}`;

const Enquire = ({ name, className }) => (
  <a className={className} href={enquiry(name)} target="_blank" rel="noopener noreferrer">
    <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Enquire Now
  </a>
);

const Specs = ({ crane }) => (
  <dl className="sv-specs">
    {SPECS.map(([key, label, icon]) => (
      <div key={key}>
        <i className={icon} aria-hidden="true" />
        <dt>{label}</dt>
        <dd>{crane[key]}</dd>
      </div>
    ))}
  </dl>
);

const Card = ({ crane, open }) => (
  <article className="sv-card cz-reveal">
    <a href={`/services/${crane.id}`} onClick={open(crane.id)} className="sv-card-img">
      <img src={PHOTOS[crane.photoKey]} alt={crane.name} loading="lazy" />
      <span>{crane.capacity}</span>
    </a>
    <div className="sv-card-body">
      <h3>{crane.name}</h3>
      <p>{crane.short}</p>
      <Specs crane={crane} />
      <div className="sv-card-actions">
        <a className="cz-btn cz-btn-outline-dark" href={`/services/${crane.id}`} onClick={open(crane.id)}>View Details</a>
        <Enquire name={crane.name} className="cz-btn cz-btn-primary" />
      </div>
    </div>
  </article>
);

const Faqs = ({ items }) => (
  <div className="sv-faqs">
    {items.map((f) => (
      <details key={f.q}>
        <summary>{f.q}</summary>
        <p>{f.a}</p>
      </details>
    ))}
  </div>
);

const Comparison = ({ open }) => (
  <div className="sv-table-wrap">
    <table className="sv-table">
      <thead>
        <tr><th>Crane</th><th>Capacity</th><th>Reach</th><th>Terrain</th><th>Setup time</th></tr>
      </thead>
      <tbody>
        {CRANE_TYPES.map((c) => (
          <tr key={c.id}>
            <th scope="row"><a href={`/services/${c.id}`} onClick={open(c.id)}>{c.name}</a></th>
            <td>{c.capacity}</td>
            <td>{c.reach}</td>
            <td>{c.terrain}</td>
            <td>{c.setup}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const HowPriced = () => (
  <>
    <p>Each owner sets an hourly rate and a minimum number of hours for their crane. Many owners give a discount when you book more hours, and you see the price for each choice before you book.</p>
    <ul className="sv-ticks">
      <li>Crane hire for the hours or days you choose</li>
      <li>A lower price for longer bookings, where the owner offers it</li>
      <li>A distance charge only when the site is far from the crane</li>
      <li>Owner charges and GST, where they apply, shown before you pay</li>
    </ul>
  </>
);

const Help = () => (
  <div className="sv-help cz-reveal">
    <div>
      <h3>Not sure which crane you need?</h3>
      <p>Tell us your load, height and site. We will help you choose.</p>
    </div>
    <div className="sv-help-actions">
      {SITE.phone && <a className="cz-btn cz-btn-light" href={`tel:+91${SITE.phone}`}><i className="fa-solid fa-phone" aria-hidden="true" /> Talk to an Expert</a>}
      <AppButton className="cz-btn cz-btn-primary">Download App</AppButton>
    </div>
  </div>
);

/** /services: every crane we offer */
const AllServices = ({ onNavigate, open }) => {
  const [search, setSearch] = useState('');
  const q = search.trim().toLowerCase();
  const list = CRANE_TYPES.filter((c) => !q || [c.name, c.short, c.text, ...c.idealFor].join(' ').toLowerCase().includes(q));
  return (
    <>
      <PageTop
        eyebrow="Our Services"
        title="Crane hire for every kind of lift"
        text="Seven crane types from verified owners, with an operator, clear prices and live tracking."
        crumb="Services"
        onNavigate={onNavigate}
      />
      <section className="cz-section">
        <div className="cz-container">
          <div className="sv-bar">
            <h2>All cranes</h2>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by crane or job" aria-label="Search cranes" />
          </div>
          {list.length === 0 && <p>No crane matches your search.</p>}
          <div className="sv-grid">
            {list.map((c) => <Card key={c.id} crane={c} open={open} />)}
          </div>
        </div>
      </section>
      <section className="cz-section cz-soft">
        <div className="cz-container">
          <h2 className="sv-h2">Compare cranes</h2>
          <Comparison open={open} />
          <Help />
        </div>
      </section>
      <section className="cz-section">
        <div className="cz-container sv-narrow">
          <h2 className="sv-h2">How crane hire is priced</h2>
          <HowPriced />
          <h2 className="sv-h2">Frequently asked questions</h2>
          <Faqs items={FAQ} />
        </div>
      </section>
    </>
  );
};

/** /services/<id>: one crane in detail */
const ServiceDetail = ({ crane, onNavigate, open }) => {
  const info = CRANE_DETAILS[crane.id];
  return (
    <>
      <PageTop eyebrow="Our Services" title={crane.name} text={crane.text} crumb={crane.name} onNavigate={onNavigate} />
      <section className="cz-section">
        <div className="cz-container sv-hero">
          <img src={PHOTOS[crane.photoKey]} alt={crane.name} />
          <div>
            <h2 className="sv-h2">Specifications</h2>
            <Specs crane={crane} />
            <p className="sv-tip"><i className="fa-solid fa-lightbulb" aria-hidden="true" /> {crane.tip}</p>
            <div className="sv-card-actions">
              <Enquire name={crane.name} className="cz-btn cz-btn-primary" />
              <a className="cz-btn cz-btn-outline-dark" href="/services" onClick={open('')}>All cranes</a>
            </div>
          </div>
        </div>
      </section>
      <section className="cz-section cz-soft">
        <div className="cz-container sv-narrow">
          <h2 className="sv-h2">About this crane</h2>
          {info.about.map((p) => <p key={p}>{p}</p>)}

          <h2 className="sv-h2">Where it is used</h2>
          <div className="sv-uses">
            {info.uses.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <h2 className="sv-h2">Benefits</h2>
          <ul className="sv-ticks">{info.benefits.map((b) => <li key={b}>{b}</li>)}</ul>

          <h2 className="sv-h2">Before you book</h2>
          <ul className="sv-ticks">{info.checklist.map((b) => <li key={b}>{b}</li>)}</ul>

          <h2 className="sv-h2">How crane hire is priced</h2>
          <HowPriced />

          <h2 className="sv-h2">Frequently asked questions</h2>
          <Faqs items={[...info.faq, ...FAQ.slice(1, 4)]} />
        </div>
      </section>
      <section className="cz-section">
        <div className="cz-container">
          <h2 className="sv-h2">Other cranes</h2>
          <div className="sv-grid">
            {CRANE_TYPES.filter((c) => c.id !== crane.id).slice(0, 3).map((c) => <Card key={c.id} crane={c} open={open} />)}
          </div>
          <Help />
        </div>
      </section>
    </>
  );
};

export const ServicesPage = ({ craneId, onNavigate }) => {
  const open = (id) => (e) => {
    e.preventDefault();
    onNavigate(id ? `/services/${id}` : '/services');
  };
  const crane = CRANE_TYPES.find((c) => c.id === craneId);
  return crane
    ? <ServiceDetail key={crane.id} crane={crane} onNavigate={onNavigate} open={open} />
    : <AllServices onNavigate={onNavigate} open={open} />;
};

export default ServicesPage;
