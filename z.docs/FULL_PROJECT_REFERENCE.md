# Full Project Reference: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

---

# Document: 00-project-summary.md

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

| Layer           | Technology                               | Reason                                                                    |
| --------------- | ---------------------------------------- | ------------------------------------------------------------------------- |
| Frontend        | React + Vite                             | Fast local development and clear React fundamentals                       |
| Styling         | Tailwind CSS v4                          | Utility-first styling with CSS-first tokens                               |
| Backend         | Node.js + Express                        | Direct exposure to routing, middleware, controllers, and request handling |
| Database        | PostgreSQL                               | Relational persistence and SQL practice                                   |
| Database Driver | `pg` / node-postgres                     | Teaches SQL and database connection fundamentals                          |
| Validation      | Zod or small manual validation helpers   | Keeps invalid data out of the app                                         |
| Testing         | Vitest, React Testing Library, Supertest | Covers utilities, UI behavior, and API behavior                           |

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

---

# Document: 01-prd.md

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

---

# Document: 02-spec-sheet.md

# Spec Sheet: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Product Definition

The PERN Task App is a single-user web application for creating and managing tasks. It should demonstrate the fundamentals of a full-stack request-response app.

## 2. Actors

| Actor               | Description                                 |
| ------------------- | ------------------------------------------- |
| User                | The person managing tasks in the app        |
| Learner             | The developer building the app step by step |
| Express API         | The backend service receiving HTTP requests |
| PostgreSQL Database | The persistence layer storing task records  |

## 3. Core Entity: Task

| Field          | Type             | Required | Editable | Notes                            |
| -------------- | ---------------- | -------- | -------- | -------------------------------- |
| `id`           | UUID or integer  | Yes      | No       | Primary identifier               |
| `title`        | string           | Yes      | Yes      | Trimmed, non-empty               |
| `description`  | string/null      | No       | Yes      | Optional details                 |
| `is_completed` | boolean          | Yes      | Yes      | Defaults to false                |
| `priority`     | enum/string/null | No       | Yes      | `low`, `medium`, `high`, or null |
| `due_date`     | date/null        | No       | Yes      | Optional deadline                |
| `created_at`   | timestamp        | Yes      | No       | Set by database                  |
| `updated_at`   | timestamp        | Yes      | No       | Updated on changes               |

## 4. Feature Specs

### 4.1 View Tasks

**Goal:** Display tasks stored in PostgreSQL.

**User behavior:**

A. User opens the app.

B. App requests tasks from the backend.

C. App displays loading state while waiting.

D. App displays task cards when data loads.

E. App displays an empty state when there are no tasks.

**Rules:**

A. Tasks should be ordered by newest first for the MVP.

B. Completed tasks should be visually distinct from active tasks.

C. Failed requests should show an error message and a retry option.

### 4.2 Create Task

**Goal:** Let the user add a new task.

**User behavior:**

A. User types a task title.

B. User optionally adds description, priority, or due date.

C. User submits the form.

D. App sends data to the backend.

E. Backend validates and inserts the task.

F. App displays the new task without requiring a full page reload.

**Rules:**

A. Blank titles are not allowed.

B. The form should trim the title before submission or the backend should trim it before storing.

C. If the server rejects the task, the UI should keep the user's typed input.

D. The submit button should be disabled while the request is in progress.

### 4.3 Toggle Completion

**Goal:** Let the user mark tasks complete or incomplete.

**User behavior:**

A. User clicks a checkbox or completion control.

B. App sends a partial update to the backend.

C. Backend updates the task.

D. UI reflects the new status.

**Rules:**

A. The task should not disappear unless the current filter excludes it.

B. If the update fails, the UI should recover and show an error.

C. Completed tasks should use accessible visual treatment, not only color.

### 4.4 Edit Task

**Goal:** Let the user update task details.

**User behavior:**

A. User opens edit mode for a task.

B. User changes one or more editable fields.

C. User saves changes.

D. App sends a PATCH request.

E. Backend validates and updates only allowed fields.

F. UI exits edit mode after success.

**Rules:**

A. Title remains required.

B. Canceling edit mode should discard unsaved changes.

C. Saving invalid data should show validation feedback.

### 4.5 Delete Task

**Goal:** Let the user remove a task.

**User behavior:**

A. User clicks delete.

B. App asks for confirmation or uses an intentional delete interaction.

C. App sends DELETE request.

D. Backend deletes the task if it exists.

E. UI removes the task from the list.

**Rules:**

A. Deleting a non-existent task should return a not-found response.

B. The UI should not leave stale deleted tasks visible after a successful delete.

C. In MVP, hard delete is acceptable.

### 4.6 Filter Tasks

**Goal:** Let the user focus on specific task statuses.

**Filter options:**

A. All

B. Active

C. Completed

**Rules:**

A. The current filter should be visible.

B. Empty state text should match the selected filter.

C. Filtering can happen on the frontend for MVP.

D. Backend query filters can be added later as a scaling improvement.

## 5. UI State Specs

| State      | Trigger                                    | Required UI                                         |
| ---------- | ------------------------------------------ | --------------------------------------------------- |
| Loading    | Initial fetch in progress                  | Spinner, skeleton, or loading text                  |
| Empty      | Successful fetch returns no matching tasks | Friendly empty message and create prompt            |
| Error      | Fetch or mutation fails                    | Error alert with retry guidance                     |
| Submitting | Create/edit/delete in progress             | Disabled relevant controls                          |
| Success    | Mutation succeeds                          | Updated task list and cleared form when appropriate |

