/** The vehicles an operator can drive (Crane, Hydra, Franna, Trailer ...): dropdown type 16, managed by the admin */
const { StaticDropdown } = require('../models');
const { DROPDOWN_TYPES } = require('../constants/dropdownTypes');

/** Checks the ids ticked on the form. Accepts [1,2] or "1,2". */
async function cleanCategories(input, fail) {
  const list = Array.isArray(input) ? input : String(input || '').split(',');
  const ids = [...new Set(list.filter((v) => String(v).trim() !== '').map(Number))];
  if (!ids.length) return [];
  const rows = await StaticDropdown.findAll({ where: { id: ids.filter(Number.isInteger), dropdownType: DROPDOWN_TYPES.OPERATOR_CATEGORY } });
  if (rows.length !== ids.length) fail('Please choose the vehicles from the list.');
  return ids;
}

/** id -> name, to show the ticked vehicles */
async function categoryNames() {
  const rows = await StaticDropdown.findAll({ where: { dropdownType: DROPDOWN_TYPES.OPERATOR_CATEGORY } });
  return new Map(rows.map((r) => [r.id, r.dropdownName]));
}

const namedCategories = (ids, names) => (Array.isArray(ids) ? ids : [])
  .filter((id) => names.has(id))
  .map((id) => ({ id, name: names.get(id) }));

module.exports = { cleanCategories, categoryNames, namedCategories };
