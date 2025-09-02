const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const CatalogItem = require('./CatalogItem');

const ItemUnit = sequelize.define('ItemUnit', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  catalog_item_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    references: {
      model: CatalogItem,
      key: 'id'
    }
  },
  unit_code: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('in_stock', 'checked_out', 'sold'),
    defaultValue: 'in_stock'
  },
  item_condition: {
    type: DataTypes.ENUM('usable', 'unusable'),
    defaultValue: 'usable'
  }
}, { 
  tableName: 'item_units',
  underscored: true,
  timestamps: true,
  createdAt: 'acquired_at',
  updatedAt: false
});

ItemUnit.belongsTo(CatalogItem, { foreignKey: 'catalog_item_id' });

module.exports = ItemUnit;