## 6. API Response Shape

Prefer predictable response shapes.

Success example shape:

```json
{
  "data": {},
  "message": "Optional human-readable message"
}
```

Error example shape:

```json
{
  "error": {
    "message": "Task title is required",
    "code": "VALIDATION_ERROR",
    "details": []
  }
}
```

## 7. Accessibility Specs

A. Form inputs must have labels.

B. Buttons must have clear text or accessible labels.

C. Completion status must not be communicated by color alone.

D. Error messages should be close to the affected input where practical.

E. Keyboard users should be able to create, edit, complete, and delete tasks.

## 8. Responsive Behavior

A. Mobile layout uses a single-column task list.

B. Desktop layout can center content in a readable max-width container.

C. Actions should remain reachable on small screens.

D. Text should wrap rather than overflow.

## 9. Future Enhancements

A. Authentication.

B. Task categories.

C. Tags.

D. Search.

E. Server-side filtering and pagination.

F. React Query.

G. TypeScript migration.

H. Optimistic updates.

I. Deployment.

---

# Document: 03-user-stories.md

# User Stories: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Task Viewing

1. As a user, I want to see all of my tasks, so that I know what work exists.

2. As a user, I want tasks to load automatically when I open the app, so that I do not need to manually refresh.

3. As a user, I want completed tasks to look different from active tasks, so that I can quickly understand my progress.

4. As a user, I want to see a loading state while tasks are being fetched, so that I know the app is working.

5. As a user, I want to see an empty state when there are no tasks, so that I am not confused by a blank screen.

6. As a user, I want to retry loading tasks after an error, so that a temporary failure does not block me.

## 2. Task Creation

7. As a user, I want to create a task with a title, so that I can record something I need to do.

8. As a user, I want to add a description to a task, so that I can capture more detail.

9. As a user, I want to set a priority, so that I can distinguish more important work.

10. As a user, I want to set a due date, so that I can track time-sensitive work.

11. As a user, I want the app to reject blank task titles, so that my task list stays meaningful.

12. As a user, I want the form to clear after a successful create, so that I can quickly add another task.

13. As a user, I want my form input preserved if creation fails, so that I do not lose what I typed.

## 3. Task Completion

14. As a user, I want to mark a task complete, so that I can track finished work.

15. As a user, I want to reopen a completed task, so that I can correct mistakes.

16. As a user, I want completion changes to persist after reload, so that the database remains the source of truth.

17. As a user, I want clear feedback if completion update fails, so that I know the task may not have changed.

## 4. Task Editing

18. As a user, I want to edit a task title, so that I can clarify the task.

19. As a user, I want to edit a task description, so that I can update details.

20. As a user, I want to change priority, so that the task reflects current importance.

21. As a user, I want to change due date, so that deadlines can be corrected.

22. As a user, I want to cancel editing, so that I can abandon accidental changes.

23. As a user, I want invalid edits to be rejected, so that existing task data remains clean.

## 5. Task Deletion

24. As a user, I want to delete a task, so that I can remove work I no longer need.

25. As a user, I want deletion to feel intentional, so that I do not accidentally remove tasks.

26. As a user, I want deleted tasks removed from the UI after success, so that the screen matches the database.

27. As a user, I want an error if deletion fails, so that I know the task may still exist.

## 6. Filtering

28. As a user, I want to view all tasks, so that I can see the full list.

29. As a user, I want to view only active tasks, so that I can focus on unfinished work.

30. As a user, I want to view only completed tasks, so that I can review what I finished.

31. As a user, I want the active filter to be visually clear, so that I understand what list I am seeing.

32. As a user, I want empty filter states to be specific, so that I know whether there are no tasks or simply no matching tasks.

## 7. Backend and Data Behavior

33. As a frontend, I want a task list endpoint, so that I can display tasks from the database.

34. As a frontend, I want a create task endpoint, so that user form submissions can persist.

35. As a frontend, I want an update task endpoint, so that edits and completion changes can persist.

36. As a frontend, I want a delete task endpoint, so that removed tasks can persist as removed.

37. As a backend, I want validated input, so that invalid data does not reach SQL queries.

38. As a backend, I want parameterized SQL queries, so that user input cannot become executable SQL.

39. As a backend, I want consistent error responses, so that the frontend can display failures predictably.

40. As a database, I want constraints around required fields, so that task records stay valid.

## 8. Learning Stories

41. As a learner, I want to build the project in small sections, so that I understand each layer.

42. As a learner, I want to write the backend before connecting React, so that I understand the API contract.

43. As a learner, I want to manually test each route, so that I understand request and response behavior.

44. As a learner, I want to create a frontend API client, so that I do not duplicate fetch logic.

45. As a learner, I want to handle loading and error state manually before adding advanced libraries, so that I understand async UI fundamentals.

46. As a learner, I want to explain each completed feature in my own words, so that I know I did not just copy code.

## Acceptance Criteria by Epic

### Task Viewing

- [ ] Tasks load from the backend.
- [ ] Loading state appears before data arrives.
- [ ] Empty state appears when no tasks exist.
- [ ] Error state appears if request fails.

