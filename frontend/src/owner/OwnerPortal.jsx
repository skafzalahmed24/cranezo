import React, { useEffect, useState, useCallback } from 'react';
import OwnerAuth from './OwnerAuth';
import { OwnerCranes } from './OwnerCranes';
import { OwnerTeam } from './OwnerTeam';
import { call, clearSession, clearViewSession, getSession, saveViewSession, inr, when } from './ownerApi';
import { navigateTo, usePath, useQueryState, useTab } from '../utils/router';
import { NavLink, SegTabs, Count } from '../components/dashboard/Menu';
import { LayoutDashboard, CalendarCheck2, Construction, HardHat, CreditCard, UserCog, LogOut, Menu, X, Sun, Moon } from 'lucide-react';
import logoImg from '../assets/logo.png';
import '../styles/dashboard.css';
import './owner.css';

const PERIODS = [['today', 'Today'], ['6m', '6 months'], ['1y', '1 year'], ['all', 'Overall']];

// which permission opens which page (the owner has every permission)
const PAGES = [
  { id: 'overview', label: 'Overview', need: 'view_dashboard', icon: LayoutDashboard, color: '#f59e0b', wide: true },
  { id: 'jobs', label: 'Jobs', need: 'view_dashboard', icon: CalendarCheck2, color: '#a855f7' },
  { id: 'cranes', label: 'Cranes', need: 'manage_cranes', icon: Construction, color: '#06b6d4' },
  { id: 'operators', label: 'Operators', need: 'manage_operators', icon: HardHat, color: '#22c55e' },
  { id: 'payments', label: 'Payments & report', need: 'view_payments', icon: CreditCard, color: '#3b82f6' },
  { id: 'team', label: 'My team', need: 'owner_only', icon: UserCog, color: '#ec4899', wide: true },
];

const can = (session, need) => session && (session.kind === 'owner' || session.kind === 'viewer' || (need !== 'owner_only' && (session.permissions || []).includes(need)));

const Stat = ({ label, value, tone }) => (
  <div className={`op-stat ${tone || ''}`}>
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

function Overview() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    call('/owner/earnings/summary', { period: 'all' }).then((r) => setData(r.data)).catch((e) => setError(e.message));
  }, []);
  if (error) return <div className="op-alert bad">{error}</div>;
  if (!data) return <p className="op-muted">Loading…</p>;
  const e = data.earnings || {};
  return (
    <>
      <h2>Overview</h2>
      <div className="op-stats">
        <Stat label="Jobs completed" value={data.jobs_completed ?? 0} />
        <Stat label="Net earnings" value={inr(e.net_earnings)} tone="good" />
        <Stat label="Platform fee" value={inr(e.platform_fee)} />
        <Stat label="Pending settlement" value={inr(data.settlement?.pending?.amount)} tone="warn" />
      </div>
      <div className="op-card">
        <h3>Today · this week · this month</h3>
        <div className="op-stats">
          {['today', 'week', 'month'].map((k) => (
            <Stat key={k} label={k[0].toUpperCase() + k.slice(1)} value={`${inr(data.cards?.[k]?.net)} · ${data.cards?.[k]?.jobs ?? 0} jobs`} />
          ))}
        </div>
      </div>
    </>
  );
}

