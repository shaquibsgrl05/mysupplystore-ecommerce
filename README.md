
# 🛒 My Supply Store – Full Stack E-Commerce Application

A modern, responsive e-commerce web application built with **React, Redux Toolkit, RTK Query, Node.js, Express, Prisma, and PostgreSQL**.

This project demonstrates clean architecture, scalable API design, and a polished UI/UX suitable for a production-grade application.

---

## 🚀 Features

### 🛍️ Product Experience
- Product listing page (PLP)
- Product detail page (PDP)
- Category filtering
- Search with autosuggestions
- Responsive product grid

### 🛒 Cart Management
- Add to cart
- Update quantity
- Remove items
- Cart persistence using localStorage
- Order summary with totals

### 📦 Orders
- Place order
- Order history page
- Order details with items

### 🔐 Authentication (Mock)
- Login/logout functionality
- Persistent session using localStorage
- Protected routes (Cart & Orders)

### 🎨 UI/UX
- Fully responsive design
- Hero carousel (auto sliding)
- Toast notifications
- Skeleton loaders
- Clean and modern UI

---

## 🧱 Tech Stack

### Frontend
- React (Vite + TypeScript)
- Redux Toolkit
- RTK Query
- Tailwind CSS

### Backend
- Node.js
- Express.js
- Prisma ORM

### Database
- PostgreSQL

### DevOps
- Docker & Docker Compose

---

## 📁 Project Structure
```root/
│
├── backend/
│ ├── src/
│ ├── prisma/
│ ├── Dockerfile
│
├── frontend/
│ ├── src/
│ ├── Dockerfile
│
├── docker-compose.yml
└── README.md```
---

## ⚙️ Setup Instructions

### 🐳 Run with Docker (Recommended)

```bash
docker compose up --build


| Service  | URL                                                                  |
| -------- | -------------------------------------------------------------------- |
| Frontend | [http://localhost:5173](http://localhost:5173)                       |
| Backend  | [http://localhost:5001/api/health](http://localhost:5001/api/health) |
| Database | localhost:5432                                                      |

🌱 Seed Database

Run after containers start:

docker compose exec backend npm run prisma:seed

🔑 Demo Credentials
Email: shaquib@example.com
Password: 12345



🧠 Architecture Highlights

Clean separation of frontend and backend
API-first design using REST
RTK Query for efficient data fetching & caching
Prisma ORM for type-safe database access
Modular Redux slices for scalability
Dockerized services for reproducibility

🔄 API Endpoints
Products
GET /api/products
GET /api/products/:id

Orders
GET /api/orders
POST /api/orders


🧪 Key Design Decisions

Used RTK Query instead of Axios for caching & scalability
Implemented debounced search for performance
Used localStorage for cart persistence (no backend user system required)
Designed UI with reusable and responsive components

⚠️ Assumptions

Single user system (no real authentication required)
No payment gateway integration
No inventory locking (simple stock display only)


📌 Future Improvements

Real authentication with JWT
Wishlist feature
Payment integration
Admin dashboard
Pagination / infinite scroll
Server-side search

🔷 System Overview
Browser (React)
     ↓
RTK Query (API layer)
     ↓
Express Backend (Node.js)
     ↓
Prisma ORM
     ↓
PostgreSQL

🔷 Frontend Design
State Management
Redux Toolkit used for:
cart state
auth state
RTK Query used for:
server state (products, orders)

👉 Separation:

client state → Redux

server state → RTK Query



🔷 Backend Design
Layers
Routes → Controllers → Services → Prisma → DB
Example Flow (Order Creation)
POST /orders
   ↓
Controller
   ↓
Service
   ↓
Prisma Transaction
   ↓
Order + OrderItems created

Why Prisma?
Type safety
Auto-generated client
Easy relations
Migration support


Optimization

Debounced search
Memoized filtering
RTK Query caching
LocalStorage persistence (cart + auth)

👨‍💻 Author
Shaquib Khan
