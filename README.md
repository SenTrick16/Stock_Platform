# 📈 Stock Trading Platform — Zerodha Clone

A full-stack stock trading web application inspired by Zerodha, with a **landing page**, an **authenticated trading dashboard**, and a **REST API backend**.

---

## 🌐 Live Deployments

| App | URL |
|---|---|
| 🏠 Frontend (Landing Page) | [stock-platform-16s.netlify.app](https://stock-platform-16s.netlify.app) |
| 📊 Dashboard | [stock-platform-16sd.netlify.app](https://stock-platform-16sd.netlify.app) |
| ⚙️ Backend API | [stock-platform-166c.onrender.com](https://stock-platform-166c.onrender.com) |

---

## 🗂️ Project Structure

```
Stock_Platform/
├── frontend/        # React landing page (Netlify)
├── dashboard/       # React trading dashboard (Netlify)
└── backend/         # Node.js + Express REST API (Render)
```

---

## ✨ Features

### 🏠 Frontend (Landing Page)
- Multi-page React SPA — Home, About, Products, Pricing, Support, 404
- **Every CTA button** (Sign up, Open Account, Get Started) routes to `/signup`
- Signup form with full validation — name, email, password (min 6 chars)
- On successful registration → JWT stored in `localStorage` → redirects to Dashboard
- Fully responsive with Bootstrap 5

### 📊 Dashboard
- **JWT-protected routes** — unauthenticated users are redirected to `/login`
- **Axios interceptors** — auto-attaches `Authorization: Bearer <token>` to every request; auto-clears session and redirects to `/login` on `401` responses
- **Login page** — email/password, error handling, loading state
- **WatchList** — searchable list with live Buy/Sell action windows (hover-triggered)
- **Buy / Sell Order Placement** — React Context API modal windows; orders saved to MongoDB
- **Holdings** — fetched from API; displays Qty, Avg Cost, LTP, Current Value, P&L per stock + total summary
- **Positions** — fetched from API; P&L per position
- **Orders** — full order history with EXECUTED / PENDING / CANCELLED status badge and timestamp
- **Summary** — dynamic holdings P&L and market overview on dashboard home
- **Funds** — equity margin breakdown with Add/Withdraw navigation
- **Chart.js visualisations** — Doughnut chart (watchlist), Bar chart (holdings)

### ⚙️ Backend (REST API)
- `POST /auth/register` — create account (bcryptjs hashed password, JWT returned)
- `POST /auth/login` — authenticate user (JWT returned, 7-day expiry)
- `GET /allHoldings` — returns all holdings *(protected)*
- `GET /allPositions` — returns all positions *(protected)*
- `GET /allOrders` — returns all orders *(protected)*
- `POST /newOrder` — place a BUY or SELL order *(protected)*

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React.js, React Router v6, Bootstrap 5, Axios |
| **Dashboard** | React.js, React Router v6, Context API, Chart.js, MUI, Axios |
| **Backend** | Node.js, Express.js, Mongoose (MongoDB ODM) |
| **Database** | MongoDB Atlas |
| **Auth** | JWT (`jsonwebtoken`), `bcryptjs` |
| **Deployment** | Netlify (frontend + dashboard), Render (backend), MongoDB Atlas |

---

## 🚀 Getting Started (Local Dev)

### Prerequisites
- Node.js ≥ 18
- MongoDB Atlas URI (or local MongoDB)

### 1. Clone the repo
```bash
git clone https://github.com/your-username/Stock_Platform.git
cd Stock_Platform
```

### 2. Backend
```bash
cd backend
npm install
```

Create a `.env` file:
```env
MONGO_URL=your_mongodb_atlas_uri
JWT_SECRET=your_super_secret_key
port=3002
```

```bash
npm start
# Server runs on http://localhost:3002
```

### 3. Frontend (Landing Page)
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### 4. Dashboard
```bash
cd dashboard
npm install
npm start
# Runs on http://localhost:3001
```

> **Note:** Make sure the backend is running before starting the dashboard. The dashboard calls `https://stock-platform-166c.onrender.com` by default — update API URLs in the dashboard `src/` files if running locally.

---

## 🔐 Authentication Flow

```
User fills Signup form (Frontend)
        ↓
POST /auth/register  →  Backend hashes password, saves user, returns JWT
        ↓
JWT stored in localStorage
        ↓
Redirect to Dashboard  →  PrivateRoute checks for JWT
        ↓
Every API call uses  "Authorization: Bearer <token>"  (Axios interceptor)
        ↓
Backend auth middleware validates JWT on every protected route
        ↓
If 401 received  →  Axios interceptor clears localStorage + redirects to /login
```

---

## 📡 API Reference

### Auth

| Method | Endpoint | Body | Response |
|---|---|---|---|
| `POST` | `/auth/register` | `{ name, email, password }` | `{ token, user }` |
| `POST` | `/auth/login` | `{ email, password }` | `{ token, user }` |

### Data *(all require `Authorization: Bearer <token>` header)*

| Method | Endpoint | Body | Response |
|---|---|---|---|
| `GET` | `/allHoldings` | — | Array of holdings |
| `GET` | `/allPositions` | — | Array of positions |
| `GET` | `/allOrders` | — | Array of orders |
| `POST` | `/newOrder` | `{ name, qty, price, mode }` | Success message |

**`mode`** values: `"BUY"` or `"SELL"`  
**Order status** defaults to `"EXECUTED"` (enum: `PENDING`, `EXECUTED`, `CANCELLED`)

---

## 🗃️ Database Schemas

### User
```js
{ name: String, email: String (unique), password: String /* hashed */ }
```

### Holdings
```js
{ name, qty, avg, price, net, day, isLoss }
```

### Positions
```js
{ product, name, qty, avg, price, net, day, isLoss }
```

### Orders
```js
{ name, qty, price, mode, status, createdAt }
```

---

## 🚢 Deployment Notes

### Netlify (Frontend & Dashboard)
Both React apps use a `_redirects` file for SPA client-side routing:
```
/*  /index.html  200
```

### Render (Backend)
- **Build command:** `npm install`
- **Start command:** `npm start`
- Set environment variables: `MONGO_URL`, `JWT_SECRET`, `port`

---

## 📄 License

This project is for educational purposes only. Not affiliated with Zerodha Broking Ltd.
