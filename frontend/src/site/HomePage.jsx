import React, { useEffect, useState } from 'react';
import heroSunsetImg from '../assets/site/hero-sunset.jpg';
import craneMobileImg from '../assets/site/crane-mobile.jpg';
import craneTowerImg from '../assets/site/crane-tower.jpg';
import benefitsTeamImg from '../assets/site/benefits-team.jpg';
import faqLiftImg from '../assets/site/faq-lift.jpg';
import appPhoneImg from '../assets/app-phone.webp';
import operatorImg from '../assets/operator_avatar.jpg';
import { CountUp, CraneShowcase, StepTimeline } from './HomeInteractive';
import { SITE, CRANE_TYPES, PRICING_TIERS, FAQ } from './siteConfig';

const TODAY = new Date().toISOString().slice(0, 10);

const ROLE_CARDS = [
  {
    id: 'customers',
    label: 'Customers',
    faIcon: 'fa-solid fa-user-check',
    title: 'For Customers',
    subtitle: 'Book verified cranes easily and get your lift done on time.',
    image: benefitsTeamImg,
    imageAlt: 'Site engineers in safety vests and hard hats overseeing construction crane work',
    points: [
      'Quick booking across 7 specialized crane categories',
      'Live GPS tracking from owner yard to your site',
      'Upfront estimate & safe online payment via UPI or card',
      'OTP job completion & instant digital receipts',
    ],
    ctaLabel: 'Get the App',
    ctaTarget: 'download',
  },
  {
    id: 'owners',
    label: 'Crane Owners',
    faIcon: 'fa-solid fa-truck-pickup',
    title: 'For Crane Owners',
    subtitle: 'First month free—receive nearby job requests and manage your fleet.',
    image: craneTowerImg,
    imageAlt: 'Tower and mobile cranes on a high-rise construction project',
    points: [
      'Instant job alerts from verified sites near your yard',
      'Set your own hourly, daily, or monthly rates',
      'Assign verified operators & track live job status',
      'Clear earnings, advances & settlement ledger',
    ],
    ctaLabel: 'Register Your Fleet',
    ctaPath: '/join',
    secondaryLabel: 'Owner Portal',
    secondaryPath: '/owner',
  },
  {
    id: 'operators',
    label: 'Operators',
    faIcon: 'fa-solid fa-helmet-safety',
    title: 'For Operators',
    subtitle: 'Receive dispatched jobs, navigate to sites, and track every payout.',
    image: operatorImg,
    imageAlt: 'Verified crane operator smiling inside a crane cab wearing safety gear',
    points: [
      'Get direct job assignments from your fleet owner',
      'Turn-by-turn site navigation & step-by-step check-in',
      'Keep HMV licence, safety checklists & ID verified',
      'Multilingual app in English, Hindi & Telugu',
    ],
    ctaLabel: 'Apply as Operator',
    ctaPath: '/join',
  },
];

