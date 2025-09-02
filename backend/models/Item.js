const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CatalogItem = sequelize.define('CatalogItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  model: {
    type: DataTypes.STRING
  }
}, { tableName: 'catalog_items' });

module.exports = CatalogItem;
