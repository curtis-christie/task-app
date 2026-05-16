# Testing Strategy: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Testing Philosophy

Test behavior, not implementation details.

A test should answer: "Does the app do what the user or caller expects?"

Avoid tests that only prove a private helper was called or a specific state variable name exists.

## 2. Testing Layers

| Layer | Tool | Purpose |
| --- | --- | --- |
| Validation unit tests | Vitest | Verify task input rules |
| Repository tests | Vitest with test database or controlled setup | Verify SQL behavior |
| API integration tests | Supertest + Vitest | Verify Express routes and response shapes |
| React component tests | React Testing Library + Vitest | Verify user-visible component behavior |
| Manual testing | Browser and API client | Verify full-stack flows |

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
