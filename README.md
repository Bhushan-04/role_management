# Mini User Management System

## Project Overview
This represents the solution for the **Backend Developer Intern Assessment** at Purple Merit Technologies. 
It is a full-stack web application that manages user accounts with Role-Based Access Control (RBAC). The system supports secure authentication, user profile management, and an admin dashboard for efficient user administration.

## Tech Stack
- **Frontend**: React (Vite), TypeScript, Vanilla CSS (Premium Glassmorphism Design).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Atlas).
- **Authentication**: JWT (JSON Web Tokens), Bcrypt (Password Hashing).
- **Deployment**: Vercel (Frontend), Render (Backend).

## Features
### Authentication
- ✅ **Secure Signup & Login** (JWT-based).
- ✅ **Input Validation** (Email regex, Password strength).
- ✅ **Auto-login** upon registration.
- ✅ **Logout** functionality.

### User Management
- ✅ **Role-Based Access**: Admins and Users have different permissions.
- ✅ **Profile Management**: Users can update details and change passwords.
- ✅ **Admin Dashboard**: View all users with pagination and toggle account status (Active/Inactive).

### UI/UX
- ✅ **Premium Design**: Modern Glassmorphism UI with smooth gradients.
- ✅ **Responsive**: Fully optimized for Desktop and Mobile.
- ✅ **Feedback**: Toast notifications for all actions.

---

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Connection String (Atlas or Local)

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the server:
   ```bash
   npm start
   ```

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## API Documentation
The backend provides RESTful APIs for authentication and user management.
- **Base URL**: `http://localhost:5000/api`
- **Endpoints**:
  - `POST /auth/signup` - Register new user.
  - `POST /auth/login` - Login user.
  - `GET /users/me` - Get current profile (Auth).
  - `GET /users/admin/users` - Get all users (Admin).
  - (See full list in `/backend` documentation).

---

<!-- ## Deployment Links
- **Frontend**: [Link to Vercel Deployment]
- **Backend**: [Link to Render Deployment]
- **API Docs**: [Link to API Docs/Swagger] -->
