// קובץ להגדרת יחסים בין מודלים
const Customer = require('./Customer');
const Transaction = require('./Transaction');

// הגדרת יחסים
Transaction.belongsTo(Customer, { foreignKey: 'customer_id' });
Customer.hasMany(Transaction, { foreignKey: 'customer_id' });

module.exports = {
  Customer,
  Transaction
};
