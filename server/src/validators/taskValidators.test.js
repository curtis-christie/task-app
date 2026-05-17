import { describe, expect, it } from "vitest";
import {
  validateCreateTask,
  validateTaskId,
  validateUpdateTask,
} from "./taskValidators.js";

/*
  ================================
  Create Task Validation Tests
  ================================

  These tests verify the behavior expected from POST /api/tasks input.
*/

describe("validateCreateTask", () => {
  it("accepts a valid title", () => {
    /*
      A create request only needs a meaningful title.
      Optional fields can be missing.
    */
    const result = validateCreateTask({
      title: "Read docs",
    });

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.value).toEqual({
      title: "Read docs",
      description: null,
      priority: null,
      dueDate: null,
    });
  });

  it("trims the task title", () => {
    /*
      The API should store a clean title instead of preserving
      accidental whitespace from the form.
    */
    const result = validateCreateTask({
      title: "   Read docs   ",
    });

    expect(result.isValid).toBe(true);
    expect(result.value.title).toBe("Read docs");
  });

  it("rejects an empty title", () => {
    const result = validateCreateTask({
      title: "",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Task title is required.");
  });

  it("rejects a whitespace-only title", () => {
    const result = validateCreateTask({
      title: "   ",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Task title is required.");
  });

  it("rejects a title longer than 120 characters", () => {
    /*
      The database column allows up to 120 characters,
      so the app should catch this before SQL runs.
    */
    const result = validateCreateTask({
      title: "a".repeat(121),
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      "Task title must be 120 characters or fewer.",
    );
  });

  it("allows valid optional fields", () => {
    const result = validateCreateTask({
      title: "Build task form",
      description: "Create controlled inputs.",
      priority: "medium",
      dueDate: "2026-05-20",
    });

    expect(result.isValid).toBe(true);
    expect(result.value).toEqual({
      title: "Build task form",
      description: "Create controlled inputs.",
      priority: "medium",
      dueDate: "2026-05-20",
    });
  });

  it("rejects an invalid priority", () => {
    const result = validateCreateTask({
      title: "Invalid priority test",
      priority: "urgent",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      "Priority must be low, medium, or high.",
    );
  });

  it("rejects an invalid due date format", () => {
    const result = validateCreateTask({
      title: "Invalid date test",
      dueDate: "05/20/2026",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      "Due date must use YYYY-MM-DD format.",
    );
  });
});

/*
  ================================
  Update Task Validation Tests
  ================================

  These tests verify PATCH behavior.
  PATCH accepts partial updates, but each included field must be valid.
*/

describe("validateUpdateTask", () => {
  it("accepts a completion-only update", () => {
    /*
      PATCH does not require the whole task object.
      Updating only completion status should be valid.
    */
    const result = validateUpdateTask({
      isCompleted: true,
    });

    expect(result.isValid).toBe(true);
    expect(result.value).toEqual({
      isCompleted: true,
    });
  });

  it("accepts isCompleted false", () => {
    /*
      This catches a common bug where false is accidentally treated
      as if the field was missing.
    */
    const result = validateUpdateTask({
      isCompleted: false,
    });

    expect(result.isValid).toBe(true);
    expect(result.value).toEqual({
      isCompleted: false,
    });
  });

  it("rejects a blank updated title", () => {
    const result = validateUpdateTask({
      title: "   ",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Task title cannot be blank.");
  });

  it("rejects unknown fields", () => {
    const result = validateUpdateTask({
      title: "Valid title",
      madeUpField: "This should fail",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Unknown field(s): madeUpField.");
  });

  it("rejects an empty update body", () => {
    const result = validateUpdateTask({});

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain(
      "At least one valid field must be provided.",
    );
  });

  it("allows clearing optional fields with null", () => {
    /*
      Users should be able to remove optional values from a task.
    */
    const result = validateUpdateTask({
      description: null,
      priority: null,
      dueDate: null,
    });

    expect(result.isValid).toBe(true);
    expect(result.value).toEqual({
      description: null,
      priority: null,
      dueDate: null,
    });
  });
});

/*
  ================================
  Task ID Validation Tests
  ================================

  These tests verify route parameter validation before database access.
*/

describe("validateTaskId", () => {
  it("accepts a valid UUID", () => {
    const result = validateTaskId("00000000-0000-4000-8000-000000000000");

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("rejects an invalid UUID", () => {
    const result = validateTaskId("not-a-real-id");

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Task ID must be a valid UUID.");
  });
});
