import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './Sidebar';
import { PAGES, listOf, viewPath, parseAdminPath } from './navConfig';
import { useBadges } from './useBadges';
import { navigateTo, usePath } from '../../utils/router';
import Header from './Header';
import AdminDashboard from './AdminDashboard';
import AdminBookings from './AdminBookings';
import AdminReviews from './AdminReviews';
import AdminReports from './AdminReports';
import AdminAlerts from './AdminAlerts';
import OperatorConduct from './OperatorConduct';
import Leads from './Leads';
import UserDetails from './UserDetails';
import CraneDetails from './CraneDetails';
import CraneApprovals from './CraneApprovals';
import CraneChangeRequests from './CraneChangeRequests';
import DirectoryList from './DirectoryList';
import MemberDetails from './MemberDetails';
import CraneDetailsLive from './CraneDetailsLive';
import SettingsDropdowns from './SettingsDropdowns';
import LegalPagesEditor from './LegalPagesEditor';
import SupportCenter from './SupportCenter';
import Announcements from './Announcements';
import Banners from './Banners';
import Payments from './Payments';
import Settlements from './Settlements';
import Complaints from './Complaints';
import PlatformFee from './PlatformFee';
import CraneRequests from './CraneRequests';
import PricingRules from './PricingRules';
import AppVersions from './AppVersions';
import Subscriptions from './Subscriptions';
import AdminAccess from './AdminAccess';
import ClearDatabase from './ClearDatabase';
import { canView, firstAllowedView } from '../../utils/access';
import AddUserModal from './AddUserModal';
import AddCraneModal from './AddCraneModal';
import { apiRequest } from '../../utils/api';
import '../../styles/dashboard.css';

