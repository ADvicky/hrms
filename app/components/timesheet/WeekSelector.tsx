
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
    <div className="flex flex-wrap items-center gap-2">

      <div className="
        flex items-center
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
            p-2 border-r border-gray-300
            dark:border-white/15
            hover:bg-secondary/20
            cursor-pointer
          "
        >
          <ChevronLeft size={18} />
        </button>

        <div className="
          flex items-center justify-center
          gap-2 px-3 py-2
          text-sm font-medium
        ">
          <CalendarDays size={16} />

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
            p-2 border-l border-gray-300
            dark:border-white/15
            hover:bg-secondary/20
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
          border border-secondary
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
