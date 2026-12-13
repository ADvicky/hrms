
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



// "use client";

// import { useState } from "react";

// import {
//   ChevronLeft,
//   ChevronRight,
//   CalendarDays,
//   CalendarRange,
//   Clock,
// } from "lucide-react";

// import type { TimesheetRow } from "@/app/type/timesheetTypes";

// import { projects } from "@/app/data/timesheetData";

// import {
//   getWeekDays,
//   getDailyTotal,
//   getRowTotal,
//   getWeeklyTotal,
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

// const statusStyles: Record<string, string> = {
//   "In Progress":
//     "bg-green-50 text-green-700 border-green-200",

//   "In Review":
//     "bg-amber-50 text-amber-700 border-amber-200",

//   Blocked:
//     "bg-red-50 text-red-700 border-red-200",

//   Completed:
//     "bg-green-700 text-white border-green-700",
// };

// const inputClass = `
//   w-full min-w-0
//   border border-gray-200
//   dark:border-white/15
//   rounded-md px-2 py-2
//   text-xs
//   bg-white dark:bg-slate-800
//   outline-none
//   focus:border-secondary
// `;

// const hourInputClass = `
//   w-14
//   border border-gray-300
//   dark:border-white/15
//   rounded-md py-2
//   text-center text-sm
//   bg-transparent
//   outline-none
//   focus:border-secondary
//   [appearance:textfield]
//   [&::-webkit-inner-spin-button]:appearance-none
//   [&::-webkit-outer-spin-button]:appearance-none
// `;

// export default function DailyTaskSheet({
//   rows,
//   selectedWeek,
//   selectedDay,
//   onDayChange,
//   onUpdateRow,
// }: DailyTaskSheetProps) {

//   // Manage the two views
//   const [sheetView, setSheetView] = useState<
//     "selectedDay" | "fullWeek"
//   >("selectedDay");

//   const dates = getWeekDays(selectedWeek);

//   const date = dates[selectedDay];

//   const dailyTotal = getDailyTotal(
//     rows,
//     selectedDay
//   );

//   const weeklyTotal = getWeeklyTotal(rows);

//   // Reusable function for updating hours
//   function handleHoursChange(
//     row: TimesheetRow,
//     dayIndex: number,
//     value: string
//   ) {

//     const hours = [...row.hours];

//     hours[dayIndex] = Math.min(
//       24,
//       Math.max(0, Number(value) || 0)
//     );

//     onUpdateRow(row.id, { hours });
//   }

//   const toggleClass = `
//     flex items-center justify-center
//     gap-2 px-3 py-2
//     text-sm font-medium
//     rounded-md whitespace-nowrap
//     cursor-pointer
//     transition-colors duration-200
//   `;

//   return (

//     <div className="
//       w-full min-w-0
//       bg-white dark:bg-slate-900
//       rounded-b-xl
//       flex flex-col
//       overflow-hidden
//     ">

//       {/* Header and View Toggle */}

//       <div className="
//         flex flex-col
//         lg:flex-row
//         items-start lg:items-center
//         justify-between
//         gap-4 p-4
//         border-b border-gray-200
//         dark:border-white/15
//       ">

//         <div className="flex flex-col gap-1">

//           <h2 className="text-lg font-semibold">
//             Daily Task Sheet
//           </h2>

//           <p className="text-sm text-gray-500">
//             Manage daily tasks and weekly time allocations.
//           </p>

//         </div>

//         <div className="
//           flex items-center gap-1 p-1
//           bg-gray-100 dark:bg-slate-800
//           rounded-lg
//           w-fit max-w-full
//           overflow-x-auto
//         ">

//           <button
//             type="button"
//             aria-pressed={sheetView === "selectedDay"}
//             onClick={() => setSheetView("selectedDay")}
//             className={`
//               ${toggleClass}

//               ${sheetView === "selectedDay"
//                 ? "bg-white dark:bg-slate-700 text-secondary shadow-sm"
//                 : "text-gray-500 dark:text-gray-300"}
//             `}
//           >

//             <CalendarDays size={16} />

//             Selected Day

//           </button>

//           <button
//             type="button"
//             aria-pressed={sheetView === "fullWeek"}
//             onClick={() => setSheetView("fullWeek")}
//             className={`
//               ${toggleClass}

//               ${sheetView === "fullWeek"
//                 ? "bg-white dark:bg-slate-700 text-secondary shadow-sm"
//                 : "text-gray-500 dark:text-gray-300"}
//             `}
//           >

//             <CalendarRange size={16} />

//             Full Week Sheet

//           </button>

//         </div>

//       </div>


//       {/* Selected Day View */}

//       {sheetView === "selectedDay" && (

//         <div className="flex flex-col gap-4 p-4">

//           {/* Day Navigation */}

//           <div className="
//             flex items-center justify-between
//             gap-3 p-3
//             bg-gray-50 dark:bg-slate-800
//             rounded-lg
//           ">

//             <button
//               type="button"
//               aria-label="Previous day"
//               disabled={selectedDay === 0}
//               onClick={() =>
//                 onDayChange(selectedDay - 1)
//               }
//               className="
//                 p-2 border rounded-md
//                 border-gray-200
//                 dark:border-white/15
//                 hover:bg-secondary/10
//                 cursor-pointer
//                 disabled:opacity-30
//                 disabled:cursor-not-allowed
//               "
//             >

//               <ChevronLeft size={18} />

//             </button>

//             <div className="
//               flex items-center gap-2
//               text-center
//             ">

//               <CalendarDays
//                 size={18}
//                 className="text-secondary shrink-0"
//               />

//               <h2 className="font-semibold text-sm">

