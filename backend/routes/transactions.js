const express = require('express');
const router = express.Router();
const sequelize = require('../config/database');
const Transaction = require('../models/Transaction');
const ItemUnit = require('../models/ItemUnit');
const TransactionItem = require('../models/TransactionItem');
const Customer = require('../models/Customer');

// GET /api/transactions - פתרון זמני ישירות מהDB
router.get('/', async (req, res) => {
  try {
    console.log('Getting transactions...');
    const [results] = await sequelize.query(`
      SELECT t.*, c.name as customer_name 
      FROM transactions t 
      LEFT JOIN customers c ON t.customer_id = c.id 
      ORDER BY t.created_at DESC 
      LIMIT 50
    `);
    console.log('Found transactions:', results.length);
    res.json(results);
  } catch (err) {
    console.error('GET transactions error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/transactions
router.post('/', async (req, res) => {
  try {
    console.log('Creating transaction with data:', req.body);
    const { type, itemUnitIds, customer_id } = req.body; // itemUnitIds is array of ids
    
    console.log('Creating transaction:', { type, customer_id });
    const transaction = await Transaction.create({ type, customer_id });
    console.log('Transaction created:', transaction.id);
    
    for (const id of itemUnitIds) {
      console.log('Processing item unit:', id);
      await TransactionItem.create({ 
        transaction_id: transaction.id, 
        item_unit_id: id,
        direction: 'out' // כיוון החוצה - מכירה/השכרה
      });
      const unit = await ItemUnit.findByPk(id);
      if (unit) {
        console.log('Updating unit status from', unit.status, 'to', type);
        if (type === 'sale') unit.status = 'sold';
        else if (type === 'rental') unit.status = 'checked_out';
        else if (type === 'loan') unit.status = 'in_stock';
        await unit.save();
        console.log('Unit updated successfully');
      }
    }
    res.json(transaction);
  } catch (err) {
    console.error('Transaction creation error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
