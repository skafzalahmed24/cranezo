import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../utils/api';
import { PageHeader, Section, ErrorBox, OkBox, input, label, muted, inr } from './financeUi';

const EXAMPLE = { hire: 2500, charges: 325, gst: 18 };

/** Admin > Platform Fee: the % the platform keeps from every job. Only the Super Admin can change it. */
export const PlatformFee = () => {
  const [current, setCurrent] = useState(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [gstOn, setGstOn] = useState(true);
  const [gstValue, setGstValue] = useState('18');
  const [gstSaved, setGstSaved] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await apiRequest('/admin/finance/settings', { method: 'POST' });
        setCurrent(res.data.platform_fee_percent);
        setValue(String(res.data.platform_fee_percent));
        setGstOn(res.data.gst_enabled !== false);
        setGstValue(String(res.data.gst_percent ?? 18));
        setGstSaved({ on: res.data.gst_enabled !== false, pct: Number(res.data.gst_percent ?? 18) });
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  const save = async () => {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const res = await apiRequest('/admin/finance/settings', { method: 'PUT', body: { platform_fee_percent: Number(value) } });
      setCurrent(res.data.platform_fee_percent);
      setNotice(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const saveGst = async () => {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const res = await apiRequest('/admin/finance/settings', { method: 'PUT', body: { gst_enabled: gstOn, gst_percent: Number(gstValue) } });
      setGstSaved({ on: res.data.gst_enabled, pct: res.data.gst_percent });
      setNotice(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // live example so the effect of the % is obvious
  const pct = Number(value) || 0;
  const taxable = EXAMPLE.hire + EXAMPLE.charges;
  const gst = Math.round(taxable * EXAMPLE.gst) / 100;
  const total = taxable + gst;
  const fee = Math.round(taxable * pct) / 100;

  return (
    <div className="cranezo-content-view animate-fade-in">
      <PageHeader title="Platform Fee" subtitle="The share the platform keeps from every completed job. It is taken from the job amount before GST." />
      <ErrorBox message={error} />
      <OkBox message={notice} />

      <Section title="Fee percentage">
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ width: 180 }}>
            <label style={label}>Platform fee (%)</label>
            <input type="number" min="0" max="50" step="0.25" style={input} value={value} onChange={(e) => setValue(e.target.value)} />
          </div>
          <button type="button" className="cranezo-btn-primary-amber" disabled={saving || value === '' || Number(value) === current} onClick={save}>
            {saving ? 'Saving...' : 'Save fee'}
          </button>
          {current !== null && <span style={muted}>Current: {current}%</span>}
        </div>
        <p style={{ ...muted, marginTop: 12 }}>
          A new fee applies to jobs completed after you save. Completed jobs keep the fee they were completed with, so owners' past earnings never change.
          Only the Super Admin account can change this.
        </p>
      </Section>

      <Section title="GST on every job">
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', paddingBottom: 10 }}>
            <input type="checkbox" checked={gstOn} onChange={(e) => setGstOn(e.target.checked)} />
            Add GST to bookings
          </label>
          <div style={{ width: 180 }}>
            <label style={label}>GST (%)</label>
            <input type="number" min="0" max="28" step="0.5" style={input} disabled={!gstOn} value={gstValue} onChange={(e) => setGstValue(e.target.value)} />
          </div>
          <button
            type="button"
            className="cranezo-btn-primary-amber"
            disabled={saving || gstValue === '' || (gstSaved && gstSaved.on === gstOn && gstSaved.pct === Number(gstValue))}
            onClick={saveGst}
          >
            {saving ? 'Saving...' : 'Save GST'}
          </button>
        </div>
        <p style={{ ...muted, marginTop: 12 }}>
          GST is added to the job amount for every owner (default 18%, on). It applies to new bookings only; existing bookings keep their GST.
          The platform fee is never charged on GST.
        </p>
      </Section>

      <Section title="Example with this fee">
        <table className="cranezo-table" style={{ maxWidth: 520 }}>
          <tbody>
            <tr><td>Crane hire</td><td style={{ textAlign: 'right' }}>{inr(EXAMPLE.hire)}</td></tr>
            <tr><td>Owner's additional charges</td><td style={{ textAlign: 'right' }}>{inr(EXAMPLE.charges)}</td></tr>
            <tr><td>GST ({EXAMPLE.gst}%)</td><td style={{ textAlign: 'right' }}>{inr(gst)}</td></tr>
            <tr><td><strong>Job amount with GST</strong> (online payment fee is added for the customer)</td><td style={{ textAlign: 'right' }}><strong>{inr(total)}</strong></td></tr>
            <tr><td>Platform fee ({pct}% of {inr(taxable)})</td><td style={{ textAlign: 'right', color: '#f59e0b' }}>{inr(fee)}</td></tr>
            <tr><td><strong>Owner receives</strong> (pays operator and GST from this)</td><td style={{ textAlign: 'right' }}><strong>{inr(total - fee)}</strong></td></tr>
          </tbody>
        </table>
      </Section>
    </div>
  );
};

export default PlatformFee;
