import React, { useEffect, useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Menu, X, Mail, Phone, MapPin, Construction, Share2, MessageCircle, Globe } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { SITE } from './siteConfig';
import './site.css';

const CURRENT_YEAR = new Date().getFullYear();

const SERVICE_MENU = [
  { label: 'Crane Types & Specs', icon: 'fa-solid fa-truck-pickup', section: 'cranes' },
  { label: 'How It Works', icon: 'fa-solid fa-route', section: 'how' },
  { label: 'Benefits for Everyone', icon: 'fa-solid fa-users-gear', section: 'partners' },
  { label: 'Register Fleet / Operator', icon: 'fa-solid fa-id-card-clip', path: '/join' },
  { label: 'Owner Portal', icon: 'fa-solid fa-building-shield', path: '/owner' },
];

/** Header, footer and the page between them. [path] is the current page; [onNavigate] changes it without a reload. */
export const SiteLayout = ({ path, onNavigate, children }) => {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    const onScroll = () => setScrolled(window.scrollY > 36);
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
    <div className="cz-site">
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
                className="cz-nav-link cz-nav-drop-btn"
                aria-expanded={svcOpen}
                onClick={() => setSvcOpen((v) => !v)}
              >
                Services <i className="fa-solid fa-chevron-down" aria-hidden="true" />
              </button>
              <div className="cz-nav-menu" role="menu">
                {SERVICE_MENU.map((item) => (
                  item.section ? (
                    <button key={item.label} type="button" role="menuitem" onClick={() => goSection(item.section)}>
                      <i className={item.icon} aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  ) : (
                    <a key={item.label} href={item.path} role="menuitem" onClick={link(item.path)}>
                      <i className={item.icon} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  )
                ))}
              </div>
            </div>

            <button type="button" className="cz-nav-link" onClick={() => goSection('why')}>
              Pricing
            </button>
            <a href="/contact" className={`cz-nav-link ${path === '/contact' ? 'active' : ''}`} onClick={link('/contact')}>
              Contact
            </a>

            <button type="button" className="cz-btn cz-btn-primary cz-nav-cta cz-nav-cta-mob" onClick={() => goSection('hero-finder')}>
              Get Started <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </nav>

          <div className="cz-header-right">
            <button type="button" className="cz-btn cz-btn-primary cz-nav-cta cz-nav-cta-desk" onClick={() => goSection('hero-finder')}>
              Get Started <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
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

      <main>{children}</main>

      <footer className="cz-footer">
        <div className="cz-container cz-footer-grid">
          <div className="cz-footer-brand">
            <a href="/" className="cz-foot-mark-row" onClick={link('/')} aria-label="Cranezo home">
              <span className="cz-foot-badge"><Construction size={17} /></span>
              <b>CRANEZO</b>
            </a>
            <span className="cz-foot-tagline">LIFTING A BETTER TOMORROW</span>
            <p>
              Next-generation crane booking and heavy lifting logistics engineered for speed, safety, and transparent pricing.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <button type="button" onClick={() => goSection('hero-finder')}>Home Base</button>
            <button type="button" onClick={() => goSection('cranes')}>Crane Types &amp; Specs</button>
            <button type="button" onClick={() => goSection('how')}>How It Works</button>
            <button type="button" onClick={() => goSection('why')}>Pricing &amp; Trust</button>
            <button type="button" onClick={() => goSection('faq')}>Operational FAQ</button>
          </div>

          <div>
            <h4>Solutions</h4>
            <button type="button" onClick={() => goSection('partners')}>For Customers &amp; Contractors</button>
            <a href="/join" onClick={link('/join')}>For Fleet Owners</a>
            <a href="/join" onClick={link('/join')}>For Certified Operators</a>
            <a href="/owner" onClick={link('/owner')}>Owner Portal</a>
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
          <span>© {CURRENT_YEAR} Cranezo. All rights reserved.</span>
          <div className="cz-footer-links">
            <a href="/terms" onClick={link('/terms')}>Terms of Service</a>
            <a href="/privacy" onClick={link('/privacy')}>Privacy Policy</a>
            <a href="/delete-account" onClick={link('/delete-account')}>Delete Account</a>
            <a href="/admin/login" onClick={link('/admin/login')}>Admin Login</a>
          </div>
        </div>

        <div className="cz-footer-watermark" aria-hidden="true">CRANEZO</div>
      </footer>
    </div>
  );
};

export default SiteLayout;
