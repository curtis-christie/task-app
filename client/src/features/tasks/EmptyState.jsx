/*
  ================================
  Empty State Component
  ================================

  This component explains why no tasks are visible.
  The message changes depending on the selected filter.
*/

export function EmptyState({ activeFilter }) {
  let title = "No tasks yet";
  let message = "Create your first task to start building your list.";

  /*
    Filter-specific messages make it clear whether the database
    is empty or the current filter simply has no matches.
  */
  if (activeFilter === "active") {
    title = "No active tasks";
    message = "Every task in your list is currently completed.";
  }

  if (activeFilter === "completed") {
    title = "No completed tasks";
    message = "Complete a task and it will appear in this view.";
  }

  return (
    <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
      <div className="mx-auto flex max-w-md flex-col gap-2">
        <p className="text-sm font-medium text-primary">Empty state</p>

        <h3 className="text-lg font-semibold">{title}</h3>

        <p className="text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}
