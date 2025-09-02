const express = require('express');
const router = express.Router();
const sequelize = require('../config/database');

// GET /api/transactions - גרסה פשוטה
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

// POST /api/transactions - גרסה פשוטה
router.post('/', async (req, res) => {
  try {
    console.log('Creating transaction with data:', req.body);
    const { type, itemUnitIds, customer_id } = req.body;
    
    // יצירת טרנזקציה
    const [result] = await sequelize.query(
      'INSERT INTO transactions (type, customer_id) VALUES (?, ?)',
      { 
        replacements: [type, customer_id],
        type: sequelize.QueryTypes.INSERT
      }
    );
    
    const transactionId = result;
    console.log('Transaction created with ID:', transactionId);
    
    // הוספת פריטים לטרנזקציה
    for (const unitId of itemUnitIds) {
      console.log('Processing item unit:', unitId);
      
      // עדכון סטטוס היחידה
      let newStatus = 'in_stock';
      let direction = 'out'; // ברירת מחדל - החוצה
      
      if (type === 'sale') {
        newStatus = 'sold';
        direction = 'out';
      } else if (type === 'rental') {
        newStatus = 'checked_out';
        direction = 'out';
      } else if (type === 'return') {
        newStatus = 'in_stock';
        direction = 'in'; // החזרה - פנימה
      }
      
      // הוספה ל-transaction_items
      await sequelize.query(
        'INSERT INTO transaction_items (transaction_id, item_unit_id, direction) VALUES (?, ?, ?)',
        { replacements: [transactionId, unitId, direction] }
      );
      
      await sequelize.query(
        'UPDATE item_units SET status = ? WHERE id = ?',
        { replacements: [newStatus, unitId] }
      );
      
      console.log('Unit', unitId, 'updated to status:', newStatus);
    }
    
    res.json({ id: transactionId, type, customer_id });
  } catch (err) {
    console.error('Transaction creation error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
