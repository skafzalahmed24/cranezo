import React from 'react';
import '../../styles/menu.css';

const countOf = (badge) => (badge && typeof badge === 'object' ? badge.count : badge) || 0;
const text = (n) => (n > 99 ? '99+' : n);

export const Count = ({ badge, className = '' }) => {
  const n = countOf(badge);
  if (!n) return null;
  return <span className={`cranezo-nav-badge cz-count ${badge && badge.danger ? 'danger' : ''} ${className}`} title={`${n} waiting`}>{text(n)}</span>;
};

/** A real link (open in new tab works), handled inside the app on a plain click */
export const NavLink = ({ href, onGo, children, ...rest }) => (
  <a
    href={href}
    onClick={(e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onGo();
    }}
    {...rest}
  >
    {children}
  </a>
);

/** Dashboard: only the pages with something waiting, as one row of small buttons */
export const QuickActions = ({ items }) => {
  const waiting = items.filter((i) => countOf(i.badge));
  if (!waiting.length) return null;
  return (
    <nav className="cz-quick" aria-label="Quick actions">
      <span className="cz-quick-title">Needs your action</span>
      {waiting.map((item) => (
        <NavLink key={item.id} href={item.href} onGo={item.onGo} className="cz-action">
          {item.label}
          <Count badge={item.badge} />
        </NavLink>
      ))}
    </nav>
  );
};

/** Tabs inside a page */
export const SegTabs = ({ tabs, active, onChange }) => (
  <div className="cz-seg" role="tablist">
    {tabs.map(([id, label]) => (
      <button key={id} type="button" role="tab" aria-selected={active === id} className={active === id ? 'on' : ''} onClick={() => onChange(id)}>
        {label}
      </button>
    ))}
  </div>
);
