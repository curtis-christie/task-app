import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TaskList } from "./TaskList";

/*
  ================================
  Test Data
  ================================

  These tasks mimic the API response shape used by the app.
*/

const tasks = [
  {
    id: "1",
    title: "Write component test",
    description: "Verify task titles render.",
    isCompleted: false,
    priority: "medium",
    dueDate: "2026-05-20",
    createdAt: "2026-05-11T19:30:00.000Z",
    updatedAt: "2026-05-11T19:30:00.000Z",
  },
  {
    id: "2",
    title: "Review completed task",
    description: null,
    isCompleted: true,
    priority: "high",
    dueDate: null,
    createdAt: "2026-05-11T19:35:00.000Z",
    updatedAt: "2026-05-11T19:35:00.000Z",
  },
];

/*
  ================================
  TaskList Tests
  ================================

  These tests verify visible task content, not implementation details.
*/

describe("TaskList", () => {
  it("renders task titles", () => {
    render(
      <TaskList
        tasks={tasks}
        deletingTaskId={null}
        updatingTaskId={null}
        onDeleteTask={vi.fn()}
        onToggleComplete={vi.fn()}
        onUpdateTask={vi.fn()}
      />,
    );

    expect(screen.getByText("Write component test")).toBeInTheDocument();
    expect(screen.getByText("Review completed task")).toBeInTheDocument();
  });

  it("renders task metadata", () => {
    render(
      <TaskList
        tasks={tasks}
        deletingTaskId={null}
        updatingTaskId={null}
        onDeleteTask={vi.fn()}
        onToggleComplete={vi.fn()}
        onUpdateTask={vi.fn()}
      />,
    );

    expect(screen.getByText("Medium")).toBeInTheDocument();
    expect(screen.getByText("High")).toBeInTheDocument();
    expect(screen.getByText("2026-05-20")).toBeInTheDocument();
    expect(screen.getByText("No due date")).toBeInTheDocument();
  });
});
