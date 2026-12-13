import { FolderKanban, Pencil, Trash2 } from "lucide-react";

import type { Project, ProjectViewProps } from "../../type/projectTypes";
import ProjectPagination from "./ProjectPagination";

import { getBudgetPercentage, getInitials, projectAllows, statusConfig } from "@/app/utils/projectUtils";

interface ProjectGridViewProps extends ProjectViewProps {
  onEditProject?: (project: Project) => void;
  onDeleteProject?: (project: Project) => void;
}

function ProjectGridView({
  projects,
  totalProjects,
  onProjectClick,
  onLogTime,
  onEditProject,
  onDeleteProject,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: ProjectGridViewProps) {
  return (
    <div
      className="
      w-full min-w-0
      rounded-xl
      border border-gray-200
      dark:border-white/15
      bg-white dark:bg-slate-900
    "
    >
      <div
        className="
        grid grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-4 lg:gap-5
        w-full min-w-0
        p-4 lg:p-6
      "
      >
        {projects.map((project) => {
          const percentage = getBudgetPercentage(
            project.loggedHours,
            project.budgetHours,
          );

          const status = statusConfig[project.status];

          const StatusIcon = status.icon;

          const isAtRisk = project.status === "At Risk";

          return (
            <div
              key={project.id}
              className="
                group flex flex-col gap-4
                w-full min-w-0
                p-4 lg:p-6
                rounded-xl
                bg-white dark:bg-slate-900
                border border-gray-200
                dark:border-white/15
                hover:border-secondary/60
                transition-colors duration-200
                cursor-pointer
              "
               onClick={() => onProjectClick(project)}
            >
              <div className="flex flex-col gap-1.5">
                <div
                  className="
                  flex flex-wrap
                  items-start justify-between
                  gap-2
                "
                >
                  <h3 className="flex-1 min-w-0 text-lg font-semibold">
                    <button
                      type="button"
                      onClick={() => onProjectClick(project)}
                      className="
      text-left
      hover:text-primary
      hover:underline
      cursor-pointer
      transition-colors
      break-words
    "
                    >
                      {project.name}
                    </button>
                  </h3>

                  <span
                    className={`
                    inline-flex items-center
                    gap-1.5 shrink-0
                    px-2 py-1
                    rounded-md
                    text-xs font-medium
                    whitespace-nowrap
                    ${status.className}
                  `}
                  >
                    <StatusIcon size={14} />

                    {project.status}
                  </span>
                </div>

                <div
                  className="
                  flex flex-wrap items-center
                  gap-x-1 gap-y-1
                  text-sm
                  text-gray-500
                  dark:text-gray-400
                "
                >
                  <span
                    className="
                    font-mono font-medium
                    text-primary
                  "
                  >
                    {/* {project.id} */}
                  </span>

                  {/* <span>·</span> */}

                  <span>{project.client}</span>-<span>{project.domain}</span>
                </div>
                <div
                  className="
                  flex flex-wrap items-center
                  gap-x-1 gap-y-1
                  text-sm
                  text-gray-500
                  dark:text-gray-400
                "
                >
                  <span
                    className="
                    font-mono font-medium
                    text-primary
                  "
                  >
                    {/* {project.id} */}
                  </span>

                  {/* <span>·</span> */}

                  <span>{project.domain}</span>
                </div>
              </div>

              <p
                title={project.description}
                className="
                  text-sm
                  leading-4
                  text-gray-500
                  dark:text-gray-400
                  line-clamp-3
                  min-h-9
                  wrap-break-words
                "
              >
                {project.description || "No description available."}
              </p>

              <div
                className="
                flex flex-col gap-2
                mt-auto
              "
              >
                <div
                  className="
                  flex items-center
                  justify-between gap-2
                  text-sm
                "
                >
                  <span className="font-medium">
                    {project.loggedHours.toLocaleString()}

                    {" / "}

                    {project.budgetHours.toLocaleString()}

                    {" hrs"}
                  </span>

                  <span
                    className={`
                    shrink-0
                    ${
                      isAtRisk
                        ? "text-red-600 font-medium"
                        : "text-gray-500 dark:text-gray-400"
                    }
                  `}
                  >
                    {percentage}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Budget utilization"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.min(100, Math.max(0, percentage))}
                  aria-valuetext={`${percentage}% of budget used`}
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
                      ${isAtRisk ? "bg-red-600" : "bg-secondary"}
                    `}
                    style={{
                      width: `${Math.min(100, Math.max(0, percentage))}%`,
                    }}
                  />
                </div>
              </div>

              <div
                className="
                flex flex-wrap items-center
                justify-between gap-3
                pt-4
                border-t border-gray-200
                dark:border-white/10
              "
              >
                <div
                  className="
                  flex items-center gap-2
                  min-w-0
                "
                >
                  <div
                    className="
                    flex items-center
                    justify-center
                    size-8 shrink-0
                    rounded-full
                    bg-secondary
                    text-white
                    text-xs font-semibold
                  "
                  >
                    {getInitials(project.lead)}
                  </div>

                  <span
                    className="
                    text-sm font-medium
                    truncate
                  "
                  >
                    {project.lead}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {onDeleteProject && projectAllows(project, "canDelete") && (
                    <button
                      type="button"
                      aria-label={`Delete project ${project.name}`}
                      className="
                        flex items-center gap-1.5 cursor-pointer rounded-md px-2 py-1
                        text-sm font-medium text-primary transition-all duration-200
                        opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100
                        hover:bg-red-100 hover:text-red-600
                        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
                        dark:text-emerald-300 dark:hover:bg-red-500/15 dark:hover:text-red-400
                      "
                      onClick={(event) => {
                        event.stopPropagation();
                        onDeleteProject(project);
                      }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      
                    </button>
                  )}
                  {onEditProject && projectAllows(project, "canEdit") && <button
                    type="button"
                    aria-label={`Edit ${project.name}`}
                    className="flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-primary transition-colors hover:bg-primary/10 dark:text-emerald-300"
                    onClick={(event) => {
                      event.stopPropagation();
                      onEditProject(project);
                    }}
                  >
                    <Pencil size={14} aria-hidden="true" />
                    Edit
                  </button>}
                  <button
                    type="button"
                    className="cursor-pointer whitespace-nowrap rounded-md bg-secondary/15 px-3 py-1 text-sm font-medium text-primary transition-colors hover:bg-primary/25"
                    onClick={(event) => {
                      event.stopPropagation();
                      onLogTime(project);
                    }}
                  >
                    Log Time
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {projects.length === 0 && (
        <div
          className="
          flex flex-col
          items-center justify-center
          gap-3 py-12 px-4
        "
        >
          <FolderKanban size={36} className="text-gray-400" />

          <h3 className="font-semibold">No projects found</h3>

          <p className="text-sm text-gray-500">
            Try changing your search or filters.
          </p>
        </div>
      )}

      <ProjectPagination
        page={page}
        pageSize={pageSize}
        totalProjects={totalProjects}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </div>
  );
}

export default ProjectGridView;