function Jobs() {
  const [tab, setTab] = useTab('all');
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    setItems(null);
    call('/owner/jobs/list', { tab, min: 0, max: 50 }).then((r) => setItems(r.data || [])).catch((e) => setError(e.message));
  }, [tab]);
  return (
    <>
      <h2>Jobs</h2>
      <SegTabs tabs={[['all', 'All'], ['new_requests', 'New'], ['upcoming', 'Upcoming'], ['active', 'Active'], ['completed', 'Completed']]} active={tab} onChange={setTab} />
      {error && <div className="op-alert bad">{error}</div>}
      {!items && !error && <p className="op-muted">Loading…</p>}
      {items && items.length === 0 && <p className="op-muted">No jobs here.</p>}
      {items && items.length > 0 && (
        <div className="op-table-wrap">
          <table className="op-table">
            <thead><tr><th>Booking</th><th>Crane</th><th>Place</th><th>Start</th><th>Status</th></tr></thead>
            <tbody>
              {items.map((j) => (
                <tr key={j.booking_id}>
                  <td>{j.booking_code}</td>
                  <td>{j.crane?.title || '-'}</td>
                  <td>{j.location?.name || j.location?.address || '-'}</td>
                  <td>{when(j.schedule?.start_at)}</td>
                  <td><span className="op-pill">{j.tab_label || j.status_label}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function Operators() {
  const [items, setItems] = useState(null);
  const [payroll, setPayroll] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [byId, setById] = useState('');
  const [form, setForm] = useState({ full_name: '', mobile_number: '', monthly_salary: '' });
  const [vehicles, setVehicles] = useState([]); // every operator category
  const [canDrive, setCanDrive] = useState([]); // ticked for the new operator
  useEffect(() => { call('/owner/cranes/form-options', { type: 16 }).then((r) => setVehicles(r.data || [])).catch(() => {}); }, []);
  const load = useCallback(() => {
    call('/owner/operators', { min: 0, max: 100 }).then((r) => setItems(r.data || [])).catch((e) => setError(e.message));
    call('/owner/salary/list').then((r) => setPayroll(r.data)).catch(() => setPayroll(null));
  }, []);
  useEffect(() => { load(); }, [load]);
  const act = async (fn, okMsg) => {
    setError('');
    setNotice('');
    try {
      await fn();
      setNotice(okMsg);
      load();
    } catch (e) {
      setError(e.message);
    }
  };
  const setSalary = (o) => {
    const v = window.prompt(`Monthly salary for ${o.full_name} (₹). Enter 0 if they are paid per job.`, String(o.monthly_salary || 0));
    if (v === null) return;
    act(() => call('/owner/operators/salary', { operator_id: o.id, monthly_salary: Number(v) }), 'Monthly salary saved.');
  };
  const paySalary = (i) => {
    const ref = window.prompt(`Record the salary payment of ${inr(i.salary)} to ${i.operator.name} for ${i.month}.\nTransaction reference (UPI id / UTR). Leave empty only if you paid cash:`, '');
    if (ref === null) return;
    act(() => call('/owner/salary/pay', { operator_id: i.operator.id, month: i.month, method: ref ? 'upi' : 'cash', reference: ref || undefined }), 'Salary payment recorded.');
  };
  return (
    <>
      <h2>Operators</h2>
      {error && <div className="op-alert bad">{error}</div>}
      {notice && <div className="op-alert ok">{notice}</div>}
      <div className="op-card">
        <h3>Add an operator who is already on Cranezo</h3>
        <div className="op-row">
          <input placeholder="Operator ID, e.g. OP754197" value={byId} onChange={(e) => setById(e.target.value.toUpperCase())} />
          <button type="button" className="op-btn" disabled={byId.length < 4} onClick={() => act(async () => { await call('/owner/operators/add', { operator_id: byId }); setById(''); }, 'Operator added to your team.')}>Find and add</button>
        </div>
        <h3 style={{ marginTop: 18 }}>Or add a new operator</h3>
        <div className="op-row">
          <input placeholder="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <input placeholder="Mobile number" inputMode="numeric" value={form.mobile_number} onChange={(e) => setForm({ ...form, mobile_number: e.target.value.replace(/\D/g, '') })} />
          <input placeholder="Monthly salary (optional)" inputMode="decimal" value={form.monthly_salary} onChange={(e) => setForm({ ...form, monthly_salary: e.target.value.replace(/[^\d.]/g, '') })} />
          <button type="button" className="op-btn" disabled={!form.full_name || form.mobile_number.length < 6} onClick={() => act(async () => { await call('/owner/operators/add', { ...form, monthly_salary: form.monthly_salary ? Number(form.monthly_salary) : undefined, operator_categories: canDrive }); setForm({ full_name: '', mobile_number: '', monthly_salary: '' }); setCanDrive([]); }, 'Operator added.')}>Add</button>
        </div>
        {vehicles.length > 0 && (
          <>
            <p className="op-muted small">Which vehicles can this operator drive?</p>
            <div className="op-row">
              {vehicles.map((v) => (
                <label className="op-check" key={v.id}>
                  <input type="checkbox" checked={canDrive.includes(v.id)} onChange={(e) => setCanDrive(e.target.checked ? [...canDrive, v.id] : canDrive.filter((x) => x !== v.id))} />
                  <span>{v.name}</span>
                </label>
              ))}
            </div>
          </>
        )}
      </div>
      {!items && !error && <p className="op-muted">Loading…</p>}
      {items && (
        <div className="op-table-wrap">
          <table className="op-table">
            <thead><tr><th>Name</th><th>Operator ID</th><th>Mobile</th><th>Online</th><th>Monthly salary</th><th /></tr></thead>
            <tbody>
              {items.length === 0 && <tr><td colSpan="6" className="op-muted">No operators in your team yet.</td></tr>}
              {items.map((o) => (
                <tr key={o.id}>
                  <td>{o.full_name}{o.categories?.length > 0 && <div className="op-muted small">{o.categories.map((c) => c.name).join(', ')}</div>}</td><td>{o.member_id}</td><td>{o.mobile_number}</td><td>{o.is_online ? 'Online' : 'Offline'}</td>
                  <td>{o.monthly_salary > 0 ? inr(o.monthly_salary) : 'Paid per job'}</td>
                  <td><button type="button" className="op-btn ghost" onClick={() => setSalary(o)}>Set salary</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {payroll && payroll.items.length > 0 && (
        <div className="op-card">
          <h3>Monthly salaries</h3>
          <p className="op-muted">Still to pay: <strong className="warn-text">{inr(payroll.total_due)}</strong>. Jobs given “on monthly salary” add nothing extra.</p>
          <div className="op-table-wrap">
            <table className="op-table">
              <thead><tr><th>Operator</th><th>Month</th><th>Salary</th><th>Status</th><th /></tr></thead>
              <tbody>
                {payroll.items.map((i) => (
                  <tr key={i.operator.id + i.month}>
                    <td>{i.operator.name}</td><td>{i.month}</td><td>{inr(i.salary)}</td>
                    <td>{i.paid ? <span className="op-pill active">Paid {when(i.paid_at)}</span> : <span className="op-pill pending">To pay</span>}</td>
                    <td>{!i.paid && <button type="button" className="op-btn" onClick={() => paySalary(i)}>Record payment</button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

function Payments() {
  const [period, setPeriod] = useQueryState('period', 'all');
  const [r, setR] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    setR(null);
    call('/owner/report', { period }).then((x) => setR(x.data)).catch((e) => setError(e.message));
  }, [period]);
  return (
    <>
      <h2>Payments &amp; report</h2>
      <SegTabs tabs={PERIODS} active={period} onChange={setPeriod} />
      {error && <div className="op-alert bad">{error}</div>}
      {!r && !error && <p className="op-muted">Loading…</p>}
      {r && (
        <>
          <div className="op-stats">
            <Stat label="Customers paid" value={inr(r.customer_paid)} />
            <Stat label={`Platform fee (${r.platform_fee_percent}%)`} value={inr(r.platform_fee)} />
            <Stat label="Operator payments" value={inr(r.operator_commission?.total)} />
            <Stat label="Your share" value={inr(r.your_share)} tone="good" />
          </div>
          <div className="op-card">
            <h3>Operators</h3>
            <p className="op-muted">Paid {inr(r.operator_commission?.paid)} · Still to pay <strong className="warn-text">{inr(r.operator_commission?.pending)}</strong></p>
            <div className="op-table-wrap">
              <table className="op-table">
                <thead><tr><th>Operator</th><th>Jobs</th><th>Earned</th><th>Paid</th><th>To pay</th></tr></thead>
                <tbody>
                  {(r.operators || []).length === 0 && <tr><td colSpan="5" className="op-muted">No operator payments in this period.</td></tr>}
                  {(r.operators || []).map((o) => (
                    <tr key={o.operator?.id}><td>{o.operator?.name}</td><td>{o.jobs}</td><td>{inr(o.commission)}</td><td>{inr(o.paid)}</td><td className={o.pending > 0 ? 'warn-text' : ''}>{inr(o.pending)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="op-card">
            <h3>Jobs</h3>
            <div className="op-table-wrap">
              <table className="op-table">
                <thead><tr><th>Booking</th><th>Date</th><th>Customer paid</th><th>Platform fee</th><th>Operator</th><th>Your share</th></tr></thead>
                <tbody>
                  {(r.jobs_list || []).length === 0 && <tr><td colSpan="6" className="op-muted">No completed jobs in this period.</td></tr>}
                  {(r.jobs_list || []).map((j) => (
                    <tr key={j.booking_id}><td>{j.booking_code}</td><td>{when(j.completed_at)}</td><td>{inr(j.customer_paid)}</td><td>{inr(j.platform_fee)}</td><td className={j.operator_paid ? '' : 'warn-text'}>{inr(j.operator_commission)}</td><td>{inr(j.your_share)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </>
  );
}

// opened by the Super Admin from the owner's page: /owner#view=<token>&name=<owner>
const takeViewLink = () => {
  const m = /[#&]view=([^&]+)/.exec(window.location.hash || '');
  if (!m) return;
  const name = /[#&]name=([^&]*)/.exec(window.location.hash || '');
  saveViewSession(decodeURIComponent(m[1]), { kind: 'viewer', name: name ? decodeURIComponent(name[1]) || 'Owner' : 'Owner', permissions: ['*'] });
  window.history.replaceState({}, '', window.location.pathname);
};

// numbers on the menu boxes: new job requests and salaries still to pay
function useOwnerBadges(session, page) {
  const [badges, setBadges] = useState({});
  useEffect(() => {
    if (!session) return undefined;
    let alive = true;
    const load = async () => {
      const next = {};
      await Promise.all([
        can(session, 'view_dashboard') && call('/owner/jobs/list', { tab: 'new_requests', min: 0, max: 50 }).then((r) => { next.jobs = { count: (r.data || []).length }; }).catch(() => {}),
        can(session, 'manage_operators') && call('/owner/salary/list').then((r) => { next.operators = { count: ((r.data && r.data.items) || []).filter((i) => !i.paid).length }; }).catch(() => {}),
      ]);
      if (alive) setBadges(next);
    };
    load();
    const timer = setInterval(load, 60000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [session, page]);
  return badges;
}

export default function OwnerPortal({ onNavigate }) {
  const [session, setSession] = useState(() => { takeViewLink(); return getSession(); });
  // every page has its own address, /owner/<page>, so a reload stays on it
  const wanted = usePath().split('/')[2] || '';
  const pages = session ? PAGES.filter((p) => can(session, p.need)) : [];
  const current = pages.find((p) => p.id === wanted) || pages[0];
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => (localStorage.getItem('cranezo_theme') === 'light' ? 'light' : 'dark'));
  const badges = useOwnerBadges(session, current && current.id);

  useEffect(() => {
    document.title = 'Cranezo | Owner portal';
    const expired = () => setSession(null);
    window.addEventListener('cranezo:owner-expired', expired);
    return () => window.removeEventListener('cranezo:owner-expired', expired);
  }, []);

  // an unknown or not allowed address: show the first page and correct the address
  useEffect(() => {
    if (current && wanted !== current.id) navigateTo(`/owner/${current.id}${wanted ? '' : window.location.search}`, { replace: true });
  }, [current, wanted]);

  if (!session) return <OwnerAuth onSignedIn={() => setSession(getSession())} onHome={() => onNavigate('/')} />;

  const signOut = () => { clearSession(); setSession(null); navigateTo('/owner', { replace: true }); };
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('cranezo_theme', next);
  };
  const go = (id) => { navigateTo(`/owner/${id}`); setMenuOpen(false); window.scrollTo(0, 0); };
  const role = session.kind === 'staff' ? `Employee of ${session.owner_name}` : session.kind === 'viewer' ? 'Admin view (read only)' : 'Owner';
  const items = pages.map((p) => ({ ...p, badge: badges[p.id], active: current && current.id === p.id, href: `/owner/${p.id}`, onGo: () => go(p.id) }));
  const waiting = Object.values(badges).reduce((sum, b) => sum + b.count, 0);

  // the same look as the admin panel
  return (
    <div className="cranezo-admin-layout op-in-admin" data-theme={theme}>
      <div className={`cranezo-sidebar-overlay ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(false)} />
      <aside className={`cranezo-sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="cranezo-sidebar-brand">
          <img src={logoImg} alt="Cranezo" />
          <button type="button" className="cranezo-mobile-close-btn" onClick={() => setMenuOpen(false)} title="Close menu"><X size={20} /></button>
        </div>
        <nav className="cranezo-sidebar-nav" aria-label="Main menu">
          <div className="cranezo-nav-group">
            <div className="cranezo-nav-section-title">OWNER PORTAL</div>
            <ul className="cranezo-nav-list">
              {items.map((item) => (
                <li key={item.id}>
                  <NavLink href={item.href} onGo={item.onGo} className={`cranezo-nav-item ${item.active ? 'active' : ''}`} aria-current={item.active ? 'page' : undefined}>
                    <item.icon size={18} />
                    <span>{item.label}</span>
                    <Count badge={item.badge} />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="cranezo-sidebar-footer">
          <button type="button" className="cranezo-nav-item cranezo-nav-item-logout" onClick={signOut}><LogOut size={18} /><span>Sign out</span></button>
        </div>
      </aside>

      <div className="cranezo-main-wrapper">
        <header className="cranezo-top-header">
          <div className="cranezo-header-left">
            <button type="button" className="cranezo-hamburger-btn" onClick={() => setMenuOpen((v) => !v)} title="Menu">
              <Menu size={20} />
              <Count badge={waiting} className="cz-bell-count" />
            </button>
            <div>
              <span className="cz-crumb">Owner portal</span>
              <h1 className="cranezo-header-title">{current ? current.label : 'Owner portal'}</h1>
            </div>
          </div>
          <div className="cranezo-header-right">
            <button type="button" className="cranezo-icon-button" onClick={toggleTheme} title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#3b82f6" />}
            </button>
            <div className="cranezo-user-pill">
              <div className="cranezo-user-avatar">{(session.name || 'O').slice(0, 1)}</div>
              <div className="cranezo-user-meta">
                <span className="cranezo-user-name">{session.name}</span>
                <span className="cranezo-user-role">{role}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="op-main">
          {session.kind === 'viewer' && (
            <div className="op-alert ok" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <span>Cranezo admin view of <strong>{session.name}</strong>. You can only look; nothing can be changed. This view ends in 2 hours.</span>
              <button type="button" className="op-link" onClick={() => { clearViewSession(); setSession(getSession()); window.close(); }}>Close</button>
            </div>
          )}
          {!current && <div className="op-alert bad">You do not have access to any page yet. Ask the owner to give you permissions.</div>}
          {current && current.id === 'overview' && <Overview />}
          {current && current.id === 'jobs' && <Jobs />}
          {current && current.id === 'cranes' && <OwnerCranes />}
          {current && current.id === 'operators' && <Operators />}
          {current && current.id === 'payments' && <Payments />}
          {current && current.id === 'team' && <OwnerTeam />}
        </main>
      </div>
    </div>
  );
}
