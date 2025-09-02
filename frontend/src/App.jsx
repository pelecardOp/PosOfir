import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [units, setUnits] = useState([])
  const [customers, setCustomers] = useState([])
  const [transactions, setTransactions] = useState([])
  const [newItem, setNewItem] = useState({ name: '', sku_prefix: '' })
  const [newUnit, setNewUnit] = useState({ catalog_item_id: '', unit_code: '' })
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '', account_code: '' })
  const [selectedCustomer, setSelectedCustomer] = useState('')
  const [showCustomerModal, setShowCustomerModal] = useState(false)
  const [pendingTransaction, setPendingTransaction] = useState(null)
  const [modalCustomer, setModalCustomer] = useState({ name: '', phone: '', email: '', account_code: '' })
  const [isNewCustomer, setIsNewCustomer] = useState(false)

  useEffect(() => {
    fetchItems()
    fetchUnits()
    fetchCustomers()
    fetchTransactions()
  }, [])

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/catalog')
      setItems(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchUnits = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/units')
      setUnits(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchCustomers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customers')
      setCustomers(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchTransactions = async () => {
    try {
      console.log('Fetching transactions...')
      const res = await axios.get('http://localhost:5000/api/transactions')
      console.log('Transactions fetched:', res.data.length)
      setTransactions(res.data)
    } catch (err) {
      console.error('Error fetching transactions:', err.response?.status, err.message)
      // אם יש בעיה עם ה-API, נשאיר את הטרנזקציות הקיימות
    }
  }

  const addItem = async () => {
    try {
      await axios.post('http://localhost:5000/api/catalog', newItem)
      fetchItems()
      setNewItem({ name: '', sku_prefix: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const addUnit = async () => {
    try {
      await axios.post('http://localhost:5000/api/units', newUnit)
      fetchUnits()
      setNewUnit({ catalog_item_id: '', unit_code: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const addCustomer = async () => {
    try {
      await axios.post('http://localhost:5000/api/customers', newCustomer)
      fetchCustomers()
      setNewCustomer({ name: '', phone: '', email: '', account_code: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const handleTransaction = async (unitId, type) => {
    if (type === 'sell' || type === 'rent') {
      // פתיחת מודל בחירת לקוח למכירה/השכרה
      setPendingTransaction({ unitId, type })
      setShowCustomerModal(true)
    } else {
      // החזרה ללא צורך בלקוח
      await executeTransaction(unitId, type, null)
    }
  }

  const executeTransaction = async (unitId, type, customerId) => {
    try {
      // המרת סוגי הפעולות לטבלה
      let transactionType;
      if (type === 'sell') transactionType = 'sale';
      else if (type === 'rent') transactionType = 'rental';
      else if (type === 'return') transactionType = 'return'; // החזרה
      else transactionType = 'loan';
      
      await axios.post('http://localhost:5000/api/transactions', { 
        type: transactionType, 
        itemUnitIds: [unitId],
        customer_id: customerId
      })
      fetchUnits()
      fetchTransactions()
    } catch (err) {
      console.error(err)
    }
  }

  const confirmTransaction = async () => {
    let customerId = selectedCustomer;
    
    if (isNewCustomer) {
      // יצירת לקוח חדש
      try {
        const res = await axios.post('http://localhost:5000/api/customers', modalCustomer);
        customerId = res.data.id;
        await fetchCustomers(); // רענון רשימת הלקוחות
      } catch (err) {
        console.error('שגיאה ביצירת לקוח:', err);
        return;
      }
    }
    
    if (pendingTransaction && customerId) {
      await executeTransaction(pendingTransaction.unitId, pendingTransaction.type, customerId);
      setShowCustomerModal(false);
      setPendingTransaction(null);
      setSelectedCustomer('');
      setModalCustomer({ name: '', phone: '', email: '', account_code: '' });
      setIsNewCustomer(false);
    }
  }

  const cancelTransaction = () => {
    setShowCustomerModal(false);
    setPendingTransaction(null);
    setSelectedCustomer('');
    setModalCustomer({ name: '', phone: '', email: '', account_code: '' });
    setIsNewCustomer(false);
  }

  const totalUnits = units.length
  const inStockUnits = units.filter(u => u.status === 'in_stock').length
  const totalCustomers = customers.length
  const totalTransactions = transactions.length

  return (
    <div className="App">
      <h1>מערכת נקודת מכירה מתקדמת</h1>
      <div className="dashboard">
        <h2>סטטיסטיקות מערכת</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>{totalUnits}</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>סה״כ יחידות</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>{inStockUnits}</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>יחידות במלאי</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>{totalCustomers}</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>סה״כ לקוחות</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>{totalTransactions}</h3>
            <p style={{ margin: 0, opacity: 0.9 }}>סה״כ פעולות</p>
          </div>
        </div>
      </div>
      <div className="add-item">
        <h2>הוסף פריט לקטלוג</h2>
        <input placeholder="שם הפריט" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} />
        <input placeholder="קידומת מק״ט (אופציונלי)" value={newItem.sku_prefix} onChange={e => setNewItem({...newItem, sku_prefix: e.target.value})} />
        <button onClick={addItem}>הוסף פריט</button>
      </div>
      <div className="add-unit">
        <h2>הוסף יחידה למלאי</h2>
        <select value={newUnit.catalog_item_id} onChange={e => setNewUnit({...newUnit, catalog_item_id: e.target.value})}>
          <option value="">בחר פריט מהקטלוג</option>
          {items.map(item => (
            <option key={item.id} value={item.id}>{item.name} {item.sku_prefix ? `(${item.sku_prefix})` : ''}</option>
          ))}
        </select>
        <input placeholder="קוד יחידה ייחודי" value={newUnit.unit_code} onChange={e => setNewUnit({...newUnit, unit_code: e.target.value})} />
        <button onClick={addUnit}>הוסף יחידה</button>
      </div>
      <div className="inventory">
        <h2>מלאי יחידות</h2>
        <table>
          <thead>
            <tr>
              <th>קוד יחידה</th>
              <th>שם פריט</th>
              <th>קידומת מק״ט</th>
              <th>סטטוס</th>
              <th>מצב</th>
              <th>פעולות</th>
            </tr>
          </thead>
          <tbody>
            {units.map(unit => (
              <tr key={unit.id}>
                <td style={{ fontWeight: '600', color: '#2d3748' }}>{unit.unit_code}</td>
                <td>{unit.CatalogItem ? unit.CatalogItem.name : ''}</td>
                <td style={{ fontFamily: 'monospace', background: '#f8fafc', padding: '4px 8px', borderRadius: '4px' }}>
                  {unit.CatalogItem ? unit.CatalogItem.sku_prefix : ''}
                </td>
                <td>
                  <span className={`status-badge ${
                    unit.status === 'in_stock' ? 'status-in-stock' :
                    unit.status === 'checked_out' ? 'status-checked-out' :
                    'status-sold'
                  }`}>
                    {unit.status === 'in_stock' ? 'במלאי' : 
                     unit.status === 'checked_out' ? 'מושכר' : 
                     'נמכר'}
                  </span>
                </td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    background: unit.item_condition === 'usable' ? '#c6f6d5' : '#fed7d7',
                    color: unit.item_condition === 'usable' ? '#22543d' : '#742a2a',
                    fontSize: '0.8rem',
                    fontWeight: '500'
                  }}>
                    {unit.item_condition === 'usable' ? 'שמיש' : 'לא שמיש'}
                  </span>
                </td>
                <td>
                  {unit.status === 'in_stock' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleTransaction(unit.id, 'sell')} style={{ background: '#38a169', color: 'white' }}>
                        מכירה
                      </button>
                      <button onClick={() => handleTransaction(unit.id, 'rent')} style={{ background: '#3182ce', color: 'white' }}>
                        השכרה
                      </button>
                    </div>
                  )}
                  {(unit.status === 'checked_out' || unit.status === 'sold') && (
                    <button onClick={() => handleTransaction(unit.id, 'return')} style={{ background: '#e53e3e', color: 'white' }}>
                      החזרה
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* פופ-אפ בחירת/הוספת לקוח */}
      {showCustomerModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{pendingTransaction?.type === 'sell' ? 'מכירת מוצר' : 'השכרת מוצר'}</h3>
            
            <div className="customer-option">
              <label>
                <input 
                  type="radio" 
                  name="customerOption" 
                  checked={!isNewCustomer} 
                  onChange={() => setIsNewCustomer(false)}
                />
                👥                 בחר לקוח קיים
              </label>
            </div>
            
            {!isNewCustomer && (
              <select value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)}>
                <option value="">בחר לקוח מהרשימה</option>
                {customers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} {customer.phone ? `(${customer.phone})` : ''}
                  </option>
                ))}
              </select>
            )}
            
            <div className="customer-option">
              <label>
                <input 
                  type="radio" 
                  name="customerOption" 
                  checked={isNewCustomer} 
                  onChange={() => setIsNewCustomer(true)}
                />
                הוסף לקוח חדש
              </label>
            </div>
            
            {isNewCustomer && (
              <div className="new-customer-form">
                <input 
                  placeholder="שם מלא" 
                  value={modalCustomer.name} 
                  onChange={e => setModalCustomer({...modalCustomer, name: e.target.value})} 
                />
                <input 
                  placeholder="מספר טלפון" 
                  value={modalCustomer.phone} 
                  onChange={e => setModalCustomer({...modalCustomer, phone: e.target.value})} 
                />
                <input 
                  placeholder="כתובת אימייל" 
                  value={modalCustomer.email} 
                  onChange={e => setModalCustomer({...modalCustomer, email: e.target.value})} 
                />
                <input 
                  placeholder="קוד הנה״ח (אופציונלי)" 
                  value={modalCustomer.account_code} 
                  onChange={e => setModalCustomer({...modalCustomer, account_code: e.target.value})} 
                />
              </div>
            )}
            
            <div className="modal-actions">
              <button 
                onClick={confirmTransaction} 
                disabled={!isNewCustomer ? !selectedCustomer : !modalCustomer.name}
              >
                אישור
              </button>
              <button onClick={cancelTransaction}>ביטול</button>
            </div>
          </div>
        </div>
      )}

      <div className="customers">
        <h2>ניהול לקוחות</h2>
        <table>
          <thead>
            <tr>
              <th>שם</th>
              <th>טלפון</th>
              <th>אימייל</th>
              <th>קוד הנה״ח</th>
              <th>תאריך יצירה</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td style={{ fontWeight: '600', color: '#2d3748' }}>
                  {customer.name}
                </td>
                <td style={{ fontFamily: 'monospace', color: '#4a5568' }}>
                  {customer.phone || 'לא צוין'}
                </td>
                <td style={{ color: '#4a5568' }}>
                  {customer.email || 'לא צוין'}
                </td>
                <td style={{ fontFamily: 'monospace', background: '#f8fafc', padding: '4px 8px', borderRadius: '4px' }}>
                  {customer.account_code || 'לא צוין'}
                </td>
                <td style={{ fontSize: '0.9rem', color: '#718096' }}>
                  {new Date(customer.created_at).toLocaleDateString('he-IL')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="transactions">
        <h2>פעולות אחרונות</h2>
        <table>
          <thead>
            <tr>
              <th>סוג פעולה</th>
              <th>לקוח</th>
              <th>תאריך</th>
            </tr>
          </thead>
          <tbody>
            {transactions.slice(-10).reverse().map(transaction => (
              <tr key={transaction.id}>
                <td>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    background: 
                      transaction.type === 'sale' ? 'linear-gradient(135deg, #38a169, #48bb78)' :
                      transaction.type === 'rental' ? 'linear-gradient(135deg, #3182ce, #4299e1)' :
                      transaction.type === 'return' ? 'linear-gradient(135deg, #e53e3e, #f56565)' :
                      'linear-gradient(135deg, #718096, #a0aec0)',
                    color: 'white',
                    display: 'inline-block'
                  }}>
                    {transaction.type === 'sale' ? 'מכירה' : 
                     transaction.type === 'rental' ? 'השכרה' : 
                     transaction.type === 'return' ? 'החזרה' : 
                     'אחר'}
                  </span>
                </td>
                <td style={{ fontWeight: '500', color: transaction.customer_name ? '#2d3748' : '#a0aec0' }}>
                  {transaction.customer_name ? `${transaction.customer_name}` : 'ללא לקוח'}
                </td>
                <td style={{ fontFamily: 'monospace', color: '#4a5568' }}>
                  {new Date(transaction.created_at).toLocaleDateString('he-IL', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
