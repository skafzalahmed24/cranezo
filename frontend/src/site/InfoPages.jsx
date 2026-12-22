import React, { useEffect, useState } from 'react';
import { API_BASE } from '../utils/api';
import { SITE, REGISTRATION_OPEN } from './siteConfig';
import { AppButton } from './AppButton';
import heroSunsetImg from '../assets/site/hero-sunset.jpg';
import craneMobileImg from '../assets/site/crane-mobile.jpg';
import craneTowerImg from '../assets/site/crane-tower.jpg';
import faqLiftImg from '../assets/site/faq-lift.jpg';

export const PageTop = ({ eyebrow, title, text, crumb, onNavigate }) => (
  <section className="cz-inner-hero">
    <div className="cz-inner-hero-bg" aria-hidden="true">
      <img src={heroSunsetImg} alt="" />
    </div>
    <div className="cz-inner-hero-scrim" aria-hidden="true" />
    <div className="cz-container cz-inner-hero-in">
      {crumb && (
        <nav className="cz-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }}>Home</a>
          <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          <span>{crumb}</span>
        </nav>
      )}
      <span className="cz-eyebrow-dash cz-eyebrow-dash-light">{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p className="cz-hero-sub">{text}</p>}
    </div>
  </section>
);

// ---------------------------------------------------------------------------- Get the app
/** Shown at /join while registration is closed: only the app download */
export const GetAppPage = ({ onNavigate }) => (
  <>
    <PageTop
      eyebrow="Get the App"
      title="Everything is in the Cranezo app"
      text="Download Cranezo to book cranes, receive jobs and track your work."
      crumb="Get the app"
      onNavigate={onNavigate}
    />
    <section className="cz-section">
      <div className="cz-container cz-center">
        <AppButton>Get on Google Play</AppButton>
      </div>
    </section>
  </>
);

