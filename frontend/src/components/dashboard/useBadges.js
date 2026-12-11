import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../../utils/api';
import { canView } from '../../utils/access';

const post = (path) => apiRequest(path, { method: 'POST', body: {} }).then((r) => r.data);

/**
 * How many things wait on each page: { 'crane-approvals': { count, danger }, ... }.
 * Reloaded when the page changes and every minute. A number that cannot be read is simply not shown.
 */
export const useBadges = (permissions, view) => {
  const [badges, setBadges] = useState({});

  const refresh = useCallback(async () => {
    if (!permissions) return;
    const next = {};
    const put = (page, count, danger = false) => {
      if (canView(permissions, page)) next[page] = { count: Number(count) || 0, danger };
    };
    const when = (page, path, use) => (canView(permissions, page) ? post(path).then(use).catch(() => {}) : null);

    await Promise.all([
      when('notifications', '/admin/alerts', (data) => {
        const of = (...keys) => data.items.filter((i) => keys.includes(i.key)).reduce((sum, i) => sum + i.count, 0);
        put('notifications', data.total);
        put('operators', of('documents'));
        put('crane-requests', of('no_crane'));
        put('bookings', of('emergencies'), true);
        put('reviews', of('low_reviews'));
        put('complaints', of('complaints'), true);
        put('payments', of('refunds', 'failed'), true);
        put('operator-conduct', of('operators_attention'));
      }),
      when('crane-approvals', '/admin/cranes/summary', (data) => put('crane-approvals', data.under_review)),
      when('crane-change-requests', '/admin/crane-change-requests', (data) => put('crane-change-requests', data.waiting)),
      when('support', '/admin/support/tickets/summary', (data) => put('support', data.needs_attention, data.emergency_open > 0)),
      when('leads', '/admin/leads/summary', (data) => put('leads', data.new)),
      when('settlements', '/admin/finance/settlements/balances', (data) => put('settlements', data.totals.owners)),
    ]);
    setBadges(next);
  }, [permissions]);

  useEffect(() => {
    refresh();
  }, [view, refresh]);

  useEffect(() => {
    const timer = setInterval(refresh, 60000);
    return () => clearInterval(timer);
  }, [refresh]);

  return [badges, refresh];
};
