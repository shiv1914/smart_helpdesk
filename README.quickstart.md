# Smart Helpdesk – Quickstart (Vite + Express, npm workspaces)

## Prereqs
- Node.js 18+ recommended
- MongoDB running locally (or set `MONGO_URI` to your cluster)

## Setup
1) From repo root:
   ```bash
   npm install
   ```
2) Copy env files:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```
   - Edit `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
   - Optionally change `PORT` (default 5000).

3) Start dev (from root):
   ```bash
   npm run dev
   ```
   - Client runs on http://localhost:5173
   - API runs on http://localhost:5000

## Common Issues
- **EADDRINUSE**: free the port or change `PORT` in `server/.env`.
  ```bash
  lsof -i :5000
  kill -9 <PID>
  ```
- **Workspaces**: Always run `npm run dev` **from the root** (not inside `client/`).
