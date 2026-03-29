# Backend Developer Intern Assignment

This project is a complete end-to-end full-stack application demonstrating a scalable REST API alongside a basic React frontend, fulfilling the requirements for the Backend Developer (Intern) Assignment.

## Features Completed
### Backend (Node.js, Express, TypeScript, MongoDB)
- **User Authentication**: Register & Login with JWT and Bcrypt hashing.
- **Role-Based Access Control**: `user` and `admin` roles.
- **CRUD Entities**: `Product` resource with Admin-only creation/update/deletion functionality, and protected read access for authenticated users.
- **Validation**: Strict input validation and sanitization using `zod`.
- **API Documentation**: Integrated Swagger documentation at `/api/v1/docs`.
- **Error Handling**: Centralized error middleware handling 404s and custom errors.
- **Logging**: Request logging using Morgan and application logging via Winston.
- **Scalable Architecture**: Modular design pattern organizing `controllers`, `models`, `routes`, `middlewares`, and `validations`.

### Frontend (React, Vite, TypeScript, TailwindCSS)
- **Authentication Forms**: Fully functional Login and Register layouts with robust error message rendering.
- **State Management**: React Context API for handling JWTs and User Sessions context.
- **Protected Dashboard**: Accessible only if a valid JWT is present. Allows creation, viewing, editing, and deletion of Products seamlessly based on the logged-in user's role.

---

## Deliverables Checklist

### 1. Database Schema
#### **User Model** (`users`)
- `_id`: ObjectId
- `email`: String (Unique, Required)
- `passwordHash`: String (Required, excluded by default)
- `role`: String (Enum: `['user', 'admin']`, Default: `'user'`)
- `createdAt`: Date
- `updatedAt`: Date

#### **Product Model** (`products`)
- `_id`: ObjectId
- `name`: String (Required)
- `description`: String (Required)
- `price`: Number (Required)
- `stock`: Number (Default: `0`)
- `createdAt`: Date
- `updatedAt`: Date

### 2. Working APIs (Postman/Swagger)
Once the backend is live, navigate to `http://localhost:5000/api/v1/docs` in your browser to view the interactive documentation for Authentication and Product CRUD endpoints.

### 3. Scalability Note
Please see `SCALABILITY.md` in this directory for caching, containerization, and microservices recommendations.

---

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or via MongoDB Atlas connection string)

### 1. Clone & Database Config
Ensure MongoDB is running locally on port `27017` or update the connection string in the backend `.env`.

### 2. Start Backend API
```bash
cd backend
npm install
npm run dev
```
*The backend server will run on `http://localhost:5000`. Swagger API docs are at `http://localhost:5000/api/v1/docs`.*

### 3. Start Frontend App
Open a new terminal session.
```bash
cd frontend
npm install
npm run dev
```
*The React application will run on `http://localhost:5173`. You can create an account and log in. To test Admin functionality (creating/editing products), set your role to 'admin' during registration!*
