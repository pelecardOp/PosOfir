const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
// require('./models/associations'); // זמנית - הוסר
const app = express();

app.use(cors());
app.use(express.json());

// הוספת middleware לוגים
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

const catalogRouter = require('./routes/items');
const transactionsRouter = require('./routes/transactions_simple');
const unitsRouter = require('./routes/inventory');
const customersRouter = require('./routes/customers');

console.log('Loading routes...');

app.use('/api/catalog', catalogRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/units', unitsRouter);
app.use('/api/customers', customersRouter);

console.log('Routes loaded: /api/catalog, /api/transactions, /api/units, /api/customers');

// הפעלת השרת עם או בלי חיבור למסד נתונים
sequelize.sync().then(() => {
  console.log('Database connected successfully');
}).catch(err => {
  console.log('Database connection failed:', err.message);
});

app.listen(process.env.PORT || 5000, () => console.log('Server running on port ' + (process.env.PORT || 5000)));
