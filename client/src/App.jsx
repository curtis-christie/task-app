import { TaskDashboard } from "./features/tasks/TaskDashboard";

/*
  ================================
  App Component
  ================================

  The app shell owns the page layout.
  The task feature owns the task-specific UI.
*/

function App() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              PERN Task App
            </p>

            <h1 className="text-2xl font-bold tracking-tight">
              Task Dashboard
            </h1>
          </div>

          <span className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
            MVP
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-8">
        <TaskDashboard />
      </main>
    </div>
  );
}

export default App;
