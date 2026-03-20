# MERN Expense Tracker 💸

A beautiful, full-stack Expense Tracker application built to manage daily spending effortlessly. Developed using the **MERN stack** (MongoDB, Express, React, Node.js), this application calculates your balance, segregates income from expenses, and maintains a persistent history of your transactions.

Designed with a focus on **Rich Aesthetics**, the frontend features a dynamic glassmorphism UI built entirely with **Vanilla CSS** and animated interactions, proving that you don't always need UI libraries to achieve a premium look and feel.

---

## 🌟 Key Features

* **Real-time Balance Calculation**: Automatically calculates your total balance, separated into Income and Expenses.
* **Premium Glassmorphism UI**: Dynamic background gradients, translucent frosted-glass panels, and smooth micro-animations on cards and transaction items.
* **Add & Delete Transactions**: Seamlessly add new transactions or remove old ones, updated with RESTful API architecture.
* **Offline Demo Fallback Mechanism**: If your MongoDB database goes offline, the frontend intelligently falls back to a mock-data view. This prevents React from crashing (white-screening) and allows the user interface to remain interactive for demonstrations.

## 🛠️ Tech Stack

**Frontend:**
* [React 18](https://reactjs.org/) (bootstrapped with [Vite](https://vitejs.dev/))
* Vanilla CSS (CSS3 variables, flexbox, grid, animations, glassmorphism)

**Backend:**
* [Node.js](https://nodejs.org/en/) & [Express](https://expressjs.com/)
* [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/) for database modeling
* `dotenv` for environment variable management
* `cors` for API accessibility

---

## 🚀 Running the Project Locally

To run this project on your local machine, you will need to start both the backend server and the frontend client simultaneously.

### 1. Database Setup / Backend Configuration
1. Make sure you have MongoDB running locally, or have an Atlas connection string.
2. Navigate to the `server` directory and create/modify the `.env` file with your variables:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/expensetracker
   PORT=5000
   ```

### 2. Start the Backend Server
Open a terminal inside the project root and run:
```bash
cd server
npm install
npm run dev
```
*(The backend runs on `http://localhost:5000` via Nodemon)*

### 3. Start the Frontend Client
Open a second terminal inside the project root and run:
```bash
cd client
npm install
npm run dev
```
*(Vite usually hosts the frontend on `http://localhost:5173`)*

Open the provided Vite link in your browser and start tracking your expenses!

---

## 💡 What I Learned
During the development of this project, a critical edge-case was handled where the UI would silently fail and eventually crash if `fetch()` returned a `500 Server Error` (such as when MongoDB was unlinked). By ensuring the `fetch` API gracefully handled `success: false` JSON responses rather than just network failures, the React application seamlessly transitioned into a demo mock-state instead of crashing the lifecycle.
