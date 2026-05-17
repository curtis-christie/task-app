import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskForm } from "./TaskForm";

/*
  ================================
  TaskForm Tests
  ================================

  These tests verify form behavior:
  blank submissions, valid submissions, and disabled submitting state.
*/

describe("TaskForm", () => {
  it("shows an error for a blank title", async () => {
    const user = userEvent.setup();
    const handleCreateTask = vi.fn();

    render(
      <TaskForm isSubmitting={false} onCreateTask={handleCreateTask} />,
    );

    /*
      Submit without typing a title.
      The form should block submission and show a visible error.
    */
    await user.click(screen.getByRole("button", { name: /create task/i }));

    expect(
      screen.getByText("Task title is required."),
    ).toBeInTheDocument();
    expect(handleCreateTask).not.toHaveBeenCalled();
  });

  it("calls onCreateTask with valid form data", async () => {
    const user = userEvent.setup();
    const handleCreateTask = vi.fn().mockResolvedValue(true);

    render(
      <TaskForm isSubmitting={false} onCreateTask={handleCreateTask} />,
    );

    /*
      Fill the form like a user would.
      The submit handler should receive normalized task data.
    */
    await user.type(
      screen.getByLabelText(/title/i),
      "Write frontend tests",
    );

    await user.type(
      screen.getByLabelText(/description/i),
      "Test visible form behavior.",
    );

    await user.selectOptions(screen.getByLabelText(/priority/i), "high");
    await user.type(screen.getByLabelText(/due date/i), "2026-05-25");

    await user.click(screen.getByRole("button", { name: /create task/i }));

    expect(handleCreateTask).toHaveBeenCalledWith({
      title: "Write frontend tests",
      description: "Test visible form behavior.",
      priority: "high",
      dueDate: "2026-05-25",
    });
  });

  it("disables form controls while submitting", () => {
    render(<TaskForm isSubmitting={true} onCreateTask={vi.fn()} />);

    /*
      The submit button should communicate that work is in progress.
    */
    expect(
      screen.getByRole("button", { name: /creating/i }),
    ).toBeDisabled();

    expect(screen.getByLabelText(/title/i)).toBeDisabled();
  });
});
