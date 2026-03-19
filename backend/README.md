# Backend 

This is the backend service for **mysupplystore**, a full-stack e-commerce application.

It is built with:

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL

---

## Features

- Product APIs
- Order APIs
- Prisma ORM integration
- PostgreSQL database
- Type-safe backend structure

---

## Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL

---

## Environment Variables

Create a `.env` file inside the `backend` folder.

Example:

```env
PORT=5001
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecomdb?schema=public"
CLIENT_URL="http://localhost:5173"


Install Dependencies:

`npm install`

Prisma Setup

Generate Prisma Client

`npx prisma generate`

Run Migrations

`npx prisma migrate dev --name init`

Seed Database

`npm run prisma:seed`

Start Development Server
`npm run dev`

Backend will run on:

http://localhost:5001

Health check endpoint:

http://localhost:5001/api/health
API Endpoints
Products

GET /api/products
GET /api/products/:id

Orders

GET /api/orders
`http://localhost:5001/api/orders`
POST /api/orders
`http://localhost:5001/api/orders`

Body Json :
{
  "items": [
    {
      "productId": "dbce357d-1d98-4894-9efa-f61f39d8b6c0",
      "quantity": 3
    }
  ]
}

```Local Run Summary:
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev```


Project Structure
```backend/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middlewares/
│   ├── lib/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── package.json
└── README.md```