const express = require('express');
const Customer = require('../models/Customer');
const router = express.Router();

console.log('Customers router loaded');

// GET /api/customers - קבלת כל הלקוחות
router.get('/', async (req, res) => {
  console.log('GET /api/customers called');
  try {
    const customers = await Customer.findAll({
      order: [['name', 'ASC']]
    });
    res.json(customers);
  } catch (err) {
    console.error('GET customers error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/customers - יצירת לקוח חדש
router.post('/', async (req, res) => {
  console.log('POST /api/customers called with:', req.body);
  try {
    const { name, phone, email, account_code } = req.body;
    const customer = await Customer.create({
      name,
      phone,
      email,
      account_code
    });
    res.json(customer);
  } catch (err) {
    console.error('POST customers error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// GET /api/customers/:id
router.get('/:id', async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'לקוח לא נמצא' });
    }
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/customers/:id
router.put('/:id', async (req, res) => {
  try {
    const { name, phone, email, account_code } = req.body;
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'לקוח לא נמצא' });
    }
    await customer.update({ name, phone, email, account_code });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
