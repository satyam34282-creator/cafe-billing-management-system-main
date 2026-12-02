# Cafe Billing & Management System

A web-based café billing and management system built with React, Vite, Node.js, Express, and MySQL as an MCA final-year project. Jointly developed by Ranjan and Satyam.

## Workspace layout

- `frontend/` — React and Vite user interface
- `backend/` — Express API and MySQL integration
- `database/` — versioned SQL migrations and seed data
- `docs/` — project, database, and API documentation

## Run the frontend

```powershell
cd frontend
npm.cmd run dev
```

## Run the backend

```powershell
cd backend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

Never commit `.env` files or credentials. Apply database migrations in filename order from `database/migrations/`.
