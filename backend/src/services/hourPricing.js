/**
 * Longer bookings, lower price. A crane has an hourly rate, a minimum number of hours, and optional discount tiers:
 *
 *   [{ hours: 3, type: 'percent', value: 5 }, { hours: 4, type: 'amount', value: 200 }]
 *
 * A booking gets the tier with the most hours that it reaches: "5% off from 3 hours, ₹200 off from 4 hours".
 * This is the only place the discount is calculated, so search, requests, bookings and owner screens always agree.
 */
const MAX_TIERS = 10;
const MAX_TIER_HOURS = 240;
const MAX_PERCENT = 90;
const DISCOUNT_TYPES = ['percent', 'amount'];

const r2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

const tiersOf = (list) => (Array.isArray(list) ? [...list] : []).sort((a, b) => a.hours - b.hours);

/** Price of `hours` hours: the regular price, what is taken off, and what the customer pays for the crane */
function hireFor(hourlyRate, discounts, hours) {
  const regular = r2(Number(hourlyRate) * hours);
  const tier = tiersOf(discounts).filter((t) => t.hours <= hours).pop() || null;
  let off = 0;
  if (tier) off = tier.type === 'percent' ? r2((regular * Number(tier.value)) / 100) : r2(Math.min(Number(tier.value), regular));
  const price = r2(regular - off);
  return {
    hours,
    regular_price: regular,
    discount_amount: off,
    discount_percent: regular > 0 ? Math.round((off / regular) * 1000) / 10 : 0,
    price,
    per_hour: hours > 0 ? r2(price / hours) : 0
  };
}

/** The price list a customer or owner reads: the minimum booking, then every tier */
function priceTable(hourlyRate, discounts, minimumHours) {
  const start = Math.max(1, Number(minimumHours) || 1);
  const hours = [...new Set([start, ...tiersOf(discounts).map((t) => t.hours).filter((h) => h > start)])];
  return hours.map((h) => hireFor(hourlyRate, discounts, h));
}

/**
 * Checks and normalises what the owner typed. Returns the tiers sorted by hours.
 * @param {Array|string|null} input the list (or its JSON text)
 * @param {{hourlyRate:number, minimumHours:number, minHourlyRate?:number}} crane minHourlyRate is the admin's floor
 * @param {Function} fail builds the error to throw from a message
 */
function cleanDiscounts(input, { hourlyRate, minimumHours, minHourlyRate = 0 }, fail) {
  let list = input;
  if (list === null || list === undefined || list === '') return [];
  if (typeof list === 'string') {
    try { list = JSON.parse(list); } catch (e) { throw fail('hour_discounts must be a list.'); }
  }
  if (!Array.isArray(list)) throw fail('hour_discounts must be a list.');
  if (list.length > MAX_TIERS) throw fail(`You can add up to ${MAX_TIERS} hour discounts.`);

  const tiers = list.map((t) => {
    const hours = Number(t && t.hours);
    const type = String((t && t.type) || 'percent').toLowerCase();
    const value = Number(t && t.value);
    if (!Number.isInteger(hours) || hours <= minimumHours || hours > MAX_TIER_HOURS) {
      throw fail(`A discount must start above your minimum of ${minimumHours} hours (up to ${MAX_TIER_HOURS}).`);
    }
    if (!DISCOUNT_TYPES.includes(type)) throw fail(`${hours} hours: discount type must be percent or amount.`);
    if (!Number.isFinite(value) || value <= 0) throw fail(`${hours} hours: enter a discount greater than 0.`);
    if (type === 'percent' && value > MAX_PERCENT) throw fail(`${hours} hours: the discount cannot be more than ${MAX_PERCENT}%.`);
    return { hours, type, value: r2(value) };
  }).sort((a, b) => a.hours - b.hours);

  if (new Set(tiers.map((t) => t.hours)).size !== tiers.length) throw fail('Each number of hours can have only one discount.');

  for (const t of tiers) {
    const at = hireFor(hourlyRate, tiers, t.hours);
    const before = hireFor(hourlyRate, tiers, t.hours - 1);
    if (at.price < before.price) {
      throw fail(`${t.hours} hours would cost ₹${at.price}, less than ${t.hours - 1} hours (₹${before.price}). Lower this discount.`);
    }
    if (minHourlyRate > 0 && at.per_hour < minHourlyRate) {
      throw fail(`${t.hours} hours works out to ₹${at.per_hour} per hour, below the Cranezo minimum of ₹${minHourlyRate} for this crane.`);
    }
  }
  return tiers;
}

module.exports = { hireFor, priceTable, cleanDiscounts, MAX_TIERS };
