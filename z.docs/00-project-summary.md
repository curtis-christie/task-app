# Project Summary: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Project Name

PERN Task App

## 2. Project Purpose

The PERN Task App is a learning-focused full-stack task manager. Its purpose is not just to produce a working app, but to teach the developer how React, Node.js, Express, and PostgreSQL cooperate in a real web application.

The app should help the developer practice:

A. Creating an Express API.

B. Designing PostgreSQL tables and queries.

C. Connecting React to backend routes.

D. Managing loading, error, and empty UI states.

E. Building forms with controlled inputs.

F. Performing full CRUD operations across the stack.

G. Organizing backend and frontend code into understandable modules.

## 3. Product Summary

The application allows a single user to manage tasks. A task has a title, optional description, completion status, optional priority, optional due date, and timestamps.

The MVP user can:

A. View all tasks.

B. Add a new task.

C. Mark a task complete or incomplete.

D. Edit task details.

E. Delete a task.

F. Filter tasks by status.

G. See useful UI states when data is loading, empty, or failed.

## 4. Architecture Summary

The app uses a classic PERN architecture:

```txt
React client
  -> HTTP requests
Express API server
  -> SQL queries through node-postgres
PostgreSQL database
```

### Frontend Responsibility

React owns the user interface. It displays task data, captures form input, sends API requests, and updates the UI based on server responses.

### Backend Responsibility

Express owns the HTTP API. It receives requests from React, validates input, calls database query functions, and returns consistent JSON responses.

### Database Responsibility

PostgreSQL owns persistent task storage. It enforces the shape and integrity of task records with table columns, constraints, indexes, and timestamps.

## 5. Scale and Stage

Stage: MVP learning project  
Domain: Personal productivity  
Primary goal: Education plus working functionality  
User model: Single-user, no authentication in MVP

## 6. Tech Stack

| Layer | Technology | Reason |
| --- | --- | --- |
| Frontend | React + Vite | Fast local development and clear React fundamentals |
| Styling | Tailwind CSS v4 | Utility-first styling with CSS-first tokens |
| Backend | Node.js + Express | Direct exposure to routing, middleware, controllers, and request handling |
| Database | PostgreSQL | Relational persistence and SQL practice |
| Database Driver | `pg` / node-postgres | Teaches SQL and database connection fundamentals |
| Validation | Zod or small manual validation helpers | Keeps invalid data out of the app |
| Testing | Vitest, React Testing Library, Supertest | Covers utilities, UI behavior, and API behavior |

## 7. Recommended Project Structure

```txt
pern-task-app/
  client/
    src/
      api/
      components/
      features/
        tasks/
      lib/
      styles/
  server/
    src/
      config/
      db/
      middleware/
      routes/
      services/
      validators/
    sql/
  docs/
```

## 8. Core Learning Outcomes

By the end of this project, the developer should be able to explain:

A. How a React form becomes a POST request.

B. How Express receives and validates request bodies.

C. How SQL inserts, selects, updates, and deletes records.

D. Why React should not directly connect to PostgreSQL.

E. How loading, error, success, and empty states differ.

F. Why separating routes, services, and database logic makes backend code easier to reason about.

G. How frontend API clients reduce duplication.

## 9. Important Assumptions

A. This project uses JavaScript first to prioritize React and Express fundamentals.

B. TypeScript can be added later as a stretch refactor after the full CRUD loop works.

C. Authentication is intentionally out of scope for the MVP.

D. The app is mobile-friendly but not a native mobile app.

E. The app uses direct SQL through `pg` instead of an ORM so the developer practices database fundamentals.

## 10. Success Criteria

The project is successful when:

A. The user can create, view, edit, complete, filter, and delete tasks.

B. Data persists after page reloads because tasks are stored in PostgreSQL.

C. The backend returns predictable JSON for success and error cases.

D. The React UI handles loading, error, empty, and success states.

E. The developer can explain the request-response flow from button click to database change.

F. The codebase is organized well enough to support future authentication, categories, tags, or deployment.
