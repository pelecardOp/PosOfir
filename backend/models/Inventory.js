const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const CatalogItem = require('./Item');

const ItemUnit = sequelize.define('ItemUnit', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  catalogItemId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: CatalogItem,
      key: 'id'
    }
  },
  sku: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('available', 'rented', 'sold'),
    defaultValue: 'available'
  }
}, { tableName: 'item_units' });

ItemUnit.belongsTo(CatalogItem, { foreignKey: 'catalogItemId' });

module.exports = ItemUnit;
