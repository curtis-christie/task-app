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

| Element | Purpose |
| --- | --- |
| Page title | App name and main page identity |
| Section heading | Form, task list, filter area |
| Body text | Descriptions and helper text |
| Small text | Metadata, errors, status labels |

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
