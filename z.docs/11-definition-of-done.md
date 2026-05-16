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
