'use strict';

/** No fixed minimum booking hours: new cranes default to 1 hour and the old 4 / 8 hour minimums are lifted */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('cranes', 'minimum_hours', { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 });
    await queryInterface.sequelize.query('UPDATE cranes SET minimum_hours = 1 WHERE minimum_hours > 1;');
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('cranes', 'minimum_hours', { type: Sequelize.INTEGER, allowNull: false, defaultValue: 4 });
  }
};