### Task Creation

- [ ] Valid task creates successfully.
- [ ] Blank title is rejected.
- [ ] Created task appears in list.
- [ ] Form clears after success.

### Task Updating

- [ ] Completion can be toggled.
- [ ] Task fields can be edited.
- [ ] Invalid update is rejected.
- [ ] Updated task persists after reload.

### Task Deletion

- [ ] Existing task can be deleted.
- [ ] Deleted task is removed from UI.
- [ ] Deleting missing task returns not found.

### Filtering

- [ ] All filter shows every task.
- [ ] Active filter shows incomplete tasks.
- [ ] Completed filter shows completed tasks.
- [ ] Empty state changes based on selected filter.

---

# Document: 04-api-contract.md

# API Contract: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. API Overview

Base path:

```txt
/api
```

Resource path:

```txt
/api/tasks
```

Response format should be consistent so the React client can safely parse successful and failed requests.

## 2. Task Object

```json
{
  "id": "2a93a260-38b5-4a65-b42d-9330f0157bb5",
  "title": "Build the Express task route",
  "description": "Create GET /api/tasks and return database tasks.",
  "isCompleted": false,
  "priority": "medium",
  "dueDate": "2026-05-15",
  "createdAt": "2026-05-11T19:30:00.000Z",
  "updatedAt": "2026-05-11T19:30:00.000Z"
}
```

## 3. Naming Convention

A. Database columns use `snake_case`.

B. API JSON responses use `camelCase`.

C. Backend mapping functions should convert database rows into API task objects.

Example:

```txt
Database: is_completed
API: isCompleted
```

## 4. Success Response Shape

For a single resource:

```json
{
  "data": {
    "id": "...",
    "title": "..."
  }
}
```

For a collection:

```json
{
  "data": [
    {
      "id": "...",
      "title": "..."
    }
  ]
}
```

Optional message:

```json
{
  "data": {},
  "message": "Task created successfully"
}
```

## 5. Error Response Shape

```json
{
  "error": {
    "message": "Task title is required",
    "code": "VALIDATION_ERROR",
    "details": []
  }
}
```

## 6. Status Codes

| Status | Meaning      | Use Case                                     |
| ------ | ------------ | -------------------------------------------- |
| 200    | OK           | Successful read, update, or delete with body |
| 201    | Created      | Successful task creation                     |
| 204    | No Content   | Optional delete response with no body        |
| 400    | Bad Request  | Validation failure                           |
| 404    | Not Found    | Task ID does not exist                       |
| 500    | Server Error | Unexpected backend failure                   |

## 7. Endpoints

## 7.1 Get All Tasks

```txt
GET /api/tasks
```

### Query Parameters

| Name     | Required | Allowed Values               | Notes                                                  |
| -------- | -------- | ---------------------------- | ------------------------------------------------------ |
| `status` | No       | `all`, `active`, `completed` | Optional stretch; frontend filtering is enough for MVP |

### Success Response

Status: `200`

```json
{
  "data": [
    {
      "id": "2a93a260-38b5-4a65-b42d-9330f0157bb5",
      "title": "Build the Express task route",
      "description": "Create GET /api/tasks and return database tasks.",
      "isCompleted": false,
      "priority": "medium",
      "dueDate": "2026-05-15",
      "createdAt": "2026-05-11T19:30:00.000Z",
      "updatedAt": "2026-05-11T19:30:00.000Z"
    }
  ]
}
```

## 7.2 Get One Task

```txt
GET /api/tasks/:taskId
```

### Success Response

Status: `200`

```json
{
  "data": {
    "id": "2a93a260-38b5-4a65-b42d-9330f0157bb5",
    "title": "Build the Express task route",
    "description": "Create GET /api/tasks and return database tasks.",
    "isCompleted": false,
    "priority": "medium",
    "dueDate": "2026-05-15",
    "createdAt": "2026-05-11T19:30:00.000Z",
    "updatedAt": "2026-05-11T19:30:00.000Z"
  }
}
```

### Error Response

Status: `404`

```json
{
  "error": {
    "message": "Task not found",
    "code": "TASK_NOT_FOUND",
    "details": []
  }
}
```

## 7.3 Create Task

```txt
POST /api/tasks
```

### Request Body

```json
{
  "title": "Build task form",
  "description": "Create a controlled React form for new tasks.",
  "priority": "medium",
  "dueDate": "2026-05-15"
}
```

### Validation

A. `title` is required.

B. `title` must be a string.

C. `title.trim()` must not be empty.

D. `title` should be 1-120 characters after trimming.

E. `description` is optional and should be 0-1000 characters.

F. `priority` is optional and must be `low`, `medium`, or `high`.

G. `dueDate` is optional and must be a valid date string.

### Success Response

Status: `201`

```json
{
  "data": {
    "id": "2a93a260-38b5-4a65-b42d-9330f0157bb5",
    "title": "Build task form",
    "description": "Create a controlled React form for new tasks.",
    "isCompleted": false,
    "priority": "medium",
    "dueDate": "2026-05-15",
    "createdAt": "2026-05-11T19:30:00.000Z",
    "updatedAt": "2026-05-11T19:30:00.000Z"
  },
  "message": "Task created successfully"
}
```

## 7.4 Update Task

```txt
PATCH /api/tasks/:taskId
```

