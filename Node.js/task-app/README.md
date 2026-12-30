# Task App API

Express + Mongoose + JWT auth task manager, with Jest/Supertest tests.

## Project Structure

```
task-app/
├── package.json
├── .env                        # local dev environment variables
├── .env.test                   # environment variables used by tests
├── TaskApp.postman_collection.json
└── src/
    ├── app.js                  # express app (used by index.js AND tests)
    ├── index.js                # starts the server
    ├── db/
    │   └── mongoose.js         # DB connection (promise-based)
    ├── models/
    │   ├── user.js             # schema + password hashing + JWT
    │   └── task.js             # schema
    ├── middleware/
    │   └── auth.js             # JWT verification middleware
    ├── routers/
    │   ├── user.js             # signup/login/profile routes
    │   └── task.js             # task CRUD + filter/sort/paginate
    └── tests/
        ├── fixtures/
        │   └── db.js           # seed data + setup/teardown
        ├── user.test.js
        └── task.test.js
```

## Setup

1. **Install dependencies** (run in the `task-app` folder):
   ```bash
   npm install
   ```

2. **Start MongoDB** (must be running locally, or update `MONGODB_URL` in `.env` to an Atlas connection string):
   ```bash
   mongod
   ```
   Or if installed as a Windows service, it's likely already running — check with:
   ```bash
   mongosh
   ```

3. **Review `.env`** — already includes sensible local defaults:
   ```
   PORT=3000
   MONGODB_URL=mongodb://127.0.0.1:27017/task-app-api
   JWT_SECRET=thisismynewcourse
   ```
   Change `JWT_SECRET` to your own secret string, and update `MONGODB_URL` if using Atlas.

## Run the Server

```bash
npm start
```

You should see:
```
Connected to MongoDB successfully!
Server is up and running on port 3000
```

## Run Tests

Tests use a **separate database** (`task-app-api-test`, defined in `.env.test`) so they never touch your real data.

```bash
npm test
```

This runs Jest with Supertest against `src/app.js` directly (no server/port needed), seeding fresh test data before every test via `src/tests/fixtures/db.js`.

## API Endpoints

| Method | Route | Auth Required | Description |
|---|---|---|---|
| POST | `/users` | No | Sign up |
| POST | `/users/login` | No | Log in |
| POST | `/users/logout` | Yes | Log out current session |
| POST | `/users/logoutAll` | Yes | Log out all sessions |
| GET | `/users/me` | Yes | Get own profile |
| PATCH | `/users/me` | Yes | Update own profile |
| DELETE | `/users/me` | Yes | Delete own account (cascades to tasks) |
| POST | `/tasks` | Yes | Create a task |
| GET | `/tasks` | Yes | List tasks (filter/sort/paginate) |
| GET | `/tasks/:id` | Yes | Get one task |
| PATCH | `/tasks/:id` | Yes | Update a task |
| DELETE | `/tasks/:id` | Yes | Delete a task |

### GET /tasks query parameters

```
GET /tasks?completed=false&limit=5&skip=0&sortBy=createdAt:desc
```

- `completed` — `true` or `false`
- `limit` — max results to return
- `skip` — number of results to skip (pagination)
- `sortBy` — `field:asc` or `field:desc` (e.g. `createdAt:desc`)

## Testing with Postman

Import `TaskApp.postman_collection.json` into Postman. After logging in or signing up,
copy the returned `token` value and set it as a collection variable named `token`
so the `Bearer {{token}}` headers work on the protected routes.

## Authentication Flow

1. `POST /users` or `POST /users/login` returns a JWT `token`.
2. Send that token on every protected request:
   ```
   Authorization: Bearer <token>
   ```
3. `src/middleware/auth.js` verifies the token, confirms it's still active in
   the user's `tokens` array (not logged out), and attaches `req.user` / `req.token`.
