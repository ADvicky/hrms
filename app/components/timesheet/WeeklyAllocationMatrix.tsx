
"use client";

import { Plus, Trash2 } from "lucide-react";

import type {
  Project,
  TimesheetRow,
  TaskStatus,
  WorkMode,
} from "@/app/type/timesheetTypes";

import {
  getWeekDays,
  formatDate,
  getRowTotal,
  getDailyTotal,
  getWeeklyTotal,
} from "@/app/utils/timesheetUtils";
import { getDisplayCode } from "@/app/utils/projectUtils";


interface WeeklyAllocationMatrixProps {
  rows: TimesheetRow[];
  projects: Project[];
  selectedWeek: Date;
  readOnly?: boolean;
  onUpdateRow: (
    id: string,
    changes: Partial<TimesheetRow>
  ) => void;
  onDeleteRow: (id: string) => void;
  onAddRow: () => void;
  onSelectDay: (dayIndex: number) => void;
}


const statuses: TaskStatus[] = [
  "In Progress",
  "In Review",
  "Blocked",
  "Completed",
];


const statusStyles: Record<TaskStatus, string> = {
  "In Progress":
    "bg-emerald-50 text-emerald-700 border-emerald-200",

  "In Review":
    "bg-amber-50 text-amber-700 border-amber-200",

  "Blocked":
    "bg-red-50 text-red-700 border-red-200",

  "Completed":
    "bg-emerald-700 text-white border-emerald-700",
};


const inputClass = `
  w-full min-w-0
  border border-gray-200
  dark:border-white/15
  rounded-md px-2 py-2
  text-xs outline-none
  bg-white dark:bg-slate-900
  focus:border-secondary
`;