### Request Body

All fields are optional, but at least one valid field must be provided.

```json
{
  "title": "Build task form component",
  "description": "Handle controlled inputs and submit state.",
  "isCompleted": true,
  "priority": "high",
  "dueDate": "2026-05-18"
}
```

### Validation

A. Reject unknown fields or ignore them consistently. Prefer reject during learning so mistakes are visible.

B. If `title` is present, it must be non-empty after trimming.

C. If `isCompleted` is present, it must be boolean.

D. If `priority` is present, it must be one of the allowed values or null.

E. If `dueDate` is present, it must be a valid date string or null.

### Success Response

Status: `200`

```json
{
  "data": {
    "id": "2a93a260-38b5-4a65-b42d-9330f0157bb5",
    "title": "Build task form component",
    "description": "Handle controlled inputs and submit state.",
    "isCompleted": true,
    "priority": "high",
    "dueDate": "2026-05-18",
    "createdAt": "2026-05-11T19:30:00.000Z",
    "updatedAt": "2026-05-11T19:45:00.000Z"
  },
  "message": "Task updated successfully"
}
```

## 7.5 Delete Task

```txt
DELETE /api/tasks/:taskId
```

### Success Response Option A

Status: `200`

```json
{
  "data": {
    "id": "2a93a260-38b5-4a65-b42d-9330f0157bb5"
  },
  "message": "Task deleted successfully"
}
```

### Success Response Option B

Status: `204` with no response body.

For this learning project, Option A is easier to debug because the response confirms what happened.

## 8. Backend Error Codes

| Code               | Meaning                                 |
| ------------------ | --------------------------------------- |
| `VALIDATION_ERROR` | Request body or params are invalid      |
| `TASK_NOT_FOUND`   | Task ID does not match an existing task |
| `DATABASE_ERROR`   | Database operation failed unexpectedly  |
| `INTERNAL_ERROR`   | Unexpected server error                 |

## 9. Frontend API Client Requirements

A. All fetch logic should live in a small API client module.

B. Components should call functions such as `getTasks`, `createTask`, `updateTask`, and `deleteTask`.

C. The API client should parse JSON safely.

D. The API client should throw or return a predictable error object on failed responses.

E. Components should not repeat base URLs or response parsing logic.

## 10. Manual Verification Checklist

- [ ] `GET /api/tasks` returns an array.
- [ ] `POST /api/tasks` creates a valid task.
- [ ] Blank task title returns `400`.
- [ ] `PATCH /api/tasks/:taskId` updates allowed fields.
- [ ] Updating a missing task returns `404`.
- [ ] `DELETE /api/tasks/:taskId` removes an existing task.
- [ ] Deleting a missing task returns `404`.
- [ ] React can display backend error messages.

---

# Document: 05-database-schema.md

# Database Schema: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Database Overview

The MVP database has one primary table: `tasks`.

This project intentionally starts with a small relational schema so the developer can focus on SQL fundamentals before adding users, categories, or tags.

## 2. Naming Rules

A. Tables use plural `snake_case`: `tasks`.

B. Columns use `snake_case`: `is_completed`, `created_at`.

C. API responses convert database names to `camelCase`: `isCompleted`, `createdAt`.

## 3. Extension Recommendation

Use UUIDs for task IDs if comfortable with PostgreSQL extensions.

```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
```

Alternative: use `SERIAL` or `BIGSERIAL` IDs for a simpler beginner path.

## 4. MVP Table: tasks

Recommended UUID version:

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(120) NOT NULL,
  description TEXT,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  priority VARCHAR(20),
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT tasks_title_not_blank CHECK (length(trim(title)) > 0),
  CONSTRAINT tasks_priority_allowed CHECK (
    priority IS NULL OR priority IN ('low', 'medium', 'high')
  )
);
```

Simpler integer ID version:

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  priority VARCHAR(20),
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT tasks_title_not_blank CHECK (length(trim(title)) > 0),
  CONSTRAINT tasks_priority_allowed CHECK (
    priority IS NULL OR priority IN ('low', 'medium', 'high')
  )
);
```

## 5. Recommended Indexes

For the MVP, indexes are not urgent because the dataset is small.

Useful future indexes:

```sql
CREATE INDEX tasks_is_completed_idx ON tasks (is_completed);
CREATE INDEX tasks_created_at_idx ON tasks (created_at DESC);
CREATE INDEX tasks_due_date_idx ON tasks (due_date);
```

Use indexes when the app starts filtering or ordering larger task sets.

## 6. Updated At Strategy

Beginner-friendly strategy:

A. Set `updated_at = NOW()` in every update query.

More advanced strategy:

A. Add a PostgreSQL trigger that automatically updates `updated_at`.

For learning Express and SQL, updating the timestamp in the query is easier to see and reason about.

## 7. Seed Data

Create a few seed tasks to verify the app before the React frontend exists.

Example rows:

```sql
INSERT INTO tasks (title, description, priority, due_date)
VALUES
  ('Create Express server', 'Set up the API entry point and health route.', 'high', '2026-05-12'),
  ('Create tasks table', 'Design the PostgreSQL table for task records.', 'high', '2026-05-13'),
  ('Build React task list', 'Fetch tasks and render them in the UI.', 'medium', '2026-05-15');
```

## 8. Query Expectations

