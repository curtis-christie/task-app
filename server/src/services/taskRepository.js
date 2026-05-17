import pool from "../db/pool.js";

/*
  ================================
  Task Row Mapping
  ================================

  PostgreSQL uses snake_case.
  The API returns camelCase.
*/

function mapTaskRow(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    isCompleted: row.is_completed,
    priority: row.priority,
    dueDate: row.due_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/*
  ================================
  Shared SELECT Columns
  ================================
*/

const TASK_RETURNING_COLUMNS = `
  id,
  title,
  description,
  is_completed,
  priority,
  due_date::text AS due_date,
  created_at,
  updated_at
`;

/*
  ================================
  Task Queries
  ================================
*/

export async function getTasks() {
  const result = await pool.query(`
    SELECT
      ${TASK_RETURNING_COLUMNS}
    FROM tasks
    ORDER BY created_at DESC;
  `);

  return result.rows.map(mapTaskRow);
}

export async function createTask(taskData) {
  const result = await pool.query(
    `
      INSERT INTO tasks (
        title,
        description,
        priority,
        due_date
      )
      VALUES ($1, $2, $3, $4)
      RETURNING
        ${TASK_RETURNING_COLUMNS};
    `,
    [
      taskData.title,
      taskData.description,
      taskData.priority,
      taskData.dueDate,
    ],
  );

  return mapTaskRow(result.rows[0]);
}

export async function updateTask(taskId, taskData) {
  const values = [];
  const setClauses = [];

  if (Object.prototype.hasOwnProperty.call(taskData, "title")) {
    values.push(taskData.title);
    setClauses.push(`title = $${values.length}`);
  }

  if (Object.prototype.hasOwnProperty.call(taskData, "description")) {
    values.push(taskData.description);
    setClauses.push(`description = $${values.length}`);
  }

  if (Object.prototype.hasOwnProperty.call(taskData, "isCompleted")) {
    values.push(taskData.isCompleted);
    setClauses.push(`is_completed = $${values.length}`);
  }

  if (Object.prototype.hasOwnProperty.call(taskData, "priority")) {
    values.push(taskData.priority);
    setClauses.push(`priority = $${values.length}`);
  }

  if (Object.prototype.hasOwnProperty.call(taskData, "dueDate")) {
    values.push(taskData.dueDate);
    setClauses.push(`due_date = $${values.length}`);
  }

  setClauses.push("updated_at = NOW()");

  values.push(taskId);

  const result = await pool.query(
    `
      UPDATE tasks
      SET ${setClauses.join(", ")}
      WHERE id = $${values.length}
      RETURNING
        ${TASK_RETURNING_COLUMNS};
    `,
    values,
  );

  if (result.rows.length === 0) {
    return null;
  }

  return mapTaskRow(result.rows[0]);
}

export async function deleteTask(taskId) {
  /*
    Delete one task by ID and return the deleted row.
    If no row matches the ID, PostgreSQL returns an empty rows array.
  */
  const result = await pool.query(
    `
      DELETE FROM tasks
      WHERE id = $1
      RETURNING id;
    `,
    [taskId],
  );

  /*
    A valid UUID can still point to no task.
    Returning null lets the route decide to send a 404 response.
  */
  if (result.rows.length === 0) {
    return null;
  }

  return {
    id: result.rows[0].id,
  };
}
