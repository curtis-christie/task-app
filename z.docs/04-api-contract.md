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

| Status | Meaning | Use Case |
| --- | --- | --- |
| 200 | OK | Successful read, update, or delete with body |
| 201 | Created | Successful task creation |
| 204 | No Content | Optional delete response with no body |
| 400 | Bad Request | Validation failure |
| 404 | Not Found | Task ID does not exist |
| 500 | Server Error | Unexpected backend failure |

## 7. Endpoints

## 7.1 Get All Tasks

```txt
GET /api/tasks
```

### Query Parameters

| Name | Required | Allowed Values | Notes |
| --- | --- | --- | --- |
| `status` | No | `all`, `active`, `completed` | Optional stretch; frontend filtering is enough for MVP |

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

| Code | Meaning |
| --- | --- |
| `VALIDATION_ERROR` | Request body or params are invalid |
| `TASK_NOT_FOUND` | Task ID does not match an existing task |
| `DATABASE_ERROR` | Database operation failed unexpectedly |
| `INTERNAL_ERROR` | Unexpected server error |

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
