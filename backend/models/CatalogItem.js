const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CatalogItem = sequelize.define('CatalogItem', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  sku_prefix: {
    type: DataTypes.STRING(50)
  },
  image_url: {
    type: DataTypes.STRING(500)
  }
}, { 
  tableName: 'catalog_items',
  underscored: true,
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = CatalogItem;