### List Tasks

A. Return all columns needed by the API.

B. Order newest first.

C. Convert row names before sending response.

### Find Task by ID

A. Return one task or null.

B. Use a parameterized query.

### Create Task

A. Insert validated values.

B. Let the database set default values.

C. Return the created row.

### Update Task

A. Only update allowed fields.

B. Always update `updated_at`.

C. Return the updated row.

D. Return null if the task does not exist.

### Delete Task

A. Delete by ID.

B. Return the deleted ID or deleted row.

C. Return null if the task does not exist.

## 9. Security Notes

A. Never build SQL by concatenating user input.

B. Use parameterized queries for every value from a request.

C. Validate input before queries.

D. Do not send raw database error messages to the client.

E. Keep database credentials in environment variables.

## 10. Future Schema Additions

### Users

```txt
users
  id
  email
  password_hash
  created_at
  updated_at
```

Tasks would then get:

```txt
tasks.user_id -> users.id
```

### Categories

```txt
categories
  id
  name
  color
  created_at
  updated_at
```

Tasks would then get:

```txt
tasks.category_id -> categories.id
```

### Tags

```txt
tags
  id
  name

task_tags
  task_id
  tag_id
```

## 11. Database Completion Checklist

- [ ] Database exists locally.
- [ ] `tasks` table exists.
- [ ] Title cannot be null.
- [ ] Blank title is rejected by app validation and preferably database constraint.
- [ ] Priority is limited to allowed values.
- [ ] Seed rows can be inserted.
- [ ] Backend can query seeded tasks.
- [ ] Backend uses environment variables for database connection.

---

# Document: 06-design-system.md

# Design System: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Design Goal

The design should be clean, calm, and practical. The UI must support learning React fundamentals, not distract from them.

The app should feel like a focused personal productivity dashboard:

A. Simple layout.

B. Clear task hierarchy.

C. Obvious primary actions.

D. Helpful empty, loading, and error states.

E. Responsive design from mobile to desktop.

## 2. Tailwind CSS v4 Direction

Use Tailwind CSS v4 CSS-first configuration.

Prefer:

```css
@import "tailwindcss";

@theme {
  --color-brand: oklch(0.62 0.14 250);
  --font-sans: Inter, ui-sans-serif, system-ui, sans-serif;
}
```

Do not assume a Tailwind v3 `tailwind.config.js` pattern unless the project is intentionally using v3.

## 3. Semantic Tokens

Use semantic token names so components describe intent instead of raw color choices.

Recommended tokens:

```css
:root {
  --background: hsl(210 40% 98%);
  --foreground: hsl(222 47% 11%);
  --card: hsl(0 0% 100%);
  --card-foreground: hsl(222 47% 11%);
  --muted: hsl(214 32% 91%);
  --muted-foreground: hsl(215 16% 47%);
  --border: hsl(214 32% 88%);
  --primary: hsl(221 83% 53%);
  --primary-foreground: hsl(0 0% 100%);
  --danger: hsl(0 84% 60%);
  --danger-foreground: hsl(0 0% 100%);
  --success: hsl(142 71% 45%);
  --warning: hsl(38 92% 50%);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-danger: var(--danger);
  --color-danger-foreground: var(--danger-foreground);
  --color-success: var(--success);
  --color-warning: var(--warning);
}
```

## 4. Layout System

### App Shell

A. Use `min-h-dvh`, not `min-h-screen`.

B. Use a centered content container.

C. Use generous vertical spacing.

D. Keep the app single-column for the MVP.

Recommended structure:

```txt
AppShell
  Header
  MainContainer
    TaskDashboard
```

### Spacing

A. Use `gap-*` for layout spacing.

B. Prefer parent padding over last-child margins.

C. Use consistent card padding.

D. Avoid dense layouts.

## 5. Typography

| Element         | Purpose                         |
| --------------- | ------------------------------- |
| Page title      | App name and main page identity |
| Section heading | Form, task list, filter area    |
| Body text       | Descriptions and helper text    |
| Small text      | Metadata, errors, status labels |

Guidelines:

A. Use clear hierarchy with size and weight.

B. Keep task titles readable.

C. Use muted text for secondary details.

D. Do not rely on color alone for status.

## 6. Component Inventory

### App Components

A. `AppShell`  
Provides background, header, and main layout.

B. `TaskDashboard`  
Owns task fetching, filters, and composition of task components.

C. `TaskForm`  
Owns controlled inputs for creating tasks.

D. `TaskList`  
Renders a collection of tasks.

E. `TaskItem`  
Displays one task and its actions.

F. `TaskFilters`  
Switches between all, active, and completed.

G. `EmptyState`  
Displays useful empty messages.

H. `ErrorAlert`  
Displays recoverable API or validation errors.

### Reusable UI Components

A. `Button`

B. `Input`

C. `Textarea`

D. `Select`

E. `Card`

F. `Badge`

G. `Checkbox`

Do not over-abstract too early. Create reusable components when duplication becomes obvious.

## 7. Component States

### Button

Variants:

A. Primary

B. Secondary

C. Ghost

D. Danger

States:

A. Default

B. Hover

C. Focus-visible

D. Disabled

E. Loading/submitting

### Task Card

States:

A. Active

B. Completed

C. Editing

D. Pending update

E. Failed update

### Input

States:

A. Default

