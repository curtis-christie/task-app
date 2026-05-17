import { apiRequest } from "./client";

/*
  ================================
  Task API Functions
  ================================

  These functions describe task-specific backend requests.
  Components should call these instead of using fetch directly.
*/

export async function getTasks() {
  /*
    GET /api/tasks returns:
    {
      data: [...]
    }
  */
  const response = await apiRequest("/tasks");

  return response.data;
}

export async function createTask(taskData) {
  /*
    POST /api/tasks sends form data to the backend.
    The backend validates, inserts into PostgreSQL, and returns the created task.
  */
  const response = await apiRequest("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData),
  });

  return response.data;
}

export async function updateTask(taskId, taskData) {
  /*
    PATCH /api/tasks/:taskId sends a partial update.
    For completion toggling, taskData can be { isCompleted: true }.
  */
  const response = await apiRequest(`/tasks/${taskId}`, {
    method: "PATCH",
    body: JSON.stringify(taskData),
  });

  return response.data;
}

export async function deleteTask(taskId) {
  /*
    DELETE /api/tasks/:taskId removes one task from the database.
    The backend returns the deleted task ID for easier debugging.
  */
  const response = await apiRequest(`/tasks/${taskId}`, {
    method: "DELETE",
  });

  return response.data;
}
