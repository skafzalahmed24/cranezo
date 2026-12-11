const { Op, literal } = require('sequelize');

/**
 * Spread into the where of an owner's booking list: the jobs and earnings history of a deleted crane is not shown to
 * the owner any more. The records stay in the database (admin, customer and accounts still need them).
 */
const withoutDeletedCranes = () => ({
  craneId: { [Op.notIn]: literal('(SELECT id FROM cranes WHERE deleted_at IS NOT NULL)') }
});

module.exports = { withoutDeletedCranes };
