import React from 'react';
import { LogOut, X } from 'lucide-react';
import { canView } from '../../utils/access';
import { GROUPS, listOf, viewPath } from './navConfig';
import { NavLink, Count } from './Menu';
import logoImg from '../../assets/logo.png';

/** The sections this account may open, each with the pages of its role (the Super Admin sees all) */
export const allowedGroups = (permissions) =>
  GROUPS.map((group) => ({ ...group, pages: group.pages.filter((page) => canView(permissions, page.id)) })).filter((group) => group.pages.length > 0);

export const Sidebar = ({ activeView, onNavigate, onLogout, mobileOpen, onCloseMobile, badges = {}, permissions = null }) => {
  const current = listOf(activeView);

  return (
    <aside className={`cranezo-sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="cranezo-sidebar-brand">
        <img src={logoImg} alt="Cranezo Heavy Equipment Platform" />
        <button type="button" className="cranezo-mobile-close-btn" onClick={onCloseMobile} title="Close menu">
          <X size={20} />
        </button>
      </div>

      <nav className="cranezo-sidebar-nav" aria-label="Main menu">
        {allowedGroups(permissions).map((group) => (
          <div key={group.id} className="cranezo-nav-group">
            <div className="cranezo-nav-section-title">{group.label.toUpperCase()}</div>
            <ul className="cranezo-nav-list">
              {group.pages.map((page) => {
                const Icon = page.icon;
                const active = page.id === current;
                return (
                  <li key={page.id}>
                    <NavLink href={viewPath(page.id)} onGo={() => onNavigate(page.id)} className={`cranezo-nav-item ${active ? 'active' : ''}`} aria-current={active ? 'page' : undefined}>
                      <Icon size={18} />
                      <span>{page.label}</span>
                      <Count badge={badges[page.id]} />
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="cranezo-sidebar-footer">
        <button
          type="button"
          className="cranezo-nav-item cranezo-nav-item-logout"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            onLogout();
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
