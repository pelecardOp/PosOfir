const sequelize = require('./config/database');

async function addReturnType() {
  try {
    await sequelize.query(`
      ALTER TABLE transactions 
      MODIFY COLUMN type ENUM('sale', 'rental', 'loan', 'test', 'return') NOT NULL
    `);
    console.log('✅ Added return type to transactions');
  } catch (e) {
    console.log('❌ Error:', e.message);
  }
  process.exit();
}

addReturnType();
