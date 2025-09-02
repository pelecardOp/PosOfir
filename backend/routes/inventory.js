const express = require('express');
const router = express.Router();
const CatalogItem = require('../models/CatalogItem');
const ItemUnit = require('../models/ItemUnit');

// GET /api/units
router.get('/', async (req, res) => {
  try {
    const units = await ItemUnit.findAll({
      include: CatalogItem
    });
    res.json(units);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/units
router.post('/', async (req, res) => {
  try {
    const { catalog_item_id, unit_code } = req.body;
    const unit = await ItemUnit.create({ catalog_item_id, unit_code });
    res.json(unit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
