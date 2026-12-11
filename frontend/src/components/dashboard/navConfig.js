// The admin panel's menu in one place: 8 big boxes, each holding a few pages.
import {
  LayoutDashboard, Bell, BarChart3, ShieldCheck, UserPlus, CalendarCheck2, Search, Star, CreditCard, Wallet, Repeat,
  Percent, SlidersHorizontal, LifeBuoy, MessageSquareWarning, AlertTriangle, Users, Briefcase, HardHat, Construction,
  Images, Megaphone, FileText, Settings, Smartphone, UserCog, DatabaseZap, ArrowLeftRight,
} from 'lucide-react';

// The side menu: sections with their names.
export const GROUPS = [
  {
    id: 'main', label: 'Main', color: '#f59e0b',
    pages: [{ id: 'dashboard', label: 'Dashboard', hint: 'Today at a glance', icon: LayoutDashboard }],
  },
  {
    id: 'management', label: 'Management', color: '#22c55e',
    pages: [
      { id: 'users', label: 'Users', hint: 'People who book', icon: Users },
      { id: 'owners', label: 'Owners', hint: 'Fleet owners', icon: Briefcase },
      { id: 'operators', label: 'Operators', hint: 'Drivers and documents', icon: HardHat },
      { id: 'cranes', label: 'Cranes', hint: 'Whole fleet', icon: Construction },
      { id: 'crane-approvals', label: 'Crane Approvals', hint: 'New cranes to check', icon: ShieldCheck },
      { id: 'crane-change-requests', label: 'Owner Requests', hint: 'Delete or move a crane', icon: ArrowLeftRight },
    ],
  },
  {
    id: 'operations', label: 'Operations', color: '#3b82f6',
    pages: [
      { id: 'payments', label: 'Transaction History', hint: 'Every payment', icon: CreditCard },
      { id: 'bookings', label: 'Bookings', hint: 'All jobs', icon: CalendarCheck2 },
      { id: 'crane-requests', label: 'Crane Requests', hint: 'Searches to follow up', icon: Search },
      { id: 'settlements', label: 'Settlements', hint: 'Pay and collect', icon: Wallet },
      { id: 'operator-conduct', label: 'Operator Conduct', hint: 'Cards and inactivity', icon: AlertTriangle },
      { id: 'complaints', label: 'Complaints', hint: 'Disputes', icon: MessageSquareWarning },
      { id: 'reviews', label: 'Reviews', hint: 'Customer ratings', icon: Star },
    ],
  },
  {
    id: 'insights', label: 'Insights', color: '#a855f7',
    pages: [{ id: 'reports', label: 'Reports & Analytics', hint: 'Numbers and charts', icon: BarChart3 }],
  },
  {
    id: 'system', label: 'System', color: '#ec4899',
    pages: [
      { id: 'notifications', label: 'Notifications', hint: 'Everything waiting', icon: Bell },
      { id: 'leads', label: 'Join Requests', hint: 'Website sign-ups', icon: UserPlus },
      { id: 'banners', label: 'Banners', hint: 'Pictures in the app', icon: Images },
      { id: 'support', label: 'Support', hint: 'Requests and FAQs', icon: LifeBuoy },
      { id: 'announcements', label: 'Announcements', hint: 'Send a message', icon: Megaphone },
      { id: 'legal', label: 'Legal Pages', hint: 'Terms and privacy', icon: FileText },
      { id: 'platform-fee', label: 'Platform Fee', hint: 'Our commission', icon: Percent },
      { id: 'pricing-rules', label: 'Pricing Rules', hint: 'Rates and limits', icon: SlidersHorizontal },
      { id: 'subscriptions', label: 'Subscriptions', hint: 'Owner plans', icon: Repeat },
      { id: 'app-versions', label: 'App Versions', hint: 'Force updates', icon: Smartphone },
      { id: 'settings', label: 'Settings', hint: 'Types and options', icon: Settings },
    ],
  },
  {
    id: 'access', label: 'Access', color: '#94a3b8',
    pages: [
      { id: 'admin-access', label: 'Admins & Roles', hint: 'Staff logins', icon: UserCog },
      // Hidden from the menu (this also closes /admin/clear-data). Uncomment to bring it back.
      // { id: 'clear-data', label: 'Clear Database', hint: 'Danger zone', icon: DatabaseZap },
    ],
  },
];

export const PAGES = GROUPS.flatMap((group) => group.pages.map((page) => ({ ...page, group })));

/** Things the admin must act on, shown as big boxes on the dashboard */
export const QUICK_ACTIONS = [
  ['crane-approvals', 'Crane approvals', 'cranes to approve'],
  ['crane-change-requests', 'Owner requests', 'delete or owner change'],
  ['payments', 'Payments', 'to refund or failed'],
  ['settlements', 'Settlements', 'owners to settle'],
  ['complaints', 'Complaints', 'open'],
  ['support', 'Support', 'need a reply'],
  ['leads', 'Join requests', 'new'],
  ['operators', 'Operator documents', 'to check'],
  ['crane-requests', 'No crane found', 'customers to call'],
  ['bookings', 'Emergencies', 'in the last 24 hours'],
  ['reviews', 'Low reviews', 'this week'],
  ['operator-conduct', 'Operator conduct', 'inactive or removed app'],
];

// detail screens live under their list: /admin/owners/<id>
const DETAIL = { users: 'user-details', owners: 'owner-details', operators: 'operator-details', cranes: 'crane-details' };
const LIST_OF = Object.fromEntries(Object.entries(DETAIL).map(([list, detail]) => [detail, list]));
export const listOf = (view) => LIST_OF[view] || view;

export const viewPath = (view, id) => {
  if (view === 'crane-matching') return '/admin/crane-requests';
  const list = listOf(view);
  return `/admin/${list}${id ? `/${encodeURIComponent(id)}` : ''}`;
};

/** /admin/owners/<id> -> { view: 'owner-details', id } */
export const parseAdminPath = (path) => {
  const [, first = 'dashboard', second] = path.replace(/\/+$/, '').split('/').filter(Boolean);
  if (!PAGES.some((p) => p.id === first)) return { view: 'dashboard', id: null, unknown: true };
  if (second && DETAIL[first]) return { view: DETAIL[first], id: decodeURIComponent(second) };
  return { view: first, id: null, unknown: Boolean(second) };
};
