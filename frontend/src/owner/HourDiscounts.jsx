import React from 'react';
import { inr } from './ownerApi';

// same rule as the server (backend/src/services/hourPricing.js): the tier with the most hours that the booking reaches
const priceFor = (rate, tiers, hours) => {
  const regular = rate * hours;
  const tier = tiers.filter((t) => t.hours <= hours).sort((a, b) => a.hours - b.hours).pop();
  const off = tier ? (tier.type === 'percent' ? (regular * tier.value) / 100 : Math.min(tier.value, regular)) : 0;
  return { regular, price: Math.round((regular - off) * 100) / 100 };
};

/** The rows the owner typed, as the server wants them (empty rows are left out) */
export const toDiscounts = (rows) => rows
  .filter((r) => r.hours && r.value)
  .map((r) => ({ hours: Number(r.hours), type: r.type, value: Number(r.value) }));

/** "Book longer, pay less": the owner adds a discount from a number of hours and sees the price the customer gets */
export function HourDiscounts({ rate, minimumHours, rows, onChange }) {
  const min = Math.max(8, Number(minimumHours) || 8);
  const hourly = Number(rate) || 0;
  const tiers = toDiscounts(rows);
  const change = (i, patch) => onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const add = () => {
    const last = Math.max(min, ...rows.map((r) => Number(r.hours) || 0));
    onChange([...rows, { hours: String(last + 1), type: 'percent', value: '' }]);
  };
  const table = hourly > 0 ? [min, ...tiers.map((t) => t.hours).filter((h) => h > min).sort((a, b) => a - b)] : [];

  return (
    <div className="wide">
      <strong>Discount for longer bookings</strong> <span className="op-muted small">(optional)</span>
      {rows.map((r, i) => (
        <div className="op-row" key={i} style={{ marginTop: 8, alignItems: 'flex-end' }}>
          <label>From hours<input inputMode="numeric" value={r.hours} onChange={(e) => change(i, { hours: e.target.value.replace(/\D/g, '') })} /></label>
          <label>Discount type
            <select value={r.type} onChange={(e) => change(i, { type: e.target.value })}>
              <option value="percent">Percentage (%)</option>
              <option value="amount">Amount (₹)</option>
            </select>
          </label>
          <label>{r.type === 'percent' ? 'Percent off' : '₹ off'}<input inputMode="decimal" value={r.value} onChange={(e) => change(i, { value: e.target.value.replace(/[^\d.]/g, '') })} /></label>
          <button type="button" className="op-btn ghost" onClick={() => onChange(rows.filter((_, j) => j !== i))}>Remove</button>
        </div>
      ))}
      {rows.length < 10 && <div style={{ marginTop: 8 }}><button type="button" className="op-btn ghost" onClick={add}>+ Add discount</button></div>}
      {table.length > 1 && (
        <div style={{ marginTop: 10 }}>
          <span className="op-muted small">Customers will see:</span>
          {[...new Set(table)].map((h) => {
            const p = priceFor(hourly, tiers, h);
            return (
              <div key={h}>
                {h} hours: <strong>{inr(p.price)}</strong>
                {p.price < p.regular && <span className="op-muted small"> <s>{inr(p.regular)}</s> save {inr(p.regular - p.price)}</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
