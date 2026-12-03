
// "use client";

// import {
//   ChevronLeft,
//   ChevronRight,
//   CalendarDays,
// } from "lucide-react";

// import type { TimesheetRow } from "@/app/type/timesheetTypes";

// import { projects } from "@/app/data/timesheetData";

// import {
//   getWeekDays,
//   getDailyTotal,
// } from "@/app/utils/timesheetUtils";

// interface DailyTaskSheetProps {
//   rows: TimesheetRow[];
//   selectedWeek: Date;
//   selectedDay: number;
//   onDayChange: (day: number) => void;
//   onUpdateRow: (
//     id: string,
//     changes: Partial<TimesheetRow>
//   ) => void;
// }

// export default function DailyTaskSheet({
//   rows,
//   selectedWeek,
//   selectedDay,
//   onDayChange,
//   onUpdateRow,
// }: DailyTaskSheetProps) {

//   const dates = getWeekDays(selectedWeek);

//   const date = dates[selectedDay];

//   return (

//     <div className="
//       w-full min-w-0
//       bg-white dark:bg-slate-900
//       rounded-b-xl p-4
//       flex flex-col gap-4
//     ">

//       <div className="
//         flex items-center justify-between
//         gap-3 flex-wrap
//       ">

//         <button
//           type="button"
//           disabled={selectedDay === 0}
//           onClick={() => onDayChange(selectedDay - 1)}
//           className="p-2 border rounded-md disabled:opacity-30"
//         >
//           <ChevronLeft size={18} />
//         </button>

//         <div className="flex items-center gap-2">

//           <CalendarDays size={18} />

//           <h2 className="font-semibold text-sm">

//             {date.toLocaleDateString("en-US", {
//               weekday: "long",
//               month: "long",
//               day: "numeric",
//               year: "numeric",
//             })}

//           </h2>

//         </div>

//         <button
//           type="button"
//           disabled={selectedDay === 6}
//           onClick={() => onDayChange(selectedDay + 1)}
//           className="p-2 border rounded-md disabled:opacity-30"
//         >
//           <ChevronRight size={18} />
//         </button>

//       </div>


//       {rows.map((row) => {

//         const project = projects.find(
//           (item) => item.id === row.projectId
//         );

//         const task = project?.tasks.find(
//           (item:any) => item.id === row.taskId
//         );

//         return (

//           <div
//             key={row.id}
//             className="
//               flex flex-wrap items-center
//               justify-between gap-4 p-4
//               border border-gray-200
//               dark:border-white/15
//               rounded-lg
//             "
//           >

//             <div className="flex flex-col gap-1 flex-1 min-w-0">

//               <h3 className="font-medium text-sm">
//                 {project?.name}
//               </h3>

//               <p className="text-xs text-gray-500">
//                 {task?.name}
//               </p>

//               <p className="text-xs">
//                 {row.description}
//               </p>

//             </div>

//             <span className="text-xs">
//               {row.status}
//             </span>

//             <div className="flex items-center gap-2">

//               <input
//                 type="number"
//                 min={0}
//                 max={24}
//                 step={0.5}
//                 value={row.hours[selectedDay] || ""}
//                 placeholder="0.0"
//                 aria-label={`${project?.name} hours`}
//                 onChange={(e) => {

//                   const hours = [...row.hours];

//                   hours[selectedDay] = Math.min(
//                     24,
//                     Math.max(0, Number(e.target.value) || 0)
//                   );

//                   onUpdateRow(row.id, { hours });

//                 }}
//                 className="
//                   w-20 border border-gray-300
//                   dark:border-white/15
//                   rounded-md p-2 text-center
//                   bg-transparent
//                 "
//               />

//               <span className="text-sm">hrs</span>

//             </div>

//           </div>

//         );

//       })}

//       <div className="
//         flex justify-between
//         p-4 rounded-lg
//         bg-emerald-50 dark:bg-slate-800
//       ">

//         <span className="font-medium">
//           Daily Total
//         </span>

//         <span className="font-semibold text-secondary">
//           {getDailyTotal(rows, selectedDay).toFixed(1)}h
//         </span>

//       </div>

//     </div>

//   );

// }



"use client";

