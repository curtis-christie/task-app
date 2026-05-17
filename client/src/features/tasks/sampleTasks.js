/*
  ================================
  Sample Task Data
  ================================

  These objects mimic the API task shape.
  Later, this data will come from GET /api/tasks.
*/

export const sampleTasks = [
  {
    id: "1",
    title: "Create Express server",
    description: "Set up the API entry point and health route.",
    isCompleted: true,
    priority: "high",
    dueDate: "2026-05-12",
    createdAt: "2026-05-11T19:30:00.000Z",
    updatedAt: "2026-05-11T19:30:00.000Z",
  },
  {
    id: "2",
    title: "Create tasks table",
    description: "Design the PostgreSQL table for task records.",
    isCompleted: false,
    priority: "high",
    dueDate: "2026-05-13",
    createdAt: "2026-05-11T19:35:00.000Z",
    updatedAt: "2026-05-11T19:35:00.000Z",
  },
  {
    id: "3",
    title: "Build React task list",
    description: "Fetch tasks and render them in the UI.",
    isCompleted: false,
    priority: "medium",
    dueDate: "2026-05-15",
    createdAt: "2026-05-11T19:40:00.000Z",
    updatedAt: "2026-05-11T19:40:00.000Z",
  },
];
