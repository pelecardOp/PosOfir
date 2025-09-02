const express = require('express');
const router = express.Router();
const CatalogItem = require('../models/CatalogItem');

// GET /api/catalog
router.get('/', async (req, res) => {
  try {
    const items = await CatalogItem.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/catalog
router.post('/', async (req, res) => {
  try {
    const { name, sku_prefix } = req.body;
    const item = await CatalogItem.create({ name, sku_prefix });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
