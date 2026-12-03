
"use client";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

import type { TimesheetRow } from "@/app/type/timesheetTypes";

import { projects } from "@/app/data/timesheetData";

import {
  getWeekDays,
  getDailyTotal,
} from "@/app/utils/timesheetUtils";

interface DailyTaskSheetProps {
  rows: TimesheetRow[];
  selectedWeek: Date;
  selectedDay: number;
  onDayChange: (day: number) => void;
  onUpdateRow: (
    id: string,
    changes: Partial<TimesheetRow>
  ) => void;
}

export default function DailyTaskSheet({
  rows,
  selectedWeek,
  selectedDay,
  onDayChange,
  onUpdateRow,
}: DailyTaskSheetProps) {

  const dates = getWeekDays(selectedWeek);

  const date = dates[selectedDay];

  return (

    <div className="
      w-full min-w-0
      bg-white dark:bg-slate-900
      rounded-b-xl p-4
      flex flex-col gap-4
    ">

      <div className="
        flex items-center justify-between
        gap-3 flex-wrap
      ">

        <button
          type="button"
          disabled={selectedDay === 0}
          onClick={() => onDayChange(selectedDay - 1)}
          className="p-2 border rounded-md disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">

          <CalendarDays size={18} />

          <h2 className="font-semibold text-sm">

            {date.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}

          </h2>

        </div>

        <button
          type="button"
          disabled={selectedDay === 6}
          onClick={() => onDayChange(selectedDay + 1)}
          className="p-2 border rounded-md disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>

      </div>


      {rows.map((row) => {

        const project = projects.find(
          (item) => item.id === row.projectId
        );

        const task = project?.tasks.find(
          (item:any) => item.id === row.taskId
        );

        return (

          <div
            key={row.id}
            className="
              flex flex-wrap items-center
              justify-between gap-4 p-4
              border border-gray-200
              dark:border-white/15
              rounded-lg
            "
          >

            <div className="flex flex-col gap-1 flex-1 min-w-0">

              <h3 className="font-medium text-sm">
                {project?.name}
              </h3>

              <p className="text-xs text-gray-500">
                {task?.name}
              </p>

              <p className="text-xs">
                {row.description}
              </p>

            </div>

            <span className="text-xs">
              {row.status}
            </span>

            <div className="flex items-center gap-2">

              <input
                type="number"
                min={0}
                max={24}
                step={0.5}
                value={row.hours[selectedDay] || ""}
                placeholder="0.0"
                aria-label={`${project?.name} hours`}
                onChange={(e) => {

                  const hours = [...row.hours];

                  hours[selectedDay] = Math.min(
                    24,
                    Math.max(0, Number(e.target.value) || 0)
                  );

                  onUpdateRow(row.id, { hours });

                }}
                className="
                  w-20 border border-gray-300
                  dark:border-white/15
                  rounded-md p-2 text-center
                  bg-transparent
                "
              />

              <span className="text-sm">hrs</span>

            </div>

          </div>

        );

      })}

      <div className="
        flex justify-between
        p-4 rounded-lg
        bg-emerald-50 dark:bg-slate-800
      ">

        <span className="font-medium">
          Daily Total
        </span>

        <span className="font-semibold text-secondary">
          {getDailyTotal(rows, selectedDay).toFixed(1)}h
        </span>

      </div>

    </div>

  );

}
