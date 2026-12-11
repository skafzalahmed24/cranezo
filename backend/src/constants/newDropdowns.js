// Dropdown rows added after the first release: used by the migration (live database) and the seeder (new database)
const NEW_DROPDOWNS = [
  // type 1: languages. Their ids are fixed because the app picks the translation by id (utils/LocaleHelper.kt)
  [1, 'தமிழ்', 'தமிழில் தொடரவும்', 901],
  [1, 'ಕನ್ನಡ', 'ಕನ್ನಡದಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ', 902],
  [1, 'മലയാളം', 'മലയാളത്തിൽ തുടരുക', 903],
  // type 16: the vehicles an operator can drive (the admin can add more in Settings)
  [16, 'Crane Operator', 'Crane Operator'],
  [16, 'Hydra Operator', 'Hydra Operator'],
  [16, 'Franna Operator', 'Franna Operator'],
  [16, 'Trailer Driver', 'Trailer Driver']
];

/** Adds the rows that are missing; safe to run any number of times */
async function addNewDropdowns(queryInterface) {
  const now = new Date();
  for (const [type, name, description, id] of NEW_DROPDOWNS) {
    const [found] = await queryInterface.sequelize.query(
      'SELECT id FROM static_dropdowns WHERE dropdown_type = :type AND LOWER(dropdown_name) = LOWER(:name) LIMIT 1',
      { replacements: { type, name } }
    );
    if (!found.length) {
      await queryInterface.bulkInsert('static_dropdowns', [{
        ...(id ? { id } : {}),
        dropdown_name: name, dropdown_description: description, dropdown_type: type, dropdown_type_status: 0, created_at: now, updated_at: now
      }]);
    }
  }
}

module.exports = { addNewDropdowns };