B. Focus

C. Error

D. Disabled

## 8. Tailwind Class Rules

A. Use `gap-*` instead of `space-x-*` or `space-y-*`.

B. Use `size-*` when width and height match.

C. Use `min-h-dvh` instead of `min-h-screen`.

D. Use slash opacity syntax such as `bg-black/50`.

E. Do not use removed opacity utilities like `bg-opacity-*`.

F. Prefer design tokens over arbitrary values.

G. Do not dynamically construct Tailwind classes.

H. Use complete class names so Tailwind can detect them.

I. Prefer `bg-background` and `text-foreground` style semantic utilities.

## 9. Conditional Class Strategy

Use a `cn()` helper for conditional classes.

Expected helper:

```ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Rule:

A. Static class names can be plain strings.

B. Conditional styles should use `cn()`.

C. Do not write dynamic class strings such as `text-${color}-500`.

D. Map variants to complete class strings instead.

## 10. Screen Behavior

### Mobile

A. Single-column layout.

B. Form appears above task list.

C. Task actions can wrap to a second row.

D. Touch targets should be comfortable.

### Tablet/Desktop

A. Center content in a readable max-width.

B. Task cards can use horizontal alignment for checkbox, content, and actions.

C. Filters can appear near the task list header.

## 11. Accessibility Rules

A. Every form field needs a label.

B. Error text should identify the problem clearly.

C. Focus styles must be visible.

D. Buttons need meaningful text or labels.

E. Completed tasks should use text, icon, or decoration in addition to color.

F. Do not remove outlines unless replacing them with an accessible focus style.

## 12. Visual Acceptance Checklist

- [ ] App uses a centered, readable layout.
- [ ] Task form is easy to find.
- [ ] Task cards clearly show title, description, status, priority, and due date when present.
- [ ] Completed tasks are visibly distinct.
- [ ] Empty state is friendly and useful.
- [ ] Error state is noticeable but not overwhelming.
- [ ] Buttons have clear hierarchy.
- [ ] Mobile layout does not overflow.
- [ ] Keyboard focus is visible.
- [ ] Tailwind v4 classes avoid deprecated patterns.

---

# Document: 07-implementation-plan.md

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

| Risk                                            | Impact | Mitigation                                                    |
| ----------------------------------------------- | ------ | ------------------------------------------------------------- |
| Database connection confusion                   | High   | Create health route first, then DB test route or query script |
| Building frontend before API contract is stable | Medium | Define API response shapes before React integration           |
| Validation split between frontend and backend   | Medium | Backend is source of truth; frontend validation is UX only    |
| Too many abstractions too early                 | Medium | Extract modules only when responsibilities are clear          |
| Async UI bugs                                   | Medium | Add explicit loading, error, and submitting state             |
| SQL injection risk                              | High   | Use parameterized queries only                                |
| Styling distraction                             | Low    | Use simple Tailwind components and avoid over-designing       |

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

---

# Document: 08-testing-strategy.md

# Testing Strategy: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Testing Philosophy

Test behavior, not implementation details.

A test should answer: "Does the app do what the user or caller expects?"

Avoid tests that only prove a private helper was called or a specific state variable name exists.

## 2. Testing Layers

| Layer                 | Tool                                          | Purpose                                   |
| --------------------- | --------------------------------------------- | ----------------------------------------- |
| Validation unit tests | Vitest                                        | Verify task input rules                   |
| Repository tests      | Vitest with test database or controlled setup | Verify SQL behavior                       |
| API integration tests | Supertest + Vitest                            | Verify Express routes and response shapes |
| React component tests | React Testing Library + Vitest                | Verify user-visible component behavior    |
| Manual testing        | Browser and API client                        | Verify full-stack flows                   |

## 3. What Must Be Tested

### Backend Validation

A. Valid title passes.

B. Blank title fails.

C. Whitespace-only title fails.

D. Overly long title fails.

E. Invalid priority fails.

F. Valid optional fields pass.

### API Routes

A. `GET /api/tasks` returns `{ "data": [...] }`.

B. `POST /api/tasks` creates valid tasks.

C. `POST /api/tasks` rejects invalid tasks.

D. `PATCH /api/tasks/:taskId` updates existing task.

E. `PATCH /api/tasks/:taskId` returns `404` for missing task.

F. `DELETE /api/tasks/:taskId` deletes existing task.

G. `DELETE /api/tasks/:taskId` returns `404` for missing task.

H. Error responses use the expected shape.

### Frontend Components

A. Task list renders task titles.

B. Empty state appears when there are no tasks.

C. Loading state appears during fetch.

D. Error state appears when fetch fails.

E. Task form prevents or handles blank submissions.

F. Task form calls create behavior with valid input.

G. Filter controls show correct tasks.

## 4. What Should Not Be Tested

A. Exact Tailwind class strings unless they represent critical visible behavior.

B. React state variable names.

C. Internal helper call order.

D. Exact timestamps.

E. Browser layout pixel perfection in unit tests.

F. Third-party library internals.

## 5. Suggested Test Order

A. Add validation tests before create route.

B. Add API tests after backend CRUD works manually.

C. Add component tests after static components exist.

D. Add integration-style frontend tests after API client behavior is stable.

E. Add E2E tests only as a stretch goal.

## 6. Backend Test Cases

### Validation

- [ ] Accepts `{ "title": "Read docs" }`.
- [ ] Rejects `{ "title": "" }`.
- [ ] Rejects `{ "title": "   " }`.
- [ ] Rejects invalid priority.
- [ ] Allows missing description.

### API

- [ ] Create task returns `201`.
- [ ] Created task includes ID and timestamps.
- [ ] List tasks includes created task.
- [ ] Update task returns updated fields.
- [ ] Delete task removes it from list.

## 7. Frontend Test Cases

### TaskList

- [ ] Renders one task item per task.
- [ ] Displays completed task status.
- [ ] Displays empty state for empty array.

### TaskForm

- [ ] Input updates as user types.
- [ ] Submitting valid title calls create handler.
- [ ] Blank title shows error or avoids submission.
- [ ] Submit button can show disabled state while submitting.

### TaskFilters

- [ ] All shows active and completed tasks.
- [ ] Active shows incomplete tasks only.
- [ ] Completed shows completed tasks only.

## 8. Manual Full-Stack Verification

Run these checks before calling the MVP complete:

A. Start PostgreSQL.

B. Start Express backend.

C. Start React frontend.

D. Open app in browser.

E. Confirm seeded tasks display.

F. Create a new task.

G. Reload page and confirm task persists.

H. Toggle task complete.

I. Reload page and confirm status persists.

J. Edit task title.

K. Delete task.

L. Confirm deleted task does not return after reload.

M. Stop backend and confirm frontend error state appears.

## 9. Test Data Strategy

A. Use a separate test database if writing integration tests against PostgreSQL.

B. Reset task data before each integration test.

C. Avoid relying on test execution order.

D. Seed only the data required for the behavior being tested.

## 10. Testing Completion Checklist

- [ ] Validation tests exist.
- [ ] API tests cover success and failure paths.
- [ ] Component tests cover visible behavior.
- [ ] Manual full-stack checklist passes.
- [ ] Tests do not depend on exact timestamps.
- [ ] Tests do not overfit implementation details.

---

# Document: 09-agents.md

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

| Problem                             | Likely Cause                                  | Fix                                            |
| ----------------------------------- | --------------------------------------------- | ---------------------------------------------- |
| React cannot call API               | Server not running, wrong base URL, or CORS   | Verify backend URL and CORS config             |
| Database connection fails           | Wrong env variables or PostgreSQL not running | Check `.env` and database service              |
| Blank task creates                  | Missing validation                            | Add backend validation before insert           |
| Task updates but UI does not change | Frontend state not updated after response     | Replace or refetch task data after mutation    |
| Tailwind class not working          | v4 config/token issue                         | Check CSS-first setup and complete class names |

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

---

# Document: 10-learning-guide.md

# Learning Guide: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Learning Style

This project should be built as a guided learning project, not a copy-paste tutorial.

The goal is to understand how to think through full-stack problems.

For each section, use this loop:

A. Understand what is being built.

B. Identify which layer owns the responsibility.

C. Write a small plan or pseudocode.

D. Implement the smallest useful piece.

E. Test it manually.

F. Explain what changed in your own words.

## 2. PEAR Learning Loop

### Plan

Before coding, write comments, steps, or pseudocode.

Ask:

A. What input does this feature receive?

B. What output should it produce?

C. Which layer should own this behavior?

D. What can fail?

### Explore

Look at examples or existing patterns, but do not blindly copy.

Ask:

A. What is the example doing?

B. Which parts apply to my project?

C. Which parts are unnecessary right now?

### Analyze

Read every line you add.

Ask:

A. What does this line depend on?

B. What happens if this value is missing?

C. What happens if the database returns no rows?

D. What happens if the fetch request fails?

### Rewrite

Rewrite or refactor the solution in your own style.

Ask:

A. Can I explain this without looking at the code?

B. Is this function doing one job?

C. Would I know where to debug this later?

## 3. Section Prompts

Use these questions before each major task.

### Backend Route

A. What HTTP method matches this action?

B. What URL should represent this resource?

C. What request data is needed?

D. What validation is required?

E. What database query is needed?

F. What response should the client receive?

G. What errors can happen?

### Database Query

A. Which table is involved?

B. Which columns are needed?

C. What values come from the user?

D. Are those values parameterized?

E. What should happen if zero rows are returned?

F. Does this query need to return the changed row?

### React Component

A. What data does this component need?

B. Does it own state or receive props?

C. What user actions can happen here?

D. What should happen during loading?

E. What should happen on error?

F. What should happen when data is empty?

G. Is this component doing too many jobs?

### Form

A. Which fields are controlled inputs?

B. What is the initial state?

C. What happens on change?

D. What happens on submit?

E. What validation is frontend-only UX?

F. What validation must also exist on the backend?

G. Should the form clear after success?

### Debugging

A. What did I expect?

B. What actually happened?

C. What exact error or behavior did I see?

D. Which layer did the problem first appear in?

E. Where is the data created?

F. Where is the data transformed?

G. Where is the data consumed?

## 4. How to Ask for Help

When asking for help, include:

A. What section or task you are on.

B. What you expected to happen.

C. What actually happened.

D. The exact error message if there is one.

E. The smallest relevant code snippet or file.

F. What you already tried.

## 5. Self-Explanation Checkpoints

After each checkpoint, answer these in your own words.

### After Backend Foundation

A. What does Express do?

B. What is middleware?

C. What is a route?

D. Why do we return JSON?

### After Database Foundation

A. What is a table?

B. What is a primary key?

C. Why do we use parameterized queries?

D. Why should environment variables hold database credentials?

### After Backend CRUD

A. What is the difference between POST and PATCH?

B. Why should route handlers stay thin?

C. Why does validation happen before database writes?

D. What does a 404 mean?

### After React Foundation

A. What is a component responsibility?

B. What is controlled input state?

C. Why does React need loading state?

D. What causes a component to re-render?

### After Full Integration

A. What happens from form submit to database insert?

B. What happens from checkbox click to database update?

C. What happens if the server is down?

D. How does the UI stay in sync with the backend?

## 6. Common Mistakes to Watch For

A. Building the whole UI before the API contract is clear.

B. Putting SQL directly inside route handlers after the first experiment.

C. Trusting frontend validation only.

D. Forgetting to handle loading and error states.

E. Updating the database but not updating React state.

F. Using too many abstractions before the shape of the app is clear.

G. Styling before the core behavior works.

H. Copying code that you cannot explain.

## 7. End-of-Session Recap Template

Use this after each substantial work session:

```md
### Learning Recap

