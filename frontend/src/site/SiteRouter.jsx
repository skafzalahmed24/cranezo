import React, { useEffect } from 'react';
import SiteLayout from './SiteLayout';
import HomePage from './HomePage';
import { AboutPage, ContactPage, LegalPage, DeleteAccountPage } from './InfoPages';
import JoinPage from './JoinPage';
import { SITE_LIVE, LEGAL_LIVE } from './siteConfig';

export const SITE_PATHS = ['/', '/welcome', '/join', '/about', '/contact', '/privacy', '/terms', '/delete-account'];

const TITLES = {
  '/': 'Cranezo | Book Verified Cranes Online — Live Tracking & Clear Pricing',
  '/join': 'Join Cranezo | Crane Owners & Operators',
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
    document.title = soon ? TITLES['/join'] : (TITLES[page] || TITLES['/']);
    // the admin panel is dark; the website is light
    const before = document.body.style.background;
    document.body.style.background = '#ffffff';
    return () => { document.body.style.background = before; };
  }, [page, soon]);

  // until the website is live or when visiting /join directly, show the Join Cranezo page
  if (soon || page === '/join') return <JoinPage />;

  let content;
  if (page === '/about') content = <AboutPage onNavigate={onNavigate} />;
  else if (page === '/contact') content = <ContactPage onNavigate={onNavigate} />;
  else if (page === '/privacy') content = <LegalPage type="privacy" onNavigate={onNavigate} />;
  else if (page === '/terms') content = <LegalPage type="terms" onNavigate={onNavigate} />;
  else if (page === '/delete-account') content = <DeleteAccountPage onNavigate={onNavigate} />;
  else content = <HomePage onNavigate={onNavigate} />;

  return <SiteLayout path={page} onNavigate={onNavigate}>{content}</SiteLayout>;
};

export default SiteRouter;
