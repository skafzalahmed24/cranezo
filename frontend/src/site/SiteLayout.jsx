import React, { useEffect, useRef, useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Menu, X, Mail, Phone, MapPin, Share2, MessageCircle, Globe } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { SITE, CRANE_TYPES, REGISTRATION_OPEN, OWNER_PORTAL_LINKS } from './siteConfig';
import './pickers.css';
import { useMotion } from './motion';
import { AppButton } from './AppButton';
import LanguageSwitch from './LanguageSwitch';
import { useTranslatedPage } from './i18n/language';
import './site.css';
import './motion.css';

const CURRENT_YEAR = new Date().getFullYear();

const SERVICE_MENU = [
  { label: 'All Services', text: 'Every crane in detail', icon: 'fa-solid fa-table-cells-large', to: '/services' },
  { label: 'Crane Types & Specs', text: 'Capacity, reach and terrain', icon: 'fa-solid fa-truck-pickup', section: 'cranes' },
  { label: 'How It Works', text: 'Request to receipt in 4 steps', icon: 'fa-solid fa-route', section: 'how' },
  { label: 'Pricing', text: 'Hourly, daily and monthly', icon: 'fa-solid fa-indian-rupee-sign', section: 'why' },
  { label: 'Benefits for Everyone', text: 'Customers, owners, operators', icon: 'fa-solid fa-users-gear', section: 'partners' },
];

