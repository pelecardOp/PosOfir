# מערכת נקודת מכירה מתקדמת

מערכת ניהול מלאי ונקודת מכירה בעברית עם ממשק מודרני.

## תכונות

- ניהול קטלוג מוצרים
- מעקב אחר יחידות מלאי
- ניהול לקוחות
- רישום פעולות מכירה והשכרה
- ממשק משתמש מודרני עם עיצוב מתקדם
- תמיכה בעברית (RTL)

## טכנולוגיות

- **Backend**: Node.js, Express.js, Sequelize ORM
- **Frontend**: React, Vite, CSS3
- **Database**: MySQL
- **UI**: Modern CSS with gradients and animations

## התקנה והפעלה

### דרישות מקדימות
- Node.js (גרסה 16 ומעלה)
- MySQL
- npm או yarn

### התקנת Backend
```bash
cd backend
npm install
```

### התקנת Frontend
```bash
cd frontend
npm install
```

### הגדרת מסד הנתונים
1. צור מסד נתונים MySQL בשם `inventory_mgmt`
2. עדכן את פרטי החיבור בקובץ `backend/.env`
3. הפעל את השרת כדי ליצור את הטבלאות אוטומטית

### הפעלת המערכת
```bash
# Backend (טרמינל 1)
cd backend
npm start

# Frontend (טרמינל 2)
cd frontend
npm run dev
```

המערכת תהיה זמינה בכתובות:
- Frontend: http://localhost:5174
- Backend API: http://localhost:5000

## API Endpoints

### קטלוג מוצרים
- `GET /api/catalog` - קבלת כל המוצרים
- `POST /api/catalog` - הוספת מוצר חדש

### יחידות מלאי
- `GET /api/units` - קבלת כל היחידות
- `POST /api/units` - הוספת יחידה חדשה

### לקוחות
- `GET /api/customers` - קבלת כל הלקוחות
- `POST /api/customers` - הוספת לקוח חדש

### פעולות
- `GET /api/transactions` - קבלת כל הפעולות
- `POST /api/transactions` - יצירת פעולה חדשה

## מבנה הפרויקט

```
PosOfir/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── associations.js
│   │   ├── CatalogItem.js
│   │   ├── Customer.js
│   │   ├── Inventory.js
│   │   ├── Item.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── customers.js
│   │   ├── inventory.js
│   │   ├── items.js
│   │   └── transactions.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## רישיון

פרויקט זה הוא קוד פתוח וזמין לשימוש חופשי.
