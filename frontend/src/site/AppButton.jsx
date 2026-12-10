import React from 'react';
import { SITE, APP_LIVE } from './siteConfig';
import './appbutton.css';

/** A button for the app: links to Google Play once the app is live, until then says it is coming soon */
export const AppButton = ({ className = 'cz-btn cz-btn-primary', children }) => (
  APP_LIVE ? (
    <a className={className} href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer">
      <i className="fa-brands fa-google-play" aria-hidden="true" /> {children}
    </a>
  ) : (
    <span className="cz-soon" aria-label="The app is coming soon on Google Play">
      <i className="fa-brands fa-google-play" aria-hidden="true" />
      <span><small>Coming soon on</small><b>Google Play</b></span>
    </span>
  )
);

/** The two ways to join: as a crane owner or as an operator */
export const JoinCrew = ({ onNavigate }) => (
  <div className="cz-crew cz-anim-stagger-3">
    {[['owner', 'fa-solid fa-truck-pickup', 'Register as Owner'], ['operator', 'fa-solid fa-helmet-safety', 'Register as Operator']].map(([kind, icon, label]) => (
      <a key={kind} href={`/join?as=${kind}`} onClick={(e) => { e.preventDefault(); onNavigate(`/join?as=${kind}`); }}>
        <i className={icon} aria-hidden="true" /> {label}
      </a>
    ))}
  </div>
);
