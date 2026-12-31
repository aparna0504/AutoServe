# 🔧 AutoServe – Vehicle Service Management System
**MCA Mini Project | React.js + Express.js + MySQL**

---

## 📁 Project Structure

```
vsms/               ← Frontend (React + Vite)
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── AuthContext.jsx      ← Login state management
    ├── components/
    │   ├── Navbar.jsx
    │   └── Navbar.css
    └── pages/
        ├── Login.jsx
        ├── Register.jsx
        ├── Auth.css
        ├── customer/
        │   ├── Dashboard.jsx
        │   ├── MyVehicles.jsx
        │   ├── BookService.jsx
        │   ├── ServiceHistory.jsx
        │   └── Customer.css
        └── admin/
            ├── Dashboard.jsx
            ├── ManageBookings.jsx
            ├── ManageCustomers.jsx
            └── Admin.css

vsms-backend/       ← Backend (Node.js + Express)
├── server.js
├── package.json
├── .env
├── config/
│   ├── db.js               ← MySQL connection pool
│   └── schema.sql          ← Database schema + seed
├── middleware/
│   └── auth.js             ← JWT verify middleware
├── controllers/
│   ├── authController.js
│   ├── vehicleController.js
│   └── bookingController.js
└── routes/
    ├── auth.js
    ├── vehicles.js
    ├── bookings.js
    └── customers.js
```

---

## 🚀 Phase 1 — Frontend Only (Start Here)

### Prerequisites
- Node.js v18+ installed

### Steps
```bash
cd vsms
npm install
npm run dev
```
Open http://localhost:3000

### Demo Login
| Role     | Email              | Password |
|----------|--------------------|----------|
| Customer | customer@demo.com  | 1234     |
| Admin    | admin@demo.com     | 1234     |

---

## 🔗 Phase 2 — Adding the Backend

### Prerequisites
- MySQL installed and running
- Node.js v18+

### 1. Set up the Database
```bash
mysql -u root -p < vsms-backend/config/schema.sql
```

### 2. Configure Environment
```bash
cd vsms-backend
cp .env .env.local     # Edit with your MySQL password
```
Edit `.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=vsms_db
JWT_SECRET=any_random_secret
```

### 3. Start the Backend
```bash
cd vsms-backend
npm install
npm run dev    # Uses nodemon for auto-restart
```
Server runs on http://localhost:5000

### 4. Connect Frontend to Backend
In `src/pages/Login.jsx`, replace the demo user logic with:
```js
const res = await fetch("http://localhost:5000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
const data = await res.json();
if (data.token) {
  localStorage.setItem("token", data.token);
  login(data.user);
  navigate(data.user.role === "admin" ? "/admin" : "/customer");
}
```

---

## 🌐 API Endpoints

| Method | Endpoint                    | Auth    | Description              |
|--------|-----------------------------|---------|--------------------------|
| POST   | /api/auth/register          | None    | Register new customer    |
| POST   | /api/auth/login             | None    | Login & get JWT token    |
| GET    | /api/vehicles               | Token   | Get my vehicles          |
| POST   | /api/vehicles               | Token   | Add a vehicle            |
| PUT    | /api/vehicles/:id           | Token   | Update vehicle           |
| DELETE | /api/vehicles/:id           | Token   | Remove vehicle           |
| GET    | /api/bookings               | Token   | Get bookings             |
| POST   | /api/bookings               | Token   | Book a service           |
| PUT    | /api/bookings/:id/status    | Admin   | Update booking status    |
| GET    | /api/customers              | Admin   | List all customers       |
| DELETE | /api/customers/:id          | Admin   | Remove a customer        |

---

## 🛠️ Tech Stack
- **Frontend:** React 18, React Router v6, Vite
- **Backend:** Node.js, Express.js
- **Database:** MySQL 8
- **Auth:** JWT (JSON Web Tokens) + bcryptjs