//                 {date.toLocaleDateString("en-US", {
//                   weekday: "long",
//                   month: "long",
//                   day: "numeric",
//                   year: "numeric",
//                 })}

//               </h2>

//             </div>

//             <button
//               type="button"
//               aria-label="Next day"
//               disabled={selectedDay === 6}
//               onClick={() =>
//                 onDayChange(selectedDay + 1)
//               }
//               className="
//                 p-2 border rounded-md
//                 border-gray-200
//                 dark:border-white/15
//                 hover:bg-secondary/10
//                 cursor-pointer
//                 disabled:opacity-30
//                 disabled:cursor-not-allowed
//               "
//             >

//               <ChevronRight size={18} />

//             </button>

//           </div>


//           {/* Selected Day Task Cards */}

//           {rows.map((row) => {

//             const project = projects.find(
//               (item) => item.id === row.projectId
//             );

//             const task = project?.tasks.find(
//               (item) => item.id === row.taskId
//             );

//             return (

//               <div
//                 key={row.id}
//                 className="
//                   flex flex-col
//                   md:flex-row
//                   md:items-center
//                   justify-between
//                   gap-4 p-4
//                   border border-gray-200
//                   dark:border-white/15
//                   rounded-lg
//                 "
//               >

//                 <div className="
//                   flex flex-col gap-2
//                   flex-1 min-w-0
//                 ">

//                   <span className="
//                     text-xs text-secondary font-mono
//                   ">
//                     {project?.id}
//                   </span>

//                   <h3 className="font-semibold text-sm">
//                     {project?.name}
//                   </h3>

//                   <p className="text-xs text-gray-500">
//                     {task?.name}
//                   </p>

//                   <input
//                     type="text"
//                     value={row.description}
//                     placeholder="Add task description"
//                     className={inputClass}
//                     onChange={(e) =>
//                       onUpdateRow(row.id, {
//                         description: e.target.value,
//                       })
//                     }
//                   />

//                 </div>

//                 {/* Task Status */}

//                 <select
//                   value={row.status}
//                   onChange={(e) =>
//                     onUpdateRow(row.id, {
//                       status: e.target.value as
//                         TimesheetRow["status"],
//                     })
//                   }
//                   className={`
//                     border rounded-md
//                     px-3 py-2 text-xs
//                     ${statusStyles[row.status] ?? ""}
//                   `}
//                 >

//                   <option value="In Progress">
//                     In Progress
//                   </option>

//                   <option value="In Review">
//                     In Review
//                   </option>

//                   <option value="Blocked">
//                     Blocked
//                   </option>

//                   <option value="Completed">
//                     Completed
//                   </option>

//                 </select>

//                 {/* Daily Hours */}

//                 <div className="
//                   flex items-center gap-2
//                   shrink-0
//                 ">

//                   <Clock
//                     size={16}
//                     className="text-gray-500"
//                   />

//                   <input
//                     type="number"
//                     min={0}
//                     max={24}
//                     step={0.5}
//                     value={row.hours[selectedDay] || ""}
//                     placeholder="0.0"
//                     aria-label={`${project?.name} hours`}
//                     onChange={(e) =>
//                       handleHoursChange(
//                         row,
//                         selectedDay,
//                         e.target.value
//                       )
//                     }
//                     className={hourInputClass}
//                   />

//                   <span className="text-sm">
//                     hrs
//                   </span>

//                 </div>

//               </div>

//             );

//           })}

//           {rows.length === 0 && (
//             <p className="p-6 text-center text-gray-500">
//               No task assignments for this week.
//             </p>
//           )}


//           {/* Daily Total */}

//           <div className="
//             flex items-center justify-between
//             p-4 rounded-lg
//             bg-emerald-50 dark:bg-slate-800
//           ">

//             <div className="flex flex-col gap-1">

//               <span className="font-semibold">
//                 Daily Total
//               </span>

//               <span className="text-xs text-gray-500">
//                 Target: 8 hours per day
//               </span>

//             </div>

//             <span className={`
//               font-semibold

//               ${dailyTotal > 8
//                 ? "text-red-600"
//                 : "text-secondary"}
//             `}>

//               {dailyTotal.toFixed(1)} / 8.0h

//             </span>

//           </div>

//         </div>

//       )}


//       {/* Full Week Sheet View */}

//       {sheetView === "fullWeek" && (

//         <div className="w-full min-w-0">

//           {/* Week Range */}

//           <div className="
//             flex items-center gap-2 p-4
//             border-b border-gray-200
//             dark:border-white/15
//           ">

//             <CalendarRange
//               size={18}
//               className="text-secondary"
//             />

//             <span className="text-sm font-medium">

//               {dates[0].toLocaleDateString("en-US", {
//                 month: "short",
//                 day: "numeric",
//               })}

//               {" - "}

//               {dates[6].toLocaleDateString("en-US", {
//                 month: "short",
//                 day: "numeric",
//                 year: "numeric",
//               })}

//             </span>

//           </div>


//           {/* Full Week Table */}

//           <div className="
//             w-full min-w-0 overflow-x-auto
//           ">

//             <table className="
//               w-full min-w-[1100px]
//               border-collapse text-sm
//             ">

//               {/* Table Header */}

//               <thead className="
//                 bg-gray-50 dark:bg-slate-800
//                 border-b border-gray-200
//                 dark:border-white/15
//               ">

//                 <tr>

//                   <th className="
//                     p-4 text-left
//                     min-w-[250px] text-xs
//                   ">
//                     PROJECT, TASK & DESCRIPTION
//                   </th>

//                   <th className="
//                     p-3 text-left
//                     min-w-[130px] text-xs
//                   ">
//                     TASK STATUS
//                   </th>

