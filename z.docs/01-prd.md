# Product Requirements Document: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## Assumptions

A. The MVP is a single-user task manager with no login system.

B. The app is built primarily for learning React and Node/Express fundamentals.

C. PostgreSQL is required so the project teaches real persistence.

D. Tailwind CSS v4 is used for styling and design tokens.

E. Direct SQL through `pg` is preferred for the MVP instead of an ORM.

## Major Modules

### Backend Modules

A. App/server bootstrap module  
Starts Express, configures middleware, mounts routes, and handles process-level concerns.

B. Database connection module  
Creates a reusable PostgreSQL connection pool and exposes query access.

C. Task repository module  
Encapsulates SQL queries behind simple functions such as list, find, create, update, and delete.

D. Task validation module  
Validates task input before data reaches the database.

E. Task route/controller module  
Translates HTTP requests into service/repository calls and returns JSON responses.

F. Error-handling middleware  
Creates consistent error responses and prevents leaking internal details.

### Frontend Modules

A. API client module  
Centralizes fetch calls and response parsing.

B. Task feature module  
Owns task-specific components, task list rendering, task form behavior, and filters.

C. UI component module  
Contains reusable buttons, inputs, cards, badges, empty states, and alerts.

D. App shell module  
Provides page layout, header, main content container, and global styling.

E. State management module  
Starts with local React state and effects. No global state library is required for the MVP.

## Modules That Should Have Tests

A. Task validation module.

B. Task repository module.

C. Task API routes.

D. Frontend API client.

E. Task form behavior.

F. Task list rendering behavior.

G. Filter behavior.

## Problem Statement

A learner building full-stack apps needs a practical project that demonstrates how frontend UI events become backend requests and database changes. Many beginner apps either avoid the backend entirely or hide too much behind frameworks and libraries. This project should provide a focused, understandable path through the PERN stack without overwhelming the learner with authentication, complex deployment, or advanced state management too early.

## Solution

Build a single-user task manager where the user can create, read, update, complete, filter, and delete tasks. The app uses React for the interface, Express for the API, and PostgreSQL for persistent storage. The codebase is intentionally modular so each layer has a clear responsibility and can be understood independently.

## User Stories

1. As a user, I want to view my tasks, so that I can see what I need to do.

2. As a user, I want to add a task with a title, so that I can record something I need to complete.

3. As a user, I want to add an optional task description, so that I can capture more context.

4. As a user, I want to mark a task complete, so that I can track progress.

5. As a user, I want to mark a completed task incomplete, so that I can reopen work that is not actually finished.

6. As a user, I want to edit a task title, so that I can correct mistakes or clarify the task.

7. As a user, I want to edit a task description, so that I can update task details.

8. As a user, I want to delete a task, so that I can remove tasks I no longer need.

9. As a user, I want to filter tasks by all, active, and completed, so that I can focus on the right work.

10. As a user, I want to see when there are no tasks, so that I understand the app is working and not broken.

11. As a user, I want to see loading feedback, so that I know the app is fetching data.

12. As a user, I want to see a helpful error message if the API fails, so that I understand what went wrong.

13. As a user, I want invalid input to be rejected, so that I do not accidentally create blank or malformed tasks.

14. As a user, I want my tasks to persist after reload, so that my data is not lost.

15. As a learner, I want a clear project structure, so that I understand where frontend, backend, and database code belongs.

16. As a learner, I want predictable API responses, so that I can reason about success and failure cases.

17. As a learner, I want each feature built in small steps, so that I can understand the implementation instead of copying a finished project.

18. As a learner, I want tests around important behavior, so that I can learn how to verify code safely.

19. As a learner, I want the UI to be simple and polished, so that styling supports the learning goal without becoming the main complexity.

20. As a future maintainer, I want modules with narrow responsibilities, so that the app can grow without becoming tangled.

## Functional Requirements

### Task Management

A. The app must display a list of tasks from the database.

B. The app must allow creating a task with a required title.

C. The app must allow an optional description.

D. The app must allow toggling completion status.

E. The app must allow editing task fields.

F. The app must allow deleting tasks.

G. The app must allow filtering by all, active, and completed tasks.

### UI State Requirements

A. Show loading state while fetching tasks.

B. Show empty state when there are no tasks matching the current filter.

C. Show error state when task fetching or mutation fails.

D. Disable submit buttons while a create or update request is in progress.

E. Preserve form input if submission fails due to server or network error.

### Backend Requirements

A. Expose RESTful task endpoints.

B. Validate all request bodies.

C. Return consistent JSON response shapes.

D. Use parameterized SQL queries.

E. Return appropriate HTTP status codes.

F. Avoid leaking raw database errors to the client.

### Database Requirements

A. Store task title, optional description, completion status, optional priority, optional due date, creation timestamp, and update timestamp.

B. Enforce non-empty task titles at the application layer and preferably the database layer.

C. Store timestamps in a consistent timezone.

D. Add indexes only where useful for filtering or ordering.

## Non-Functional Requirements

A. The app should be understandable for a beginner-intermediate developer.

B. The API should respond quickly for normal local development data sets.

C. The UI should be responsive from mobile to desktop.

D. The app should be accessible enough for keyboard use and screen readers on core flows.

E. The project should avoid unnecessary dependencies that hide fundamentals.

## Implementation Decisions

### Data Model

The primary entity is `Task`.

Required fields:

A. `id`

B. `title`

C. `is_completed`

D. `created_at`

E. `updated_at`

Optional fields:

A. `description`

B. `priority`

C. `due_date`

### API Behavior

The backend should expose these MVP routes:

A. `GET /api/tasks`

B. `GET /api/tasks/:taskId`

C. `POST /api/tasks`

D. `PATCH /api/tasks/:taskId`

E. `DELETE /api/tasks/:taskId`

### Validation Rules

A. Title is required.

B. Title must be trimmed.

C. Title cannot be empty after trimming.

D. Title should have a reasonable maximum length.

E. Description can be empty or omitted.

F. Priority, if included, must be one of the allowed values.

G. Due date, if included, must be a valid date string.

### Frontend State

Use local React state and `useEffect` for the MVP. React Query can be introduced as a later enhancement after the learner understands manual fetching, loading, and error state.

### Authentication

Authentication is out of scope for MVP. A future version can add users and associate tasks with `user_id`.

## Testing Decisions

### Good Tests

A good test verifies external behavior, not internal implementation details.

Examples:

A. Creating a valid task returns `201` and the created task.

B. Creating a blank task returns `400`.

C. The task list displays tasks returned by the API.

D. The task form prevents blank submission.

E. The filter controls show the correct tasks.

### Tests to Avoid

A. Do not test exact implementation details of React state variables.

B. Do not mock every internal function unless necessary.

C. Do not test Tailwind class strings unless the class indicates user-visible behavior.

D. Do not write brittle tests around exact timestamps.

## Out of Scope

A. Authentication and user accounts.

B. Multi-user task sharing.

C. Teams or workspaces.

D. Drag-and-drop sorting.

E. Notifications.

F. Recurring tasks.

G. File attachments.

H. Offline mode.

I. Deployment automation.

J. Full TypeScript migration.

## Further Notes

A. Keep the app small enough that each feature can be built and reviewed in a focused session.

B. Prefer vertical slices once the foundation is ready: database query, route, API client, component, and manual verification.

C. Prioritize understanding over speed.

D. Add only one new abstraction when duplication or complexity makes the need obvious.

E. Keep a running learning log in the README or notes folder after each major feature.
