import express from "express";
import { getTasks, createTask } from "../services/taskRepository.js";
import { validateCreateTask } from "../validators/taskValidators.js";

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

    if (!validation.isValid) {
      return res.status(400).json({
        error: {
          message: "Task validation failed",
          code: "VALIDATION_ERROR",
          details: validation.errors,
        },
      });
    }

    const createdTask = await createTask(validation.value);

    return res.status(200).json({
      data: createdTask,
      message: "Task created successfully.",
    });
  } catch (error) {
    next(error);
  }
});
