import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskFilters } from "./TaskFilters";

/*
  ================================
  TaskFilters Tests
  ================================

  These tests verify that clicking a filter reports the selected value.
*/

describe("TaskFilters", () => {
  it("calls onFilterChange when the Active filter is clicked", async () => {
    const user = userEvent.setup();
    const handleFilterChange = vi.fn();

    render(
      <TaskFilters
        activeFilter="all"
        counts={{
          all: 3,
          active: 2,
          completed: 1,
        }}
        onFilterChange={handleFilterChange}
      />,
    );

    /*
      Use the visible button name instead of testing class names.
    */
    await user.click(
      screen.getByRole("button", { name: /active 2 tasks/i }),
    );

    expect(handleFilterChange).toHaveBeenCalledWith("active");
  });

  it("marks the selected filter as pressed", () => {
    render(
      <TaskFilters
        activeFilter="completed"
        counts={{
          all: 3,
          active: 2,
          completed: 1,
        }}
        onFilterChange={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: /completed 1/i }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
