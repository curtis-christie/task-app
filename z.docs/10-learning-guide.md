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
