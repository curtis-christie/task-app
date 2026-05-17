import { useState } from "react";

/*
  ================================
  Initial Form State
  ================================

  This object gives the create form a predictable reset value.
*/

const initialFormData = {
  title: "",
  description: "",
  priority: "",
  dueDate: "",
};

/*
  ================================
  Task Form Component
  ================================

  This component owns controlled input state for creating a task.
  It receives the submit behavior from TaskDashboard.
*/

export function TaskForm({ onCreateTask, isSubmitting }) {
  const [formData, setFormData] = useState(initialFormData);
  const [formError, setFormError] = useState("");

  /*
    Update one field at a time while preserving the rest of the form.
    The input name must match a key in formData.
  */
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentFormData) => {
      return {
        ...currentFormData,
        [name]: value,
      };
    });
  }

  /*
    Validate the title for quick frontend feedback.
    The backend still remains the source of truth.
  */
  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();

    if (!trimmedTitle) {
      setFormError("Task title is required.");
      return;
    }

    setFormError("");

    const taskData = {
      title: trimmedTitle,
      description: formData.description.trim() || null,
      priority: formData.priority || null,
      dueDate: formData.dueDate || null,
    };

    /*
      Let the parent create the task through the API.
      Only clear the form after the parent confirms success.
    */
    const wasCreated = await onCreateTask(taskData);

    if (wasCreated) {
      setFormData(initialFormData);
    }
  }

  return (
    <form
      className="rounded-2xl border border-border bg-card p-6 shadow-sm"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-sm font-medium text-primary">Create task</p>

          <h2 className="text-xl font-semibold">
            Add something to your list
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="task-title">
            Title
          </label>

          <input
            id="task-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            disabled={isSubmitting}
            className="rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
            placeholder="Example: Review Express routes"
          />

          {formError ? (
            <p className="text-sm text-danger">{formError}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium"
            htmlFor="task-description"
          >
            Description
          </label>

          <textarea
            id="task-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            disabled={isSubmitting}
            rows="3"
            className="resize-none rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
            placeholder="Optional details..."
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="task-priority">
              Priority
            </label>

            <select
              id="task-priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              disabled={isSubmitting}
              className="rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">No priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="task-due-date">
              Due date
            </label>

            <input
              id="task-due-date"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
              disabled={isSubmitting}
              className="rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-fit rounded-xl bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating..." : "Create task"}
        </button>
      </div>
    </form>
  );
}
