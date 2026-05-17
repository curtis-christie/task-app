/*
  ================================
  Filter Options
  ================================

  These values describe the available frontend task filters.
  The value is what TaskDashboard stores in state.
*/

const filters = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Active",
    value: "active",
  },
  {
    label: "Completed",
    value: "completed",
  },
];

/*
  ================================
  Task Filters Component
  ================================

  This component displays filter buttons and task counts.
  It does not own task data or filtering logic.
*/

export function TaskFilters({ activeFilter, counts, onFilterChange }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-2 shadow-sm">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          const count = counts[filter.value];

          /*
            Use full Tailwind class strings for each branch.
            This keeps Tailwind v4 class detection predictable.
          */
          const buttonClassName = isActive
            ? "rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            : "rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground";

          return (
            <button
              key={filter.value}
              type="button"
              className={buttonClassName}
              aria-label={`${filter.label} ${count} tasks`}
              aria-pressed={isActive}
              onClick={() => onFilterChange(filter.value)}
            >
              <span>{filter.label}</span>
              <span className="ml-2 rounded-full bg-background px-2 py-0.5 text-xs text-foreground">
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
