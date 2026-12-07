import { useRef } from "react";
import {
  CalendarDays,
  CircleCheck,
  Clock,
  Ellipsis,
  PencilLine,
  Trash,
} from "lucide-react";
import { DropdownMenu } from "radix-ui";

import type {
  Project,
  ProjectStatus,
  ProjectViewProps,
} from "@/app/type/projectTypes";

import {
  getBudgetPercentage,
  getInitials,
  formatDate,
  statusConfig,
} from "@/app/utils/projectUtils";

interface ProjectListViewProps extends ProjectViewProps {
  onEditProject?: (project: Project) => void;
  onDeleteProject?: (project: Project) => void;
  onStatusChange?: (project: Project, status: ProjectStatus) => void;
  isStatusSaving?: boolean;
}

type ProjectMenuProps = Pick<
  ProjectListViewProps,
  "onEditProject" | "onDeleteProject" | "onLogTime" | "onStatusChange" | "isStatusSaving"
> & { project: Project };

const statusOptions = [
  "On Track",
  "In Progress",
  "At Risk",
  "Completed",
] as const satisfies readonly ProjectStatus[];

const menuItemClass = `
  flex cursor-pointer select-none items-center gap-2.5 rounded-md px-3 py-2
  outline-none data-[highlighted]:bg-primary/10 dark:data-[highlighted]:bg-white/10
  data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50
`;

function ProjectMenu({
  project,
  onEditProject,
  onDeleteProject,
  onLogTime,
  onStatusChange,
  isStatusSaving,
}: ProjectMenuProps) {
  const movesFocus = useRef(false);

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Actions for ${project.name}`}
          className="
            inline-flex size-8 shrink-0 cursor-pointer items-center justify-center
            rounded-md text-gray-600 hover:bg-primary/10 focus-visible:outline-2
            focus-visible:outline-primary data-[state=open]:bg-primary/10
            dark:text-gray-300 dark:hover:bg-white/10 dark:data-[state=open]:bg-white/10
          "
        >
          <Ellipsis size={18} aria-hidden />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          collisionPadding={8}
          className="
            z-50 max-h-[var(--radix-dropdown-menu-content-available-height)]
            w-60 overflow-y-auto rounded-xl border border-primary/15 bg-white p-1
            text-sm text-gray-900 shadow-lg dark:border-white/15 dark:bg-slate-900
            dark:text-gray-100
          "
          onCloseAutoFocus={(event) => {
            if (movesFocus.current) {
              event.preventDefault();
              movesFocus.current = false;
            }
          }}
        >
          {onDeleteProject && (
            <DropdownMenu.Item
              className={`${menuItemClass} text-red-600 dark:text-red-400`}
              onSelect={() => {
                movesFocus.current = true;
                onDeleteProject(project);
              }}
            >
              <Trash size={16} aria-hidden />
              Delete Project
            </DropdownMenu.Item>
          )}
          {onEditProject && <DropdownMenu.Item
            className={menuItemClass}
            onSelect={() => {
              movesFocus.current = true;
              onEditProject(project);
            }}
          >
            <PencilLine size={16} aria-hidden />
            Edit Project Settings
          </DropdownMenu.Item>}
          <DropdownMenu.Item
            className={menuItemClass}
            onSelect={() => {
              movesFocus.current = true;
              onLogTime(project);
            }}
          >
            <Clock
              size={16}
              className="text-primary dark:text-emerald-300"
              aria-hidden
            />
            Log Time Entry
          </DropdownMenu.Item>

          {onStatusChange && <>
          <DropdownMenu.Separator className="my-1 border-t border-primary/15 dark:border-white/15" />
          <DropdownMenu.RadioGroup value={project.status} aria-label="Project status">
            {statusOptions.map((status) => (
              <DropdownMenu.RadioItem
                key={status}
                value={status}
                disabled={isStatusSaving}
                className={`${menuItemClass} justify-between text-gray-600 dark:text-gray-300`}
                onSelect={() => {
                  if (status !== project.status) onStatusChange(project, status);
                }}
              >
                Mark as {status}
                <DropdownMenu.ItemIndicator>
                  <CircleCheck
                    size={14}
                    className="text-primary dark:text-emerald-300"
                    aria-hidden
                  />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
          </>}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function ProjectListView({
  projects,
  totalProjects,
  onProjectClick,
  onLogTime,
  onEditProject,
  onDeleteProject,
  onStatusChange,
  isStatusSaving,
}: ProjectListViewProps) {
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

                  

                  <td
                    className="px-5 py-5"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        className="
                          cursor-pointer whitespace-nowrap rounded-md border border-gray-200
                          px-3 py-1.5 text-sm font-medium text-primary transition-colors
                          hover:bg-primary/10 dark:border-white/15 dark:text-emerald-300
                        "
                        onClick={() => onLogTime(project)}
                      >
                        Log Time
                      </button>
                
                      {(onEditProject || onDeleteProject || onStatusChange) && <ProjectMenu
                        project={project}
                        onEditProject={onEditProject}
                        onDeleteProject={onDeleteProject}
                        onLogTime={onLogTime}
                        onStatusChange={onStatusChange}
                        isStatusSaving={isStatusSaving}
                      />}
                    </div>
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
    </div>
  );
}

export default ProjectListView;
