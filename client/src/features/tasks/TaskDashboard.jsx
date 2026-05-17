import { useEffect, useState } from "react";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../../api/tasksApi";
import { EmptyState } from "./EmptyState";
import { TaskFilters } from "./TaskFilters";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

/*
  ================================
  Task Dashboard Component
  ================================

  This component owns task loading, task creation, completion updates,
  error state, task data, and the current filter.
*/

export function TaskDashboard() {
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [error, setError] = useState(null);
  const [mutationError, setMutationError] = useState(null);

  /*
    Fetch tasks when the component first mounts.

    We avoid setting loading to true synchronously inside this effect
    because the initial loading state already starts as true.
  */
  useEffect(() => {
    let shouldUpdateState = true;

    async function loadInitialTasks() {
      try {
        const loadedTasks = await getTasks();

        if (shouldUpdateState) {
          setTasks(loadedTasks);
          setError(null);
        }
      } catch (error) {
        if (shouldUpdateState) {
          setError(error);
        }
      } finally {
        if (shouldUpdateState) {
          setIsLoading(false);
        }
      }
    }

    loadInitialTasks();

    return () => {
      shouldUpdateState = false;
    };
  }, []);

  /*
    Retry is a user action, so it can set loading immediately.
    This gives clear feedback after the user clicks Try again.
  */
  async function handleRetry() {
    try {
      setIsLoading(true);
      setError(null);

      const loadedTasks = await getTasks();

      setTasks(loadedTasks);
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }

  /*
    Create a task through the backend API.
    On success, put the new task at the top of the current list.
  */
  async function handleCreateTask(taskData) {
    try {
      setIsCreating(true);
      setMutationError(null);

      const createdTask = await createTask(taskData);

      setTasks((currentTasks) => {
        return [createdTask, ...currentTasks];
      });

      return true;
    } catch (error) {
      setMutationError(error);
      return false;
    } finally {
      setIsCreating(false);
    }
  }

  /*
    Toggle completion through PATCH /api/tasks/:taskId.
    The UI waits for the saved task returned by the backend.
  */
  async function handleToggleComplete(task) {
    try {
      setUpdatingTaskId(task.id);
      setMutationError(null);

      const updatedTask = await updateTask(task.id, {
        isCompleted: !task.isCompleted,
      });

      /*
        Replace only the updated task in state.
        This keeps the rest of the list unchanged.
      */
      setTasks((currentTasks) => {
        return currentTasks.map((currentTask) => {
          if (currentTask.id === updatedTask.id) {
            return updatedTask;
          }

          return currentTask;
        });
      });
    } catch (error) {
      /*
        Because we wait for the backend before changing state,
        a failed update leaves the UI on the previous saved value.
      */
      setMutationError(error);
    } finally {
      setUpdatingTaskId(null);
    }
  }

  /*
  Update editable task fields through PATCH /api/tasks/:taskId.
  On success, replace only the updated task in React state.
*/
  async function handleUpdateTask(taskId, taskData) {
    try {
      setUpdatingTaskId(taskId);
      setMutationError(null);

      const updatedTask = await updateTask(taskId, taskData);

      /*
      Replace only the saved task returned by the backend.
      This keeps React state aligned with PostgreSQL.
    */
      setTasks((currentTasks) => {
        return currentTasks.map((currentTask) => {
          if (currentTask.id === updatedTask.id) {
            return updatedTask;
          }

          return currentTask;
        });
      });

      return true;
    } catch (error) {
      setMutationError(error);
      return false;
    } finally {
      setUpdatingTaskId(null);
    }
  }

  /*
  Delete a task through DELETE /api/tasks/:taskId.
  On success, remove the deleted task from React state.
*/
  async function handleDeleteTask(taskId) {
    try {
      setDeletingTaskId(taskId);
      setMutationError(null);

      const deletedTask = await deleteTask(taskId);

      /*
      Remove the task from the list only after the backend confirms
      that the database row was deleted.
    */
      setTasks((currentTasks) => {
        return currentTasks.filter((task) => {
          return task.id !== deletedTask.id;
        });
      });

      return true;
    } catch (error) {
      /*
      If deletion fails, leave the task visible.
      The UI should not pretend the database changed.
    */
      setMutationError(error);
      return false;
    } finally {
      setDeletingTaskId(null);
    }
  }

  /*
    Filter tasks during render instead of storing filtered tasks
    as separate state.
  */
  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === "active") {
      return !task.isCompleted;
    }

    if (activeFilter === "completed") {
      return task.isCompleted;
    }

    return true;
  });

  /*
  Count tasks once so the summary cards and filters
  can display consistent totals.
*/
  const completedCount = tasks.filter((task) => task.isCompleted).length;
  const activeCount = tasks.length - completedCount;

  const filterCounts = {
    all: tasks.length,
    active: activeCount,
    completed: completedCount,
  };

  if (isLoading) {
    return (
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <p className="text-muted-foreground">Loading tasks...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium text-danger">
              Could not load tasks
            </p>

            <p className="text-muted-foreground">{error.message}</p>
          </div>

          <button
            type="button"
            className="w-fit rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            onClick={handleRetry}
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <TaskForm
        onCreateTask={handleCreateTask}
        isSubmitting={isCreating}
      />

      {mutationError ? (
        <div className="rounded-2xl border border-danger bg-card p-4 text-sm text-danger">
          <p className="font-medium">Task change failed</p>

          <p>{mutationError.message}</p>

          {mutationError.details?.length > 0 ? (
            <ul className="mt-2 list-inside list-disc">
              {mutationError.details.map((detail) => {
                return <li key={detail}>{detail}</li>;
              })}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-primary">
              Task workspace
            </p>

            <h2 className="text-2xl font-bold tracking-tight">
              Today&apos;s tasks
            </h2>

            <p className="max-w-2xl text-muted-foreground">
              These tasks are loaded from PostgreSQL through the Express
              API.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-border bg-background px-4 py-3">
              <p className="text-2xl font-bold">{tasks.length}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>

            <div className="rounded-xl border border-border bg-background px-4 py-3">
              <p className="text-2xl font-bold">{activeCount}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>

            <div className="rounded-xl border border-border bg-background px-4 py-3">
              <p className="text-2xl font-bold">{completedCount}</p>
              <p className="text-xs text-muted-foreground">Done</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <TaskFilters
          activeFilter={activeFilter}
          counts={filterCounts}
          onFilterChange={setActiveFilter}
        />

        {visibleTasks.length > 0 ? (
          <TaskList
            tasks={visibleTasks}
            updatingTaskId={updatingTaskId}
            onToggleComplete={handleToggleComplete}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            deletingTaskId={deletingTaskId}
          />
        ) : (
          <EmptyState activeFilter={activeFilter} />
        )}
      </div>
    </section>
  );
}