export const DashboardLayout = ({ userSession, onLogout }) => {
  // the page (and the open record) come from the address, so a reload stays where it was
  const path = usePath();
  const { view: activeView, id: recordId, unknown } = parseAdminPath(path);
  useEffect(() => {
    if (unknown || path === '/admin') navigateTo(viewPath(activeView, recordId), { replace: true });
  }, [unknown, path, activeView, recordId]);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isAddCraneModalOpen, setIsAddCraneModalOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // What this account may open. The server is asked every time the panel opens (never trusted from the browser);
  // until it answers nothing is shown.
  const [access, setAccess] = useState(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await apiRequest('/admin/me', { method: 'POST', body: {} });
        if (alive) setAccess(res.data);
      } catch (e) {
        if (alive) setAccess({ permissions: [], access_role: null });
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  const permissions = access ? access.permissions : null;
  const allowed = permissions ? canView(permissions, activeView) : false;
  // the page it opened on is not allowed: go to the first page that is
  useEffect(() => {
    if (permissions && !canView(permissions, activeView)) {
      const first = firstAllowedView(permissions);
      if (first) navigateTo(viewPath(first), { replace: true });
    }
  }, [permissions, activeView]);

  // numbers on the menu boxes: what is waiting on each page
  const [badges, refreshBadges] = useBadges(permissions, activeView);

  // Custom added users state persisted to localStorage
  const [customUsers, setCustomUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('cranezo_custom_users');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const handleUserAdded = (newUser) => {
    const updated = [newUser, ...customUsers];
    setCustomUsers(updated);
    try {
      localStorage.setItem('cranezo_custom_users', JSON.stringify(updated));
    } catch (e) {}
    handleNavigate('users');
  };

  const handleCraneAdded = () => {
    handleNavigate('cranes');
  };

  // Theme state: defaults to dark or saved preference
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('cranezo_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('cranezo_theme', nextTheme);
    } catch (e) {
      // ignore
    }
  };

  const handleNavigate = (viewId) => {
    navigateTo(viewPath(viewId));
    setMobileSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  // a record gets its own address; Back returns to the screen (with its filters) it was opened from
  const openRecord = (view, id) => {
    navigateTo(viewPath(view, id), { state: { fromApp: true } });
    setMobileSidebarOpen(false);
    window.scrollTo(0, 0);
  };
  const handleSelectUser = (id) => openRecord('user-details', id);
  const handleSelectOwner = (id) => openRecord('owner-details', id);
  const handleSelectOperator = (id) => openRecord('operator-details', id);
  const handleSelectCrane = (id) => openRecord('crane-details', id);
  const handleBack = () => {
    if (window.history.state && window.history.state.fromApp) window.history.back();
    else handleNavigate(listOf(activeView));
  };

  // Crane details -> its owner or operator
  const handleOpenCraneMember = (id, kind) => {
    if (kind === 'owner') handleSelectOwner(id);
    else handleSelectOperator(id);
  };

  // Mock screens (dashboard overview, bookings) still pass sample ids such as USR-10245
  const isRealId = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(id || ''));


  return (
    <div className="cranezo-admin-layout" data-theme={theme}>
      {/* Mobile Drawer Overlay */}
      <div
        className={`cranezo-sidebar-overlay ${mobileSidebarOpen ? 'active' : ''}`}
        onClick={() => setMobileSidebarOpen(false)}
      />

      {/* Fixed Left Sidebar */}
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        onLogout={onLogout}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        badges={badges}
        permissions={permissions}
      />

      {/* Main Content Area (offset by fixed sidebar) */}
      <div className="cranezo-main-wrapper">
        <Header
          activeView={activeView}
          userSession={access ? { ...userSession, name: access.name || userSession.name, role: access.access_role || userSession.role, access_role: access.access_role } : userSession}
          onLogout={onLogout}
          onNavigate={handleNavigate}
          theme={theme}
          pages={PAGES.filter((p) => canView(permissions, p.id))}
          waiting={badges.notifications ? badges.notifications.count : 0}
          onToggleTheme={toggleTheme}
          onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)}
        />

        <main style={{ flex: 1, width: '100%', boxSizing: 'border-box' }}>
          {!allowed && (
            <div className="cranezo-content-view animate-fade-in">
              <div className="cranezo-card" style={{ padding: '40px', textAlign: 'center' }}>
                <h3 className="cranezo-card-title" style={{ fontSize: '20px' }}>{permissions ? 'No access' : 'Loading…'}</h3>
                {permissions && (
                  <p className="cranezo-card-subtitle" style={{ marginTop: '8px', fontSize: '14px' }}>
                    Your login does not include this page. Ask the Super Admin to change your role.
                  </p>
                )}
              </div>
            </div>
          )}
          {allowed && (<>
          {activeView === 'dashboard' && <AdminDashboard onNavigate={handleNavigate} badges={badges} />}

          {['users', 'owners', 'operators', 'cranes'].includes(activeView) && (
            <DirectoryList
              key={activeView}
              kind={activeView}
              onSelect={{ users: handleSelectUser, owners: handleSelectOwner, operators: handleSelectOperator, cranes: handleSelectCrane }[activeView]}
            />
          )}

          {activeView === 'user-details' && !isRealId(recordId) && <UserDetails userId={recordId} onBack={handleBack} />}

          {(activeView === 'owner-details' || activeView === 'operator-details' || (activeView === 'user-details' && isRealId(recordId))) && (
            <MemberDetails key={recordId} userId={recordId} onBack={handleBack} onSelectCrane={handleSelectCrane} />
          )}

          {activeView === 'crane-details' && (
            isRealId(recordId) ? (
              <CraneDetailsLive
                key={recordId}
                craneId={recordId}
                onBack={handleBack}
                onSelectMember={handleOpenCraneMember}
                onReviewed={refreshBadges}
              />
            ) : (
              <CraneDetails craneId={recordId} onBack={handleBack} onNavigateToBookings={() => handleNavigate('bookings')} />
            )
          )}

          {activeView === 'bookings' && <AdminBookings />}

          {/* old matching screen is replaced by the live crane requests */}
          {(activeView === 'crane-requests' || activeView === 'crane-matching') && <CraneRequests />}

          {activeView === 'reviews' && <AdminReviews />}

          {activeView === 'reports' && <AdminReports />}

          {activeView === 'notifications' && <AdminAlerts onNavigate={handleNavigate} />}
          {activeView === 'operator-conduct' && <OperatorConduct />}
          {activeView === 'leads' && <Leads />}

          {activeView === 'crane-approvals' && <CraneApprovals onReviewed={refreshBadges} />}
          {activeView === 'crane-change-requests' && <CraneChangeRequests onReviewed={refreshBadges} />}

          {activeView === 'settings' && <SettingsDropdowns />}

          {activeView === 'legal' && <LegalPagesEditor />}

          {activeView === 'support' && <SupportCenter onChanged={refreshBadges} />}

          {activeView === 'announcements' && <Announcements />}

          {activeView === 'banners' && <Banners />}

          {activeView === 'payments' && <Payments />}

          {activeView === 'settlements' && <Settlements />}

          {activeView === 'complaints' && <Complaints />}

          {activeView === 'platform-fee' && <PlatformFee />}

          {activeView === 'pricing-rules' && <PricingRules />}

          {activeView === 'app-versions' && <AppVersions />}

          {activeView === 'subscriptions' && <Subscriptions />}

          {activeView === 'admin-access' && <AdminAccess />}

          {activeView === 'clear-data' && <ClearDatabase />}

          </>)}
        </main>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onUserAdded={handleUserAdded}
      />

      {/* Add Crane Modal */}
      <AddCraneModal
        isOpen={isAddCraneModalOpen}
        onClose={() => setIsAddCraneModalOpen(false)}
        onCraneAdded={handleCraneAdded}
      />
    </div>
  );
};

export default DashboardLayout;
