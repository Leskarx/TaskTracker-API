# User Management & Task Tracker API

## Project Overview

This project is a **RESTful backend API** that allows users to register, authenticate, and manage personal tasks.

The API implements **secure authentication, role-based authorization, input validation, and task management features**.

The system supports two roles:

### User

* Can create, update, and delete their own tasks
* Can view their own profile
* Can view their own tasks

### Admin

* Can view all users
* Can delete users
* Can view tasks created by all users

---

# Features

* User registration and login
* JWT-based authentication
* Role-based authorization (User / Admin)
* CRUD operations for tasks
* Input validation using **Zod**
* Secure password hashing using **bcrypt**
* PostgreSQL database with **Prisma ORM**
* Database migrations using **Prisma**
* Admin seed script for testing
* API testing using **Jest** and **Supertest**
* Clean MVC project structure

---

# Tech Stack

* **Node.js**
* **Express.js**
* **PostgreSQL**
* **Prisma ORM**
* **JWT Authentication**
* **bcryptjs**
* **Zod (input validation)**
* **Jest + Supertest**

---

# Project Structure

```
task-tracker-api
│
├── prisma
│   ├── migrations
│   │   └── (auto generated migration files)
│   │
│   ├── schema.prisma
│   └── seed.js
│
├── src
│   ├── config
│   │   └── prisma.js
│
│   ├── controllers
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   └── task.controller.js
│
│   ├── middlewares
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── error.middleware.js
│
│   ├── routes
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   └── task.routes.js
│
│   ├── validators
│   │   ├── auth.validator.js
│   │   └── task.validator.js
│
│   ├── utils
│   │   └── ApiError.js
│
│   ├── app.js
│   └── server.js
│
├── tests
│   ├── auth.test.js
│   ├── task.test.js
│   └── unit.test.js
│
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

---

# Installation

Clone the repository

```
git clone https://github.com/Leskarx/TaskTracker-API.git
cd TaskTracker-API
```

Install dependencies

```
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory.

Example:

```
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/tasktracker
JWT_SECRET=your_secret_key
```

---

# Database Setup

Run Prisma migration

```
npx prisma migrate dev
```

Generate Prisma client

```
npx prisma generate
```

---

# Create Admin User (Seed Script)

Run the Prisma seed script to create a default admin account.

```
npx prisma db seed
```

Admin credentials:

```
Email: admin@test.com
Password: admin123
Role: ADMIN
```

This allows reviewers to test **admin-only routes** such as viewing all users or deleting users.

---

# Run the Server

Start the development server

```
npm run dev
```

Server will run on

```
http://localhost:5000
```

---

# Authentication

Protected routes require a valid JWT token.

Example header:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Input Validation

All incoming requests are validated using **Zod schemas**.

Validation is applied to:

* User registration
* User login
* Task creation
* Task updates

Invalid requests return:

```
400 Bad Request
```

with a descriptive error message.

---

# API Endpoints

## Authentication

### Register User

```
POST /auth/register
```

Request

```
{
  "email": "test123@gmail.com",
  "password": "123456"
}
```

Response

```
{
  "message": "User registered successfully",
  "user": {
    "id": 14,
    "email": "test123@gmail.com"
  }
}
```

---

### Login User

```
POST /auth/login
```

Response

```
{
  "message": "login success",
  "user": {
    "id": 14,
    "email": "test123@gmail.com"
  },
  "token": "JWT_TOKEN"
}
```

---

## User Routes

### Get Current User Profile

```
GET /users/me
```

Response

```
{
  "message": "Profile fetched successfully",
  "user": {
    "id": 14,
    "email": "test123@gmail.com",
    "role": "USER",
    "createdAt": "2026-03-07T11:05:48.026Z"
  }
}
```

---

## Task Routes

### Create Task

```
POST /tasks
```

Request

```
{
  "title": "demo",
  "description": "this is a demo description"
}
```

Response

```
{
  "message": "Task created",
  "task": {
    "id": 10,
    "title": "demo",
    "description": "this is a demo description",
    "status": "PENDING",
    "createdAt": "2026-03-07T11:09:32.890Z",
    "userId": 14
  }
}
```

---

### Get Tasks

```
GET /tasks
```

Response

```
{
  "message": "Tasks fetched successfully",
  "tasks": [
    {
      "id": 9,
      "title": "this is a demo description",
      "description": null,
      "status": "PENDING",
      "createdAt": "2026-03-07T11:09:10.744Z",
      "userId": 14
    }
  ]
}
```

---

### Update Task

```
PUT /tasks/:id
```

Response

```
{
  "message": "Task updated successfully"
}
```

---

### Delete Task

```
DELETE /tasks/:id
```

Response

```
{
  "message": "Task deleted successfully"
}
```

---

# Security Features

* Password hashing using **bcrypt**
* **JWT authentication**
* **Role-based access control**
* **Input validation using Zod**
* Environment variables used for secrets
* No credentials stored in source code

---

# Testing

Testing is implemented using:

* **Jest**
* **Supertest**

The test suite verifies:

* Authentication functionality
* Task API endpoints
* Password hashing and JWT utilities

Run tests

```
npm test
```

---

# Author

**Gouri Shankar Konwar**

GitHub
https://github.com/Leskarx
