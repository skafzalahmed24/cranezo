/** Crane capacity: a dropdown row such as "50 Ton". The owner can also type any number of tons. */
const { StaticDropdown, PriceMinimum } = require('../models');
const { DROPDOWN_TYPES } = require('../constants/dropdownTypes');

const MAX_TONS = 5000;
const tonsOf = (name) => {
  const n = parseFloat(String(name || ''));
  return Number.isFinite(n) ? n : Number.MAX_SAFE_INTEGER;
};
/** Smallest first, so a typed "23 Ton" sits between 20 and 30 */
const byTons = (nameKey) => (a, b) => tonsOf(a[nameKey]) - tonsOf(b[nameKey]);

/** The dropdown id for a typed number of tons; the row is made when it does not exist yet */
async function capacityIdForTons(value, fail) {
  const tons = Math.round(Number(value) * 10) / 10;
  if (!Number.isFinite(tons) || tons < 1 || tons > MAX_TONS) fail(`Capacity must be between 1 and ${MAX_TONS} tons.`);
  const rows = await StaticDropdown.findAll({ where: { dropdownType: DROPDOWN_TYPES.CRANE_CAPACITY, dropdownTypeStatus: 0 } });
  const found = rows.find((r) => tonsOf(r.dropdownName) === tons);
  if (found) return found.id;
  const name = `${tons} Ton`;
  const made = await StaticDropdown.create({
    dropdownName: name, dropdownDescription: name, dropdownType: DROPDOWN_TYPES.CRANE_CAPACITY, dropdownTypeStatus: 0
  });
  return made.id;
}

/**
 * The Cranezo minimum price per hour for a crane type and capacity. A capacity with no rule of its own (a typed one)
 * uses the rule of the next smaller size, so typing "51 Ton" does not get around the 50 Ton minimum.
 */
async function minimumRateFor(craneType, capacity) {
  const rules = await PriceMinimum.findAll({ where: { craneType } });
  if (!rules.length) return 0;
  const exact = rules.find((r) => r.capacity === capacity);
  if (exact) return Number(exact.minHourlyRate);
  const sizes = await StaticDropdown.findAll({ where: { id: [capacity, ...rules.map((r) => r.capacity)] } });
  const tons = new Map(sizes.map((s) => [s.id, tonsOf(s.dropdownName)]));
  const smaller = rules
    .filter((r) => tons.get(r.capacity) <= tons.get(capacity))
    .sort((a, b) => tons.get(b.capacity) - tons.get(a.capacity));
  return smaller.length ? Number(smaller[0].minHourlyRate) : 0;
}

module.exports = { capacityIdForTons, minimumRateFor, byTons, tonsOf };
