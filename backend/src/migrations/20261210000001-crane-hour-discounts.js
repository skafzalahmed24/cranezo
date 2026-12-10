'use strict';

/** Longer bookings, lower price: the owner's discount tiers, e.g. [{ "hours": 3, "type": "percent", "value": 5 }] */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('cranes', 'hour_discounts', { type: Sequelize.JSONB, allowNull: false, defaultValue: [] });
  },
  down: async (queryInterface) => {
    await queryInterface.removeColumn('cranes', 'hour_discounts');
  }
};