// ---------------------------------------------------------------------------- About
export const AboutPage = ({ onNavigate }) => (
  <>
    <PageTop
      eyebrow="About Cranezo"
      title="Making it simple to book a verified crane you can trust"
      text="Cranezo connects site teams and builders with verified crane owners and operators—with clear upfront prices, live GPS tracking, and digital receipts."
      crumb="About"
      onNavigate={onNavigate}
    />

    <section className="cz-section">
      <div className="cz-container cz-about-split">
        <div className="cz-about-media">
          <img src={craneMobileImg} alt="Verified mobile crane working on a daytime construction site" loading="lazy" />
          <div className="cz-about-float-badge">
            <i className="fa-solid fa-shield-halved" aria-hidden="true" />
            <div>
              <b>100% Checked Fleet</b>
              <small>RC, Insurance &amp; HMV Licence Verified</small>
            </div>
          </div>
        </div>

        <div className="cz-about-copy">
          <span className="cz-eyebrow-dash cz-eyebrow-left">Why We Exist</span>
          <h2>Replacing endless broker calls with direct, transparent dispatch</h2>
          <p>
            Traditionally, hiring a crane means a chain of uncertain phone calls—who has one available, how far away is it, what will it actually cost, and when will it arrive?
          </p>
          <p>
            Cranezo puts the entire workflow in one place. You select the crane type, pin your site, and send one request that reaches verified owners nearby simultaneously. Pricing, live map tracking, OTP completion, and GST receipts stay clear from start to finish.
          </p>
          <div className="cz-about-kpis">
            <div>
              <b>7 Types</b>
              <small>10T to 1000T+ fleet range</small>
            </div>
            <div>
              <b>6 Languages</b>
              <small>English · हिन्दी · తెలుగు</small>
            </div>
            <div>
              <b>Live GPS</b>
              <small>Yard-to-site tracking</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="cz-section cz-soft">
      <div className="cz-container">
        <div className="cz-head cz-head-line">
          <span className="cz-eyebrow-dash">Ecosystem</span>
          <h2>One connected platform for every role on site</h2>
        </div>
        <div className="cz-grid cz-grid-3">
          {[
            [
              'fa-solid fa-helmet-safety',
              'Customers & Contractors',
              'Builders, factories, and site engineers book by the hour, day, or month with clear upfront pricing and live map tracking.',
              'Get the app',
              () => {
                onNavigate('/');
                setTimeout(() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' }), 90);
              },
            ],
            [
              'fa-solid fa-truck-pickup',
              'Crane Owners',
              'Fleet owners receive nearby customer requests directly, set their own rates, assign operators, and track earnings cleanly.',
              REGISTRATION_OPEN ? 'Register your fleet' : 'Download the app',
              () => (REGISTRATION_OPEN ? onNavigate('/join') : window.open(SITE.playStoreUrl, '_blank', 'noopener')),
            ],
            [
              'fa-solid fa-id-card-clip',
              'Certified Operators',
              'Operators receive job alerts, navigate directly to site pins, follow multilingual safety checks, and view transparent payouts.',
              REGISTRATION_OPEN ? 'Apply as operator' : 'Download the app',
              () => (REGISTRATION_OPEN ? onNavigate('/join') : window.open(SITE.playStoreUrl, '_blank', 'noopener')),
            ],
          ].map(([icon, title, text, cta, action]) => (
            <article key={title} className="cz-card cz-eco-card">
              <span className="cz-icon"><i className={icon} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <button type="button" className="cz-link cz-link-btn" onClick={action}>
                {cta} <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="cz-section">
      <div className="cz-container">
        <div className="cz-head cz-head-line">
          <span className="cz-eyebrow-dash">Our Standards</span>
          <h2>Four promises built into every booking</h2>
        </div>
        <div className="cz-grid cz-grid-4">
          {[
            ['fa-solid fa-shield-halved', 'Verified Trust', 'Every crane’s RC, insurance, and operator HMV licence is reviewed before taking jobs.'],
            ['fa-solid fa-indian-rupee-sign', 'Upfront Clarity', 'Hire rate, mobilization distance, and taxes are shown clearly before you confirm.'],
            ['fa-solid fa-bolt', 'Fast Matching', 'Requests broadcast to suitable nearby owners at once—the first to accept gets the job.'],
            ['fa-solid fa-key', 'OTP Closure', 'Jobs only close when your site team shares the 4-digit completion code with the operator.'],
          ].map(([icon, title, text]) => (
            <article key={title} className="cz-card">
              <span className="cz-icon cz-icon-blue"><i className={icon} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="cz-section cz-soft">
      <div className="cz-container cz-about-split cz-about-split-rev">
        <div className="cz-about-copy">
          <span className="cz-eyebrow-dash cz-eyebrow-left">Safety First</span>
          <h2>How we verify owners, cranes &amp; operators</h2>
          <ul className="cz-check-list">
            <li><i className="fa-solid fa-circle-check" aria-hidden="true" /><span><b>Fleet Papers Reviewed:</b> Registration Certificate (RC), fitness, and crane insurance checked before listing.</span></li>
            <li><i className="fa-solid fa-circle-check" aria-hidden="true" /><span><b>Operator Credentials:</b> Valid Heavy Motor Vehicle (HMV) driving licence and government ID verified by our team.</span></li>
            <li><i className="fa-solid fa-circle-check" aria-hidden="true" /><span><b>Multilingual Safety Checklists:</b> Operators read safety &amp; operating procedures in their own language.</span></li>
            <li><i className="fa-solid fa-circle-check" aria-hidden="true" /><span><b>Digital Audit Trail:</b> Every arrival, setup, completion OTP, and payment receipt is logged securely.</span></li>
          </ul>
        </div>
        <div className="cz-about-media">
          <img src={faqLiftImg} alt="Crane hoisting precast concrete beam safely" loading="lazy" />
        </div>
      </div>
    </section>

    <section className="cz-cta-band">
      <div className="cz-cta-band-bg" aria-hidden="true">
        <img src={craneTowerImg} alt="" loading="lazy" />
      </div>
      <div className="cz-cta-band-scrim" aria-hidden="true" />
      <div className="cz-container cz-cta-band-in">
        <div>
          <h2>Ready to <span className="cz-hero-amber">Lift Your Next Project?</span></h2>
          <p>Download the Cranezo app or write to our team for fleet onboarding.</p>
        </div>
        <div className="cz-actions">
          <AppButton>Get the App</AppButton>
          <a className="cz-btn cz-btn-outline-light" href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }}>
            Contact Us <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  </>
);

// ---------------------------------------------------------------------------- Contact
const TOPICS = ['Booking Help', 'Crane Owner Onboarding', 'Operator Registration', 'Payments & Receipts', 'General Enquiry'];

export const ContactPage = ({ onNavigate }) => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [copied, setCopied] = useState('');

  // there is no mail server behind this page: the message opens in the visitor's own email app
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Cranezo enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Topic: ${topic}\nName: ${form.name}\nPhone: ${form.phone || 'N/A'}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const copyText = (label, value) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(''), 2000);
    }).catch(() => {});
  };

  return (
    <>
      <PageTop
        eyebrow="Contact Support"
        title="We are here to help your site move"
        text="Questions about an active booking, fleet onboarding, or operator verification? Reach us directly by phone, WhatsApp, or email."
        crumb="Contact"
        onNavigate={onNavigate}
      />

      <section className="cz-section">
        <div className="cz-container cz-contact-grid">
          <div className="cz-contact-cards">
            {SITE.phone && (
              <div className="cz-card cz-contact-card">
                <span className="cz-icon"><i className="fa-solid fa-phone-volume" aria-hidden="true" /></span>
                <div>
                  <h3>Phone &amp; Dispatch Desk</h3>
                  <p>+91 {SITE.phone}</p>
                  <div className="cz-contact-links">
                    <a className="cz-link" href={`tel:+91${SITE.phone}`}>Call now <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
                    <a className="cz-link cz-link-wa" href={`https://wa.me/91${SITE.phone}`} target="_blank" rel="noopener noreferrer">
                      <i className="fa-brands fa-whatsapp" aria-hidden="true" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            {SITE.email && (
              <div className="cz-card cz-contact-card">
                <span className="cz-icon cz-icon-blue"><i className="fa-solid fa-envelope-open-text" aria-hidden="true" /></span>
                <div>
                  <h3>Email Support</h3>
                  <p>{SITE.email}</p>
                  <div className="cz-contact-links">
                    <a className="cz-link" href={`mailto:${SITE.email}`}>Open email <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
                    <button type="button" className="cz-copy-btn" onClick={() => copyText('email', SITE.email)}>
                      <i className="fa-regular fa-copy" aria-hidden="true" /> {copied === 'email' ? 'Copied!' : 'Copy email'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {SITE.address && (
              <div className="cz-card cz-contact-card">
                <span className="cz-icon"><i className="fa-solid fa-location-dot" aria-hidden="true" /></span>
                <div>
                  <h3>Registered Office</h3>
                  <p>{SITE.address}</p>
                </div>
              </div>
            )}

            <div className="cz-card cz-contact-card cz-contact-highlight">
              <span className="cz-icon cz-icon-blue"><i className="fa-solid fa-headset" aria-hidden="true" /></span>
              <div>
                <h3>Already booked in the app?</h3>
                <p>Open <b>Help &amp; Support</b> inside the Cranezo mobile app to link your booking ID—it reaches our dispatch team fastest.</p>
                {REGISTRATION_OPEN && (
                <div className="cz-contact-links">
                  <button type="button" className="cz-link cz-link-btn" onClick={() => onNavigate('/join')}>
                    Register Fleet / Operator <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </button>
                </div>
                )}
              </div>
            </div>
          </div>

          <form className="cz-form" onSubmit={onSubmit}>
            <div>
              <h2>Send us a message</h2>
              <p className="cz-muted cz-small">Choose a topic and fill out the details below.</p>
            </div>

            <div className="cz-topic-pills" role="group" aria-label="Enquiry topic">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={topic === t ? 'active' : ''}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="cz-form-row">
              <label>
                <span>Your name</span>
                <input required value={form.name} onChange={set('name')} placeholder="Full name" />
              </label>
              <label>
                <span>Phone number (optional)</span>
                <input inputMode="numeric" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" />
              </label>
            </div>

            <label>
              <span>Email address</span>
              <input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            </label>

            <label>
              <span>How can we help?</span>
              <textarea required rows={5} value={form.message} onChange={set('message')} placeholder="Share your crane requirement, city, or question..." />
            </label>

            <button type="submit" className="cz-btn cz-btn-primary cz-btn-lg">
              <i className="fa-solid fa-paper-plane" aria-hidden="true" /> Open in Email App
            </button>
            <p className="cz-muted cz-small">This prepares your message with your selected topic in your default email client.</p>
          </form>
        </div>
      </section>
    </>
  );
};

// ---------------------------------------------------------------------------- Privacy and Terms (written in the admin panel)
export const LegalPage = ({ type, onNavigate }) => {
  const [page, setPage] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    const reset = requestAnimationFrame(() => {
      if (!alive) return;
      setPage(null);
      setError('');
    });
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/content/legal`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type }),
        });
        const json = await res.json();
        if (!res.ok || json.status !== 1) throw new Error(json.message || 'Could not load this page.');
        if (alive) setPage(json.data);
      } catch (err) {
        if (alive) setError(err.message);
      }
    })();
    return () => { alive = false; cancelAnimationFrame(reset); };
  }, [type]);

  const fallback = type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions';
  return (
    <>
      <PageTop
        eyebrow="Legal Documentation"
        title={page ? page.title : fallback}
        text={page && page.intro}
        crumb={fallback}
        onNavigate={onNavigate}
      />

      <section className="cz-section">
        <div className="cz-container cz-legal-layout">
          {!page && !error && (
            <div className="cz-legal-state">
              <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" />
              <span>Loading document…</span>
            </div>
          )}
          {error && (
            <div className="cz-legal-state cz-legal-error">
              <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {page && (
            <>
              <aside className="cz-legal-toc" aria-label="Document sections">
                <div className="cz-card">
                  <h4>Contents</h4>
                  {page.last_updated && (
                    <p className="cz-muted cz-small">
                      Updated {new Date(page.last_updated).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                  )}
                  <ul>
                    {page.sections.map((s) => (
                      <li key={s.number}>
                        <a href={`#sec-${s.number}`}>{s.number}. {s.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              <div className="cz-prose cz-legal-body">
                {page.sections.map((s) => (
                  <article key={s.number} id={`sec-${s.number}`} className="cz-legal-sec">
                    <h2>{s.number}. {s.title}</h2>
                    {s.subtitle && <h3>{s.subtitle}</h3>}
                    <p style={{ whiteSpace: 'pre-line' }}>{s.body}</p>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};

// ---------------------------------------------------------------------------- Delete account (Play Store "account deletion" URL)
export const DeleteAccountPage = ({ onNavigate }) => {
  const [mobile, setMobile] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const digits = mobile.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!/^\d{10}$/.test(digits)) { setError('Enter your 10 digit registered mobile number.'); return; }
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/api/public/deletion`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mobile_number: digits }) });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload || payload.status !== 1) throw new Error((payload && payload.message) || 'Could not send your request. Please try again.');
      setDone(payload.message);
      setMobile('');
    } catch (err) {
      setError(err.message || 'Could not send your request. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageTop
        eyebrow="Data & Privacy Control"
        title="Delete your Cranezo account"
        text="You can request permanent deletion of your Cranezo account and personal data at any time."
        crumb="Delete Account"
        onNavigate={onNavigate}
      />

      <section className="cz-section">
        <div className="cz-container">
          <div className="cz-grid cz-grid-3 cz-del-steps">
            <article className="cz-card">
              <span className="cz-icon"><i className="fa-solid fa-mobile-screen-button" aria-hidden="true" /></span>
              <h3>1. Submit Request</h3>
              <p>Raise a &ldquo;Delete my account&rdquo; support ticket inside the Cranezo app, or submit the form below.</p>
            </article>
            <article className="cz-card">
              <span className="cz-icon cz-icon-blue"><i className="fa-solid fa-key" aria-hidden="true" /></span>
              <h3>2. OTP Verification</h3>
              <p>Our support team confirms the deletion request using a one-time code sent to your registered mobile number.</p>
            </article>
            <article className="cz-card">
              <span className="cz-icon"><i className="fa-solid fa-check-double" aria-hidden="true" /></span>
              <h3>3. Deleted Within 30 Days</h3>
              <p>Personal profile, uploaded documents, crane listings, and notification tokens are permanently removed.</p>
            </article>
          </div>

          <div className="cz-grid cz-grid-2 cz-del-details">
            <article className="cz-card">
              <h3><i className="fa-solid fa-trash-can" aria-hidden="true" /> What is deleted</h3>
              <p>Your profile (name, mobile number, email, photo, address), uploaded documents (licence, ID, business papers), crane listings and photos, saved devices, push-notification tokens, and support messages.</p>
            </article>
            <article className="cz-card">
              <h3><i className="fa-solid fa-file-shield" aria-hidden="true" /> What we may retain</h3>
              <p>Booking, payment, invoice, and settlement records are retained as required by Indian tax and accounting law (without personal profile details where possible). Open safety complaints or disputes are retained until resolved.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cz-section cz-soft">
        <div className="cz-container cz-narrow">
          <form className="cz-form" onSubmit={onSubmit}>
            <div>
              <h2>Request account deletion</h2>
              <p className="cz-muted cz-small">Finish or cancel any active booking and settle pending balances before submitting. Deletion cannot be undone.</p>
            </div>
            <label><span>Registered mobile number</span><input required inputMode="numeric" maxLength={14} value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="10-digit mobile number" /></label>
            {error && <p role="alert" style={{ color: '#b42318', fontWeight: 600, margin: 0 }}>{error}</p>}
            <button type="submit" className="cz-btn cz-btn-primary cz-btn-lg" disabled={busy}>
              <i className="fa-solid fa-paper-plane" aria-hidden="true" /> {busy ? 'Sending...' : 'Send Deletion Request'}
            </button>
          </form>
        </div>
      </section>
      {done && (
        <div role="dialog" aria-modal="true" onClick={() => setDone('')} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: '#fff', borderRadius: 16, padding: '28px 24px', maxWidth: 420, width: '100%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,.25)' }}>
            <div style={{ fontSize: 44, color: '#16a34a' }}><i className="fa-solid fa-circle-check" aria-hidden="true" /></div>
            <h3 style={{ margin: '8px 0' }}>Request submitted</h3>
            <p style={{ margin: '0 0 18px', color: '#444' }}>{done}</p>
            <button type="button" className="cz-btn cz-btn-primary" onClick={() => setDone('')}>OK</button>
          </div>
        </div>
      )}
    </>
  );
};