//                   <th className="
//                     p-3 text-left
//                     min-w-[120px] text-xs
//                   ">
//                     MODE & BILLABLE
//                   </th>

//                   {dates.map((day, index) => (

//                     <th
//                       key={index}
//                       className={`
//                         p-3 text-center
//                         min-w-[70px]

//                         ${index >= 5
//                           ? "bg-green-50 dark:bg-slate-700"
//                           : ""}
//                       `}
//                     >

//                       <button
//                         type="button"
//                         onClick={() => {
//                           onDayChange(index);
//                           setSheetView("selectedDay");
//                         }}
//                         className="
//                           flex flex-col items-center
//                           gap-1 w-full
//                           cursor-pointer
//                           hover:text-secondary
//                         "
//                       >

//                         <span className="
//                           text-xs uppercase font-semibold
//                         ">

//                           {day.toLocaleDateString("en-US", {
//                             weekday: "short",
//                           })}

//                         </span>

//                         <span className="
//                           text-[10px]
//                           font-normal text-gray-500
//                         ">

//                           {day.toLocaleDateString("en-US", {
//                             month: "short",
//                             day: "2-digit",
//                           })}

//                         </span>

//                       </button>

//                     </th>

//                   ))}

//                   <th className="p-3 text-xs">
//                     TOTAL
//                   </th>

//                 </tr>

//               </thead>


//               {/* Table Body */}

//               <tbody>

//                 {rows.map((row, index) => {

//                   const project = projects.find(
//                     (item) => item.id === row.projectId
//                   );

//                   const task = project?.tasks.find(
//                     (item) => item.id === row.taskId
//                   );

//                   return (

//                     <tr
//                       key={row.id}
//                       className={`
//                         border-b border-gray-200
//                         dark:border-white/10

//                         ${index % 2 === 0
//                           ? "bg-white dark:bg-slate-900"
//                           : "bg-gray-50/50 dark:bg-slate-800/30"}
//                       `}
//                     >

//                       {/* Project and Task */}

//                       <td className="p-4 align-top">

//                         <div className="flex flex-col gap-2">

//                           <span className="
//                             text-xs text-secondary font-mono
//                           ">
//                             {project?.id}
//                           </span>

//                           <h3 className="text-sm font-semibold">
//                             {project?.name}
//                           </h3>

//                           <span className="text-xs text-gray-500">
//                             {task?.id} · {task?.name}
//                           </span>

//                           <input
//                             type="text"
//                             value={row.description}
//                             placeholder="Add task description"
//                             className={inputClass}
//                             onChange={(e) =>
//                               onUpdateRow(row.id, {
//                                 description: e.target.value,
//                               })
//                             }
//                           />

//                         </div>

//                       </td>


//                       {/* Status */}

//                       <td className="p-3 align-top">

//                         <select
//                           value={row.status}
//                           onChange={(e) =>
//                             onUpdateRow(row.id, {
//                               status: e.target.value as
//                                 TimesheetRow["status"],
//                             })
//                           }
//                           className={`
//                             w-full border rounded-md
//                             px-2 py-2 text-xs
//                             ${statusStyles[row.status] ?? ""}
//                           `}
//                         >

//                           <option value="In Progress">
//                             In Progress
//                           </option>

//                           <option value="In Review">
//                             In Review
//                           </option>

//                           <option value="Blocked">
//                             Blocked
//                           </option>

//                           <option value="Completed">
//                             Completed
//                           </option>

//                         </select>

//                       </td>


//                       {/* Mode and Billable */}

//                       <td className="p-3 align-top">

//                         <div className="flex flex-col gap-3">

//                           <select
//                             value={row.mode}
//                             className={inputClass}
//                             onChange={(e) =>
//                               onUpdateRow(row.id, {
//                                 mode: e.target.value as
//                                   TimesheetRow["mode"],
//                               })
//                             }
//                           >

//                             <option value="Remote">
//                               Remote
//                             </option>

//                             <option value="On-Site">
//                               On-Site
//                             </option>

//                             <option value="Client Site">
//                               Client Site
//                             </option>

//                           </select>

//                           <div className="
//                             flex items-center
//                             justify-center gap-2
//                           ">

//                             <button
//                               type="button"
//                               role="switch"
//                               aria-checked={row.billable}
//                               aria-label="Billable hours"
//                               onClick={() =>
//                                 onUpdateRow(row.id, {
//                                   billable: !row.billable,
//                                 })
//                               }
//                               className={`
//                                 relative w-9 h-5
//                                 rounded-full
//                                 cursor-pointer
//                                 transition-colors

//                                 ${row.billable
//                                   ? "bg-green-700"
//                                   : "bg-gray-300"}
//                               `}
//                             >

//                               <span className={`
//                                 absolute top-0.5 left-0.5
//                                 size-4 rounded-full
//                                 bg-white
//                                 transition-transform

//                                 ${row.billable
//                                   ? "translate-x-4"
//                                   : "translate-x-0"}
//                               `}/>

//                             </button>

//                             <span className="text-xs">
//                               {row.billable ? "Bill" : "Int"}
//                             </span>

//                           </div>

//                         </div>

//                       </td>


//                       {/* Monday to Sunday */}

//                       {dates.map((day, dayIndex) => (

//                         <td
//                           key={dayIndex}
//                           className={`
//                             p-2 pt-3
//                             align-top text-center

//                             ${dayIndex >= 5
//                               ? "bg-green-50/50 dark:bg-slate-800"
//                               : ""}
//                           `}
//                         >

