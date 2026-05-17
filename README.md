## Local Development Setup

### 1. Start PostgreSQL

docker compose up -d

### 2. Configure the backend

Create server/.env:

PORT=5000
DATABASE_URL=postgresql://todo_user:todo_password@localhost:5432/todo_app

If Docker maps PostgreSQL to 5433, use:

DATABASE_URL=postgresql://todo_user:todo_password@localhost:5433/todo_app

### 3. Create schema and seed data

PowerShell:

Get-Content -Raw .\server\sql\schema.sql | docker exec -i todo-postgres psql -U todo_user -d todo_app
Get-Content -Raw .\server\sql\seed.sql | docker exec -i todo-postgres psql -U todo_user -d todo_app

Git Bash / WSL / macOS / Linux:

docker exec -i todo-postgres psql -U todo_user -d todo_app < server/sql/schema.sql
docker exec -i todo-postgres psql -U todo_user -d todo_app < server/sql/seed.sql

### 4. Start the backend

cd server
npm install
npm run dev

Backend URL:

http://localhost:5000

### 5. Start the frontend

Create client/.env:

VITE_API_BASE_URL=http://localhost:5000/api

Then run:

cd client
npm install
npm run dev

Frontend URL:

http://localhost:5173
Test Commands

Backend:

cd server
npm test

Frontend:

cd client
npm test
npm run build
Manual Verification
Create a task.
Refresh and confirm it persists.
Mark a task complete.
Refresh and confirm completion persists.
Edit a task.
Delete a task.
Use All, Active, and Completed filters.
Stop the backend and confirm the frontend shows an error.