export const HomePage = ({ onNavigate }) => {
  const [location, setLocation] = useState('');
  const [craneType, setCraneType] = useState(CRANE_TYPES[0].name);
  const [date, setDate] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [roleTab, setRoleTab] = useState('customers');
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const els = document.querySelectorAll('.cz-reveal');
    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
      );
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add('in'));
    }

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (io) io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleFind = (e) => {
    e.preventDefault();
    setSearchResult({
      location: location.trim() || 'Your site area',
      craneType,
      date: date || TODAY,
    });
  };

  const handleBookFromSection = (name, note) => {
    setCraneType(name);
    setSearchResult({
      location: location.trim() || 'Your site area',
      craneType: name,
      date: date || TODAY,
      note,
    });
    document.getElementById('hero-finder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeRole = ROLE_CARDS.find((r) => r.id === roleTab) || ROLE_CARDS[0];

  return (
    <>
      {/* Top animated reading progress */}
      <div className="cz-scroll-track" aria-hidden="true">
        <div className="cz-scroll-fill" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* ------------------------------------------------------------------ photographic hero */}
      <section className="cz-photo-hero" id="hero-finder">
        <div className="cz-photo-hero-bg" aria-hidden="true">
          <img src={heroSunsetImg} alt="" />
        </div>
        <div className="cz-photo-hero-scrim" aria-hidden="true" />

        <div className="cz-container cz-photo-hero-in">
          <div className="cz-hero-copy">
            <h1 className="cz-anim-stagger-1">
              Book the right <br />
              crane, <span className="cz-hero-amber">on time.</span>
            </h1>
            <p className="cz-hero-sub cz-anim-stagger-2">
              Fast. Reliable. Verified Operators.
            </p>

            {/* Floating white pill search bar */}
            <form className="cz-search-pill cz-anim-stagger-3" onSubmit={handleFind} aria-label="Find a crane">
              <label className="cz-sp-field">
                <i className="fa-solid fa-location-dot cz-sp-ic" aria-hidden="true" />
                <div>
                  <span>Location</span>
                  <input
                    type="text"
                    placeholder="Select Location"
                    value={location}
                    onChange={(e) => { setLocation(e.target.value); setSearchResult(null); }}
                  />
                </div>
              </label>

              <span className="cz-sp-sep" aria-hidden="true" />

              <label className="cz-sp-field">
                <i className="fa-solid fa-truck-pickup cz-sp-ic" aria-hidden="true" />
                <div>
                  <span>Crane Type</span>
                  <select
                    value={craneType}
                    onChange={(e) => { setCraneType(e.target.value); setSearchResult(null); }}
                  >
                    {CRANE_TYPES.map((c) => <option key={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </label>

              <span className="cz-sp-sep" aria-hidden="true" />

              <label className="cz-sp-field">
                <i className="fa-regular fa-calendar cz-sp-ic" aria-hidden="true" />
                <div>
                  <span>Date</span>
                  <input
                    type="date"
                    min={TODAY}
                    value={date}
                    onChange={(e) => { setDate(e.target.value); setSearchResult(null); }}
                  />
                </div>
              </label>

              <button type="submit" className="cz-btn cz-btn-primary cz-sp-submit">
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true" /> Find a Crane
              </button>
            </form>

            {searchResult && (
              <div className="cz-hero-result" role="status">
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                <div>
                  <b>{searchResult.craneType}</b> · {searchResult.location} ·{' '}
                  {new Date(`${searchResult.date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  {searchResult.note ? ` (${searchResult.note})` : ''}. Open the Cranezo app to view nearby owners &amp; live estimates.
                </div>
                <button type="button" className="cz-hero-res-btn" onClick={() => scrollTo('download')}>
                  Get App <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Overlapping dark navy floating stats bar */}
      <section className="cz-float-stats" aria-label="Platform overview">
        <div className="cz-container">
          <div className="cz-stats-card cz-anim-stagger-4">
            <div className="cz-stat-item">
              <span className="cz-stat-ic"><i className="fa-solid fa-truck-pickup" aria-hidden="true" /></span>
              <div>
                <CountUp to={7} />
                <small>Crane Categories</small>
              </div>
            </div>
            <div className="cz-stat-item">
              <span className="cz-stat-ic"><i className="fa-solid fa-shield-halved" aria-hidden="true" /></span>
              <div>
                <CountUp to={100} suffix="%" />
                <small>Verified Operators</small>
              </div>
            </div>
            <div className="cz-stat-item">
              <span className="cz-stat-ic"><i className="fa-solid fa-language" aria-hidden="true" /></span>
              <div>
                <CountUp to={3} />
                <small>EN · HI · TE Languages</small>
              </div>
            </div>
            <div className="cz-stat-item">
              <span className="cz-stat-ic"><i className="fa-solid fa-location-crosshairs" aria-hidden="true" /></span>
              <div>
                <strong>Live GPS</strong>
                <small>Real-Time Tracking</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ services / crane types */}
      <section className="cz-section cz-section-services" id="cranes">
        <div className="cz-container">
          <div className="cz-head cz-head-line cz-reveal">
            <span className="cz-eyebrow-dash">Our Services</span>
            <h2>A crane for every kind of job</h2>
          </div>

          <CraneShowcase onBookCrane={(name) => handleBookFromSection(name)} />
        </div>
      </section>

      {/* ------------------------------------------------------------------ how it works */}
      <section className="cz-section cz-soft" id="how">
        <div className="cz-container">
          <div className="cz-head cz-head-line cz-reveal">
            <span className="cz-eyebrow-dash">How It Works</span>
            <h2>From request to finished job in four clear steps</h2>
          </div>

          <StepTimeline />
        </div>
      </section>

      {/* ------------------------------------------------------------------ pricing */}
      <section className="cz-section cz-pricing-bg" id="why">
        <div className="cz-pricing-backdrop" aria-hidden="true">
          <img src={craneMobileImg} alt="" loading="lazy" />
        </div>
        <div className="cz-container cz-pricing-inner">
          <div className="cz-head cz-head-line cz-reveal">
            <span className="cz-eyebrow-dash">Pricing</span>
            <h2>Transparent &amp; Fair Pricing</h2>
            <p>No hidden charges. Owners set clear rates upfront and you see the full breakdown before booking.</p>
          </div>

          <div className="cz-tier-grid">
            {PRICING_TIERS.map((tier, idx) => (
              <article
                key={tier.id}
                className={`cz-tier-card cz-reveal ${tier.popular ? 'popular' : ''}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {tier.popular && <span className="cz-tier-badge">Most Popular</span>}
                <h3>{tier.name}</h3>
                <div className="cz-tier-price">
                  <strong>{tier.rate}</strong>
                  <span>{tier.unit}</span>
                </div>
                <p className="cz-tier-desc">{tier.desc}</p>
                <ul>
                  {tier.points.map((pt) => (
                    <li key={pt}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`cz-btn ${tier.popular ? 'cz-btn-primary' : 'cz-btn-outline-dark'}`}
                  onClick={() => handleBookFromSection(craneType, tier.durationValue)}
                >
                  {tier.cta} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ benefits for everyone */}
      <section className="cz-section cz-soft" id="partners">
        <div className="cz-container">
          <div className="cz-head cz-reveal">
            <h2>Benefits for Everyone</h2>
          </div>

          <div className="cz-role-tabs cz-reveal" role="tablist" aria-label="Select role">
            {ROLE_CARDS.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={roleTab === role.id}
                className={`cz-role-tab ${roleTab === role.id ? 'active' : ''}`}
                onClick={() => setRoleTab(role.id)}
              >
                <i className={role.faIcon} aria-hidden="true" />
                <span>{role.label}</span>
              </button>
            ))}
          </div>

          <div className="cz-benefit-card cz-reveal" key={activeRole.id}>
            <div className="cz-benefit-copy">
              <h3>{activeRole.title}</h3>
              <p>{activeRole.subtitle}</p>
              <ul>
                {activeRole.points.map((pt) => (
                  <li key={pt}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="cz-benefit-actions">
                {activeRole.ctaPath ? (
                  <a
                    className="cz-btn cz-btn-primary"
                    href={activeRole.ctaPath}
                    onClick={(e) => { e.preventDefault(); onNavigate(activeRole.ctaPath); }}
                  >
                    {activeRole.ctaLabel} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="cz-btn cz-btn-primary"
                    onClick={() => scrollTo(activeRole.ctaTarget)}
                  >
                    {activeRole.ctaLabel} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </button>
                )}

                {activeRole.secondaryPath && (
                  <a
                    className="cz-btn cz-btn-outline-dark"
                    href={activeRole.secondaryPath}
                    onClick={(e) => { e.preventDefault(); onNavigate(activeRole.secondaryPath); }}
                  >
                    {activeRole.secondaryLabel}
                  </a>
                )}
              </div>
            </div>

            <div className="cz-benefit-media">
              <img src={activeRole.image} alt={activeRole.imageAlt} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ dark app showcase */}
      <section className="cz-app-band" id="download">
        <div className="cz-app-band-bg" aria-hidden="true">
          <img src={heroSunsetImg} alt="" loading="lazy" />
        </div>
        <div className="cz-app-band-scrim" aria-hidden="true" />

        <div className="cz-container cz-app-band-grid">
          <div className="cz-app-copy cz-reveal">
            <span className="cz-eyebrow-dash cz-eyebrow-dash-light">On the Go</span>
            <h2>Book Anytime, <br />Anywhere</h2>
            <p>
              Our mobile app makes crane booking faster and clearer—from live GPS tracking to digital receipts in English, Hindi, or Telugu.
            </p>
            <div className="cz-app-btns">
              <a
                className="cz-btn cz-btn-primary"
                href={SITE.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-google-play" aria-hidden="true" /> Get on Google Play <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
              <a
                className="cz-link-light"
                href="/join"
                onClick={(e) => { e.preventDefault(); onNavigate('/join'); }}
              >
                Partner Registration <i className="fa-solid fa-circle-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="cz-app-phone-col cz-reveal" style={{ transitionDelay: '90ms' }}>
            <img
              src={appPhoneImg}
              alt="Cranezo mobile app preview showing crane specifications and live tracking"
              className="cz-app-phone-img"
              loading="lazy"
            />
          </div>

          <div className="cz-app-feats cz-reveal" style={{ transitionDelay: '160ms' }}>
            {[
              ['fa-solid fa-bolt', 'Instant Booking', 'Request nearby verified cranes in seconds'],
              ['fa-solid fa-location-crosshairs', 'Live Tracking', 'Follow your crane street-by-street on the map'],
              ['fa-solid fa-key', 'OTP Job Closure', 'Confirm completion safely with a 4-digit code'],
              ['fa-solid fa-credit-card', 'Easy Payments', 'Pay via UPI, card or net banking with receipts'],
            ].map(([icon, title, desc]) => (
              <div key={title} className="cz-app-feat-pill">
                <span className="cz-app-feat-ic"><i className={icon} aria-hidden="true" /></span>
                <div>
                  <b>{title}</b>
                  <small>{desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ split faq */}
      <section className="cz-section" id="faq">
        <div className="cz-container cz-faq-split">
          <div className="cz-faq-media cz-reveal">
            <img src={faqLiftImg} alt="Crane lifting heavy precast concrete beam safely on site" loading="lazy" />
            <div className="cz-faq-media-badge">
              <i className="fa-solid fa-headset" aria-hidden="true" />
              <span>Support in EN · HI · TE</span>
            </div>
          </div>

          <div className="cz-faq-content cz-reveal" style={{ transitionDelay: '80ms' }}>
            <div className="cz-head cz-head-left cz-head-line">
              <span className="cz-eyebrow-dash">FAQ</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="cz-faq">
              {FAQ.map((item, i) => {
                const isOpen = faqOpen === i;
                return (
                  <div key={item.q} className={`cz-faq-item ${isOpen ? 'open' : ''}`}>
                    <button type="button" onClick={() => setFaqOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                      <span>{item.q}</span>
                      <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-plus'}`} aria-hidden="true" />
                    </button>
                    <div className="cz-faq-panel">
                      <div>
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cz-faq-foot">
              <span>Need help with a booking?</span>
              {SITE.phone && (
                <a className="cz-link" href={`tel:+91${SITE.phone}`}>
                  <i className="fa-solid fa-phone" aria-hidden="true" /> Call +91 {SITE.phone}
                </a>
              )}
              <a className="cz-link" href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }}>
                Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ pre-footer CTA */}
      <section className="cz-cta-band">
        <div className="cz-cta-band-bg" aria-hidden="true">
          <img src={craneTowerImg} alt="" loading="lazy" />
        </div>
        <div className="cz-cta-band-scrim" aria-hidden="true" />
        <div className="cz-container cz-cta-band-in cz-reveal">
          <div>
            <h2>
              Ready to <span className="cz-hero-amber">Lift Your Next Project?</span>
            </h2>
            <p>Book a verified crane today and track it live to your site.</p>
          </div>
          <button type="button" className="cz-btn cz-btn-primary" onClick={() => scrollTo('hero-finder')}>
            Get Started <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
};

export default HomePage;
