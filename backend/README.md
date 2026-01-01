# User Management System (Backend)

## Project Overview
This is the backend for the User Management System, built with Node.js, Express, and MongoDB. It handles user authentication, profile management, and admin functions.

## Tech Stack Used
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- bcrypt (Password Hashing)

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB connection string

### Installation
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Create a `.env` file in the root.
   - Add:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_secret_key
     ```

4. Run the server:
   ```bash
   npm start
   ```

## API Documentation

### Auth
- `POST /api/auth/signup`: Register a new user.
  - Body: `{ fullName, email, password }`
- `POST /api/auth/login`: Login user.
  - Body: `{ email, password }`
- `POST /api/auth/logout`: Logout (clears client side).

### User
- `GET /api/users/me`: Get current profile (Auth required).
- `PUT /api/users/update`: Update profile (Auth required).
  - Body: `{ fullName, email }`
- `PUT /api/users/change-password`: Change password (Auth required).
  - Body: `{ oldPassword, newPassword }`

### Admin
- `GET /api/users/admin/users`: Get all users (Admin only).
- `PATCH /api/users/admin/users/:id/status`: Update user status (Admin only).

## Deployment
Deployed on Render/Railway.
