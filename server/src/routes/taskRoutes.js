import express from "express";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "../services/taskRepository.js";
import {
  validateCreateTask,
  validateTaskId,
  validateUpdateTask,
} from "../validators/taskValidators.js";
import {
  createNotFoundError,
  createValidationError,
} from "../middleware/errorMiddleware.js";

/*
  ================================
  Task Router
  ================================
*/

export const taskRouter = express.Router();

/*
  GET /api/tasks

  Purpose:
  Return all tasks from the database.
*/

taskRouter.get("/", async (req, res, next) => {
  try {
    const tasks = await getTasks();

    res.json({
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
});

/*
  POST /api/tasks

  Purpose:
  Validate task input and create a new task.
*/

taskRouter.post("/", async (req, res, next) => {
  try {
    const validation = validateCreateTask(req.body);

    /*
      Stop early if the request body is invalid.
      The centralized error handler will format the response.
    */
    if (!validation.isValid) {
      throw createValidationError(
        "Task validation failed.",
        validation.errors,
      );
    }

    const createdTask = await createTask(validation.value);

    return res.status(201).json({
      data: createdTask,
      message: "Task created successfully.",
    });
  } catch (error) {
    next(error);
  }
});

/*
  PATCH /api/tasks/:taskId

  Purpose:
  Validate update input and update an existing task.
*/

taskRouter.patch("/:taskId", async (req, res, next) => {
  try {
    const idValidation = validateTaskId(req.params.taskId);

    /*
      Validate route params separately from the request body.
      This catches invalid UUIDs before they reach PostgreSQL.
    */
    if (!idValidation.isValid) {
      throw createValidationError("Invalid task ID.", idValidation.errors);
    }

    const bodyValidation = validateUpdateTask(req.body);

    /*
      PATCH bodies are partial, but every included field still
      needs to be checked before the update query runs.
    */
    if (!bodyValidation.isValid) {
      throw createValidationError(
        "Task validation failed.",
        bodyValidation.errors,
      );
    }

    const updatedTask = await updateTask(
      req.params.taskId,
      bodyValidation.value,
    );

    /*
      A valid UUID can still point to no existing task.
      That case should be a 404, not a 500.
    */
    if (!updatedTask) {
      throw createNotFoundError("Task not found.");
    }

    return res.json({
      data: updatedTask,
      message: "Task updated successfully.",
    });
  } catch (error) {
    next(error);
  }
});

/*
  DELETE /api/tasks/:taskId

  Purpose:
  Validate the task ID, delete the matching task, and return a clear result.
*/

taskRouter.delete("/:taskId", async (req, res, next) => {
  try {
    const idValidation = validateTaskId(req.params.taskId);

    /*
      Invalid route params should fail before the repository
      tries to run a DELETE query.
    */
    if (!idValidation.isValid) {
      throw createValidationError("Invalid task ID.", idValidation.errors);
    }

    const deletedTask = await deleteTask(req.params.taskId);

    /*
      If the repository returns null, no row matched the ID.
      The client should receive a predictable not-found error.
    */
    if (!deletedTask) {
      throw createNotFoundError("Task not found.");
    }

    return res.json({
      data: deletedTask,
      message: "Task deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
});
