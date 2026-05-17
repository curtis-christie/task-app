/*
  ================================
  Task Validation Helpers
  ================================
*/

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

function isPlainObject(value) {
  return (
    value !== null && typeof value === "object" && !Array.isArray(value)
  );
}

function isValidDateString(value) {
  if (typeof value !== "string") {
    return false;
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!datePattern.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return !Number.isNaN(date.getTime());
}

/*
  ================================
  Create Task Validation
  ================================
*/

export function validateCreateTask(body) {
  const errors = [];

  if (!isPlainObject(body)) {
    return {
      isValid: false,
      errors: ["Request body must be an object."],
      value: null,
    };
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";

  if (!title) {
    errors.push("Task title is required.");
  }

  if (title.length > 120) {
    errors.push("Task title must be 120 characters or fewer.");
  }

  let description = null;

  if (typeof body.description === "string") {
    description = body.description.trim() || null;
  } else if (body.description !== undefined && body.description !== null) {
    errors.push("Description must be a string.");
  }

  let priority = null;

  if (
    body.priority !== undefined &&
    body.priority !== null &&
    body.priority !== ""
  ) {
    if (!ALLOWED_PRIORITIES.includes(body.priority)) {
      errors.push("Priority must be low, medium, or high.");
    } else {
      priority = body.priority;
    }
  }

  let dueDate = null;

  if (
    body.dueDate !== undefined &&
    body.dueDate !== null &&
    body.dueDate !== ""
  ) {
    if (!isValidDateString(body.dueDate)) {
      errors.push("Due date must use YYYY-MM-DD format.");
    } else {
      dueDate = body.dueDate;
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    value: {
      title,
      description,
      priority,
      dueDate,
    },
  };
}
