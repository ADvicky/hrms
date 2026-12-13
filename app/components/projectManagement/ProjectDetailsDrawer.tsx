"use client";

import { useState, type FormEvent } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import SideDrawer from "../common/SideDrawer";
import { Check, LoaderCircle, Pencil, Plus, Sparkles, Trash2 } from "lucide-react";

import type { Project, ProjectTaskApiResponse, WorkPackage } from "@/app/type/projectTypes";
import {
  useAddProjectTask,
  useDeleteProjectTask,
  useProjectById,
  useUpdateProjectTask,
} from "@/app/hook/useProjects";
import { canManageProjects } from "@/lib/auth/timesheetRoles";

import {
  getDisplayCode,
  getInitials,
  formatDate,
  projectAllows,
} from "@/app/utils/projectUtils";

type TaskEditorState = {
  projectId: string;
  taskId?: string;
  title: string;
  hours: string;
  isBillable: boolean;
  status: string;
};

const taskStatuses = [
  { value: "NOT_STARTED", label: "Not Started" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "ON_HOLD", label: "On Hold" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "COMPLETED", label: "Completed" },
  { value: "BLOCKED", label: "Blocked" },
] as const;

const taskInputClass = "min-h-10 min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:bg-slate-900";

function formatTaskStatus(status?: string) {
  const value = status || "NOT_STARTED";
  return value
    .toLocaleLowerCase()
    .split(/[_\s-]+/)
    .map((word) => word.charAt(0).toLocaleUpperCase() + word.slice(1))
    .join(" ");
}

function describeTaskResponse(task: ProjectTaskApiResponse) {
  return task.code ? `${task.code} · ${task.title}` : task.title;
}

interface ProjectDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  onEditProject?: (project: Project) => void;
  onLogTime: (project: Project) => void;
}

