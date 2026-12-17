# ExpenseFlow – Expense Tracker & Budget Management System

ExpenseFlow is a full-stack MERN application designed to help users manage their personal finances. Users can track income and expenses, manage budgets, monitor financial activity through a dashboard, and manage their profiles.

The application also includes authentication, role-based authorization, and an admin panel.

## Features

### User Features
- User registration and login
- Secure authentication using JWT
- Password hashing
- Protected routes
- Personal dashboard with financial summaries
- Add, view, edit, and delete transactions
- Categorize income and expenses
- Create and manage budgets
- View financial charts and reports
- Manage user profile
- Logout functionality

### Admin Features
- Admin dashboard
- View registered users
- View transaction records
- Delete transactions
- Role-based access control

## Technologies Used

**Frontend**
- React.js
- React Router DOM
- Bootstrap 5
- Bootstrap Icons
- Recharts
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Cookie Parser

## Project Structure

```text
ExpenseFlow/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/uzairan0786-alt/ExpenseFlow.git
cd ExpenseFlow
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and configure your environment variables:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expenseflow
JWT_SECRET=ExpenseFlow_Uzair_2026_SecureSecret_ChangeThis

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT authentication |

Never upload your actual `.env` file or expose your database credentials.

## Screenshots

Screenshots of the application will be added here.

### Dashboard
_Add your dashboard screenshot here._

### Transactions
_Add your transactions screenshot here._

### Budgets
_Add your budgets screenshot here._

### Admin Panel
_Add your admin panel screenshot here._

## Future Improvements

- Export financial reports to PDF or Excel
- Monthly and yearly financial reports
- Email notifications
- Improved analytics and financial insights

## Author

**Mohd Uzair**

- GitHub: https://github.com/uzairan0786-alt
- LinkedIn: https://www.linkedin.com/in/mohd-uzair-84b499344

## License

This project is developed for learning and portfolio purposes.
