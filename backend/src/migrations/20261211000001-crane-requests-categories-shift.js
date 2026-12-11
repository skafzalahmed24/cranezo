'use strict';
const { addNewDropdowns } = require('../constants/newDropdowns');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. a deleted crane is only marked (its payment records stay) and its registration number becomes free again
    await queryInterface.addColumn('cranes', 'deleted_at', { type: Sequelize.DATE, allowNull: true });
    await queryInterface.sequelize.query('ALTER TABLE cranes DROP CONSTRAINT IF EXISTS cranes_registration_number_key');
    await queryInterface.sequelize.query(
      'CREATE UNIQUE INDEX cranes_registration_number_live ON cranes (registration_number) WHERE deleted_at IS NULL'
    );

    // 2. what an owner asks the super admin to do with a crane: delete it, move it to another owner, or something else
    await queryInterface.createTable('crane_change_requests', {
      id: { type: Sequelize.UUID, primaryKey: true, allowNull: false, defaultValue: Sequelize.UUIDV4 },
      crane_id: { type: Sequelize.UUID, allowNull: false, references: { model: 'cranes', key: 'id' }, onDelete: 'CASCADE' },
      owner_id: { type: Sequelize.UUID, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      type: { type: Sequelize.STRING(20), allowNull: false },
      new_owner_id: { type: Sequelize.UUID, allowNull: true, references: { model: 'users', key: 'id' }, onDelete: 'SET NULL' },
      message: { type: Sequelize.TEXT, allowNull: true },
      status: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      admin_note: { type: Sequelize.TEXT, allowNull: true },
      reviewed_by: { type: Sequelize.UUID, allowNull: true },
      reviewed_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });
    await queryInterface.addIndex('crane_change_requests', ['status']);

    // 3. the vehicles an operator can drive (dropdown ids)
    await queryInterface.addColumn('users', 'operator_categories', { type: Sequelize.JSONB, allowNull: false, defaultValue: [] });

    // 4. shift basis: every booking is at least 8 hours
    await queryInterface.sequelize.query('UPDATE cranes SET minimum_hours = 8 WHERE minimum_hours < 8');
    await queryInterface.sequelize.query('ALTER TABLE cranes ALTER COLUMN minimum_hours SET DEFAULT 8');

    // 5. new languages and operator categories. On a new, empty database the seeders add them instead,
    //    so that the first dropdown ids (English = 1 ...) stay as the apps expect.
    const [rows] = await queryInterface.sequelize.query('SELECT 1 FROM static_dropdowns LIMIT 1');
    if (rows.length) await addNewDropdowns(queryInterface);
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn('users', 'operator_categories');
    await queryInterface.dropTable('crane_change_requests');
    await queryInterface.sequelize.query('DROP INDEX IF EXISTS cranes_registration_number_live');
    await queryInterface.removeColumn('cranes', 'deleted_at');
  }
};
