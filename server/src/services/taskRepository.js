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
  Task Queries
  ================================
*/

export async function getTasks() {
  const result = await pool.query(`
    SELECT
      id,
      title,
      description,
      is_completed,
      priority,
      due_date::text AS due_date,
      created_at,
      updated_at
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
        id,
        title,
        description,
        is_completed,
        priority,
        due_date::text AS due_date,
        created_at,
        updated_at;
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
