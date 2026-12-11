const { DataTypes } = require('sequelize');

module.exports = (sequelize) => sequelize.define('CraneChangeRequest', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true, allowNull: false },
  craneId: { type: DataTypes.UUID, allowNull: false, field: 'crane_id' },
  ownerId: { type: DataTypes.UUID, allowNull: false, field: 'owner_id' },
  type: { type: DataTypes.STRING(20), allowNull: false, comment: 'delete | transfer | other' },
  newOwnerId: { type: DataTypes.UUID, allowNull: true, field: 'new_owner_id' },
  message: { type: DataTypes.TEXT, allowNull: true },
  status: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, comment: '0 waiting, 1 approved, 2 rejected' },
  adminNote: { type: DataTypes.TEXT, allowNull: true, field: 'admin_note' },
  reviewedBy: { type: DataTypes.UUID, allowNull: true, field: 'reviewed_by' },
  reviewedAt: { type: DataTypes.DATE, allowNull: true, field: 'reviewed_at' }
}, {
  tableName: 'crane_change_requests',
  underscored: true,
  timestamps: true
});