export default function WeeklyAllocationMatrix({
  rows,
  projects,
  selectedWeek,
  readOnly = false,
  onUpdateRow,
  onDeleteRow,
  onAddRow,
  onSelectDay,
}: WeeklyAllocationMatrixProps) {

  const weekDays = getWeekDays(selectedWeek);

  const weeklyTotal = getWeeklyTotal(rows);


 

  const activeProjects = projects
    .filter((project) =>
      rows.some((row) => row.projectId === project.id)
    )
    .map((project) => {

      const hours = rows
        .filter((row) => row.projectId === project.id)
        .reduce(
          (total, row) => total + getRowTotal(row),
          0
        );

      return {
        ...project,
        hours,
        percentage:
          weeklyTotal > 0
            ? (hours / weeklyTotal) * 100
            : 0,
      };
    });


  return (

    <div className="
      w-full min-w-0
      bg-white dark:bg-slate-900
      rounded-b-2xl
      border border-gray-200
      dark:border-white/15
      overflow-hidden
    ">

      {/* Active Projects Summary */}

      <div className="
        flex flex-col gap-3
        p-4
        bg-emerald-50/40
        dark:bg-slate-800/50
        border-b border-gray-200
        dark:border-white/15
      ">

        <h3 className="text-sm font-semibold">
          Active Projects This Week
          ({activeProjects.length})
        </h3>

        <div className="flex flex-wrap gap-x-4 gap-y-2">

          {activeProjects.map((project) => (

            <div
              key={project.id}
              className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs"
            >

              <span
                className="size-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: project.color }}
              />

              {getDisplayCode(project.code) && <span className="text-secondary font-mono">{getDisplayCode(project.code)}</span>}

              <span className="min-w-0 wrap-anywhere">{project.name}:</span>

              <span className="font-semibold">
                {project.hours.toFixed(1)}h
              </span>

              <span className="text-gray-500">
                ({project.percentage.toFixed(0)}%)
              </span>

            </div>

          ))}

        </div>


        {/* Project Allocation Progress Bar */}

        <div className="
          flex w-full h-2
          rounded-full overflow-hidden
          bg-gray-200 dark:bg-slate-700
        ">

          {activeProjects.map((project) => (

            <div
              key={project.id}
              className="h-full transition-all duration-300"
              style={{
                width: `${project.percentage}%`,
                backgroundColor: project.color,
              }}
              title={`${project.name}: ${project.hours}h`}
            />

          ))}

        </div>

      </div>


      {/* Scrollable Table Container */}

      <div role="region" aria-label="Weekly Allocation Matrix table" tabIndex={0} className="relative w-full min-w-0 overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary">

        <table className="
          w-full min-w-[1150px]
          border-collapse text-left
        ">

          {/* Table Header */}

          <thead className="
            bg-gray-50 dark:bg-slate-800
            border-b border-gray-200
            dark:border-white/15
          ">

            <tr className="text-xs text-gray-600 dark:text-gray-300">

              <th className="p-4 min-w-[270px]">
                PROJECT, TASK & DESCRIPTION
              </th>

              <th className="p-3 min-w-[130px]">
                TASK STATUS
              </th>

              <th className="p-3 min-w-[120px]">
                MODE & BILLABLE
              </th>

              {weekDays.map((date, index) => (

                <th
                  key={index}
                  className={`
                    p-2 text-center min-w-[65px]
                    ${
                      index >= 5
                        ? "bg-emerald-50/60 dark:bg-slate-700/40"
                        : ""
                    }
                  `}
                >

                  <button
                    type="button"
                    onClick={() => onSelectDay(index)}
                    className="
                      flex flex-col items-center
                      gap-1 w-full cursor-pointer
                      hover:text-secondary
                    "
                  >

                    <span className="font-semibold uppercase">
                      {date.toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </span>

                    <span className="text-[10px] font-mono">
                      {formatDate(date)}
                    </span>

                  </button>

                </th>

              ))}

              <th className="p-3 text-center">
                TOTAL
              </th>

              <th className="p-2">
                <span className="sr-only">Actions</span>
              </th>

            </tr>

          </thead>


          {/* Table Body */}

          <tbody>

            {rows.map((row) => {

              const project = projects.find(
                (item) => item.id === row.projectId
              );

              const rowTotal = getRowTotal(row);

              return (

                <tr
                  key={row.id}
                  className="
                    border-b border-gray-200
                    dark:border-white/10
                    even:bg-gray-50/50
                    dark:even:bg-slate-800/30
                  "
                >

                  {/* Project and Task Details */}

                  <td className="p-4 align-top">

                    <div className="flex flex-col gap-2">

                      <select
                        disabled={readOnly}
                        className={`${inputClass} font-medium`}
                        value={row.projectId}
                        onChange={(e) => {

                          const newProject = projects.find(
                            (item) => item.id === e.target.value
                          );

                          if (!newProject) return;

                          onUpdateRow(row.id, {
                            projectId: newProject.id,
                            billable: newProject.billable ?? row.billable,
                            taskId:
                              newProject.tasks[0]?.id ?? "",
                          });

                        }}
                      >

                        {!project && <option value={row.projectId} disabled>Unavailable project</option>}
                        {projects.map((item) => (

                          <option
                            key={item.id}
                            value={item.id}
                          >
                            {item.name}{item.client ? ` · ${item.client}` : ""}
                          </option>

                        ))}

                      </select>


                      <div className="
                        text-[11px] text-gray-500
                        dark:text-gray-400
                        leading-relaxed
                      ">

                        {project?.client}

                        {" · Lead: "}

                        {project?.lead}

                        <p className="text-secondary font-mono">
                        {project?.remainingHours == null ? "Hours left unavailable" : `${project.remainingHours}h left`}
                        </p>

                      </div>


                      {/* Task Dropdown */}

                      <select
                        disabled={readOnly}
                        value={row.taskId}
                        className={inputClass}
                        onChange={(e) =>
                          onUpdateRow(row.id, {
                            taskId: e.target.value,
                          })
                        }
                      >

                        {project?.tasks.map((task) => (

                          <option
                            key={task.id}
                            value={task.id}
                          >
                            {task.name}
                          </option>

                        ))}

                      </select>


                      {/* Description */}

                      <input
                        disabled={readOnly}
                        type="text"
                        value={row.description}
                        placeholder="Add task description..."
                        className={inputClass}
                        onChange={(e) =>
                          onUpdateRow(row.id, {
                            description: e.target.value,
                          })
                        }
                      />

                    </div>

                  </td>


                  {/* Task Status */}

                  <td className="p-3 align-top">

                    <div className="flex flex-col gap-2">

                      <select
                        disabled={readOnly}
                        value={row.status}
                        className={`
                          w-full rounded-md border
                          px-2 py-2 text-xs
                          font-medium cursor-pointer
                          outline-none
                          ${statusStyles[row.status]}
                        `}
                        onChange={(e) =>
                          onUpdateRow(row.id, {
                            status: e.target.value as TaskStatus,
                          })
                        }
                      >

                        {statuses.map((status) => (

                          <option
                            key={status}
                            value={status}
                            className="bg-white text-gray-800"
                          >
                            {status}
                          </option>

                        ))}

                      </select>

                      <p className="text-xs">
                        <span className="text-gray-500">
                          Proj:
                        </span>{" "}
                        {project?.status}
                      </p>

                    </div>

                  </td>


                  {/* Work Mode and Billable Toggle */}

                  <td className="p-3 align-top">

                    <div className="flex flex-col gap-3">

                      <select
                        disabled={readOnly}
                        value={row.mode}
                        className={inputClass}
                        onChange={(e) =>
                          onUpdateRow(row.id, {
                            mode: e.target.value as WorkMode,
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
                        flex items-center justify-center gap-2
                      ">

                        <button
                          disabled={readOnly}
                          type="button"
                          role="switch"
                          aria-label="Billable hours"
                          aria-checked={row.billable}
                          onClick={() =>
                            onUpdateRow(row.id, {
                              billable: !row.billable,
                            })
                          }
                          className={`
                            relative w-9 h-5
                            rounded-full cursor-pointer
                            transition-colors
                            ${
                              row.billable
                                ? "bg-secondary"
                                : "bg-gray-300 dark:bg-slate-600"
                            }
                          `}
                        >

                          <span className={`
                            absolute top-0.5 left-0.5
                            size-4 rounded-full
                            bg-white shadow-sm
                            transition-transform
                            ${
                              row.billable
                                ? "translate-x-4"
                                : "translate-x-0"
                            }
                          `} />

                        </button>

                        <span className="text-xs">
                          {row.billable ? "Bill" : "Int"}
                        </span>

                      </div>

                    </div>

                  </td>


                  {/* Seven Daily Hour Inputs */}

                  {row.hours.map((hours, dayIndex) => (

                    <td
                      key={dayIndex}
                      className={`
                        p-2 align-top
                        ${
                          dayIndex >= 5
                            ? "bg-emerald-50/50 dark:bg-slate-800/50"
                            : ""
                        }
                      `}
                    >

                      <input
                        disabled={readOnly}
                        type="number"
                        min={0}
                        max={24}
                        step={0.5}
                        value={hours === 0 ? "" : hours}
                        placeholder="0.0"
                        aria-label={
                          `${project?.name} ${formatDate(
                            weekDays[dayIndex]
                          )} hours`
                        }
                        onChange={(e) => {

                          const value = Number(e.target.value);

                          const newHours = [...row.hours];

                          newHours[dayIndex] = Math.min(
                            24,
                            Math.max(0, value || 0)
                          );

                          onUpdateRow(row.id, {
                            hours: newHours,
                          });

                        }}
                        className="
                          w-full min-w-[45px]
                          border border-gray-300
                          dark:border-white/15
                          rounded-md py-2
                          text-center text-xs font-mono
                          bg-white dark:bg-slate-900
                          outline-none
                          focus:border-secondary
                          [appearance:textfield]
                          [&::-webkit-inner-spin-button]:appearance-none
                          [&::-webkit-outer-spin-button]:appearance-none
                        "
                      />

                    </td>

                  ))}


                  {/* Row Total */}

                  <td className="
                    p-3 align-top text-center
                    font-mono font-semibold text-xs
                  ">
                    {rowTotal.toFixed(1)}h
                  </td>


                  {/* Delete Row */}

                  <td className="p-2 align-top">

                    <button
                      disabled={readOnly}
                      type="button"
                      aria-label="Delete assignment"
                      onClick={() => onDeleteRow(row.id)}
                      className="
                        p-2 rounded-md cursor-pointer
                        text-gray-500 hover:text-red-600
                        hover:bg-red-50
                        dark:hover:bg-red-950/30
                      "
                    >
                      <Trash2 size={15} />
                    </button>

                  </td>

                </tr>

              );

            })}


            {/* Empty State */}

            {rows.length === 0 && (

              <tr>

                <td
                  colSpan={12}
                  className="
                    p-10 text-center
                    text-sm text-gray-500
                  "
                >
                  No project assignments for this week.
                  Add a project assignment below.
                </td>

              </tr>

            )}

          </tbody>


          {/* Daily Capacity Total */}

          <tfoot className="
            bg-emerald-50/60 dark:bg-slate-800
            border-t border-gray-200
            dark:border-white/15
          ">

            <tr>

              <td colSpan={3} className="p-4 text-sm">

                <span className="font-semibold">
                  Daily Capacity Total
                </span>

                <span className="ml-2 text-xs text-gray-500">
                  (Target: 8.0h/day)
                </span>

              </td>

              {weekDays.map((_, index) => {

                const dailyTotal = getDailyTotal(rows, index);

                return (

                  <td
                    key={index}
                    className={`
                      p-2 text-center
                      text-xs font-mono font-medium
                      ${
                        dailyTotal > 8
                          ? "text-red-600"
                          : "text-secondary"
                      }
                    `}
                  >
                    {dailyTotal.toFixed(1)}h
                  </td>

                );

              })}

              <td className="p-3 text-center">

                <span className="
                  bg-emerald-100 text-emerald-700
                  dark:bg-emerald-900 dark:text-emerald-300
                  rounded-md px-2 py-1
                  text-xs font-mono font-semibold
                ">
                  {weeklyTotal.toFixed(1)}h
                </span>

              </td>

              <td />

            </tr>

          </tfoot>

        </table>

      </div>


      {/* Add Project Assignment Button */}

      <div className="p-4">

        <button
          disabled={readOnly || projects.length === 0}
          type="button"
          onClick={onAddRow}
          className="
            flex items-center justify-center
            w-full gap-2 py-3
            border border-dashed border-secondary
            rounded-lg text-sm text-secondary
            hover:bg-secondary/10
            cursor-pointer transition-colors
          "
        >

          <Plus size={17} />

          Add Project Assignment Row

        </button>

      </div>

    </div>

  );

}
