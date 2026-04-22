# Event Management ERP Module

A production-grade Event Management ERP Module built with the **MERN** stack (MongoDB, Express.js, React, Node.js). This platform provides a comprehensive solution for managing event vendors, tracking orders, and handling user requests with secure role-based access control.

The frontend features a clean, responsive UI with a vibrant **Swiggy-inspired color theme**.

---

## 🚀 Features

- **Role-Based Access Control:** Secure JWT authentication tailored for three distinct roles:
  - **Admin:** Monitor all platform activities, manage user and vendor accounts, and handle membership subscriptions.
  - **Vendor:** Manage a personalized dashboard, add/edit products with image uploads, process orders, and acknowledge custom item requests.
  - **User/Guest:** Browse vendors by category, add items to the cart, securely checkout, track order status, and submit custom requests to vendors.
- **RESTful API:** Robust backend architecture following separation of concerns.
- **State Management:** Seamless user experience powered by Redux Toolkit with `redux-persist` for state hydration (cart and auth persistence).
- **File Uploads:** Product image uploading capability handled by Multer.
- **Form Validation:** Comprehensive client-side (Formik + Yup) and server-side (`express-validator`) validation.
- **Database Seeding:** Pre-configured script to easily spin up mock data for testing.

---

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Redux Toolkit + Redux Persist
- Axios
- Formik + Yup (Form Validation)
- Pure CSS (CSS Variables, Flexbox, CSS Grid)

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT) & bcrypt.js (Authentication & Security)
- Multer (Multipart File Uploads)
- Express Validator

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally on port `27017` or a MongoDB Atlas URI)

---

## ⚙️ Installation & Setup

**1. Clone the repository and navigate to the project directory:**
```bash
cd event-management-erp
```

**2. Install dependencies:**
Install root, server, and client dependencies.

```bash
npm install          # Install root dependencies (concurrently)
cd server
npm install          # Install backend dependencies
cd ../client
npm install          # Install frontend dependencies
```

**3. Configure Environment Variables:**

The project comes with a default `.env` template. If your MongoDB is running locally on the default port, no changes are needed. Otherwise, update the `.env` file in the `server` directory:

```env
# server/.env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/event_erp  # Change this if using MongoDB Atlas
JWT_SECRET=supersecretjwtkey12345
JWT_EXPIRE=30d
NODE_ENV=development
UPLOAD_DIR=uploads
```

**4. Seed the Database (Important):**

To populate your database with initial users, vendors, and products, make sure your MongoDB instance is running, then execute the seeder:

```bash
cd server
npm run seed
```
*(You can also use `node utils/seedData.js`)*

---

## 🏃‍♂️ Running the Application

To start both the Node.js backend server and the React frontend client simultaneously, run the following command from the **root** directory:

```bash
cd event-management-erp
npm run dev
```

- The **Client** will run on `http://localhost:3000`
- The **Server** will run on `http://localhost:5000`

---

## 🔐 Test Credentials

Once the database has been seeded, use the following default credentials to log in and test different roles:

**Admin:**
- **Email:** `admin@erp.com`
- **Password:** `admin123`

**Vendor:**
- **Email:** `sunshine@erp.com`
- **Password:** `vendor123`

**User (Guest):**
- **Email:** `rahul@erp.com`
- **Password:** `user123`

---

## 📂 Project Structure

```text
event-management-erp/
├── client/                     # React Frontend
│   ├── public/                 # Static assets
│   └── src/
│       ├── api/                # Axios instances & API service calls
│       ├── app/                # Redux store & persist config
│       ├── components/         # Reusable UI components
│       ├── features/           # Redux slices (auth, cart, product, etc.)
│       ├── hooks/              # Custom React hooks (useAuth, useCart)
│       ├── layouts/            # Role-specific layouts & Navbars
│       ├── pages/              # Route components & pages
│       ├── routes/             # PrivateRoute, RoleRoute
│       ├── styles/             # Global CSS & Swiggy theme definitions
│       └── utils/              # Validators & constants
├── server/                     # Express Backend
│   ├── config/                 # DB connection
│   ├── controllers/            # Request handlers
│   ├── middleware/             # Auth, roles, error handling, Multer
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express API routes
│   ├── uploads/                # Local storage for uploaded product images
│   └── utils/                  # Seeder script
└── package.json                # Root package.json (concurrently dev scripts)
```
