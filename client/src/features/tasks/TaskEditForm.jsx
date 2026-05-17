import { useState } from "react";

/*
  ================================
  Edit Form Helpers
  ================================

  Convert a task object into form state.
  This keeps the edit form controlled from the first render.
*/

function getInitialFormData(task) {
  return {
    title: task.title ?? "",
    description: task.description ?? "",
    priority: task.priority ?? "",
    dueDate: task.dueDate ?? "",
  };
}

/*
  ================================
  Task Edit Form Component
  ================================

  This component owns temporary edit input state.
  It does not update React's task list directly.
*/

export function TaskEditForm({ task, isSubmitting, onCancel, onSave }) {
  const [formData, setFormData] = useState(() => getInitialFormData(task));
  const [formError, setFormError] = useState("");

  /*
    Update one controlled field at a time.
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
    Validate quick frontend rules, then ask the parent to save.
    The backend still performs the final validation.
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

    const wasSaved = await onSave(task.id, taskData);

    if (wasSaved) {
      onCancel();
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label
          className="text-sm font-medium"
          htmlFor={`edit-title-${task.id}`}
        >
          Title
        </label>

        <input
          id={`edit-title-${task.id}`}
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          disabled={isSubmitting}
          className="rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
        />

        {formError ? (
          <p className="text-sm text-danger">{formError}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label
          className="text-sm font-medium"
          htmlFor={`edit-description-${task.id}`}
        >
          Description
        </label>

        <textarea
          id={`edit-description-${task.id}`}
          name="description"
          value={formData.description}
          onChange={handleChange}
          disabled={isSubmitting}
          rows="3"
          className="resize-none rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium"
            htmlFor={`edit-priority-${task.id}`}
          >
            Priority
          </label>

          <select
            id={`edit-priority-${task.id}`}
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
          <label
            className="text-sm font-medium"
            htmlFor={`edit-due-date-${task.id}`}
          >
            Due date
          </label>

          <input
            id={`edit-due-date-${task.id}`}
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            disabled={isSubmitting}
            className="rounded-xl border border-border bg-background px-4 py-2 outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