export default function ProjectDetailsDrawer({
  open,
  onOpenChange,
  project: selectedProject,
  onEditProject,
  onLogTime,
}: ProjectDetailsDrawerProps) {
  const { data: session } = useSession();
  const projectQuery = useProjectById(
    selectedProject?.id ?? "",
    open && Boolean(selectedProject),
  );
  const addTaskMutation = useAddProjectTask();
  const updateTaskMutation = useUpdateProjectTask();
  const deleteTaskMutation = useDeleteProjectTask();
  const canManageRole = canManageProjects(session?.user?.role);
  const [taskEditor, setTaskEditor] = useState<TaskEditorState | null>(null);
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null);
  const taskMutationPending =
    addTaskMutation.isPending || updateTaskMutation.isPending || deleteTaskMutation.isPending;
  const project = projectQuery.data ?? selectedProject;
  // Tasks follow the project's `can_edit` flag: a lead may only change them while
  // the project is in Planning or Draft; the Super Admin at any time.
  const canEditProject = Boolean(project && projectAllows(project, "canEdit"));
  const canManageTasks = canManageRole && canEditProject;

  if (!project) return null;

  const workPackages = project.workPackages ?? [];
  const teamMembers = project.teamMembers ?? [];
  const governance = project.governance;
  const allocatedTaskHours = workPackages.reduce(
    (total, task) => total + Math.max(0, Number(task.estimatedHours ?? task.hours) || 0),
    0,
  );
  const budgetHours = Math.max(0, Number(project.budgetHours) || 0);
  const unassignedHours = Math.max(0, budgetHours - allocatedTaskHours);
  const taskBudgetPercent = budgetHours > 0
    ? Math.min(100, (allocatedTaskHours / budgetHours) * 100)
    : 0;
  const formatHours = (hours: number) => Number.isInteger(hours) ? hours.toLocaleString() : hours.toLocaleString(undefined, { maximumFractionDigits: 1 });

  const beginAddTask = () => {
    setTaskEditor({
      projectId: project.id,
      title: "",
      hours: "40",
      isBillable: project.billingType !== "Non-Billable",
      status: "NOT_STARTED",
    });
  };

  const beginEditTask = (task: WorkPackage) => {
    setDeleteTaskId(null);
    setTaskEditor({
      projectId: project.id,
      taskId: task.id,
      title: task.name,
      hours: String(task.estimatedHours ?? task.hours ?? 0),
      isBillable: task.billable ?? task.billing === "Billable",
      status: task.status ?? "NOT_STARTED",
    });
  };

  const saveTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canManageTasks || !taskEditor || taskEditor.projectId !== project.id) return;

    const title = taskEditor.title.trim();
    const estimatedHours = Number(taskEditor.hours);
    if (!title || taskEditor.hours.trim() === "" || !Number.isFinite(estimatedHours) || estimatedHours < 0) return;

    try {
      if (taskEditor.taskId) {
        const savedTask = await updateTaskMutation.mutateAsync({
          projectId: project.id,
          taskId: taskEditor.taskId,
          task: {
            title,
            estimated_hours: estimatedHours,
            is_billable: taskEditor.isBillable,
            status: taskEditor.status,
          },
        });
        toast.success("Task updated", { description: describeTaskResponse(savedTask) });
      } else {
        const createdTask = await addTaskMutation.mutateAsync({
          projectId: project.id,
          task: {
            title,
            estimated_hours: estimatedHours,
            is_billable: taskEditor.isBillable,
          },
        });

        let savedTask = createdTask;
        if (taskEditor.status !== "NOT_STARTED") {
          try {
            savedTask = await updateTaskMutation.mutateAsync({
              projectId: project.id,
              taskId: createdTask.id,
              task: { status: taskEditor.status },
            });
          } catch (error) {
            setTaskEditor(null);
            toast.error("Task added, but its status could not be updated", {
              description: error instanceof Error ? error.message : undefined,
            });
            return;
          }
        }

        toast.success("Task added", { description: describeTaskResponse(savedTask) });
      }
      setTaskEditor(null);
    } catch (error) {
      toast.error(taskEditor.taskId ? "Could not update task" : "Could not add task", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const removeTask = async (task: WorkPackage) => {
    if (!canManageTasks || taskMutationPending) return;
    try {
      await deleteTaskMutation.mutateAsync({ projectId: project.id, taskId: task.id });
      setDeleteTaskId(null);
      toast.success("Task deleted", { description: getDisplayCode(task.taskCode) ?? task.name });
    } catch (error) {
      toast.error("Could not delete task", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const sectionTitle =
    "text-sm font-semibold uppercase text-gray-600 dark:text-gray-400";

  const boxClass = `
    border border-gray-200
    dark:border-white/15 py-2 px-3
    rounded-xl
  `;

  return (

    <SideDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={project.name}
      description={`${project.client} · ${
        project.billingType ?? "Billing not configured"
      }`}
      width="700px"

      footer={

        <div className="
          flex w-full min-w-0 flex-wrap items-center
          justify-between gap-3
        ">

          <p className="text-sm text-gray-500">
            {onEditProject && canEditProject ? "Review or update project details" : "Review project details"}
          </p>

          <div className="flex w-full flex-wrap justify-between items-center gap-2">
            {onEditProject && canEditProject && <button
              type="button"
              onClick={() => onEditProject(project)}
              className="
                flex items-center justify-center
                gap-2 px-3 py-2
                rounded-lg
                border border-gray-300 dark:border-white/20
                font-medium text-[13px]
                hover:bg-gray-100 dark:hover:bg-white/10
                cursor-pointer
              "
            >
              <Pencil size={13} />
              Edit Project
            </button>}

            <button
              type="button"
              onClick={() => onLogTime(project)}
              className="
                flex ml-auto items-center justify-center
                gap-2 px-3 py-2
                rounded-lg
                bg-secondary text-white
                font-medium text-[13px]
                hover:opacity-90
                cursor-pointer
              "
            >
              <Sparkles size={13} />
              Log Time to Project
            </button>
          </div>

        </div>

      }
    >

      <div className="flex flex-col gap-7">

        {/* PROJECT DESCRIPTION */}

        <section className="space-y-2">

          <h3 className={sectionTitle}>
            Project Overview
          </h3>

          <p className="
            text-sm leading-6
            text-gray-600 dark:text-gray-400
          ">
            {project.description}
          </p>

        </section>


        {/* TIMELINE AND BILLING */}

        <section className={`
          grid grid-cols-1 sm:grid-cols-3
          gap-4 p-4
          bg-gray-50 dark:bg-slate-800/50
          ${boxClass}
        `}>

          <div className="space-y-1">

            <p className="text-sm text-gray-500">
              Timeline
            </p>

            <p className="text-sm font-medium">

              {project.startDate
                ? formatDate(project.startDate)
                : "Not set"}

              {" – "}

              {formatDate(project.dueDate)}

            </p>

          </div>

          <div className="space-y-1">

            <p className="text-sm text-gray-500">
              Hours Burn
            </p>

            <p className="text-sm font-medium">
              {project.loggedHours} / {project.budgetHours} hrs
            </p>

          </div>

          <div className="space-y-1">

            <p className="text-sm text-gray-500">
              Billing Rate
            </p>

            <p className="text-sm font-medium">

              {project.billingType === "Non-Billable"
                ? "Internal"
                : project.billingRate !== undefined
                  ? `${project.billingRate}/hr`
                  : "Not set"}

            </p>

          </div>

        </section>


        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className={sectionTitle}>Project-Scoped Tasks ({workPackages.length})</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {formatHours(allocatedTaskHours)}h allocated of {formatHours(budgetHours)}h budget ({formatHours(unassignedHours)}h unassigned)
              </p>
            </div>
            {canManageTasks && (
              <button
                type="button"
                disabled={taskMutationPending}
                onClick={() => {
                  setDeleteTaskId(null);
                  beginAddTask();
                }}
                className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-secondary/30 px-3 py-2 text-sm font-medium text-secondary transition-colors hover:bg-secondary/5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={16} aria-hidden="true" />
                Add Task
              </button>
            )}
          </div>

          <div
            role="progressbar"
            aria-label="Project task budget allocation"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={taskBudgetPercent}
            className="h-2 overflow-hidden rounded-full bg-green-100 dark:bg-green-900/40"
          >
            <div className="h-full rounded-full bg-green-700 transition-[width]" style={{ width: `${taskBudgetPercent}%` }} />
          </div>

          {projectQuery.error && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300" role="alert">
              <span>{projectQuery.error instanceof Error ? projectQuery.error.message : "Could not load project tasks."}</span>
              <button type="button" onClick={() => void projectQuery.refetch()} className="font-semibold underline underline-offset-2">
                Retry
              </button>
            </div>
          )}

          {taskEditor?.projectId === project.id && !taskEditor.taskId && (
            <form onSubmit={saveTask} className="space-y-2 rounded-xl border border-green-300 bg-green-50/60 p-4 dark:border-green-500/30 dark:bg-green-900/10">
              <h4 className="text-sm font-semibold">New Task</h4>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[145px_minmax(0,1fr)]">
                <input
                  aria-label="Task code, assigned by the API"
                  value=""
                  readOnly
                  placeholder="Assigned on save"
                  className={taskInputClass}
                  disabled={taskMutationPending}
                />
                <input
                  id="new-project-task-title"
                  aria-label="Task title"
                  autoFocus
                  required
                  maxLength={255}
                  value={taskEditor.title}
                  onChange={(event) => setTaskEditor({ ...taskEditor, title: event.target.value })}
                  placeholder="Work package title..."
                  className={taskInputClass}
                  disabled={taskMutationPending}
                />
              </div>

              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[145px_100px_minmax(80px,1fr)_auto_auto]">
                <select
                  aria-label="New task status"
                  value={taskEditor.status}
                  onChange={(event) => setTaskEditor({ ...taskEditor, status: event.target.value })}
                  className={taskInputClass}
                  disabled={taskMutationPending}
                >
                  {taskStatuses.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
                </select>
                <div className="flex min-w-0 items-center gap-2">
                  <input
                    id="new-project-task-hours"
                    aria-label="Estimated task hours"
                    required
                    type="number"
                    min={0}
                    step="0.5"
                    value={taskEditor.hours}
                    onChange={(event) => setTaskEditor({ ...taskEditor, hours: event.target.value })}
                    className={`${taskInputClass} w-full`}
                    disabled={taskMutationPending}
                  />
                  <span className="text-sm text-gray-500">hrs</span>
                </div>
                <label className="flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg px-1 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={taskEditor.isBillable}
                    onChange={(event) => setTaskEditor({ ...taskEditor, isBillable: event.target.checked })}
                    className="size-4 accent-secondary"
                    disabled={taskMutationPending}
                  />
                  Billable
                </label>
                <button
                  type="button"
                  onClick={() => setTaskEditor(null)}
                  disabled={taskMutationPending}
                  className="min-h-10 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={taskMutationPending}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm font-semibold text-white hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {addTaskMutation.isPending ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}
                  Save Task
                </button>
              </div>
            </form>
          )}

          <div className={`divide-y divide-gray-200 dark:divide-white/10 ${boxClass}`}>
            {projectQuery.isFetching && workPackages.length === 0 ? (
              <p className="flex items-center gap-2 p-4 text-sm text-gray-500" role="status">
                <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                Loading project tasks...
              </p>
            ) : workPackages.length === 0 ? (
              <p className="p-4 text-sm text-gray-500">No tasks have been added to this project.</p>
            ) : (
              workPackages.map((task) => {
                const editing = taskEditor?.projectId === project.id && taskEditor.taskId === task.id;
                const confirmingDelete = deleteTaskId === task.id;

                return (
                  <div key={task.id} className="space-y-2 px-4 py-3">
                    {editing && taskEditor ? (
                      <form onSubmit={saveTask} className="space-y-2">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[145px_minmax(0,1fr)]">
                          <div className={`${taskInputClass} flex items-center font-mono text-xs font-semibold text-secondary`}>
                            {getDisplayCode(task.taskCode) || "Work package"}
                          </div>
                          <input
                            aria-label={`Task title for ${task.taskCode ?? task.name}`}
                            required
                            maxLength={255}
                            value={taskEditor.title}
                            onChange={(event) => setTaskEditor({ ...taskEditor, title: event.target.value })}
                            placeholder="Work package title..."
                            className={taskInputClass}
                            disabled={taskMutationPending}
                          />
                        </div>
                        <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[125px_115px_minmax(0,1fr)_auto_auto]">
                          <select
                            aria-label={`Status for ${task.name}`}
                            value={taskEditor.status}
                            onChange={(event) => setTaskEditor({ ...taskEditor, status: event.target.value })}
                            className={taskInputClass}
                            disabled={taskMutationPending}
                          >
                            {taskStatuses.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
                          </select>
                          <div className="flex min-w-0 items-center gap-2">
                            <input
                              aria-label={`Estimated hours for ${task.name}`}
                              required
                              type="number"
                              min={0}
                              step="0.5"
                              value={taskEditor.hours}
                              onChange={(event) => setTaskEditor({ ...taskEditor, hours: event.target.value })}
                              className={`${taskInputClass} w-full`}
                              disabled={taskMutationPending}
                            />
                            <span className="text-sm text-gray-500">hrs</span>
                          </div>
                          <label className="flex min-h-10 items-center gap-2 whitespace-nowrap px-1 text-sm text-gray-600 dark:text-gray-300">
                            <input
                              type="checkbox"
                              checked={taskEditor.isBillable}
                              onChange={(event) => setTaskEditor({ ...taskEditor, isBillable: event.target.checked })}
                              className="size-4 accent-secondary"
                              disabled={taskMutationPending}
                            />
                            Billable
                          </label>
                          <button type="button" onClick={() => setTaskEditor(null)} disabled={taskMutationPending} className="min-h-10 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-100 disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/10">
                            Cancel
                          </button>
                          <button type="submit" disabled={taskMutationPending} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm font-semibold text-white hover:bg-secondary/90 disabled:opacity-50">
                            {updateTaskMutation.isPending ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}
                            Save Task
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            {getDisplayCode(task.taskCode) && <span className="font-mono text-xs font-semibold text-secondary">{getDisplayCode(task.taskCode)}</span>}
                            <span className="break-words text-sm font-medium">{task.name}</span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-gray-500 dark:text-gray-400">
                            <span>{formatTaskStatus(task.status)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{task.estimatedHours ?? task.hours ?? 0} hrs</span>
                            <span aria-hidden="true">·</span>
                            <span>{task.billable ?? task.billing === "Billable" ? "Billable" : "Non-Billable"}</span>
                          </div>
                        </div>
                        {canManageTasks && (
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              aria-label={`Edit task ${task.name}`}
                              title="Edit task"
                              disabled={taskMutationPending}
                              onClick={() => beginEditTask(task)}
                              className="grid size-9 place-items-center rounded-lg text-gray-500 transition-colors hover:bg-secondary/10 hover:text-secondary disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Pencil size={15} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete task ${task.name}`}
                              title="Delete task"
                              disabled={taskMutationPending}
                              onClick={() => {
                                setTaskEditor(null);
                                setDeleteTaskId(task.id);
                              }}
                              className="grid size-9 place-items-center rounded-lg text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-red-500/10"
                            >
                              <Trash2 size={15} aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {confirmingDelete && canManageTasks && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm dark:border-red-500/30 dark:bg-red-500/10" role="alert">
                        <span>Delete “{task.name}” from this project?</span>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => setDeleteTaskId(null)} disabled={deleteTaskMutation.isPending} className="rounded-md px-2 py-1 text-xs font-medium text-gray-700 hover:bg-white/70 disabled:opacity-50 dark:text-gray-300 dark:hover:bg-white/10">
                            Cancel
                          </button>
                          <button type="button" onClick={() => void removeTask(task)} disabled={deleteTaskMutation.isPending} className="inline-flex items-center gap-1 rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50">
                            {deleteTaskMutation.isPending ? <LoaderCircle size={13} className="animate-spin" /> : <Trash2 size={13} />}
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>


        <section className="space-y-3">

          <h3 className={sectionTitle}>
            Team Staffing ({teamMembers.length})
          </h3>

          {teamMembers.map((member) => (

            <div
              key={member.id}
              className={`
                flex items-center
                justify-between gap-3 p-4
                ${boxClass}
              `}
            >

              <div className="
                flex items-center gap-3 min-w-0
              ">

                <div className="
                  flex items-center justify-center
                  size-9 shrink-0
                  rounded-full
                  bg-primary text-white
                  text-sm font-semibold
                ">
                  {getInitials(member.name)}
                </div>

                <div className="min-w-0">

                  <p className="font-medium truncate">
                    {member.name}
                  </p>

                  <p className="text-[13px] text-gray-500">
                    {member.role}
                  </p>

                </div>

              </div>

              <span className="
                font-mono text-[13px] font-semibold
                whitespace-nowrap
              ">
                {member.weeklyHours} hrs/wk
              </span>

            </div>

          ))}

          {teamMembers.length === 0 && (
            <p className="text-sm text-gray-500">
              No team members assigned.
            </p>
          )}

        </section>


        <section className="space-y-3">

          <h3 className={sectionTitle}>
            Timesheet Governance
          </h3>

          {governance ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              {[
                {
                  label: "Task linkage",
                  value: governance.taskLinkage
                    ? "Required"
                    : "Optional",
                },
                {
                  label: "PM approval",
                  value: governance.pmApproval
                    ? "Required"
                    : "Auto",
                },
                {
                  label: "80% alert",
                  value: governance.budgetAlert
                    ? "On"
                    : "Off",
                },
                {
                  label: "Weekend logging",
                  value: governance.weekendLogging
                    ? "Allowed"
                    : "Blocked",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className={`
                    p-3 text-sm
                    bg-gray-50 dark:bg-slate-800/50
                    ${boxClass}
                  `}
                >

                  {item.label}:{" "}

                  <span className="font-semibold">
                    {item.value}
                  </span>

                </div>

              ))}

            </div>

          ) : (

            <p className="text-sm text-gray-500">
              Governance rules not configured.
            </p>

          )}

        </section>

      </div>

    </SideDrawer>

  );
}
