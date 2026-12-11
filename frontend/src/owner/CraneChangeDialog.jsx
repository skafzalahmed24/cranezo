import React, { useEffect, useState } from 'react';
import { call } from './ownerApi';

const CHOICES = [
  ['delete', 'Delete this crane', 'Remove it from your account'],
  ['transfer', 'Change owner', 'Give it to another Cranezo owner'],
  ['other', 'Others', 'Tell us what you need'],
];

/** The owner asks our team to delete a crane, move it to another owner, or something else. */
export function CraneChangeDialog({ crane, onClose, onSent }) {
  const [type, setType] = useState('');
  const [mobile, setMobile] = useState('');
  const [newOwner, setNewOwner] = useState(null);
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState('');

  // the new owner's details fill in by themselves once the full number is typed
  useEffect(() => {
    setNewOwner(null);
    if (type !== 'transfer' || mobile.length !== 10) return undefined;
    let alive = true;
    setError('');
    call('/owner/cranes/change-requests/find-owner', { mobile_number: mobile })
      .then((r) => { if (alive) setNewOwner(r.data); })
      .catch((e) => { if (alive) setError(e.message); });
    return () => { alive = false; };
  }, [type, mobile]);

  const ready = (type === 'delete' && agreed) || (type === 'transfer' && newOwner) || (type === 'other' && message.trim());

  const send = async () => {
    setBusy(true);
    setError('');
    try {
      const r = await call('/owner/cranes/change-requests/create', {
        crane_id: crane.id,
        type,
        new_owner_mobile: type === 'transfer' ? mobile : undefined,
        message: message.trim() || undefined,
      });
      setDone(r.data.popup_message);
      onSent();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="op-modal-bg" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="op-modal" role="dialog" aria-modal="true">
        {done ? (
          <>
            <h3>Request sent</h3>
            <p>{done}</p>
            <button type="button" className="op-btn" onClick={onClose}>OK</button>
          </>
        ) : (
          <>
            <h3>Request for {crane.registration_number}</h3>
            {CHOICES.map(([id, title, hint]) => (
              <label className={`op-choice${type === id ? ' on' : ''}`} key={id}>
                <input type="radio" name="change-type" checked={type === id} onChange={() => { setType(id); setError(''); }} />
                <span><strong>{title}</strong><span className="op-muted small">{hint}</span></span>
              </label>
            ))}

            {type === 'delete' && (
              <>
                <div className="op-alert bad">
                  All previous jobs, orders and payment history of this crane will be deleted from your account. You cannot undo this.
                </div>
                <label className="op-check">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  <span>I understand and want to delete this crane</span>
                </label>
              </>
            )}

            {type === 'transfer' && (
              <>
                <label>New owner’s mobile number
                  <input inputMode="numeric" maxLength={10} value={mobile} onChange={(e) => { setMobile(e.target.value.replace(/\D/g, '')); setError(''); }} />
                </label>
                {newOwner && (
                  <div className="op-alert ok">
                    <strong>{newOwner.full_name || newOwner.company_name}</strong>
                    <div>{[newOwner.company_name, newOwner.member_id, newOwner.mobile_number, newOwner.city].filter(Boolean).join(' · ')}</div>
                  </div>
                )}
              </>
            )}

            {type && (
              <label>{type === 'other' ? 'What do you need?' : 'Note (optional)'}
                <textarea rows={type === 'other' ? 4 : 2} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
            )}

            {error && <div className="op-alert bad">{error}</div>}
            <div className="op-row" style={{ marginTop: 12 }}>
              <button type="button" className="op-btn" disabled={busy || !ready} onClick={send}>{busy ? 'Please wait…' : 'Send request'}</button>
              <button type="button" className="op-btn ghost" onClick={onClose}>Cancel</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
