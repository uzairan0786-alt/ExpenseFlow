# ExpenseFlow

ExpenseFlow is a beginner-friendly MERN stack expense tracking and budget management application.

## Technologies

- React + Vite
- Bootstrap 5
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication with HTTP-only cookies
- bcryptjs password hashing
- Recharts

## Requirements

- Node.js and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection

## Setup

### 1. Backend

Open a terminal:

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 2. Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Main features

- User registration and login
- Password hashing
- JWT authentication using HTTP-only cookies
- Protected frontend routes
- User-specific transaction and budget access
- Income and expense transactions
- Dashboard summary and charts
- Category-wise monthly budgets
- Search and filter transactions

## Important security note

New accounts are created with the `user` role. Do not expose an admin role selection on public registration. Admin authorization middleware is included for future admin-only routes. For production deployment, configure HTTPS, CSRF protection, rate limiting, strict input validation, and production secrets.
