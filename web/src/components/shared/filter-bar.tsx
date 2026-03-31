"use client";

import { cn } from "@/lib/utils";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  filters: {
    label: string;
    options: FilterOption[];
    value: string;
    onChange: (value: string) => void;
  }[];
}

export function FilterBar({ filters }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-center">
      {filters.map((filter) => (
        <div key={filter.label} className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-maroon-dark/70 mr-1">
            {filter.label}:
          </span>
          {filter.options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => filter.onChange(option.value)}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                filter.value === option.value
                  ? "bg-saffron text-white shadow-sm"
                  : "bg-ivory-dark/60 text-maroon-dark hover:bg-gold/20 hover:text-maroon"
              )}
              aria-pressed={filter.value === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
