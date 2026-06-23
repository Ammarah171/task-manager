# Task Manager

A simple full-stack task manager. Add tasks, view them, update their status
(To Do / In Progress / Done), and delete them.

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express, with tasks persisted to a local `tasks.json` file (no database setup required)

## Project structure

```
task-manager/
├── backend/      Express REST API
└── frontend/     React app (Vite)
```

## Prerequisites

- Node.js 18+ and npm

## 1. Run the backend

```bash
cd backend
npm install
npm start
```

The API will start at **http://localhost:4000**. You can verify it's running by
visiting http://localhost:4000/api/tasks in your browser (it should return `[]`
on first run).

Tasks are stored in `backend/tasks.json`, which is created automatically.

### API endpoints

| Method | Endpoint           | Description              |
|--------|---------------------|---------------------------|
| GET    | `/api/tasks`        | List all tasks            |
| GET    | `/api/tasks/:id`    | Get a single task         |
| POST   | `/api/tasks`        | Create a task              |
| PATCH  | `/api/tasks/:id`    | Update a task's fields    |
| DELETE | `/api/tasks/:id`    | Delete a task              |

A task looks like:

```json
{
  "id": 1,
  "title": "Write report",
  "description": "Quarterly summary for the team",
  "status": "To Do",
  "createdAt": "2026-06-23T09:00:00.000Z"
}
```

`status` must be one of `"To Do"`, `"In Progress"`, or `"Done"`.

## 2. Run the frontend

In a **new terminal window** (keep the backend running):

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (usually **http://localhost:5173**).

By default the frontend talks to the backend at `http://localhost:4000/api`.
If you need to change that (e.g. you deployed the backend elsewhere), copy
`.env.example` to `.env` in the `frontend` folder and update `VITE_API_URL`.

```bash
cp .env.example .env
```

## How it works

- The frontend fetches tasks from the backend on load and renders them — there
  is no hardcoded/mock data.
- Adding a task sends a `POST` request; updating status sends a `PATCH`;
  deleting sends a `DELETE`. The UI re-renders based on the backend's response
  each time, so the displayed list always reflects what the server has stored.
- The backend keeps tasks in memory and writes them to `backend/tasks.json`
  after every change, so your tasks survive a server restart.

## Building for production

```bash
cd frontend
npm run build
```

This outputs static files to `frontend/dist`, which you can deploy to any
static host (Vercel, Netlify, etc.) — just make sure `VITE_API_URL` points at
wherever you deploy the backend (Render, Railway, Fly.io, a VPS, etc.).

## Notes

- This project intentionally uses a JSON file instead of a real database to
  keep setup to "npm install and go." Swapping in Postgres/SQLite/MongoDB
  would only require changing `backend/db.js` — the routes and frontend don't
  need to change.