/** Header, footer and the page between them. [path] is the current page; [onNavigate] changes it without a reload. */
export const SiteLayout = ({ path, onNavigate, children }) => {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [read, setRead] = useState(0);
  const rootRef = useRef(null);
  useMotion(rootRef);
  useTranslatedPage(rootRef);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /** A section of the home page: go there first when on another page */
  const goSection = (id) => {
    setOpen(false);
    setSvcOpen(false);
    if (path === '/') {
      scrollTo(id);
    } else {
      onNavigate('/');
      setTimeout(() => scrollTo(id), 90);
    }
  };

  const link = (to) => (e) => {
    e.preventDefault();
    setOpen(false);
    setSvcOpen(false);
    onNavigate(to);
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setRead(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: 'Cranezo', text: 'Book verified cranes online with live GPS tracking.', url: window.location.origin }).catch(() => {});
    } else {
      goSection('download');
    }
  };

  return (
    <div className="cz-site" ref={rootRef}>
      <div className="cz-scroll-track" aria-hidden="true">
        <div className="cz-scroll-fill" style={{ width: `${read}%` }} />
      </div>
      <header className={`cz-header cz-header--hero ${scrolled ? 'scrolled' : ''}`}>
        <div className="cz-container cz-header-inner">
          <a href="/" className="cz-logo" onClick={link('/')} aria-label="Cranezo home">
            <img src={logoImg} alt="Cranezo" />
          </a>

          <nav className={`cz-nav ${open ? 'open' : ''}`} aria-label="Main">
            <a href="/" className={`cz-nav-link ${path === '/' ? 'active' : ''}`} onClick={link('/')}>
              Home
            </a>
            <a href="/about" className={`cz-nav-link ${path === '/about' ? 'active' : ''}`} onClick={link('/about')}>
              About
            </a>

            <div
              className={`cz-nav-drop ${svcOpen ? 'open' : ''}`}
              onMouseEnter={() => setSvcOpen(true)}
              onMouseLeave={() => setSvcOpen(false)}
            >
              <button
                type="button"
                className={`cz-nav-link cz-nav-drop-btn ${path.startsWith('/services') ? 'active' : ''}`}
                aria-expanded={svcOpen}
                onClick={() => setSvcOpen((v) => !v)}
              >
                Services <i className="fa-solid fa-chevron-down" aria-hidden="true" />
              </button>
              <div className="cz-nav-menu" role="menu">
                <div className="cz-menu-links">
                  {SERVICE_MENU.map((item) => (
                    <button key={item.label} type="button" role="menuitem" onClick={(e) => (item.to ? link(item.to)(e) : goSection(item.section))}>
                      <i className={item.icon} aria-hidden="true" />
                      <span><b>{item.label}</b><small>{item.text}</small></span>
                    </button>
                  ))}
                </div>
                <div className="cz-menu-cranes">
                  {CRANE_TYPES.map((c) => (
                    <button key={c.id} type="button" role="menuitem" onClick={link(`/services/${c.id}`)}>
                      <span><b>{c.name}</b><small>{c.capacity}</small></span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button type="button" className="cz-nav-link" onClick={() => goSection('why')}>
              Pricing
            </button>
            <a href="/contact" className={`cz-nav-link ${path === '/contact' ? 'active' : ''}`} onClick={link('/contact')}>
              Contact
            </a>

            <a className="cz-btn cz-btn-primary cz-nav-cta cz-nav-cta-mob" href="/join" onClick={link('/join')}>
              <i className="fa-solid fa-user-plus" aria-hidden="true" /> Join the Crew
            </a>
            <AppButton className="cz-btn cz-btn-primary cz-nav-cta cz-nav-cta-mob">Download App</AppButton>
          </nav>

          <div className="cz-header-right">
            <LanguageSwitch />
            <a className="cz-btn cz-btn-primary cz-nav-cta cz-nav-cta-desk" href="/join" onClick={link('/join')}>
              <i className="fa-solid fa-user-plus" aria-hidden="true" /> Join the Crew
            </a>
            <AppButton className="cz-btn cz-btn-primary cz-nav-cta cz-nav-cta-desk">Download App</AppButton>
            <button
              type="button"
              className="cz-menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main><div className="cz-page" key={path}>{children}</div></main>

      <footer className="cz-footer">
        <div className="cz-container cz-footer-grid">
          <div className="cz-footer-brand">
            <a href="/" className="cz-foot-logo" onClick={link('/')} aria-label="Cranezo home">
              <img src={logoImg} alt="Cranezo" />
            </a>
            <span className="cz-foot-tagline">LIFTING A BETTER TOMORROW</span>
            <p>
              Next-generation crane booking and heavy lifting logistics engineered for speed, safety, and transparent pricing.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <button type="button" onClick={() => goSection('hero-finder')}>Home Base</button>
            <a href="/services" onClick={link('/services')}>Crane Types &amp; Specs</a>
            <button type="button" onClick={() => goSection('how')}>How It Works</button>
            <button type="button" onClick={() => goSection('why')}>Pricing &amp; Trust</button>
            <button type="button" onClick={() => goSection('faq')}>Operational FAQ</button>
          </div>

          <div>
            <h4>Solutions</h4>
            <button type="button" onClick={() => goSection('partners')}>For Customers &amp; Contractors</button>
            {REGISTRATION_OPEN ? (
              <>
                <a href="/join" onClick={link('/join')}>For Fleet Owners</a>
                <a href="/join" onClick={link('/join')}>For Certified Operators</a>
              </>
            ) : (
              <AppButton>Download the App</AppButton>
            )}
            {OWNER_PORTAL_LINKS && <a href="/owner" onClick={link('/owner')}>Owner Portal</a>}
            <a href="/about" onClick={link('/about')}>About Cranezo</a>
          </div>

          <div>
            <h4>Control Hub</h4>
            {SITE.phone && (
              <a href={`tel:+91${SITE.phone}`}>
                <Phone size={14} className="cz-foot-ic" />
                <span>+91 {SITE.phone}</span>
              </a>
            )}
            {SITE.email && (
              <a href={`mailto:${SITE.email}`}>
                <Mail size={14} className="cz-foot-ic" />
                <span>{SITE.email}</span>
              </a>
            )}
            {SITE.address && (
              <span className="cz-foot-addr">
                <MapPin size={14} className="cz-foot-ic" />
                <span>{SITE.address}</span>
              </span>
            )}
          </div>

          <div>
            <h4>Connected Fleet</h4>
            <p className="cz-foot-note">
              Book, track, and stay connected with verified crane owners across India.
            </p>
            <div className="cz-foot-social">
              <button type="button" onClick={handleShare} aria-label="Share Cranezo">
                <Share2 size={15} />
              </button>
              {SITE.phone && (
                <a
                  href={`https://wa.me/91${SITE.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                >
                  <MessageCircle size={15} />
                </a>
              )}
              <a href="/contact" onClick={link('/contact')} aria-label="Contact Cranezo">
                <Globe size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="cz-container cz-footer-bottom">
          <span>© {CURRENT_YEAR} Cranezo. All rights reserved. · Powered by <b className="cz-vzario">Cranezo</b></span>
          <div className="cz-footer-links">
            <a href="/terms" onClick={link('/terms')}>Terms of Service</a>
            <a href="/privacy" onClick={link('/privacy')}>Privacy Policy</a>
          </div>
        </div>

        <div className="cz-footer-watermark" aria-hidden="true">CRANEZO</div>
      </footer>

      <button
        type="button"
        className={`cz-top-btn ${scrolled ? 'show' : ''}`}
        style={{ '--p': read }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <span><i className="fa-solid fa-arrow-up" aria-hidden="true" /></span>
      </button>
    </div>
  );
};

export default SiteLayout;
