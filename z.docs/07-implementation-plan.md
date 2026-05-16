# Implementation Plan: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## Overview

This plan breaks the PERN Task App into small, ordered tasks. The goal is to build a working full-stack task manager while practicing React, Express, Node.js, PostgreSQL, validation, API contracts, and async UI state.

The plan favors vertical slices after the foundation is ready. Each task should be small enough to complete, verify, and explain in one focused session.

## Architecture Decisions

A. Use a `client/` and `server/` project split.

B. Use React + Vite for the frontend.

C. Use Node.js + Express for the backend.

D. Use PostgreSQL for persistence.

E. Use direct SQL through `pg` for database fundamentals.

F. Use local React state before introducing server-state libraries.

G. Use REST endpoints for task CRUD operations.

H. Use validation before database writes.

I. Use Tailwind CSS v4 for styling.

J. Keep authentication out of scope for MVP.

## Dependency Graph

```txt
Project folders and README
  -> Express server foundation
    -> PostgreSQL database and tasks table
      -> database connection module
        -> task repository functions
          -> validation helpers
            -> task API routes
              -> frontend app shell
                -> frontend API client
                  -> task list UI
                    -> create task form
                      -> update/delete interactions
                        -> filters and UI states
                          -> tests and refactor
```

## Phase 1: Project Foundation

## Task 1: Create Project Structure

**Description:**  
Create the root project folder and separate `client` and `server` directories. Add a root README that explains how React, Express, and PostgreSQL interact.

**Acceptance Criteria:**

- [ ] Root folder exists.
- [ ] `client/` folder exists.
- [ ] `server/` folder exists.
- [ ] Root README explains frontend, backend, and database responsibilities.

**Verification:**

- [ ] Folder tree matches planned structure.
- [ ] You can explain the request-response flow in your own words.

**Dependencies:**  
None

**Files likely touched:**  
Root README, project folders

**Estimated Scope:**  
XS

## Task 2: Initialize Backend Project

**Description:**  
Initialize the Node/Express backend and create a minimal server entry point.

**Acceptance Criteria:**

- [ ] Backend package exists.
- [ ] Express is installed.
- [ ] Development script can start the server.
- [ ] Server listens on a configured port.

**Verification:**

- [ ] Backend server starts without crashing.
- [ ] Console confirms the server is listening.

**Dependencies:**  
Task 1

**Files likely touched:**  
`server/package.json`, server source files

**Estimated Scope:**  
S

## Task 3: Add Health Route

**Description:**  
Add a simple route that confirms the backend is reachable before any database work begins.

**Acceptance Criteria:**

- [ ] `GET /api/health` returns a success response.
- [ ] Response uses JSON.
- [ ] Route confirms the API is running.

**Verification:**

- [ ] Browser or API client can call `/api/health`.
- [ ] Response is predictable and readable.

**Dependencies:**  
Task 2

**Files likely touched:**  
Express app setup, routes folder

**Estimated Scope:**  
XS

## Checkpoint 1

- [ ] Backend starts.
- [ ] Health route works.
- [ ] README explains architecture.
- [ ] No database logic has been added prematurely.

## Phase 2: Database Foundation

## Task 4: Create PostgreSQL Database and Environment Config

**Description:**  
Create a local PostgreSQL database and configure the backend to read database connection details from environment variables.

**Acceptance Criteria:**

- [ ] Local database exists.
- [ ] `.env` file stores database connection settings.
- [ ] `.env` is ignored by git.
- [ ] Example environment file documents required variables.

**Verification:**

- [ ] Backend can read environment variables.
- [ ] Secrets are not committed.

**Dependencies:**  
Task 2

**Files likely touched:**  
Backend env files, config module

**Estimated Scope:**  
S

## Task 5: Create Tasks Table

**Description:**  
Create the `tasks` table with required fields, defaults, and constraints.

**Acceptance Criteria:**

- [ ] `tasks` table exists.
- [ ] Task title is required.
- [ ] `is_completed` defaults to false.
- [ ] `created_at` and `updated_at` default to current timestamp.
- [ ] Priority is constrained to allowed values when present.

**Verification:**

- [ ] Table can be inspected in PostgreSQL.
- [ ] Valid seed rows can be inserted.
- [ ] Invalid blank title is rejected or handled.

**Dependencies:**  
Task 4

**Files likely touched:**  
SQL setup file, schema notes

**Estimated Scope:**  
S

## Task 6: Create Database Connection Module

**Description:**  
Create a reusable backend module that connects to PostgreSQL and allows queries.

**Acceptance Criteria:**

- [ ] Connection pool is configured.
- [ ] Database URL or connection settings come from environment variables.
- [ ] A test query can run successfully.
- [ ] Connection errors are understandable.

