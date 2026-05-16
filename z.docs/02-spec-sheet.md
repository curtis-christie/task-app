# Spec Sheet: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Product Definition

The PERN Task App is a single-user web application for creating and managing tasks. It should demonstrate the fundamentals of a full-stack request-response app.

## 2. Actors

| Actor | Description |
| --- | --- |
| User | The person managing tasks in the app |
| Learner | The developer building the app step by step |
| Express API | The backend service receiving HTTP requests |
| PostgreSQL Database | The persistence layer storing task records |

## 3. Core Entity: Task

| Field | Type | Required | Editable | Notes |
| --- | --- | --- | --- | --- |
| `id` | UUID or integer | Yes | No | Primary identifier |
| `title` | string | Yes | Yes | Trimmed, non-empty |
| `description` | string/null | No | Yes | Optional details |
| `is_completed` | boolean | Yes | Yes | Defaults to false |
| `priority` | enum/string/null | No | Yes | `low`, `medium`, `high`, or null |
| `due_date` | date/null | No | Yes | Optional deadline |
| `created_at` | timestamp | Yes | No | Set by database |
| `updated_at` | timestamp | Yes | No | Updated on changes |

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

| State | Trigger | Required UI |
| --- | --- | --- |
| Loading | Initial fetch in progress | Spinner, skeleton, or loading text |
| Empty | Successful fetch returns no matching tasks | Friendly empty message and create prompt |
| Error | Fetch or mutation fails | Error alert with retry guidance |
| Submitting | Create/edit/delete in progress | Disabled relevant controls |
| Success | Mutation succeeds | Updated task list and cleared form when appropriate |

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
