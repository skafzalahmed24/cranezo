import React, { useEffect } from 'react';
import SiteLayout from './SiteLayout';
import HomePage from './HomePage';
import { AboutPage, ContactPage, LegalPage, DeleteAccountPage, GetAppPage } from './InfoPages';
import JoinPage from './JoinPage';
import RegisterPage from './RegisterPage';
import ServicesPage from './ServicesPage';
import { SITE_LIVE, LEGAL_LIVE, REGISTRATION_OPEN, CRANE_TYPES } from './siteConfig';
import { trackPage } from './analytics';

export const SITE_PATHS = ['/', '/welcome', '/register', '/join', '/about', '/contact', '/privacy', '/terms', '/delete-account',
  '/services', ...CRANE_TYPES.map((c) => `/services/${c.id}`)];

const TITLES = {
  '/': 'Cranezo | Book Verified Cranes Online — Live Tracking & Clear Pricing',
  '/join': 'Join Cranezo | Crane Owners & Operators',
  '/register': 'Register | Cranezo',
  '/services': 'Crane Hire Services | Cranezo',
  ...Object.fromEntries(CRANE_TYPES.map((c) => [`/services/${c.id}`, `${c.name} Hire | Cranezo`])),
  '/about': 'About Cranezo',
  '/contact': 'Contact Cranezo',
  '/privacy': 'Privacy policy | Cranezo',
  '/terms': 'Terms & conditions | Cranezo',
  '/delete-account': 'Delete your account | Cranezo',
};

/** The public website: Home, Join, About, Contact, Privacy and Terms */
export const SiteRouter = ({ path, onNavigate }) => {
  const page = path === '/welcome' ? '/' : path;

  const isLegal = page === '/privacy' || page === '/terms' || page === '/delete-account';
  // until the website is live every address shows "coming soon" (Privacy and Terms can be opened on their own)
  const soon = !SITE_LIVE && !(LEGAL_LIVE && isLegal);

  useEffect(() => {
    const closed = page === '/join' && !REGISTRATION_OPEN;
    const title = closed ? 'Download the Cranezo app' : (TITLES[page] || TITLES['/']);
    document.title = page === '/register' ? TITLES['/register'] : soon ? TITLES['/join'] : title;
    // Google Analytics: public website only (does nothing until a Measurement ID is set)
    trackPage(page, document.title);
    // the admin panel is dark; the website is light
    const before = document.body.style.background;
    document.body.style.background = '#ffffff';
    return () => { document.body.style.background = before; };
  }, [page, soon]);

  // the short registration page from the poster QR code: its own address, not linked from any menu
  if (page === '/register') return <RegisterPage />;

  // until the website is live, or at /join while registration is open, show the Join Cranezo page
  if (soon || (page === '/join' && REGISTRATION_OPEN)) return <JoinPage />;

  let content;
  if (page === '/join') content = <GetAppPage onNavigate={onNavigate} />;
  else if (page.startsWith('/services')) content = <ServicesPage craneId={page.split('/')[2]} onNavigate={onNavigate} />;
  else if (page === '/about') content = <AboutPage onNavigate={onNavigate} />;
  else if (page === '/contact') content = <ContactPage onNavigate={onNavigate} />;
  else if (page === '/privacy') content = <LegalPage type="privacy" onNavigate={onNavigate} />;
  else if (page === '/terms') content = <LegalPage type="terms" onNavigate={onNavigate} />;
  else if (page === '/delete-account') content = <DeleteAccountPage onNavigate={onNavigate} />;
  else content = <HomePage onNavigate={onNavigate} />;

  return <SiteLayout path={page} onNavigate={onNavigate}>{content}</SiteLayout>;
};

export default SiteRouter;
