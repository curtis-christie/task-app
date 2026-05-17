/*
  ================================
  Shared Task Validation Helpers
  ================================
*/

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

const ALLOWED_UPDATE_FIELDS = [
  "title",
  "description",
  "isCompleted",
  "priority",
  "dueDate",
];

function isPlainObject(value) {
  return (
    value !== null && typeof value === "object" && !Array.isArray(value)
  );
}

function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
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

export function validateTaskId(taskId) {
  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (!uuidPattern.test(taskId)) {
    return {
      isValid: false,
      errors: ["Task ID must be a valid UUID."],
    };
  }

  return {
    isValid: true,
    errors: [],
  };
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

/*
  ================================
  Update Task Validation
  ================================
*/

export function validateUpdateTask(body) {
  const errors = [];

  if (!isPlainObject(body)) {
    return {
      isValid: false,
      errors: ["Request body must be an object."],
      value: null,
    };
  }

  const unknownFields = Object.keys(body).filter((field) => {
    return !ALLOWED_UPDATE_FIELDS.includes(field);
  });

  if (unknownFields.length > 0) {
    errors.push(`Unknown field(s): ${unknownFields.join(", ")}.`);
  }

  const value = {};

  if (hasOwn(body, "title")) {
    if (typeof body.title !== "string") {
      errors.push("Title must be a string.");
    } else {
      const title = body.title.trim();

      if (!title) {
        errors.push("Task title cannot be blank.");
      }

      if (title.length > 120) {
        errors.push("Task title must be 120 characters or fewer.");
      }

      value.title = title;
    }
  }

  if (hasOwn(body, "description")) {
    if (body.description === null || body.description === "") {
      value.description = null;
    } else if (typeof body.description === "string") {
      value.description = body.description.trim() || null;
    } else {
      errors.push("Description must be a string or null.");
    }
  }

  if (hasOwn(body, "isCompleted")) {
    if (typeof body.isCompleted !== "boolean") {
      errors.push("isCompleted must be a boolean.");
    } else {
      value.isCompleted = body.isCompleted;
    }
  }

  if (hasOwn(body, "priority")) {
    if (body.priority === null || body.priority === "") {
      value.priority = null;
    } else if (!ALLOWED_PRIORITIES.includes(body.priority)) {
      errors.push("Priority must be low, medium, high, or null.");
    } else {
      value.priority = body.priority;
    }
  }

  if (hasOwn(body, "dueDate")) {
    if (body.dueDate === null || body.dueDate === "") {
      value.dueDate = null;
    } else if (!isValidDateString(body.dueDate)) {
      errors.push("Due date must use YYYY-MM-DD format or null.");
    } else {
      value.dueDate = body.dueDate;
    }
  }

  if (Object.keys(value).length === 0 && errors.length === 0) {
    errors.push("At least one valid field must be provided.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    value,
  };
}
