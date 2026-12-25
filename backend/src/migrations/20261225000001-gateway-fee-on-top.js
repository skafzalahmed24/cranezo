'use strict';

/**
 * The customer now pays the online payment fee on top of the bill. Existing bookings are
 * marked false so the totals they were made with do not change.
 */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('bookings', 'gateway_fee_on_top', { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false });
  },
  down: async (queryInterface) => {
    await queryInterface.removeColumn('bookings', 'gateway_fee_on_top');
  }
};
