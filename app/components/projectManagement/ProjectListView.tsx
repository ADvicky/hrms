import React, { useState } from "react";
import { CalendarDays } from "lucide-react";

import type {Project, ProjectViewProps } from "@/app/type/projectTypes";

import {
  getBudgetPercentage,
  getInitials,
  formatDate,
  statusConfig,
} from "@/app/utils/projectUtils";

import LogTimeDialog from "./LogTimeDialog";



function ProjectListView({
  projects,
  totalProjects,
  onProjectClick,
  onLogTime,
}: ProjectViewProps) {

  const [logTimeOpen, setLogTimeOpen] =
    useState(false);
  
  
  
  
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);



  return (
    <div
      className="
      w-full min-w-0
      rounded-xl
      border border-gray-200
      dark:border-white/15
      bg-white dark:bg-slate-900
      overflow-hidden
    "
    >
      {/* Scrollable Table Container */}

      <div className="w-full min-w-0 overflow-x-auto">
        <table
          className="
          w-full min-w-[1100px]
          border-collapse text-left text-sm
        "
        >
          {/* Table Header */}

          <thead
            className="
            bg-gray-50 dark:bg-slate-800/50
            text-gray-600 dark:text-gray-400
            text-xs uppercase
            border-b border-gray-200
            dark:border-white/10
          "
          >
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">
                Project & Client
              </th>

              <th scope="col" className="px-5 py-4 font-semibold">
                Lead & Team
              </th>

              <th scope="col" className="px-5 py-4 font-semibold">
                Hours & Budget
              </th>

              <th scope="col" className="px-5 py-4 font-semibold">
                Status
              </th>

              <th scope="col" className="px-5 py-4 font-semibold">
                Due Date
              </th>

              <th scope="col" className="px-5 py-4 font-semibold text-right">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}

          <tbody
            className="
            divide-y divide-gray-200
            dark:divide-white/10
          "
          >
            {projects.map((project) => {
              const percentage = getBudgetPercentage(
                project.loggedHours,
                project.budgetHours,
              );

              const status = statusConfig[project.status];

              const StatusIcon = status.icon;

              return (
                <tr
                  key={project.id}
                  className="
                    hover:bg-gray-50
                    dark:hover:bg-white/5
                    transition-colors
                  "
                  onClick={() => onProjectClick(project)}
                >
                  {/* Project & Client */}

                  <td className="px-5 py-5">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-base font-semibold">
                        <button
                          type="button"
                          onClick={() => onProjectClick(project)}
                          className="
    text-base font-semibold
    text-left cursor-pointer
    hover:text-primary
    hover:underline
  "
                        >
                          {project.name}
                        </button>
                      </h3>

                      <div
                        className="
                        flex flex-wrap items-center
                        gap-2 text-xs
                        text-gray-500 dark:text-gray-400
                      "
                      >
                        <span className="font-mono text-primary">
                          {project.id}
                        </span>

                        <span>·</span>

                        <span>{project.client}</span>

                        <span>·</span>

                        <span>{project.domain}</span>
                      </div>
                    </div>
                  </td>

                  {/* Lead & Team */}

                  <td className="px-5 py-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="
                        flex items-center justify-center
                        size-11 shrink-0
                        rounded-full
                        bg-primary text-white
                        text-sm font-semibold
                      "
                      >
                        {getInitials(project.lead)}
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="font-medium whitespace-nowrap">
                          {project.lead}
                        </span>

                        <span
                          className="
                          text-xs whitespace-nowrap
                          text-gray-500 dark:text-gray-400
                        "
                        >
                          {project.staff} staff · {project.weeklyHours}h/wk
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Hours & Budget */}

                  <td className="px-5 py-5">
                    <div
                      className="
                      flex flex-col gap-2
                      min-w-[180px]
                    "
                    >
                      <div
                        className="
                        flex items-center justify-between
                        gap-3 whitespace-nowrap
                      "
                      >
                        <span className="font-medium">
                          {project.loggedHours.toLocaleString()}
                          {" / "}
                          {project.budgetHours.toLocaleString()}
                          {" hrs"}
                        </span>

                        <span
                          className={
                            project.status === "At Risk"
                              ? "text-red-600"
                              : "text-gray-500 dark:text-gray-400"
                          }
                        >
                          {percentage}%
                        </span>
                      </div>

                      <div
                        className="
                        w-full h-2
                        rounded-full
                        bg-primary/15
                        overflow-hidden
                      "
                      >
                        <div
                          className={`
                            h-full rounded-full
                            transition-all duration-300
                            ${
                              project.status === "At Risk"
                                ? "bg-red-600"
                                : "bg-primary"
                            }
                          `}
                          style={{
                            width: `${Math.min(100, Math.max(0, percentage))}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

              

                  <td className="px-5 py-5">
                    <span
                      className={`
                      inline-flex items-center gap-2
                      px-3 py-1.5 rounded-md
                      text-xs font-medium
                      whitespace-nowrap
                      ${status.className}
                    `}
                    >
                      <StatusIcon size={16} />

                      {project.status}
                    </span>
                  </td>

                

                  <td className="px-5 py-5">
                    <div
                      className="
                      flex items-center gap-2
                      whitespace-nowrap
                    "
                    >
                      <CalendarDays
                        size={16}
                        className="text-gray-500 shrink-0"
                      />

                      {formatDate(project.dueDate)}
                    </div>
                  </td>

                  

                  {/* <td className="px-5 py-5 text-right">
                    <button
                      type="button"
                      className="
                        px-3 py-1.5
                        border border-gray-200
                        dark:border-white/15
                        rounded-md
                        text-primary text-sm
                        font-medium whitespace-nowrap
                        hover:bg-primary/10
                        transition-colors
                        cursor-pointer
                      "
                      onClick={() => <ModalDialog />}
                    >
                      Log Time
                    </button>
                  </td> */}
                  <td className="px-5 py-5 text-right">


 <button
                      type="button"
                      className="
                        px-3 py-1.5
                        border border-gray-200
                        dark:border-white/15
                        rounded-md
                        text-primary text-sm
                        font-medium whitespace-nowrap
                        hover:bg-primary/10
                        transition-colors
                        cursor-pointer
                      "
                        onClick={(e) => {
    e.stopPropagation();
    onLogTime(project);
  }}
                    >
                      Log Time
                    </button>

</td>
                </tr>
              );
            })}

         

            {projects.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="
                    py-12 text-center
                    text-gray-500
                  "
                >
                  No projects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

     

      <div
        className="
        flex flex-wrap
        items-center justify-between
        gap-3 px-5 py-4
        border-t border-gray-200
        dark:border-white/15
        text-sm text-gray-500
        dark:text-gray-400
      "
      >
        <p>
          Showing{" "}
          <span className="font-semibold text-primary">{projects.length}</span>
          {" of "}
          {totalProjects} projects
        </p>

        <p>Project tasks, staffing, and governance</p>
      </div>
      <LogTimeDialog
  open={logTimeOpen}
  onOpenChange={setLogTimeOpen}
  project={selectedProject}
/>
    </div>
  );
}

export default ProjectListView;
