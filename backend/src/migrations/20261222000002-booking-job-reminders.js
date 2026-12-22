'use strict';

/** Reminders before a scheduled job starts (3 hours and 1 hour), sent once each */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('bookings', 'reminder_3h_at', { type: Sequelize.DATE, allowNull: true });
    await queryInterface.addColumn('bookings', 'reminder_1h_at', { type: Sequelize.DATE, allowNull: true });
  },
  down: async (queryInterface) => {
    await queryInterface.removeColumn('bookings', 'reminder_3h_at');
    await queryInterface.removeColumn('bookings', 'reminder_1h_at');
  }
};
