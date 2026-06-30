# Tabula — MERN Stack Todo App

A full-stack task manager built with **MongoDB, Express, React, and Node.js**.
Features JWT authentication, full CRUD for tasks, a RESTful API, and a
responsive, mobile-friendly UI.

```
mern-todo/
├── server/        Express + MongoDB REST API
└── client/        React (Vite) frontend
```

## Features

- **Authentication** — register / login with hashed passwords (bcrypt) and JWT sessions.
- **CRUD tasks** — create, read, update, delete; toggle complete; set priority and due date.
- **Per-user data** — every task is scoped to its owner; nobody sees anyone else's list.
- **REST API** — clean resource-based endpoints with validation and consistent error handling.
- **Responsive UI** — works from mobile to desktop, with a progress ring, filters, and search.

## Tech stack

| Layer    | Tools |
|----------|-------|
| Database | MongoDB + Mongoose |
| Backend  | Node.js, Express, JWT, bcryptjs, express-validator |
| Frontend | React 18, React Router, Axios, Vite |

---

## Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** — either a local install (running on `mongodb://127.0.0.1:27017`)
  or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

---

## Setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env        # then edit .env with your values
npm run dev                 # starts on http://localhost:5000
```

Edit `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_todo
JWT_SECRET=<a long random string>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev                 # starts on http://localhost:5173
```

Open **http://localhost:5173**, create an account, and start adding tasks.

> The Vite dev server proxies `/api/*` to the backend on port 5000, so no extra
> CORS config is needed in development.

---

## API reference

Base URL: `/api`

### Auth

| Method | Endpoint         | Body                          | Description            |
|--------|------------------|-------------------------------|------------------------|
| POST   | `/auth/register` | `{ name, email, password }`   | Create account + token |
| POST   | `/auth/login`    | `{ email, password }`         | Log in + token         |
| GET    | `/auth/me`       | —                             | Current user (auth)    |

### Todos (all require `Authorization: Bearer <token>`)

| Method | Endpoint      | Body / Query                                   | Description              |
|--------|---------------|------------------------------------------------|--------------------------|
| GET    | `/todos`      | `?status=active|completed&search=text`         | List the user's todos    |
| GET    | `/todos/:id`  | —                                              | Get one todo             |
| POST   | `/todos`      | `{ title, description?, priority?, dueDate? }` | Create a todo            |
| PUT    | `/todos/:id`  | any of the above + `completed`                 | Update a todo            |
| DELETE | `/todos/:id`  | —                                              | Delete a todo            |

### Example

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jordan","email":"jordan@example.com","password":"secret123"}'

# Create a todo (use the token from the response above)
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Write the report","priority":"high"}'
```

---

## Production build

```bash
cd client && npm run build      # outputs to client/dist
```

Serve `client/dist` from any static host (or from Express), and point it at your
deployed API. Set `CLIENT_URL` in the backend `.env` to the deployed frontend
origin so CORS allows it.

---

## Project notes

- Passwords are hashed with bcrypt before storage and never returned by the API.
- JWTs are stored in `localStorage` and attached via an Axios interceptor; a `401`
  response clears the token and redirects to login.
- The dashboard uses optimistic updates for toggling and deleting so the UI feels instant.

## License

MIT
