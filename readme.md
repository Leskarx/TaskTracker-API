# User Management & Task Tracker API

## Project Overview

This project is a backend API that allows users to register, login, and manage their personal tasks.
It implements authentication, role-based authorization, and CRUD operations for tasks.

The system supports two roles:

* **User** – can manage only their own tasks and view their own profile
* **Admin** – can view all users, delete users, and access all tasks

---

## Tech Stack

* **Node.js**
* **Express.js**
* **PostgreSQL**
* **Prisma ORM**
* **JWT Authentication**
* **bcryptjs (password hashing)**
* **Jest + Supertest (testing)**

---

## Project Structure

```
task-tracker-api
│
├── prisma
│   └── schema.prisma
│
├── src
│   ├── config
│   │   └── prisma.js
│   │
│   ├── controllers
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   └── task.controller.js
│   │
│   ├── middlewares
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── routes
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   └── task.routes.js
│   ├── utils
│   │   └── ApiError.js
│   │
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

## Installation

Clone the repository:

```
git clone https://github.com/Leskarx/TaskTracker-API.git
cd TaskTracker-API
```

Install dependencies:

```
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.

Example:

```
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/tasktracker
JWT_SECRET=your_secret_key
```

---

## Database Setup

Run Prisma migration to create the database tables:

```
npx prisma migrate dev
```

Generate Prisma client:

```
npx prisma generate
```

---

## Run the Server

Start the development server:

```
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

## Run Tests

Execute the test suite:

```
npm test
```

The project includes:

* **3 unit tests**
* **2 API tests**

---

## Authentication

All protected routes require a JWT token.

Example header:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## API Endpoints

### Authentication

Register user

```
POST /auth/register
```

Example request:

```
{
  "email": "user@example.com",
  "password": "123456"
}
```

Login user

```
POST /auth/login
```

Response:

```
{
  "token": "JWT_TOKEN"
}
```

---

### User Routes

Get current user profile

```
GET /users/me
```

Admin: get all users

```
GET /users
```

Admin: delete user

```
DELETE /users/:id
```

---

### Task Routes

Create task

```
POST /tasks
```

Get tasks

```
GET /tasks
```

Update task

```
PUT /tasks/:id
```

Delete task

```
DELETE /tasks/:id
```

---

## Security Features

* Password hashing using **bcrypt**
* **JWT authentication**
* **Role-based access control**
* Environment variables for secrets
* No credentials stored in source code

---

## Testing

Testing is implemented using:

* **Jest**
* **Supertest**

The test suite verifies:

* Authentication functionality
* Task API endpoints
* Password hashing and JWT utilities

---

## Author

Gouri Shankar Konwar
