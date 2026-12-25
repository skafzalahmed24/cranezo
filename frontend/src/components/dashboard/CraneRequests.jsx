import { useQueryState } from '../../utils/router';
import React, { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../../utils/api';
import { PageHeader, Section, Stats, Table, Badge, ErrorBox, Pager, input, muted, inr, when } from './financeUi';

const SIZE = 20;
const TONE = { searching: 'warn', accepted: 'warn', confirmed: 'good', expired: 'bad', payment_expired: 'bad', cancelled: 'bad', not_found: 'bad' };
const FILTERS = [
  ['needs_action', 'Leads (call customer)'],
  ['searching', 'Searching now'],
  ['accepted', 'Waiting for advance'],
  ['confirmed', 'Booked'],
  ['expired', 'Nobody accepted'],
  ['payment_expired', 'Advance not paid'],
  ['', 'All'],
];

const LEAD_TEXT = { new: 'Request received', contacted: 'Our team contacted you', forwarded: 'Arranging your crane', no_service: 'No service in your area yet', closed: 'Closed' };

/** Admin > Crane Requests: every Rapido-style request; "no crane found" ones are handled by the team */
export const CraneRequests = () => {
  const [summary, setSummary] = useState(null);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useQueryState('page', 0);
  const [status, setStatus] = useQueryState('status', 'needs_action');
  const [notes, setNotes] = useState({});
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const body = { min: page * SIZE, max: (page + 1) * SIZE };
      if (status) body.status = status;
      const [list, sum] = await Promise.all([
        apiRequest('/admin/crane-requests', { method: 'POST', body }),
        apiRequest('/admin/crane-requests/summary', { method: 'POST' }),
      ]);
      setRows(list.data);
      setTotal(list.pagination ? list.pagination.total : list.data.length);
      setSummary(sum.data);
    } catch (err) {
      setError(err.message);
    }
  }, [page, status]);

  useEffect(() => {
    load();
  }, [load]);

  // without a status only the note is added to the history
  const update = async (r, adminStatus) => {
    try {
      await apiRequest('/admin/crane-requests/update', {
        method: 'PUT',
        body: { request_id: r.request_id, admin_status: adminStatus, activity: notes[r.request_id] || '' },
      });
      setNotes((n) => ({ ...n, [r.request_id]: '' }));
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="cranezo-content-view animate-fade-in">
      <PageHeader
        title="Crane Requests"
        subtitle="Customer requests come to the Cranezo team. Call the customer, arrange a crane and record each step: New, Contacted, Forwarded, Closed."
      />
      <ErrorBox message={error} />
      {summary && (
        <Stats
          items={[
            { label: 'New leads', value: summary.not_found_new, color: summary.not_found_new ? '#ef4444' : undefined },
            { label: 'Searching now', value: summary.searching },
            { label: 'Waiting for advance', value: summary.awaiting_payment },
            { label: 'Expired (24h)', value: summary.expired_today },
          ]}
        />
      )}
      <Section
        title="Requests"
        right={(
          <select className="cranezo-select-dropdown" value={status} onChange={(e) => { setPage(0); setStatus(e.target.value); }}>
            {FILTERS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
        )}
      >
        <Table
          headers={['Created', 'Request', 'Crane', 'Where / when', 'Offer', 'Customer', 'Status', status === 'needs_action' ? 'Team action' : 'Note']}
          rows={rows.map((r) => [
            when(r.created_at),
            <strong key="c">{r.request_code}</strong>,
            r.crane_title,
            <div key="w">
              <div>{r.location}</div>
              {!r.in_service_area && (
                <Badge tone="bad">{r.nearest_crane_km === null ? 'No cranes yet' : `Outside service area - nearest crane ${r.nearest_crane_km} km`}</Badge>
              )}
              <div style={muted}>{when(r.start_at)} · {r.duration_label}</div>
            </div>,
            <div key="o">
              {r.offer_amount > 0 ? inr(r.offer_amount) : '-'}
              {r.raise_count > 0 && <div style={muted}>raised {r.raise_count}x</div>}
            </div>,
            r.customer ? (
              <div key="cu">
                <div>{r.customer.name}</div>
                <div style={muted}>{r.customer.contact}</div>
              </div>
            ) : '-',
            <div key="s">
              <Badge tone={TONE[r.status]}>{r.status_label}</Badge>
              {r.status === 'not_found' && <div style={{ ...muted, marginTop: 4 }}>Customer sees: {LEAD_TEXT[r.admin_status] || LEAD_TEXT.new}</div>}
            </div>,
            r.status === 'not_found' ? (
              <div key="a" style={{ minWidth: 220 }}>
                {r.note && <div style={{ ...muted, marginBottom: 6 }}>Customer: "{r.note}"</div>}
                <input
                  style={{ ...input, marginBottom: 6 }}
                  placeholder="What was discussed?"
                  value={notes[r.request_id] || ''}
                  onChange={(e) => setNotes({ ...notes, [r.request_id]: e.target.value })}
                />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {[['contacted', 'Contacted'], ['forwarded', 'Forwarded'], ['no_service', 'No service here'], ['closed', 'Closed']].map(([value, text]) => (
                    <button key={value} type="button" className={r.admin_status === value ? 'cranezo-btn-primary-amber' : 'cranezo-btn-secondary'} onClick={() => update(r, value)}>{text}</button>
                  ))}
                  <button type="button" className="cranezo-btn-secondary" disabled={!notes[r.request_id]} onClick={() => update(r)}>Add note</button>
                </div>
                {r.admin_note && <div style={{ ...muted, marginTop: 8, whiteSpace: 'pre-line' }}>{r.admin_note}</div>}
              </div>
            ) : (r.admin_note || '-'),
          ])}
          empty="Nothing here."
          minWidth={1100}
        />
        <Pager page={page} size={SIZE} total={total} onPage={setPage} />
      </Section>
    </div>
  );
};

export default CraneRequests;