//                           <input
//                             type="number"
//                             min={0}
//                             max={24}
//                             step={0.5}
//                             value={row.hours[dayIndex] || ""}
//                             placeholder="0.0"
//                             aria-label={
//                               `${project?.name} ${day.toDateString()} hours`
//                             }
//                             onChange={(e) =>
//                               handleHoursChange(
//                                 row,
//                                 dayIndex,
//                                 e.target.value
//                               )
//                             }
//                             className={hourInputClass}
//                           />

//                         </td>

//                       ))}


//                       {/* Weekly Row Total */}

//                       <td className="
//                         p-4 align-top text-center
//                         font-semibold font-mono
//                         text-xs whitespace-nowrap
//                       ">

//                         {getRowTotal(row).toFixed(1)}h

//                       </td>

//                     </tr>

//                   );

//                 })}

//                 {rows.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan={11}
//                       className="p-8 text-center text-gray-500"
//                     >
//                       No task assignments for this week.
//                     </td>
//                   </tr>
//                 )}

//               </tbody>


//               {/* Daily Capacity Total */}

//               <tfoot className="
//                 bg-green-50 dark:bg-slate-800
//                 border-t border-gray-200
//                 dark:border-white/15
//               ">

//                 <tr>

//                   <td colSpan={3} className="p-4">

//                     <span className="text-sm font-semibold">
//                       Daily Capacity Total
//                     </span>

//                     <span className="ml-2 text-xs text-gray-500">
//                       (Target: 8h/day)
//                     </span>

//                   </td>

//                   {dates.map((_, index) => {

//                     const total = getDailyTotal(
//                       rows,
//                       index
//                     );

//                     return (

//                       <td
//                         key={index}
//                         className={`
//                           p-3 text-center
//                           text-xs font-semibold font-mono

//                           ${total > 8
//                             ? "text-red-600"
//                             : "text-secondary"}
//                         `}
//                       >

//                         {total.toFixed(1)}h

//                       </td>

//                     );

//                   })}

//                   <td className="p-3 text-center">

//                     <span className="
//                       bg-green-100 text-green-700
//                       rounded-md px-2 py-1
//                       text-xs font-semibold
//                     ">

//                       {weeklyTotal.toFixed(1)}h

//                     </span>

//                   </td>

//                 </tr>

//               </tfoot>

//             </table>

//           </div>

//         </div>

//       )}

//     </div>

//   );

// }


"use client";

import {
  useState,
  Fragment,
  type Dispatch,
  type SetStateAction,
} from "react";

import {
  Plus,
  Trash2,
  Copy,
  Download,
} from "lucide-react";

import type {
  TimesheetRow,
} from "@/app/type/timesheetTypes";

import type {
  DailyTaskEntry,
} from "@/app/type/dailyTaskTypes";

import type { Project } from "@/app/type/timesheetTypes";

import {
  getWeekDays,
  getDateKey,
  getRowTotal,
} from "@/app/utils/timesheetUtils";

import {
  getEntryHours,
  getTaskTotal,
  getProjectCount,
} from "@/app/utils/dailyTaskUtils";
import { getDisplayCode } from "@/app/utils/projectUtils";


interface DailyTaskSheetProps {
  rows: TimesheetRow[];
  projects: Project[];

  entries: DailyTaskEntry[];

  setEntries: Dispatch<
    SetStateAction<DailyTaskEntry[]>
  >;

  selectedWeek: Date;
  selectedDay: number;

  onDayChange: (day: number) => void;
  /** Copies the previous day's saved entries on the server (POST /time-entries/copy-day). */
  onCopyPreviousDay?: (date: string) => void;
  readOnly?: boolean;
}


const statusStyles = {
  "In Progress":
    "bg-green-50 text-green-700 border-green-200",

  "In Review":
    "bg-amber-50 text-amber-700 border-amber-200",

  Blocked:
    "bg-red-50 text-red-700 border-red-200",

  Completed:
    "bg-green-700 text-white border-green-700",
};


const colors = [
  "var(--color-timesheet-project-1)",
  "var(--color-accent)",
  "var(--color-timesheet-task-3)",
  "var(--color-timesheet-task-4)",
  "var(--color-timesheet-task-5)",
  "var(--color-timesheet-task-6)",
];


const inputClass = `
  w-full min-w-0
  border border-gray-200
  dark:border-white/15
  bg-white dark:bg-slate-800
  rounded-md px-2 py-2
  text-xs outline-none
  focus:border-secondary
`;


const buttonClass = `
  flex items-center justify-center
  gap-2 px-3 py-2
  border border-gray-200
  dark:border-white/15
  rounded-md text-sm
  whitespace-nowrap
  cursor-pointer
  hover:bg-secondary/10
  transition-colors
  disabled:opacity-40
  disabled:cursor-not-allowed
`;


