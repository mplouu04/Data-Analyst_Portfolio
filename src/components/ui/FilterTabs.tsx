"use client";

import { cn } from "@/lib/utils";

interface FilterTabsProps<T extends string> {
  filters: T[];
  activeFilter: T;
  onFilterChange: (filter: T) => void;
  className?: string;
}

export function FilterTabs<T extends string>({
  filters,
  activeFilter,
  onFilterChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div
      className={cn("flex flex-wrap gap-2", className)}
      role="tablist"
      aria-label="Filter projects by tool"
    >
      {filters.map((filter) => (
        <button
          key={filter}
          role="tab"
          aria-selected={activeFilter === filter}
          onClick={() => onFilterChange(filter)}
          className={cn(
            "rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            activeFilter === filter
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-surface text-muted hover:bg-white/5 hover:text-foreground"
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