**Verification:**

- [ ] Backend can query current time or seeded tasks.
- [ ] Server does not expose credentials.

**Dependencies:**  
Task 4

**Files likely touched:**  
Database config module

**Estimated Scope:**  
S

## Checkpoint 2

- [ ] Database exists.
- [ ] `tasks` table exists.
- [ ] Backend can connect to PostgreSQL.
- [ ] Environment variables are configured safely.

## Phase 3: Backend Task API

## Task 7: Build Task Repository List Function

**Description:**  
Create a backend data-access function that retrieves tasks from PostgreSQL.

**Acceptance Criteria:**

- [ ] Function returns task rows ordered newest first.
- [ ] SQL is parameterized where parameters are used.
- [ ] Database row shape is mapped to API shape.

**Verification:**

- [ ] Repository function returns seeded tasks.
- [ ] Returned task uses API naming such as `isCompleted`.

**Dependencies:**  
Tasks 5, 6

**Files likely touched:**  
Task repository/data module

**Estimated Scope:**  
S

## Task 8: Build GET /api/tasks

**Description:**  
Expose the task repository list function through an Express route.

**Acceptance Criteria:**

- [ ] `GET /api/tasks` returns task array.
- [ ] Response shape is `{ "data": [...] }`.
- [ ] Errors pass through error middleware.

**Verification:**

- [ ] Route returns seeded tasks.
- [ ] Server does not crash on database error.

**Dependencies:**  
Task 7

**Files likely touched:**  
Task route/controller module, app route registration

**Estimated Scope:**  
S

## Task 9: Build Task Creation Flow

**Description:**  
Add validation, repository insert logic, and `POST /api/tasks`.

**Acceptance Criteria:**

- [ ] Valid task title creates a task.
- [ ] Blank title returns `400`.
- [ ] Created task is returned with `201`.
- [ ] SQL insert uses parameterized values.

**Verification:**

- [ ] Creating a task persists in database.
- [ ] Invalid body returns predictable error JSON.

**Dependencies:**  
Tasks 5, 6, 8

**Files likely touched:**  
Task validator, repository, route/controller, error middleware

**Estimated Scope:**  
M

## Checkpoint 3

- [ ] Backend can list tasks.
- [ ] Backend can create tasks.
- [ ] Validation catches blank titles.
- [ ] Response shapes match API contract.

## Task 10: Build Task Update Flow

**Description:**  
Add repository update logic and `PATCH /api/tasks/:taskId` for editing fields and toggling completion.

**Acceptance Criteria:**

- [ ] Existing task can be updated.
- [ ] Completion status can be toggled.
- [ ] Invalid title returns `400`.
- [ ] Missing task returns `404`.
- [ ] `updated_at` changes after update.

**Verification:**

- [ ] Updated task persists after database query.
- [ ] Route returns updated task object.

**Dependencies:**  
Task 9

**Files likely touched:**  
Task validator, repository, route/controller

**Estimated Scope:**  
M

## Task 11: Build Task Delete Flow

**Description:**  
Add repository delete logic and `DELETE /api/tasks/:taskId`.

**Acceptance Criteria:**

- [ ] Existing task can be deleted.
- [ ] Deleted task no longer appears in list.
- [ ] Missing task returns `404`.
- [ ] Response confirms deletion.

**Verification:**

- [ ] Delete route removes database row.
- [ ] List route no longer returns deleted task.

**Dependencies:**  
Task 8

**Files likely touched:**  
Task repository, task route/controller

**Estimated Scope:**  
S

## Task 12: Normalize Backend Error Handling

**Description:**  
Create consistent error responses for validation errors, not-found errors, and unexpected failures.

**Acceptance Criteria:**

- [ ] Errors use `{ "error": { "message", "code", "details" } }`.
- [ ] Unexpected errors return `500` without exposing stack traces.
- [ ] Validation errors return `400`.
- [ ] Missing tasks return `404`.

**Verification:**

- [ ] Trigger each error type manually.
- [ ] Response shape remains consistent.

**Dependencies:**  
Tasks 8-11

**Files likely touched:**  
Error middleware, route/controller modules

**Estimated Scope:**  
M

## Checkpoint 4

- [ ] All core backend CRUD routes work.
- [ ] Error responses are consistent.
- [ ] Input validation exists before database writes.
- [ ] Backend is ready for React integration.

## Phase 4: Frontend Foundation

## Task 13: Initialize React Client

**Description:**  
Initialize the Vite React app and verify it runs independently from the backend.

**Acceptance Criteria:**

- [ ] React app starts locally.
- [ ] App renders a basic page.
- [ ] Unneeded starter code is removed.
- [ ] Folder structure supports features and reusable components.

