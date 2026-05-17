import { readFile } from "node:fs/promises";
import path from "node:path";
import request from "supertest";
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";
import { app } from "../app.js";
import pool from "../db/pool.js";

/*
  ================================
  Test Database Setup
  ================================

  These tests run against todo_app_test.
  The schema is recreated once, then table data is cleared before each test.
*/

beforeAll(async () => {
  const schemaPath = path.join(process.cwd(), "sql", "schema.sql");
  const schemaSql = await readFile(schemaPath, "utf8");

  await pool.query(schemaSql);
});

beforeEach(async () => {
  await pool.query("TRUNCATE TABLE tasks;");
});

afterAll(async () => {
  await pool.end();
});

/*
  ================================
  Test Helpers
  ================================

  createTaskThroughApi creates a real task through POST /api/tasks.
  This keeps tests focused on public API behavior.
*/

async function createTaskThroughApi(taskData = {}) {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Test task",
      description: "Created during an API test.",
      priority: "medium",
      dueDate: "2026-05-20",
      ...taskData,
    });

  return response.body.data;
}

/*
  ================================
  Task API Route Tests
  ================================

  These tests verify behavior visible to API callers:
  status codes, response shapes, and database-backed persistence.
*/

describe("task API routes", () => {
  it("GET /api/tasks returns an empty data array when there are no tasks", async () => {
    const response = await request(app).get("/api/tasks").expect(200);

    expect(response.body).toEqual({
      data: [],
    });
  });

  it("POST /api/tasks creates a valid task", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({
        title: "Create from test",
        description: "This task was created by Supertest.",
        priority: "high",
        dueDate: "2026-05-21",
      })
      .expect(201);

    expect(response.body.data).toMatchObject({
      title: "Create from test",
      description: "This task was created by Supertest.",
      isCompleted: false,
      priority: "high",
      dueDate: "2026-05-21",
    });

    expect(response.body.data.id).toEqual(expect.any(String));
    expect(response.body.data.createdAt).toBeTruthy();
    expect(response.body.data.updatedAt).toBeTruthy();
  });

  it("POST /api/tasks rejects a blank title", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({
        title: "   ",
      })
      .expect(400);

    expect(response.body.error).toMatchObject({
      code: "VALIDATION_ERROR",
    });

    expect(response.body.error.details).toContain(
      "Task title is required.",
    );
  });

  it("GET /api/tasks includes a created task", async () => {
    const createdTask = await createTaskThroughApi({
      title: "Task that should appear in list",
    });

    const response = await request(app).get("/api/tasks").expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0]).toMatchObject({
      id: createdTask.id,
      title: "Task that should appear in list",
    });
  });

  it("PATCH /api/tasks/:taskId updates an existing task", async () => {
    const createdTask = await createTaskThroughApi();

    const response = await request(app)
      .patch(`/api/tasks/${createdTask.id}`)
      .send({
        title: "Updated by test",
        isCompleted: true,
        priority: "high",
      })
      .expect(200);

    expect(response.body.data).toMatchObject({
      id: createdTask.id,
      title: "Updated by test",
      isCompleted: true,
      priority: "high",
    });
  });

  it("PATCH /api/tasks/:taskId returns 404 for a missing task", async () => {
    const response = await request(app)
      .patch("/api/tasks/00000000-0000-4000-8000-000000000000")
      .send({
        isCompleted: true,
      })
      .expect(404);

    expect(response.body.error).toMatchObject({
      code: "TASK_NOT_FOUND",
    });
  });

  it("DELETE /api/tasks/:taskId deletes an existing task", async () => {
    const createdTask = await createTaskThroughApi();

    const deleteResponse = await request(app)
      .delete(`/api/tasks/${createdTask.id}`)
      .expect(200);

    expect(deleteResponse.body.data).toEqual({
      id: createdTask.id,
    });

    /*
      Confirm deletion through the public list endpoint.
      The deleted task should no longer appear.
    */
    const listResponse = await request(app).get("/api/tasks").expect(200);

    expect(listResponse.body.data).toEqual([]);
  });

  it("DELETE /api/tasks/:taskId returns 404 for a missing task", async () => {
    const response = await request(app)
      .delete("/api/tasks/00000000-0000-4000-8000-000000000000")
      .expect(404);

    expect(response.body.error).toMatchObject({
      code: "TASK_NOT_FOUND",
    });
  });
});
