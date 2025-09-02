const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TransactionItem = sequelize.define('TransactionItem', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  transaction_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    references: {
      model: 'transactions',
      key: 'id'
    }
  },
  item_unit_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    references: {
      model: 'item_units',
      key: 'id'
    }
  },
  direction: {
    type: DataTypes.ENUM('out', 'in'),
    allowNull: false
  }
}, { 
  tableName: 'transaction_items',
  underscored: true,
  timestamps: false
});

module.exports = TransactionItem;