**Verification:**

- [ ] Client dev server starts.
- [ ] Browser displays the app shell.

**Dependencies:**  
Task 1

**Files likely touched:**  
Client app files and folders

**Estimated Scope:**  
S

## Task 14: Add Tailwind CSS v4 and Base Layout

**Description:**  
Configure Tailwind CSS v4 using CSS-first setup and create the app shell layout.

**Acceptance Criteria:**

- [ ] Tailwind v4 import is configured.
- [ ] Semantic design tokens are defined.
- [ ] App uses `min-h-dvh`.
- [ ] Layout is responsive and centered.

**Verification:**

- [ ] Tailwind classes apply correctly.
- [ ] No deprecated v3 syntax is used.

**Dependencies:**  
Task 13

**Files likely touched:**  
Client CSS, app shell component

**Estimated Scope:**  
S

## Task 15: Build Static Task UI

**Description:**  
Create static task components using hard-coded sample data before connecting the API.

**Acceptance Criteria:**

- [ ] Task list renders sample tasks.
- [ ] Task item shows title, description, status, priority, and due date when present.
- [ ] Empty state component exists.
- [ ] Components have clear responsibilities.

**Verification:**

- [ ] UI looks correct with sample data.
- [ ] Completed task has distinct visual treatment.

**Dependencies:**  
Task 14

**Files likely touched:**  
Task components, UI components

**Estimated Scope:**  
M

## Checkpoint 5

- [ ] React app runs.
- [ ] Tailwind styling works.
- [ ] Static task UI is readable and responsive.
- [ ] Components are not connected to backend yet.

## Phase 5: Frontend API Integration

## Task 16: Create Frontend API Client

**Description:**  
Create functions for calling the backend task API from React.

**Acceptance Criteria:**

- [ ] API client has a base URL strategy.
- [ ] `getTasks` function exists.
- [ ] API client parses success JSON.
- [ ] API client handles error JSON predictably.

**Verification:**

- [ ] `getTasks` can call backend successfully.
- [ ] Failed response produces a usable error.

**Dependencies:**  
Tasks 8, 13

**Files likely touched:**  
Client API module

**Estimated Scope:**  
S

## Task 17: Fetch and Display Real Tasks

**Description:**  
Replace static task data with tasks loaded from the backend.

**Acceptance Criteria:**

- [ ] Component fetches tasks when page loads.
- [ ] Loading state appears during request.
- [ ] Loaded tasks render in the list.
- [ ] Error state appears if fetch fails.
- [ ] Empty state appears when no tasks exist.

**Verification:**

- [ ] Seeded database tasks appear in React.
- [ ] Stopping backend triggers frontend error state.

**Dependencies:**  
Task 16

**Files likely touched:**  
Task dashboard/page component, API client

**Estimated Scope:**  
M

## Task 18: Build Create Task Form Integration

**Description:**  
Connect the task form to `POST /api/tasks` and update the UI after success.

**Acceptance Criteria:**

- [ ] Form uses controlled inputs.
- [ ] Valid task creates through API.
- [ ] New task appears in task list.
- [ ] Form clears after success.
- [ ] Blank title shows validation feedback.
- [ ] Submit button disables while submitting.

**Verification:**

- [ ] Created task persists after page reload.
- [ ] Server validation error displays clearly.

**Dependencies:**  
Tasks 9, 17

**Files likely touched:**  
Task form, task dashboard, API client

**Estimated Scope:**  
M

## Checkpoint 6

- [ ] React displays real database tasks.
- [ ] React can create tasks.
- [ ] Loading, empty, error, and submitting states exist.
- [ ] Data persists after reload.

## Phase 6: Complete CRUD UI

## Task 19: Connect Completion Toggle

**Description:**  
Connect task completion controls to the update endpoint.

**Acceptance Criteria:**

- [ ] Clicking completion control updates backend.
- [ ] UI reflects updated status.
- [ ] Failed update shows error and recovers.
- [ ] Change persists after reload.

**Verification:**

- [ ] Toggle incomplete task to complete.
- [ ] Toggle completed task back to active.

**Dependencies:**  
Tasks 10, 17

**Files likely touched:**  
Task item, task dashboard, API client

**Estimated Scope:**  
M

## Task 20: Connect Edit Task Flow

**Description:**  
Add edit mode and connect saved changes to the update endpoint.

**Acceptance Criteria:**

- [ ] User can enter edit mode.
- [ ] User can update editable fields.
- [ ] User can cancel editing.
- [ ] Valid changes save through API.
- [ ] Invalid changes show validation feedback.

**Verification:**

- [ ] Edited title persists after reload.
- [ ] Cancel does not save changes.

**Dependencies:**  
Task 19

