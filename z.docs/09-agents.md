# AGENTS.md: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## Project Overview

PERN Task App is a single-user learning project for building a full-stack task manager with React, Node.js, Express, PostgreSQL, and Tailwind CSS v4.

Primary goal: teach fundamentals through a working app.

Architecture:

```txt
React client -> Express API -> PostgreSQL database
```

Scale: MVP learning app  
Domain: Personal productivity  
Stage: Local development first

## Tech Stack

### Core Technologies

- **Frontend language:** JavaScript first; TypeScript optional later.
- **Frontend framework:** React with Vite.
- **Backend runtime:** Node.js.
- **Backend framework:** Express.
- **Database:** PostgreSQL.
- **Database driver:** `pg` / node-postgres.
- **Styling:** Tailwind CSS v4.
- **Package manager:** npm unless project chooses otherwise.

### Key Dependencies

- `express`: HTTP server and routing.
- `pg`: PostgreSQL connection and SQL queries.
- `dotenv`: Environment variable loading for local development.
- `cors`: Allow client/backend communication during local development.
- `zod` or equivalent validation helpers: Validate request input.
- `vite`: React development tooling.
- `tailwindcss`: Utility-first styling.
- `clsx` and `tailwind-merge`: Conditional Tailwind class merging.
- `vitest`: Test runner.
- `@testing-library/react`: React component testing.
- `supertest`: Express route testing.

### Explicitly Do Not Use in MVP

- **Redux:** Not needed for this small app. Use local state first.
- **Prisma or ORM:** Avoid initially so SQL fundamentals are practiced.
- **React Query:** Useful later, but manual fetching teaches loading and error state first.
- **Authentication libraries:** Auth is out of scope for MVP.
- **Dynamic Tailwind class construction:** Use complete class strings.

## Project Structure

```txt
pern-task-app/
  client/
    src/
      api/                  # frontend API client functions
      components/           # reusable UI components
      features/
        tasks/              # task-specific UI and behavior
      lib/                  # helpers such as cn()
      styles/               # global Tailwind CSS
  server/
    src/
      config/               # environment and app config
      db/                   # database connection and SQL helpers
      middleware/           # error handling, request middleware
      routes/               # Express route registration
      services/             # task business/data operations
      validators/           # request validation logic
    sql/                    # schema and seed SQL
  docs/                     # project planning and reference docs
```

## Setup Commands

Use project-specific scripts once created.

Expected commands:

```bash
# Backend
cd server
npm install
npm run dev

# Frontend
cd client
npm install
npm run dev
```

Database setup should be documented in the root README and schema docs.

## Build and Development Commands

### File-Scoped Commands Preferred

Use fast checks when possible:

```bash
# Lint one file, if lint script supports it
npm run lint -- path/to/file.js

# Run one test file
npm test -- path/to/file.test.js
```

### Project-Wide Commands

Use before checkpoints or final review:

```bash
npm run lint
npm test
npm run build
```

## Code Style and Conventions

### General

- Prefer small focused modules.
- Prefer async/await.
- Use 2-space indentation.
- Use descriptive function names.
- Keep route handlers thin.
- Keep SQL in repository/data modules, not scattered in components or routes.

### Naming

- **Components:** PascalCase.
- **Functions:** camelCase with verbs, such as `getTasks` or `createTask`.
- **Constants:** UPPER_SNAKE_CASE for true constants.
- **Database columns:** snake_case.
- **API JSON:** camelCase.

### Backend Rules

✅ Do:

- Validate request bodies before SQL.
- Use parameterized SQL queries.
- Return consistent JSON responses.
- Keep database credentials in environment variables.

❌ Do not:

- Concatenate user input into SQL strings.
- Send raw database errors to the client.
- Put all backend logic in one server file after the first setup step.

### Frontend Rules

✅ Do:

- Centralize fetch calls in an API client.
- Handle loading, error, empty, and submitting states.
- Keep components focused.
- Use controlled inputs for forms.

❌ Do not:

- Repeat base API URLs throughout components.
- Hide failed API requests.
- Use global state before local state becomes insufficient.

## Tailwind CSS v4 Rules

- Use `@import "tailwindcss"`.
- Use CSS-first `@theme` tokens.
- Use `gap-*` instead of `space-x-*` or `space-y-*`.
- Use `size-*` instead of matching width and height utilities.
- Use `min-h-dvh` instead of `min-h-screen`.
- Use slash opacity such as `bg-black/50`.
- Avoid deprecated v3 opacity utilities.
- Prefer semantic utilities such as `bg-background` and `text-foreground`.
- Do not dynamically construct class names.

## Testing Instructions

Test behavior, not implementation details.

Backend:

- Unit test validation.
- Integration test API routes.
- Use a test database or carefully reset data.

Frontend:

- Test task rendering.
- Test form behavior.
- Test filters.
- Avoid testing exact Tailwind class strings.

## Security Considerations

- Use parameterized queries.
- Validate all inputs.
- Store secrets in `.env` and keep `.env` out of git.
- Return safe error messages.
- Use CORS intentionally in local development.
- Add authentication only after MVP CRUD is complete.

## Git Workflow

Recommended:

- Branch per feature: `feature/task-create-api`, `feature/task-list-ui`.
- Use clear commits: `feat: add task creation endpoint`.
- Commit after each checkpoint.
- Avoid mixing backend, frontend, and styling changes unless doing a deliberate vertical slice.

## Safety and Permissions

AI assistants may:

- Suggest implementation steps.
- Review code.
- Explain errors.
- Generate small snippets when requested.
- Propose tests.

AI assistants should not:

- Replace learning with unexplained code dumps.
- Introduce large libraries without explaining tradeoffs.
- Skip validation or security basics.
- Rewrite the whole project without approval.

## Performance Guidelines

- Keep initial task lists small.
- Order tasks by `created_at DESC`.
- Add indexes when filtering becomes backend-driven.
- Avoid unnecessary re-fetch loops in React.
- Do not optimize prematurely before correctness is clear.

## Troubleshooting

| Problem | Likely Cause | Fix |
| --- | --- | --- |
| React cannot call API | Server not running, wrong base URL, or CORS | Verify backend URL and CORS config |
| Database connection fails | Wrong env variables or PostgreSQL not running | Check `.env` and database service |
| Blank task creates | Missing validation | Add backend validation before insert |
| Task updates but UI does not change | Frontend state not updated after response | Replace or refetch task data after mutation |
| Tailwind class not working | v4 config/token issue | Check CSS-first setup and complete class names |

## When Stuck

A. Identify the layer: frontend, API, database, or styling.

B. Reproduce the smallest failing case.

C. Check what data exists at each boundary.

D. Ask: "Where is the value created, transformed, and consumed?"

E. Fix one layer at a time.

## Context Management Notes

For AI agents:

A. Prioritize this file, the PRD, API contract, database schema, and implementation plan.

B. Preserve the learning-first approach.

C. Give explanations and guided steps before final code.

D. Keep suggestions aligned with the current implementation phase.

E. Do not introduce authentication, ORMs, Redux, or React Query unless the user explicitly moves to a later phase.
