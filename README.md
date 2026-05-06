# Team-Based Task Management System

A full-stack task management application built as part of the Alobha Technologies Full-Stack Developer Technical Assessment.

## Tech Stack

Frontend:
- React
- React Router
- Axios
- Tailwind CSS

Backend:
- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

# Features

## Authentication
- User Registration
- User Login
- JWT-based Authentication

## Role-Based Access Control
### SUPER_ADMIN
- Create teams
- Manage users
- Manage all teams

### TEAM_ADMIN
- Manage team members
- Create and manage team tasks

### MEMBER
- View assigned tasks
- Update assigned tasks

---

# Team Management
- Create teams
- Add members to teams
- Team-based access control

---

# Task Management
- Create tasks
- Assign tasks to team members
- Update task status
- Soft delete tasks
- Search tasks
- Filter tasks
- Pagination
- Task dashboard summaries

---

# Task Rules
- Each task belongs to one team
- Users can access only their assigned/team tasks
- Tasks can only be assigned within the same team

---

# Project Structure

## Frontend

```bash
client/
 ├── src/
 │    ├── api/
 │    ├── components/
 │    ├── pages/
 │    ├── routes/
 │    └── ...
```

## Backend

```bash
server/
 ├── src/
 │    ├── controllers/
 │    ├── middleware/
 │    ├── models/
 │    ├── routes/
 │    └── ...
```

---

# Installation & Setup

## Clone Repository

```bash
git clone <your-repository-url>
```

---

# Backend Setup

```bash
cd server
npm install
```

Create `.env` file using `.env.example`

Run backend:

```bash
npm run dev
```

---

# Frontend Setup

```bash
cd client
npm install
```

Create `.env` file using `.env.example`

Run frontend:

```bash
npm run dev
```

---

# API Routes

## Auth Routes

```bash
POST /api/auth/register
POST /api/auth/login
```

## Team Routes

```bash
GET    /api/teams
POST   /api/teams
POST   /api/teams/add-member
```

## Task Routes

```bash
GET    /api/tasks
POST   /api/tasks
PATCH  /api/tasks/:id
DELETE /api/tasks/:id
```

## Dashboard Routes

```bash
GET /api/dashboard
```

---

# Screenshots

Add application screenshots here.

Examples:
- ![Login Page](image-2.png)
- ![Dashboard](image-1.png)
- ![Teams Page](image.png)
- ![Task Page](image-3.png)
- 

---

# Author

Deepak