import { useState } from "react";
import { TaskEditForm } from "./TaskEditForm";

/*
  ================================
  Display Helpers
  ================================

  These helpers format small pieces of task display data.
*/

function formatPriority(priority) {
  /*
    Show a useful fallback when a task has no priority.
  */
  if (!priority) {
    return "No priority";
  }

  return priority[0].toUpperCase() + priority.slice(1);
}

function formatDueDate(dueDate) {
  /*
    Show a useful fallback when a task has no due date.
  */
  if (!dueDate) {
    return "No due date";
  }

  return dueDate;
}

/*
  ================================
  Task Item Component
  ================================

  This component displays one task card.
  It owns whether this one card is in edit mode.
*/

export function TaskItem({
  task,
  onDeleteTask,
  onToggleComplete,
  onUpdateTask,
  isDeleting,
  isUpdating,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  /*
    Completed tasks should look different from active tasks.
    We use text and decoration, not color alone.
  */
  const cardClassName = task.isCompleted
    ? "rounded-2xl border border-border bg-card p-5 shadow-sm opacity-75"
    : "rounded-2xl border border-border bg-card p-5 shadow-sm";

  const titleClassName = task.isCompleted
    ? "text-lg font-semibold text-muted-foreground line-through"
    : "text-lg font-semibold text-card-foreground";

  const statusLabel = task.isCompleted ? "Completed" : "Active";

  const statusClassName = task.isCompleted
    ? "rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
    : "rounded-full bg-success px-3 py-1 text-xs font-medium text-white";

  const isBusy = isUpdating || isDeleting;

  return (
    <article className={cardClassName}>
      {isEditing ? (
        <TaskEditForm
          task={task}
          isSubmitting={isUpdating}
          onSave={onUpdateTask}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={statusClassName}>{statusLabel}</span>

              <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                {formatPriority(task.priority)}
              </span>
            </div>

            <div className="flex items-start gap-3">
              <input
                id={`task-complete-${task.id}`}
                type="checkbox"
                checked={task.isCompleted}
                disabled={isBusy}
                onChange={() => onToggleComplete(task)}
                className="mt-1 size-5 accent-primary disabled:cursor-not-allowed disabled:opacity-60"
              />

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`task-complete-${task.id}`}
                  className={titleClassName}
                >
                  {task.title}
                </label>

                {task.description ? (
                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                    {task.description}
                  </p>
                ) : (
                  <p className="text-sm italic text-muted-foreground">
                    No description provided.
                  </p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isBusy}
                    className="rounded-xl border border-border px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit
                  </button>

                  {!isConfirmingDelete ? (
                    <button
                      type="button"
                      disabled={isBusy}
                      className="rounded-xl border border-danger px-3 py-1.5 text-sm font-medium text-danger hover:bg-danger hover:text-danger-foreground disabled:cursor-not-allowed disabled:opacity-60"
                      onClick={() => setIsConfirmingDelete(true)}
                    >
                      Delete
                    </button>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        className="rounded-xl bg-danger px-3 py-1.5 text-sm font-medium text-danger-foreground disabled:cursor-not-allowed disabled:opacity-60"
                        onClick={() => onDeleteTask(task.id)}
                      >
                        {isDeleting ? "Deleting..." : "Confirm delete"}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        className="rounded-xl border border-border px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
                        onClick={() => setIsConfirmingDelete(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {isUpdating ? (
                  <p className="text-sm text-muted-foreground">
                    Saving task change...
                  </p>
                ) : null}

                {isDeleting ? (
                  <p className="text-sm text-muted-foreground">
                    Deleting task...
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background px-4 py-3 text-sm">
            <p className="font-medium">Due</p>
            <p className="text-muted-foreground">
              {formatDueDate(task.dueDate)}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
