import React, { useEffect, useState } from 'react';
import logoImg from '../assets/logo.png';
import { API_BASE } from '../utils/api';
import './register.css';

const ROLES = [['customer', 'Customer', 'I need a crane'], ['owner', 'Crane owner', 'I have a crane'], ['operator', 'Operator', 'I drive a crane']];
const EMPTY = { full_name: '', mobile_number: '', city: '', kind: '', website: '' };

/** /register: the short form opened from the poster QR code. It is not linked from the website. */
export default function RegisterPage() {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  // keep search engines away: people reach this page from the QR code or the link
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const ready = form.full_name.trim() && form.mobile_number.replace(/\D/g, '').length >= 10 && form.city.trim() && form.kind;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/public/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload || payload.status !== 1) throw new Error((payload && payload.message) || 'Could not send. Please try again.');
      setDone(true);
    } catch (err) {
      // fetch itself fails with a TypeError when there is no network
      setError(err instanceof TypeError ? 'No connection. Please check your internet and try again.' : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="rg">
      <div className="rg-card">
        <img className="rg-logo" src={logoImg} alt="Cranezo" />
        {done ? (
          <div className="rg-done" role="status">
            <h1>Thank you!</h1>
            <p>You are registered. Our team will contact you on <strong>{form.mobile_number}</strong>.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h1>Register</h1>
            <p className="rg-muted">Book, track and pay for cranes in one app.</p>
            <label>Name
              <input value={form.full_name} onChange={(e) => set({ full_name: e.target.value })} autoComplete="name" maxLength={160} />
            </label>
            <label>Mobile number
              <input inputMode="numeric" value={form.mobile_number} onChange={(e) => set({ mobile_number: e.target.value.replace(/[^\d+ ]/g, '').slice(0, 14) })} autoComplete="tel" placeholder="10 digit number" />
            </label>
            <label>City
              <input value={form.city} onChange={(e) => set({ city: e.target.value })} autoComplete="address-level2" maxLength={200} />
            </label>
            <fieldset>
              <legend>I am</legend>
              {ROLES.map(([id, name, hint]) => (
                <label key={id} className={`rg-role ${form.kind === id ? 'on' : ''}`}>
                  <input type="radio" name="kind" checked={form.kind === id} onChange={() => set({ kind: id })} />
                  <span>{name}<small>{hint}</small></span>
                </label>
              ))}
            </fieldset>
            <input className="rg-hp" tabIndex="-1" autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={(e) => set({ website: e.target.value })} />
            {error && <p className="rg-error" role="alert">{error}</p>}
            <button type="submit" disabled={busy || !ready}>{busy ? 'Sending…' : 'Register'}</button>
            <p className="rg-small">By registering you agree that Cranezo may call or message you. <a href="/privacy">Privacy policy</a></p>
          </form>
        )}
      </div>
    </main>
  );
}
