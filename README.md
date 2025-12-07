# Reengineered POS System (MERN Stack)

## Prerequisites
*   **Node.js** (v18 or higher)
*   **MongoDB** (running locally on port 27017 or use Atlas URI)

## Installation

### 1. Backend Setup
```bash
cd server
npm install
# Create a .env file based on the example
echo "PORT=5000" > .env
echo "MONGO_URI=mongodb://localhost:27017/pos_system" >> .env
echo "JWT_SECRET=supersecret" >> .env
npm start
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Features Implemented
*   **Authentication**: Secure Login with JWT.
*   **Dashboard**: Point of Sale interface with visual product grid and cart.
*   **Admin Panel**: Management of Inventory (Placeholder UI).
*   **Architecture**: Full separation of concerns (React Client <-> Express REST API).

## Data Migration
The new system expects data in MongoDB and is designed to manage data in a relational environment.
