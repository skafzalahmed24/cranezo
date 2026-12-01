'use strict';

// Publishes the full Terms & Conditions and Privacy Policy (src/constants/legalContent.js).
// It replaces the short starter text. Run it once; edit the pages in the admin panel after that.
const { TERMS, PRIVACY } = require('../constants/legalContent');

module.exports = {
  up: async (queryInterface) => {
    for (const page of [TERMS, PRIVACY]) {
      const row = {
        title: page.title,
        intro: page.intro,
        last_updated: page.last_updated,
        sections: JSON.stringify(page.sections),
        is_active: 0, // 0 = shown
        updated_at: new Date()
      };
      const [existing] = await queryInterface.sequelize.query(
        'SELECT id FROM legal_pages WHERE page_type = :t', { replacements: { t: page.page_type } }
      );
      if (existing.length) {
        await queryInterface.bulkUpdate('legal_pages', row, { page_type: page.page_type });
      } else {
        await queryInterface.bulkInsert('legal_pages', [{ ...row, page_type: page.page_type, created_at: new Date() }]);
      }
    }
  },

  // the previous text is not kept; roll back by editing the pages in the admin panel
  down: async () => {}
};