import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  CalendarRange,
  Clock,
} from "lucide-react";

import type { TimesheetRow } from "@/app/type/timesheetTypes";

import { projects } from "@/app/data/timesheetData";

import {
  getWeekDays,
  getDailyTotal,
  getRowTotal,
  getWeeklyTotal,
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

const statusStyles: Record<string, string> = {
  "In Progress":
    "bg-green-50 text-green-700 border-green-200",

  "In Review":
    "bg-amber-50 text-amber-700 border-amber-200",

  Blocked:
    "bg-red-50 text-red-700 border-red-200",

  Completed:
    "bg-green-700 text-white border-green-700",
};

const inputClass = `
  w-full min-w-0
  border border-gray-200
  dark:border-white/15
  rounded-md px-2 py-2
  text-xs
  bg-white dark:bg-slate-800
  outline-none
  focus:border-secondary
`;

const hourInputClass = `
  w-14
  border border-gray-300
  dark:border-white/15
  rounded-md py-2
  text-center text-sm
  bg-transparent
  outline-none
  focus:border-secondary
  [appearance:textfield]
  [&::-webkit-inner-spin-button]:appearance-none
  [&::-webkit-outer-spin-button]:appearance-none
`;

export default function DailyTaskSheet({
  rows,
  selectedWeek,
  selectedDay,
  onDayChange,
  onUpdateRow,
}: DailyTaskSheetProps) {

  // Manage the two views
  const [sheetView, setSheetView] = useState<
    "selectedDay" | "fullWeek"
  >("selectedDay");

  const dates = getWeekDays(selectedWeek);

  const date = dates[selectedDay];

  const dailyTotal = getDailyTotal(
    rows,
    selectedDay
  );

  const weeklyTotal = getWeeklyTotal(rows);

  // Reusable function for updating hours
  function handleHoursChange(
    row: TimesheetRow,
    dayIndex: number,
    value: string
  ) {

    const hours = [...row.hours];

    hours[dayIndex] = Math.min(
      24,
      Math.max(0, Number(value) || 0)
    );

    onUpdateRow(row.id, { hours });
  }

  const toggleClass = `
    flex items-center justify-center
    gap-2 px-3 py-2
    text-sm font-medium
    rounded-md whitespace-nowrap
    cursor-pointer
    transition-colors duration-200
  `;

  return (

    <div className="
      w-full min-w-0
      bg-white dark:bg-slate-900
      rounded-b-xl
      flex flex-col
      overflow-hidden
    ">

      {/* Header and View Toggle */}

      <div className="
        flex flex-col
        lg:flex-row
        items-start lg:items-center
        justify-between
        gap-4 p-4
        border-b border-gray-200
        dark:border-white/15
      ">

        <div className="flex flex-col gap-1">

          <h2 className="text-lg font-semibold">
            Daily Task Sheet
          </h2>

          <p className="text-sm text-gray-500">
            Manage daily tasks and weekly time allocations.
          </p>

        </div>

        <div className="
          flex items-center gap-1 p-1
          bg-gray-100 dark:bg-slate-800
          rounded-lg
          w-fit max-w-full
          overflow-x-auto
        ">

          <button
            type="button"
            aria-pressed={sheetView === "selectedDay"}
            onClick={() => setSheetView("selectedDay")}
            className={`
              ${toggleClass}

              ${sheetView === "selectedDay"
                ? "bg-white dark:bg-slate-700 text-secondary shadow-sm"
                : "text-gray-500 dark:text-gray-300"}
            `}
          >

            <CalendarDays size={16} />

            Selected Day

          </button>

          <button
            type="button"
            aria-pressed={sheetView === "fullWeek"}
            onClick={() => setSheetView("fullWeek")}
            className={`
              ${toggleClass}

              ${sheetView === "fullWeek"
                ? "bg-white dark:bg-slate-700 text-secondary shadow-sm"
                : "text-gray-500 dark:text-gray-300"}
            `}
          >

            <CalendarRange size={16} />

            Full Week Sheet

          </button>

        </div>

      </div>


      {/* Selected Day View */}

      {sheetView === "selectedDay" && (

        <div className="flex flex-col gap-4 p-4">

          {/* Day Navigation */}

          <div className="
            flex items-center justify-between
            gap-3 p-3
            bg-gray-50 dark:bg-slate-800
            rounded-lg
          ">

            <button
              type="button"
              aria-label="Previous day"
              disabled={selectedDay === 0}
              onClick={() =>
                onDayChange(selectedDay - 1)
              }
              className="
                p-2 border rounded-md
                border-gray-200
                dark:border-white/15
                hover:bg-secondary/10
                cursor-pointer
                disabled:opacity-30
                disabled:cursor-not-allowed
              "
            >

              <ChevronLeft size={18} />

            </button>

            <div className="
              flex items-center gap-2
              text-center
            ">

              <CalendarDays
                size={18}
                className="text-secondary shrink-0"
              />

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
              aria-label="Next day"
              disabled={selectedDay === 6}
              onClick={() =>
                onDayChange(selectedDay + 1)
              }
              className="
                p-2 border rounded-md
                border-gray-200
                dark:border-white/15
                hover:bg-secondary/10
                cursor-pointer
                disabled:opacity-30
                disabled:cursor-not-allowed
              "
            >

              <ChevronRight size={18} />

            </button>

          </div>


          {/* Selected Day Task Cards */}

          {rows.map((row) => {

            const project = projects.find(
              (item) => item.id === row.projectId
            );

            const task = project?.tasks.find(
              (item) => item.id === row.taskId
            );

            return (

              <div
                key={row.id}
                className="
                  flex flex-col
                  md:flex-row
                  md:items-center
                  justify-between
                  gap-4 p-4
                  border border-gray-200
                  dark:border-white/15
                  rounded-lg
                "
              >

                <div className="
                  flex flex-col gap-2
                  flex-1 min-w-0
                ">

                  <span className="
                    text-xs text-secondary font-mono
                  ">
                    {project?.id}
                  </span>

                  <h3 className="font-semibold text-sm">
                    {project?.name}
                  </h3>

                  <p className="text-xs text-gray-500">
                    {task?.name}
                  </p>

                  <input
                    type="text"
                    value={row.description}
                    placeholder="Add task description"
                    className={inputClass}
                    onChange={(e) =>
                      onUpdateRow(row.id, {
                        description: e.target.value,
                      })
                    }
                  />

                </div>

                {/* Task Status */}

                <select
                  value={row.status}
                  onChange={(e) =>
                    onUpdateRow(row.id, {
                      status: e.target.value as
                        TimesheetRow["status"],
                    })
                  }
                  className={`
                    border rounded-md
                    px-3 py-2 text-xs
                    ${statusStyles[row.status] ?? ""}
                  `}
                >

                  <option value="In Progress">
                    In Progress
                  </option>

                  <option value="In Review">
                    In Review
                  </option>

                  <option value="Blocked">
                    Blocked
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                </select>

                {/* Daily Hours */}

                <div className="
                  flex items-center gap-2
                  shrink-0
                ">

                  <Clock
                    size={16}
                    className="text-gray-500"
                  />

                  <input
                    type="number"
                    min={0}
                    max={24}
                    step={0.5}
                    value={row.hours[selectedDay] || ""}
                    placeholder="0.0"
                    aria-label={`${project?.name} hours`}
                    onChange={(e) =>
                      handleHoursChange(
                        row,
                        selectedDay,
                        e.target.value
                      )
                    }
                    className={hourInputClass}
                  />

                  <span className="text-sm">
                    hrs
                  </span>

                </div>

              </div>

            );

          })}

          {rows.length === 0 && (
            <p className="p-6 text-center text-gray-500">
              No task assignments for this week.
            </p>
          )}


          {/* Daily Total */}

          <div className="
            flex items-center justify-between
            p-4 rounded-lg
            bg-emerald-50 dark:bg-slate-800
          ">

            <div className="flex flex-col gap-1">

              <span className="font-semibold">
                Daily Total
              </span>

              <span className="text-xs text-gray-500">
                Target: 8 hours per day
              </span>

            </div>

            <span className={`
              font-semibold

              ${dailyTotal > 8
                ? "text-red-600"
                : "text-secondary"}
            `}>

              {dailyTotal.toFixed(1)} / 8.0h

            </span>

          </div>

        </div>

      )}


      {/* Full Week Sheet View */}

      {sheetView === "fullWeek" && (

        <div className="w-full min-w-0">

          {/* Week Range */}

          <div className="
            flex items-center gap-2 p-4
            border-b border-gray-200
            dark:border-white/15
          ">

            <CalendarRange
              size={18}
              className="text-secondary"
            />

            <span className="text-sm font-medium">

              {dates[0].toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}

              {" - "}

              {dates[6].toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}

            </span>

          </div>


          {/* Full Week Table */}

          <div className="
            w-full min-w-0 overflow-x-auto
          ">

            <table className="
              w-full min-w-[1100px]
              border-collapse text-sm
            ">

              {/* Table Header */}

              <thead className="
                bg-gray-50 dark:bg-slate-800
                border-b border-gray-200
                dark:border-white/15
              ">

                <tr>

                  <th className="
                    p-4 text-left
                    min-w-[250px] text-xs
                  ">
                    PROJECT, TASK & DESCRIPTION
                  </th>

                  <th className="
                    p-3 text-left
                    min-w-[130px] text-xs
                  ">
                    TASK STATUS
                  </th>

                  <th className="
                    p-3 text-left
                    min-w-[120px] text-xs
                  ">
                    MODE & BILLABLE
                  </th>

                  {dates.map((day, index) => (

                    <th
                      key={index}
                      className={`
                        p-3 text-center
                        min-w-[70px]

                        ${index >= 5
                          ? "bg-green-50 dark:bg-slate-700"
                          : ""}
                      `}
                    >

                      <button
                        type="button"
                        onClick={() => {
                          onDayChange(index);
                          setSheetView("selectedDay");
                        }}
                        className="
                          flex flex-col items-center
                          gap-1 w-full
                          cursor-pointer
                          hover:text-secondary
                        "
                      >

                        <span className="
                          text-xs uppercase font-semibold
                        ">

                          {day.toLocaleDateString("en-US", {
                            weekday: "short",
                          })}

                        </span>

                        <span className="
                          text-[10px]
                          font-normal text-gray-500
                        ">

                          {day.toLocaleDateString("en-US", {
                            month: "short",
                            day: "2-digit",
                          })}

                        </span>

                      </button>

                    </th>

                  ))}

                  <th className="p-3 text-xs">
                    TOTAL
                  </th>

                </tr>

              </thead>


              {/* Table Body */}

              <tbody>

                {rows.map((row, index) => {

                  const project = projects.find(
                    (item) => item.id === row.projectId
                  );

                  const task = project?.tasks.find(
                    (item) => item.id === row.taskId
                  );

                  return (

                    <tr
                      key={row.id}
                      className={`
                        border-b border-gray-200
                        dark:border-white/10

                        ${index % 2 === 0
                          ? "bg-white dark:bg-slate-900"
                          : "bg-gray-50/50 dark:bg-slate-800/30"}
                      `}
                    >

                      {/* Project and Task */}

                      <td className="p-4 align-top">

                        <div className="flex flex-col gap-2">

                          <span className="
                            text-xs text-secondary font-mono
                          ">
                            {project?.id}
                          </span>

                          <h3 className="text-sm font-semibold">
                            {project?.name}
                          </h3>

                          <span className="text-xs text-gray-500">
                            {task?.id} · {task?.name}
                          </span>

                          <input
                            type="text"
                            value={row.description}
                            placeholder="Add task description"
                            className={inputClass}
                            onChange={(e) =>
                              onUpdateRow(row.id, {
                                description: e.target.value,
                              })
                            }
                          />

                        </div>

                      </td>


                      {/* Status */}

                      <td className="p-3 align-top">

                        <select
                          value={row.status}
                          onChange={(e) =>
                            onUpdateRow(row.id, {
                              status: e.target.value as
                                TimesheetRow["status"],
                            })
                          }
                          className={`
                            w-full border rounded-md
                            px-2 py-2 text-xs
                            ${statusStyles[row.status] ?? ""}
                          `}
                        >

                          <option value="In Progress">
                            In Progress
                          </option>

                          <option value="In Review">
                            In Review
                          </option>

                          <option value="Blocked">
                            Blocked
                          </option>

                          <option value="Completed">
                            Completed
                          </option>

                        </select>

                      </td>


                      {/* Mode and Billable */}

                      <td className="p-3 align-top">

                        <div className="flex flex-col gap-3">

                          <select
                            value={row.mode}
                            className={inputClass}
                            onChange={(e) =>
                              onUpdateRow(row.id, {
                                mode: e.target.value as
                                  TimesheetRow["mode"],
                              })
                            }
                          >

                            <option value="Remote">
                              Remote
                            </option>

                            <option value="On-Site">
                              On-Site
                            </option>

                            <option value="Client Site">
                              Client Site
                            </option>

                          </select>

                          <div className="
                            flex items-center
                            justify-center gap-2
                          ">

                            <button
                              type="button"
                              role="switch"
                              aria-checked={row.billable}
                              aria-label="Billable hours"
                              onClick={() =>
                                onUpdateRow(row.id, {
                                  billable: !row.billable,
                                })
                              }
                              className={`
                                relative w-9 h-5
                                rounded-full
                                cursor-pointer
                                transition-colors

                                ${row.billable
                                  ? "bg-green-700"
                                  : "bg-gray-300"}
                              `}
                            >

                              <span className={`
                                absolute top-0.5 left-0.5
                                size-4 rounded-full
                                bg-white
                                transition-transform

                                ${row.billable
                                  ? "translate-x-4"
                                  : "translate-x-0"}
                              `}/>

                            </button>

                            <span className="text-xs">
                              {row.billable ? "Bill" : "Int"}
                            </span>

                          </div>

                        </div>

                      </td>


                      {/* Monday to Sunday */}

                      {dates.map((day, dayIndex) => (

                        <td
                          key={dayIndex}
                          className={`
                            p-2 pt-3
                            align-top text-center

                            ${dayIndex >= 5
                              ? "bg-green-50/50 dark:bg-slate-800"
                              : ""}
                          `}
                        >

                          <input
                            type="number"
                            min={0}
                            max={24}
                            step={0.5}
                            value={row.hours[dayIndex] || ""}
                            placeholder="0.0"
                            aria-label={
                              `${project?.name} ${day.toDateString()} hours`
                            }
                            onChange={(e) =>
                              handleHoursChange(
                                row,
                                dayIndex,
                                e.target.value
                              )
                            }
                            className={hourInputClass}
                          />

                        </td>

                      ))}


                      {/* Weekly Row Total */}

                      <td className="
                        p-4 align-top text-center
                        font-semibold font-mono
                        text-xs whitespace-nowrap
                      ">

                        {getRowTotal(row).toFixed(1)}h

                      </td>

                    </tr>

                  );

                })}

                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={11}
                      className="p-8 text-center text-gray-500"
                    >
                      No task assignments for this week.
                    </td>
                  </tr>
                )}

              </tbody>


              {/* Daily Capacity Total */}

              <tfoot className="
                bg-green-50 dark:bg-slate-800
                border-t border-gray-200
                dark:border-white/15
              ">

                <tr>

                  <td colSpan={3} className="p-4">

                    <span className="text-sm font-semibold">
                      Daily Capacity Total
                    </span>

                    <span className="ml-2 text-xs text-gray-500">
                      (Target: 8h/day)
                    </span>

                  </td>

                  {dates.map((_, index) => {

                    const total = getDailyTotal(
                      rows,
                      index
                    );

                    return (

                      <td
                        key={index}
                        className={`
                          p-3 text-center
                          text-xs font-semibold font-mono

                          ${total > 8
                            ? "text-red-600"
                            : "text-secondary"}
                        `}
                      >

                        {total.toFixed(1)}h

                      </td>

                    );

                  })}

                  <td className="p-3 text-center">

                    <span className="
                      bg-green-100 text-green-700
                      rounded-md px-2 py-1
                      text-xs font-semibold
                    ">

                      {weeklyTotal.toFixed(1)}h

                    </span>

                  </td>

                </tr>

              </tfoot>

            </table>

          </div>

        </div>

      )}

    </div>

  );

}