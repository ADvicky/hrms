
"use client";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

import {
  getWeekStart,
  addDays,
  formatDate,
} from "@/app/utils/timesheetUtils";

interface WeekSelectorProps {
  selectedWeek: Date;
  onWeekChange: (date: Date) => void;
}

export default function WeekSelector({
  selectedWeek,
  onWeekChange,
}: WeekSelectorProps) {

  const weekStart = getWeekStart(selectedWeek);

  const weekEnd = addDays(weekStart, 6);

  return (
    <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">

      <div className="
        flex min-w-0 max-w-full items-stretch
        border border-gray-300
        dark:border-white/15
        rounded-md overflow-hidden
      ">

        <button
          type="button"
          aria-label="Previous week"
          onClick={() =>
            onWeekChange(addDays(weekStart, -7))
          }
          className="
            grid min-h-11 w-11 shrink-0 place-items-center border-r border-gray-300
            dark:border-white/15
            hover:bg-secondary/20
            focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary
            cursor-pointer
          "
        >
          <ChevronLeft size={18} />
        </button>

        <div className="
          flex items-center justify-center
          min-w-0 gap-2 px-2 py-2 sm:px-3
          text-center text-sm font-medium
        ">
          <CalendarDays size={16} className="hidden shrink-0 sm:block" aria-hidden />

          <span>
            {formatDate(weekStart)}
            {weekStart.getFullYear() !==
              weekEnd.getFullYear() &&
              `, ${weekStart.getFullYear()}`}
            {" - "}
            {formatDate(weekEnd)},{" "}
            {weekEnd.getFullYear()}
          </span>
        </div>

        <button
          type="button"
          aria-label="Next week"
          onClick={() =>
            onWeekChange(addDays(weekStart, 7))
          }
          className="
            grid min-h-11 w-11 shrink-0 place-items-center border-l border-gray-300
            dark:border-white/15
            hover:bg-secondary/20
            focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary
            cursor-pointer
          "
        >
          <ChevronRight size={18} />
        </button>

      </div>

      <button
        type="button"
        onClick={() =>
          onWeekChange(getWeekStart(new Date()))
        }
        className="
          min-h-11 border border-secondary
          rounded-md px-3 py-2
          text-sm cursor-pointer
          hover:bg-secondary/20
        "
      >
        This Week
      </button>

    </div>
  );
}