export default function DailyTaskSheet({
  rows,
  projects,
  entries,
  setEntries,
  selectedWeek,
  selectedDay,
  onDayChange,
  onCopyPreviousDay,
  readOnly = false,
}: DailyTaskSheetProps) {

  const [sheetView, setSheetView] = useState<
    "selectedDay" | "fullWeek"
  >("selectedDay");


  // Get all seven dates for selected week

  const dates = getWeekDays(selectedWeek);

  const dateKeys = dates.map(getDateKey);

  const selectedDate = dateKeys[selectedDay];


  // Get actual entries for selected week

  const weekEntries = entries.filter((entry) =>
    dateKeys.includes(entry.date)
  );


  // Filter entries based on selected view

  const visibleEntries =
    sheetView === "selectedDay"
      ? weekEntries.filter(
          (entry) => entry.date === selectedDate
        )
      : weekEntries;


  const totalHours = getTaskTotal(visibleEntries);

  const projectCount =
    getProjectCount(visibleEntries);


  // Calculate allocated project hours

  const allocatedHours = rows.reduce(
    (total, row) => total + getRowTotal(row),
    0
  );


  const activeProjects = projects
    .filter((project) =>
      rows.some(
        (row) => row.projectId === project.id
      )
    )
    .map((project, index) => {

      const hours = rows
        .filter(
          (row) => row.projectId === project.id
        )
        .reduce(
          (total, row) =>
            total + getRowTotal(row),
          0
        );

      return {
        ...project,
        hours,

        percentage:
          allocatedHours > 0
            ? hours / allocatedHours * 100
            : 0,

        color: colors[index % colors.length],
      };
    });


  // Update a task entry

  function handleUpdateEntry(
    id: string,
    changes: Partial<DailyTaskEntry>
  ) {
    setEntries((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? { ...entry, ...changes }
          : entry
      )
    );
  }


  // Add a new task

  function handleAddTask(
    date: string = selectedDate
  ) {

    const project =
      activeProjects[0] ?? projects.find(project => project.billable) ?? projects[0];

    if (!project) return;

    const newEntry: DailyTaskEntry = {
      id: crypto.randomUUID(),

      date,

      projectId: project.id,

      taskId: project.tasks[0]?.id ?? "",

      description: "",

      assignedBy: project.lead,

      status: "In Progress",

      mode: "Remote",

      billable: project.billable ?? true,

      login: "",
      logout: "",
    };

    setEntries((previous) => [
      ...previous,
      newEntry,
    ]);
  }


  // Delete a task

  function handleDeleteEntry(id: string) {
    setEntries((previous) =>
      previous.filter(
        (entry) => entry.id !== id
      )
    );
  }


  // Copy yesterday's entries

  function handleCopyYesterday() {

    if (onCopyPreviousDay) {
      onCopyPreviousDay(selectedDate);
      return;
    }

    const yesterday = new Date(
      dates[selectedDay]
    );

    yesterday.setDate(
      yesterday.getDate() - 1
    );

    const yesterdayKey = getDateKey(yesterday);

    setEntries((previous) => {

      const copiedEntries = previous
        .filter(
          (entry) => entry.date === yesterdayKey
        )
        .map((entry): DailyTaskEntry => ({
          ...entry,

          id: crypto.randomUUID(),

          date: selectedDate,

          status: "In Progress",
        }));

      return [...previous, ...copiedEntries];
    });
  }


  // Export CSV

  function handleExportCSV() {

    const headers = [
      "Date",
      "Login",
      "Description",
      "Assigned By",
      "Project",
      "Task",
      "Status",
      "Logout",
      "Hours",
    ];

    const csvRows = visibleEntries.map(
      (entry) => [

        entry.date,
        entry.login,
        entry.description,
        entry.assignedBy,
        entry.projectId,
        entry.taskId,
        entry.status,
        entry.logout,

        getEntryHours(entry).toFixed(1),

      ]
    );

    const csv = [headers, ...csvRows]
      .map((row) =>
        row.map((value) => {

          let text = String(value);

          // Prevent spreadsheet formula injection
          if (/^[=+\-@\t\r]/.test(text)) {
            text = "'" + text;
          }

          return `"${text.replace(/"/g, '""')}"`;

        }).join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      `daily-task-sheet-${selectedDate}.csv`;

    link.click();

    URL.revokeObjectURL(url);
  }


  // Display date

  function formatDate(date: Date) {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "2-digit",
    }).replaceAll(" ", "-");
  }


  const displayDates =
    sheetView === "selectedDay"
      ? [dates[selectedDay]]
      : dates;


  return (

    <div className="
      w-full min-w-0
      bg-white dark:bg-slate-900
      rounded-b-xl
      flex flex-col gap-4
      overflow-hidden
    ">

      {/* SECTION 1: Active Projects Summary */}

      <div className="
        p-4 space-y-3
        bg-green-50/40
        dark:bg-slate-800/50
        border-b border-gray-200
        dark:border-white/15
      ">

        <h3 className="text-sm font-semibold">
          Active Projects This Week
          ({activeProjects.length})
        </h3>

        <div className="
          flex flex-wrap gap-x-5 gap-y-2
        ">

          {activeProjects.map((project) => (

            <div
              key={project.id}
              className="
                flex min-w-0 flex-wrap items-center gap-2 text-xs
              "
            >

              <span
                className="size-2.5 shrink-0 rounded-sm"
                style={{
                  backgroundColor: project.color,
                }}
              />

              {getDisplayCode(project.code) && <span className="text-secondary font-semibold">{getDisplayCode(project.code)}</span>}

              <span className="min-w-0 wrap-anywhere">{project.name}:</span>

              <strong>
                {project.hours.toFixed(1)}h
              </strong>

              <span className="text-gray-500">
                ({project.percentage.toFixed(0)}%)
              </span>

            </div>

          ))}

        </div>

        <div className="
          flex h-2 w-full
          rounded-full overflow-hidden
          bg-gray-200 dark:bg-slate-700
        ">

          {activeProjects.map((project) => (

            <div
              key={project.id}
              className="h-full transition-all"
              style={{
                width: `${project.percentage}%`,
                backgroundColor: project.color,
              }}
            />

          ))}

        </div>

      </div>


      <div className="
        flex flex-col gap-5
        p-3 sm:p-4
        min-w-0
      ">

        {/* SECTION 2: Seven Day Cards */}

        <div className="
          grid grid-cols-2
          sm:grid-cols-4
          xl:grid-cols-7
          gap-3
        ">

          {dates.map((date, index) => {

            const dayEntries = weekEntries.filter(
              (entry) =>
                entry.date === getDateKey(date)
            );

            const hours =
              getTaskTotal(dayEntries);

            const isSelected =
              selectedDay === index &&
              sheetView === "selectedDay";

            return (

              <button
                type="button"
                key={getDateKey(date)}
                aria-pressed={isSelected}
                onClick={() => {

                  onDayChange(index);

                  setSheetView("selectedDay");

                }}
                className={`
                  flex flex-col gap-2
                  text-left p-3
                  rounded-xl border
                  cursor-pointer
                  transition-colors

                  ${isSelected
                    ? "bg-secondary/10 border-secondary"
                    : "border-gray-200 dark:border-white/15"}

                  ${index >= 5 && !isSelected
                    ? "bg-green-50/50 dark:bg-slate-800"
                    : ""}
                `}
              >

                <div className="
                  flex justify-between
                  items-center gap-2
                  text-xs font-medium
                ">

                  <span className={
                    isSelected
                      ? "text-secondary"
                      : ""
                  }>

                    {date.toLocaleDateString(
                      "en-US",
                      { weekday: "short" }
                    ).toUpperCase()}

                  </span>

                  <span className="
                    text-[10px] text-gray-500
                    font-mono
                  ">

                    {date.toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "2-digit",
                      }
                    ).toUpperCase()}

                  </span>

                </div>

                <h3 className="
                  text-xl font-semibold font-mono
                ">
                  {hours.toFixed(1)}h
                </h3>

                <p className="text-xs text-gray-500">

                  {dayEntries.length} tasks

                  {dayEntries.length > 0 && (
                    <>
                      {" · "}
                      {getProjectCount(dayEntries)}
                      {" proj"}
                    </>
                  )}

                </p>

              </button>

            );

          })}

        </div>


        {/* SECTION 3: Toolbar */}

        <div className="
          flex flex-wrap
          items-center justify-between
          gap-3 p-3
          rounded-xl
          border border-gray-200
          dark:border-white/15
          bg-gray-50 dark:bg-slate-800
        ">

          <div className="
            flex flex-wrap items-center gap-3
          ">

            <div>

              <h3 className="text-sm font-semibold">

                {sheetView === "selectedDay"
                  ? dates[selectedDay]
                      .toLocaleDateString(
                        "en-US",
                        {
                          weekday: "short",
                          month: "short",
                          day: "2-digit",
                          year: "numeric",
                        }
                      )
                  : `Full Week Daily Sheet · ${
                      formatDate(dates[0])
                    } – ${
                      formatDate(dates[6])
                    }`}

              </h3>

              <p className="text-xs text-gray-500">

                Total:{" "}

                <span className="
                  text-secondary font-semibold
                ">
                  {totalHours.toFixed(1)} Hrs
                </span>

                {" · "}

                {visibleEntries.length} tasks
                across {projectCount} projects

              </p>

            </div>


            {/* Selected Day / Full Week Toggle */}

            <div className="
              flex gap-1 p-1 rounded-md
              bg-white dark:bg-slate-900
              border border-gray-200
              dark:border-white/15
            ">

              <button
                type="button"
                aria-pressed={
                  sheetView === "selectedDay"
                }
                onClick={() =>
                  setSheetView("selectedDay")
                }
                className={`
                  px-3 py-1.5 rounded-md
                  text-xs font-medium
                  whitespace-nowrap cursor-pointer

                  ${sheetView === "selectedDay"
                    ? "bg-secondary/15 text-secondary"
                    : "text-gray-500"}
                `}
              >
                Selected Day
              </button>

              <button
                type="button"
                aria-pressed={
                  sheetView === "fullWeek"
                }
                onClick={() =>
                  setSheetView("fullWeek")
                }
                className={`
                  px-3 py-1.5 rounded-md
                  text-xs font-medium
                  whitespace-nowrap cursor-pointer

                  ${sheetView === "fullWeek"
                    ? "bg-secondary/15 text-secondary"
                    : "text-gray-500"}
                `}
              >
                Full Week Sheet
              </button>

            </div>

          </div>


          {/* Action Buttons */}

          <div className="
            flex flex-wrap items-center gap-2
          ">

            {sheetView === "selectedDay" && (

              <button
                disabled={readOnly}
                type="button"
                onClick={handleCopyYesterday}
                className={buttonClass}
              >
                <Copy size={15} />
                Copy Yesterday
              </button>

            )}

            <button
              type="button"
              onClick={handleExportCSV}
              className={buttonClass}
            >
              <Download size={15} />
              Export CSV
            </button>

            <button
              disabled={readOnly || projects.length === 0}
              type="button"
              onClick={() => handleAddTask()}
              className="
                flex items-center gap-2
                px-3 py-2 rounded-md
                bg-secondary text-white
                text-sm whitespace-nowrap
                hover:bg-green-800
                cursor-pointer
              "
            >
              <Plus size={16} />
              Add Task Row
            </button>

          </div>

        </div>


        {/* SECTION 4: Shared Task Table */}

        <div role="region" aria-label="Daily Task Sheet table" tabIndex={0} className="
          relative w-full min-w-0 overflow-x-auto
          border border-gray-200
          dark:border-white/15
          rounded-xl
          focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary
        ">

          <table className="
            w-full min-w-[1150px]
            border-collapse text-sm
          ">

            <thead className="
              bg-green-50/60 dark:bg-slate-800
            ">

              <tr className="text-xs uppercase">

                <th className="p-3 text-left">
                  Date
                </th>

                <th className="p-3 text-left">
                  Log In
                </th>

                <th className="
                  p-3 text-left min-w-[230px]
                ">
                  Task Description
                </th>

                <th className="
                  p-3 text-left min-w-[140px]
                ">
                  Task Assigned By
                </th>

                <th className="
                  p-3 text-left min-w-[170px]
                ">
                  Project
                </th>

                <th className="
                  p-3 text-left min-w-[130px]
                ">
                  Task Status
                </th>

                <th className="p-3 text-left">
                  Log Out
                </th>

                <th className="p-3 text-left">
                  Total Hours
                </th>

                <th className="w-8" />

              </tr>

            </thead>


            <tbody>

              {displayDates.map((date) => {

                const dateKey = getDateKey(date);

                const dayEntries =
                  visibleEntries.filter(
                    (entry) =>
                      entry.date === dateKey
                  );

                return (

                  <Fragment key={dateKey}>

                    {/* Empty Day / Weekend */}

                    {dayEntries.length === 0 && (

                      <tr className="
                        bg-green-50/40
                        dark:bg-slate-800/50
                        border-b border-gray-200
                        dark:border-white/15
                      ">

                        <td className="
                          p-3 text-xs font-mono
                        ">
                          {formatDate(date)}
                        </td>

                        <td
                          colSpan={6}
                          className="
                            p-3 text-xs text-gray-500
                          "
                        >
                          {date.getDay() === 0 ||
                           date.getDay() === 6
                            ? "Weekend · Rest Day"
                            : "No tasks logged"}
                        </td>

                        <td className="p-3 text-xs">
                          0.0 Hrs
                        </td>

                        <td className="p-3">

                          <button
                            disabled={readOnly || projects.length === 0}
                            type="button"
                            aria-label="Add task for this date"
                            onClick={() =>
                              handleAddTask(dateKey)
                            }
                            className="
                              text-secondary cursor-pointer
                            "
                          >
                            <Plus size={16} />
                          </button>

                        </td>

                      </tr>

                    )}


                    {dayEntries.map((entry) => {

                      const project = projects.find(
                        (item) =>
                          item.id === entry.projectId
                      );

                      const hours =
                        getEntryHours(entry);

                      return (

                        <tr
                          key={entry.id}
                          className="
                            border-b border-gray-200
                            dark:border-white/15
                            hover:bg-gray-50/50
                            dark:hover:bg-slate-800/30
                          "
                        >

                          {/* Date */}

                          <td className="
                            p-3 align-top
                            whitespace-nowrap
                          ">

                            <p className="
                              text-xs font-mono
                              font-semibold
                            ">
                              {formatDate(date)}
                            </p>

                            <p className="
                              text-[11px] text-gray-500
                            ">
                              {entry.mode}
                            </p>

                          </td>


                          {/* Login Time */}

                          <td className="p-3 align-top">

                            <input
                              disabled={readOnly}
                              type="time"
                              aria-label="Login time"
                              value={entry.login}
                              onChange={(e) =>
                                handleUpdateEntry(
                                  entry.id,
                                  { login: e.target.value }
                                )
                              }
                              className={`
                                ${inputClass}
                                min-w-[105px] font-mono
                              `}
                            />

                          </td>


                          {/* Task Description */}

                          <td className="p-3 align-top">

                            <div className="
                              flex flex-col gap-2
                            ">

                              <textarea
                                disabled={readOnly}
                                rows={3}
                                value={entry.description}
                                placeholder="Enter task description"
                                onChange={(e) =>
                                  handleUpdateEntry(
                                    entry.id,
                                    {
                                      description:
                                        e.target.value,
                                    }
                                  )
                                }
                                className={`
                                  ${inputClass}
                                  resize-y
                                `}
                              />

                              <div className="
                                grid
                                grid-cols-[minmax(0,1fr)_100px]
                                gap-2
                              ">

                                <select
                                  disabled={readOnly}
                                  value={entry.taskId}
                                  className={inputClass}
                                  onChange={(e) =>
                                    handleUpdateEntry(
                                      entry.id,
                                      {
                                        taskId:
                                          e.target.value,
                                      }
                                    )
                                  }
                                >

                                  <option value="">
                                    Select Task
                                  </option>

                                  {project?.tasks.map(
                                    (task) => (

                                      <option
                                        key={task.id}
                                        value={task.id}
                                      >
                                        {task.name}
                                      </option>

                                    )
                                  )}

                                </select>

                                <select
                                  disabled={readOnly}
                                  value={entry.mode}
                                  className={inputClass}
                                  onChange={(e) =>
                                    handleUpdateEntry(
                                      entry.id,
                                      {
                                        mode:
                                          e.target.value as
                                          DailyTaskEntry["mode"],
                                      }
                                    )
                                  }
                                >

                                  <option>Remote</option>

                                  <option>Client Site</option>

                                  <option>On-Site</option>

                                </select>

                              </div>

                            </div>

                          </td>


                          {/* Assigned By */}

                          <td className="p-3 align-top">

                            <select
                              disabled={readOnly}
                              value={entry.assignedBy}
                              className={inputClass}
                              onChange={(e) =>
                                handleUpdateEntry(
                                  entry.id,
                                  {
                                    assignedBy:
                                      e.target.value,
                                  }
                                )
                              }
                            >

                              {(!entry.assignedBy || (project?.assignees ?? []).includes(entry.assignedBy) === false) &&
                                <option value={entry.assignedBy}>{entry.assignedBy || "Select Assigner"}</option>}
                              {project?.assignees?.map(
                                (employee) => (

                                  <option
                                    key={employee}
                                    value={employee}
                                  >
                                    {employee}
                                  </option>

                                )
                              )}

                            </select>

                          </td>


                          {/* Project */}

                          <td className="p-3 align-top">

                            <div className="
                              flex flex-col gap-2
                            ">

                              <select
                                disabled={readOnly}
                                value={entry.projectId}
                                className={inputClass}
                                onChange={(e) => {

                                  const selectedProject =
                                    projects.find(
                                      (item) =>
                                        item.id ===
                                        e.target.value
                                    );

                                  handleUpdateEntry(
                                    entry.id,
                                    {
                                      projectId:
                                        e.target.value,
                                      assignedBy: selectedProject?.lead ?? "",
                                      billable: selectedProject?.billable ?? entry.billable,

                                      taskId:
                                        selectedProject
                                          ?.tasks[0]?.id
                                        ?? "",
                                    }
                                  );

                                }}
                              >

                                {!project && <option value={entry.projectId} disabled>Unavailable project</option>}
                                {projects.map((item) => (

                                  <option
                                    key={item.id}
                                    value={item.id}
                                  >
                                    {item.name}
                                  </option>

                                ))}

                              </select>

                              <button
                                disabled={readOnly}
                                type="button"
                                aria-pressed={entry.billable}
                                onClick={() =>
                                  handleUpdateEntry(
                                    entry.id,
                                    {
                                      billable:
                                        !entry.billable,
                                    }
                                  )
                                }
                                className={`
                                  text-xs text-left
                                  cursor-pointer

                                  ${entry.billable
                                    ? "text-secondary"
                                    : "text-gray-500"}
                                `}
                              >
                                {entry.billable
                                  ? "Billable"
                                  : "Internal"}
                              </button>

                            </div>

                          </td>


                          {/* Task Status */}

                          <td className="p-3 align-top">

                            <select
                              disabled={readOnly}
                              value={entry.status}
                              onChange={(e) =>
                                handleUpdateEntry(
                                  entry.id,
                                  {
                                    status:
                                      e.target.value as
                                      DailyTaskEntry["status"],
                                  }
                                )
                              }
                              className={`
                                w-full border
                                rounded-md px-2 py-2
                                text-xs font-medium
                                outline-none
                                ${statusStyles[entry.status]}
                              `}
                            >

                              {Object.keys(
                                statusStyles
                              ).map((status) => (

                                <option
                                  key={status}
                                  value={status}
                                >
                                  {status}
                                </option>

                              ))}

                            </select>

                          </td>


                          {/* Logout Time */}

                          <td className="p-3 align-top">

                            <input
                              disabled={readOnly}
                              type="time"
                              aria-label="Logout time"
                              value={entry.logout}
                              onChange={(e) =>
                                handleUpdateEntry(
                                  entry.id,
                                  {
                                    logout:
                                      e.target.value,
                                  }
                                )
                              }
                              className={`
                                ${inputClass}
                                min-w-[105px] font-mono
                              `}
                            />

                            {entry.login &&
                             entry.logout &&
                             entry.logout < entry.login && (

                              <p className="
                                text-[10px] text-red-600
                              ">
                                Invalid logout time
                              </p>

                            )}

                          </td>


                          {/* Total Hours */}

                          <td className="p-3 align-top">

                            <div className="
                              flex items-center gap-2
                            ">

                              <input
                                type="text"
                                readOnly
                                value={hours.toFixed(1)}
                                className="
                                  w-16 px-2 py-2
                                  rounded-md border
                                  border-gray-200
                                  dark:border-white/15
                                  bg-gray-50
                                  dark:bg-slate-800
                                  text-right text-xs
                                  font-mono
                                "
                              />

                              <span className="
                                text-xs text-gray-500
                              ">
                                Hrs
                              </span>

                            </div>

                          </td>


                          {/* Delete Button */}

                          <td className="p-3 align-top">

                            <button
                              disabled={readOnly}
                              type="button"
                              aria-label="Delete task"
                              onClick={() =>
                                handleDeleteEntry(
                                  entry.id
                                )
                              }
                              className="
                                p-2 text-gray-500
                                hover:text-red-600
                                cursor-pointer
                              "
                            >
                              <Trash2 size={15} />
                            </button>

                          </td>

                        </tr>

                      );

                    })}

                  </Fragment>

                );

              })}

            </tbody>


            {/* SECTION 5: Total Hours Footer */}

            <tfoot className="
              bg-green-50/60
              dark:bg-slate-800
            ">

              <tr>

                <td colSpan={7} className="p-4">

                  <span className="
                    text-sm font-semibold
                  ">

                    {sheetView === "selectedDay"
                      ? `Daily Sheet Total (${
                          formatDate(
                            dates[selectedDay]
                          )
                        })`
                      : "Weekly Daily Sheet Total"}

                  </span>

                  <span className="
                    ml-2 text-xs text-gray-500
                  ">

                    ({projectCount} projects ·{" "}
                    {visibleEntries.length} tasks)

                  </span>

                </td>

                <td className="p-3">

                  <span className="
                    bg-secondary/10
                    text-secondary
                    px-3 py-1.5
                    rounded-md font-semibold
                    font-mono text-xs
                    whitespace-nowrap
                  ">

                    {totalHours.toFixed(1)} Hrs

                  </span>

                </td>

                <td />

              </tr>

            </tfoot>

          </table>

        </div>


        {/* SECTION 6: Add Another Task */}

        <button
          disabled={readOnly || projects.length === 0}
          type="button"
          onClick={() => handleAddTask()}
          className="
            flex items-center justify-center
            gap-2 w-full py-3
            rounded-lg
            border border-dashed border-secondary
            text-secondary text-sm
            font-medium
            cursor-pointer
            hover:bg-secondary/10
            transition-colors
          "
        >

          <Plus size={17} />

          Add Another Project / Task Row for{" "}

          {formatDate(dates[selectedDay])}

        </button>

      </div>

    </div>

  );

}
