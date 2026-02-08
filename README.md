# Full-Stack E-Commerce Web Service

A functional e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js). This project implements a complete shopping lifecycle: User Authentication, Cart Management, and Order Placement.

## 🚀 Key Features

- **Single-Device Session Management**: A security feature that ensures a user can only be logged in from one device at a time.
- **Auto-Seeding**: The database automatically initializes with 10 high-quality tech products on the first run.
- **Protected Routes**: Cart and Order operations require a valid JWT token that must match the session stored in the database.
- **Responsive UI**: Built with React and Tailwind CSS v4.

---

## 🔐 Login Credentials (For Testing)

The system is pre-seeded with a test user for convenience:

*   **Username:** `testuser`
*   **Password:** `password123`

*Note: To test the single-device logic, try logging in with these credentials in two different browser tabs/windows. The second attempt will be blocked with an alert.*

---

## 🛠 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS v4, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Authentication**: JSON Web Tokens (JWT) & BcryptJS.

---

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js installed.
- MongoDB running locally (default: `mongodb://localhost:27017/shopping_db`).

### 2. Backend Setup
1. Navigate to the backend folder:

   cd backend

Install dependencies:

npm install

Create a .env file in the backend folder:

PORT=5000
MONGO_URI=mongodb://localhost:27017/shopping_db
JWT_SECRET=your_jwt_secret_key

Start the server:

node server.js

3. Frontend Setup

Navigate to the frontend folder:

cd ../frontend

Install dependencies:

npm install

Start the development server:

npm run dev


📂 Project Structure

/shopping-cart-app
├── /backend
│   ├── /models       # Mongoose Schemas (User, Item, Cart, Order)
│   ├── /middleware   # Auth & Single-session validation
│   ├── /routes       # API Endpoints
│   └── server.js     # Entry point & Database seeding
├── /frontend
│   ├── /src
│   │   ├── /components  # Modular UI Components (Login, Navbar, ItemList)
│   │   ├── App.jsx      # Main Logic & State Management
│   │   └── main.jsx
│   └── tailwind.config.js
└── README.md

📝 Implementation Logic

Signup/Login: Users are stored in MongoDB. Upon login, a JWT is generated and stored in the token field of the User document.

Session Locking: During login, the system checks if the token field is already populated. If it is, the login is rejected to enforce the single-device rule.

Cart & Orders: Carts are linked to the User ID. When an order is placed, the items move from the carts collection to the orders collection, and the cart is cleared.

Logout: Logging out clears the token field in the database, allowing a new session to be started from any device.

