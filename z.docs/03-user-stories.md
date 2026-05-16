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
