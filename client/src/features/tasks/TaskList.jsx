import { TaskItem } from "./TaskItem";

/*
  ================================
  Task List Component
  ================================

  This component renders a list of tasks.
  It passes task actions down to each TaskItem.
*/

export function TaskList({
  tasks,
  deletingTaskId,
  onDeleteTask,
  onToggleComplete,
  onUpdateTask,
  updatingTaskId,
}) {
  return (
    <div className="flex flex-col gap-3">
      {tasks.map((task) => {
        /*
          Track which task is currently saving or deleting
          so only that row is disabled.
        */
        const isUpdating = updatingTaskId === task.id;
        const isDeleting = deletingTaskId === task.id;

        return (
          <TaskItem
            key={task.id}
            task={task}
            isDeleting={isDeleting}
            isUpdating={isUpdating}
            onDeleteTask={onDeleteTask}
            onToggleComplete={onToggleComplete}
            onUpdateTask={onUpdateTask}
          />
        );
      })}
    </div>
  );
}
