import { useQueryState } from '../../utils/router';
import React, { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../../utils/api';
import { PageHeader, Section, Table, Badge, ErrorBox, input, muted, when } from './financeUi';

const FILTERS = [['0', 'Waiting'], ['1', 'Approved'], ['2', 'Rejected'], ['', 'All']];
const TONE = { 0: 'warn', 1: 'good', 2: 'bad' };

const WHAT_HAPPENS = {
  delete: 'The crane and its job, order and payment history disappear from the owner. The same registration number can be added again.',
  transfer: 'The crane moves to the new owner. The current operator is removed from it.',
  other: 'This only marks the request as done. Make any change yourself first.',
};

const Person = ({ p }) => (p ? (
  <div>
    <div>{p.full_name || p.company_name || p.member_id}</div>
    <div style={muted}>{[p.mobile_number, p.member_id].filter(Boolean).join(' · ')}</div>
  </div>
) : '-');

/** Admin > Owner Requests: delete a crane, move it to another owner, or something else (Super Admin only) */
export const CraneChangeRequests = ({ onReviewed }) => {
  const [status, setStatus] = useQueryState('status', '0');
  const [rows, setRows] = useState([]);
  const [notes, setNotes] = useState({});
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const res = await apiRequest('/admin/crane-change-requests', {
        method: 'POST',
        body: status === '' ? {} : { status: Number(status) },
      });
      setRows(res.data.items);
    } catch (err) {
      setError(err.message);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const review = async (r, action) => {
    const note = (notes[r.id] || '').trim();
    if (action === 'reject' && !note) {
      setError('Write a short reason in the note box before rejecting.');
      return;
    }
    if (action === 'approve' && !window.confirm(`${r.type_label}: ${r.crane?.registration_number}\n\n${WHAT_HAPPENS[r.type]}\n\nApprove?`)) return;
    setBusy(r.id);
    setError('');
    try {
      await apiRequest('/admin/crane-change-requests/review', { method: 'PUT', body: { id: r.id, action, note } });
      await load();
      if (onReviewed) onReviewed();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="cranezo-content-view animate-fade-in">
      <PageHeader
        title="Owner Requests"
        subtitle="Owners ask here to delete a crane or move it to another owner. Please review within 3 to 4 working days."
      />
      <ErrorBox message={error} />
      <Section
        title="Requests"
        right={(
          <select className="cranezo-select-dropdown" value={status} onChange={(e) => setStatus(e.target.value)}>
            {FILTERS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
        )}
      >
        <Table
          headers={['Request', 'Crane and owner', 'Details', 'Action']}
          rows={rows.map((r) => [
            <div key="t">
              <strong>{r.type_label}</strong>
              <div style={muted}>{when(r.created_at)}</div>
              <div style={{ marginTop: 4 }}><Badge tone={TONE[r.status]}>{r.status_label}</Badge></div>
            </div>,
            <div key="c" style={{ whiteSpace: 'normal' }}>
              <div>{r.crane?.registration_number || '-'}</div>
              <div style={{ ...muted, marginBottom: 6 }}>{[r.crane?.crane_code, r.crane?.name].filter(Boolean).join(' · ')}</div>
              <Person p={r.owner} />
            </div>,
            <div key="d" style={{ whiteSpace: 'normal' }}>
              {r.new_owner && (
                <>
                  <div style={muted}>New owner</div>
                  <Person p={r.new_owner} />
                </>
              )}
              {r.message && <div>"{r.message}"</div>}
              {!r.new_owner && !r.message && '-'}
            </div>,
            r.status === 0 ? (
              <div key="a" style={{ minWidth: 200 }}>
                <input
                  style={{ ...input, marginBottom: 6 }}
                  placeholder="Note to owner (needed to reject)"
                  value={notes[r.id] || ''}
                  onChange={(e) => setNotes({ ...notes, [r.id]: e.target.value })}
                />
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="cranezo-btn-primary-amber" disabled={busy === r.id} onClick={() => review(r, 'approve')}>Approve</button>
                  <button type="button" className="cranezo-btn-danger-outline" disabled={busy === r.id} onClick={() => review(r, 'reject')}>Reject</button>
                </div>
              </div>
            ) : (
              <div key="a" style={{ whiteSpace: 'normal' }}>
                <div style={muted}>{when(r.reviewed_at)}</div>
                {r.admin_note}
              </div>
            ),
          ])}
          empty="No requests here."
          minWidth={720}
        />
      </Section>
    </div>
  );
};

export default CraneChangeRequests;