**Files likely touched:**  
Task item, edit form, API client

**Estimated Scope:**  
M

## Task 21: Connect Delete Task Flow

**Description:**  
Connect delete controls to the backend delete endpoint.

**Acceptance Criteria:**

- [ ] User can delete an existing task.
- [ ] Deleted task is removed from UI.
- [ ] Failed deletion shows error.
- [ ] Delete interaction feels intentional.

**Verification:**

- [ ] Deleted task does not reappear after reload.
- [ ] Missing/deleted task response is handled.

**Dependencies:**  
Tasks 11, 17

**Files likely touched:**  
Task item, task dashboard, API client

**Estimated Scope:**  
M

## Checkpoint 7

- [ ] Full CRUD works through the UI.
- [ ] Every change persists to PostgreSQL.
- [ ] Errors are visible and recoverable.
- [ ] Components remain readable.

## Phase 7: Filtering, Testing, and Refactor

## Task 22: Add Task Filters

**Description:**  
Add filter controls for all, active, and completed tasks.

**Acceptance Criteria:**

- [ ] All filter shows every task.
- [ ] Active filter shows incomplete tasks.
- [ ] Completed filter shows completed tasks.
- [ ] Active filter is visually clear.
- [ ] Empty state changes based on filter.

**Verification:**

- [ ] Create one active and one completed task.
- [ ] Confirm each filter displays the correct set.

**Dependencies:**  
Task 19

**Files likely touched:**  
Task filters, task dashboard

**Estimated Scope:**  
S

## Task 23: Add Focused Tests

**Description:**  
Add tests around validation, API behavior, and critical UI behavior.

**Acceptance Criteria:**

- [ ] Validation tests cover blank and valid titles.
- [ ] API route tests cover create/list/update/delete behavior.
- [ ] UI tests cover task rendering and form submission behavior.
- [ ] Tests focus on behavior, not implementation details.

**Verification:**

- [ ] Test command passes.
- [ ] Tests fail when core behavior is intentionally broken.

**Dependencies:**  
Tasks 12, 18, 22

**Files likely touched:**  
Backend tests, frontend tests

**Estimated Scope:**  
L

## Task 24: Refactor for Clean Boundaries

**Description:**  
Review duplication and extract only the abstractions that are clearly useful.

**Acceptance Criteria:**

- [ ] Fetch logic is centralized in API client.
- [ ] Database logic is not inside route handlers.
- [ ] Validation logic is not duplicated.
- [ ] UI components have focused responsibilities.
- [ ] Naming is consistent.

**Verification:**

- [ ] Full app still works.
- [ ] Tests still pass.
- [ ] You can explain each module's responsibility.

**Dependencies:**  
Tasks 18-23

**Files likely touched:**  
Backend modules, frontend task feature components

**Estimated Scope:**  
M

## Final Checkpoint

- [ ] Full CRUD works.
- [ ] Filters work.
- [ ] Data persists.
- [ ] UI handles loading, empty, error, and submitting states.
- [ ] Backend uses validation and parameterized queries.
- [ ] Tests cover core behavior.
- [ ] README explains setup and architecture.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Database connection confusion | High | Create health route first, then DB test route or query script |
| Building frontend before API contract is stable | Medium | Define API response shapes before React integration |
| Validation split between frontend and backend | Medium | Backend is source of truth; frontend validation is UX only |
| Too many abstractions too early | Medium | Extract modules only when responsibilities are clear |
| Async UI bugs | Medium | Add explicit loading, error, and submitting state |
| SQL injection risk | High | Use parameterized queries only |
| Styling distraction | Low | Use simple Tailwind components and avoid over-designing |

## Parallelization Opportunities

A. Design system and static React components can be built after the API contract is defined.

B. Backend validation tests can be written while frontend static UI is built.

C. Database schema and API contract must be agreed before serious frontend integration.

D. Full CRUD UI work should happen after backend CRUD routes work.

## Testing Plan

A. Unit test validation helpers.

B. Integration test backend task routes.

C. Component test task form and task list behavior.

D. Manual test complete user flows.

E. Avoid brittle tests around exact Tailwind classes or internal state variable names.

## Open Questions

A. Should task IDs use UUIDs or integer IDs? Recommended assumption: UUIDs for production-like practice, integers for a simpler first pass.

B. Should priority and due date be included in the first UI pass? Recommended assumption: include them in schema and API, but make title-only creation work first.

## Final Verification Checklist

- [ ] Every task has acceptance criteria.
- [ ] Every task has verification steps.
- [ ] Tasks are ordered by dependency.
- [ ] No task is too large.
- [ ] Checkpoints exist between phases.
- [ ] High-risk work happens early.
- [ ] The final task leaves the project complete and reviewable.