🎯 Concept practiced:  
[What did I learn?]

⚠️ Mistake to avoid:  
[What almost caused confusion or a bug?]

📚 What to review next:  
[What concept should I revisit?]

🏋️ Bonus exercise:  
[One small stretch task]
```

## 8. Final Learning Outcomes

By the end, you should be able to explain:

A. How the PERN stack layers communicate.

B. How REST routes map to database operations.

C. How controlled forms work in React.

D. How to handle async state without a library.

E. How validation protects the database.

F. How to debug across frontend, backend, and database boundaries.

---

# Document: 11-definition-of-done.md

# Definition of Done: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Feature-Level Definition of Done

A feature is done when:

A. The user-visible behavior works.

B. The backend behavior works if the feature requires persistence.

C. Validation is handled in the correct layer.

D. Loading, error, and empty states are considered.

E. The feature can be manually verified.

F. Important behavior has tests when appropriate.

G. The developer can explain the implementation in their own words.

## 2. Backend Feature Checklist

- [ ] Route uses the correct HTTP method.
- [ ] Route uses a resource-oriented URL.
- [ ] Request body, params, or query values are validated.
- [ ] SQL queries are parameterized.
- [ ] Missing resources return `404`.
- [ ] Invalid input returns `400`.
- [ ] Unexpected failures return safe `500` responses.
- [ ] Success response shape matches API contract.
- [ ] Database logic is separated from route registration.
- [ ] Manual route verification passes.

## 3. Frontend Feature Checklist

- [ ] UI displays the required data.
- [ ] User can perform the intended action.
- [ ] Component has a clear responsibility.
- [ ] API calls are made through the API client.
- [ ] Loading state is visible when needed.
- [ ] Error state is visible when needed.
- [ ] Empty state is useful when needed.
- [ ] Form controls are controlled inputs when appropriate.
- [ ] Buttons are disabled during submitting when appropriate.
- [ ] UI updates after successful mutation.

## 4. Styling Checklist

- [ ] Layout works on mobile and desktop.
- [ ] Tailwind v4 syntax is used correctly.
- [ ] Semantic tokens are preferred.
- [ ] No dynamic Tailwind class construction is used.
- [ ] Completed tasks are visually distinct.
- [ ] Focus states are visible.
- [ ] UI does not rely on color alone.

## 5. Accessibility Checklist

- [ ] Inputs have labels.
- [ ] Buttons have clear accessible names.
- [ ] Error messages are understandable.
- [ ] Keyboard navigation works for core actions.
- [ ] Focus indicators are visible.
- [ ] Text has sufficient contrast.

## 6. Testing Checklist

- [ ] Validation behavior is tested.
- [ ] API success paths are tested.
- [ ] API failure paths are tested.
- [ ] UI renders task data correctly.
- [ ] UI handles empty state.
- [ ] UI handles error state.
- [ ] Tests avoid brittle implementation details.

## 7. MVP Completion Checklist

The MVP is complete when:

- [ ] App starts locally.
- [ ] Backend starts locally.
- [ ] PostgreSQL database is configured.
- [ ] Tasks table exists.
- [ ] React can fetch tasks from Express.
- [ ] Express can read tasks from PostgreSQL.
- [ ] User can create a task.
- [ ] User can view tasks.
- [ ] User can mark a task complete.
- [ ] User can mark a task incomplete.
- [ ] User can edit a task.
- [ ] User can delete a task.
- [ ] User can filter tasks by all, active, and completed.
- [ ] Data persists after page reload.
- [ ] Blank task title is rejected.
- [ ] API errors are displayed in the frontend.
- [ ] README explains setup.
- [ ] Core behavior has tests or clear manual verification notes.

## 8. Final Explanation Checklist

Before calling the project finished, the developer should be able to explain:

A. What happens when the app first loads.

B. What happens when a task is created.

C. What happens when a task is completed.

D. What happens when a task is edited.

E. What happens when a task is deleted.

F. Where validation happens.

G. Where SQL queries live.

H. Where fetch requests live.

I. How the UI handles failures.

J. What feature should come next and why.
