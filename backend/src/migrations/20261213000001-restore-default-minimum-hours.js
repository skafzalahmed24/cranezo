'use strict';

/**
 * Removes the 8 hour minimum: new cranes default to 4 hours again.
 * Cranes already raised to 8 keep that value (the old numbers were overwritten);
 * owners can lower them on the crane edit screen.
 */
module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query('ALTER TABLE cranes ALTER COLUMN minimum_hours SET DEFAULT 4');
  },

  down: async (queryInterface) => {
    await queryInterface.sequelize.query('ALTER TABLE cranes ALTER COLUMN minimum_hours SET DEFAULT 8');
  }
};
