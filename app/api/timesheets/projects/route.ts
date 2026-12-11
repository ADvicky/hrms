import { NextResponse } from "next/server";
import { getPyApi } from "@/app/lib/api/pythonApi";
import { getDevelopmentProjectsForUser } from "@/app/data/developmentProjects";
import type { Project } from "@/app/type/projectTypes";
import type { LoggableProject } from "@/app/type/timesheetProjects";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const timeEntriesEndpoint = process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries";
const projectsEndpoint = process.env.PYTHON_TIME_ENTRIES_PROJECTS_ENDPOINT?.trim()
  || `${timeEntriesEndpoint}/projects`;
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

/** Shapes a demo project like the backend's loggable-project response. */
function toLoggableProject(project: Project): LoggableProject {
  // The mock activity API checks "assigned by" against people's names, so the
  // demo assignee id is the person's name.
  const people = [
    ...(project.lead ? [{ id: project.lead, full_name: project.lead, job_title: "Project Lead" }] : []),
    ...(project.teamMembers ?? [])
      .filter(member => member.name !== project.lead)
      .map(member => ({ id: member.name, full_name: member.name, job_title: member.designation ?? member.role ?? null })),
  ];
  const billable = project.billingType !== "Non-Billable";
  return {
    id: project.id,
    project_code: project.code ?? project.id,
    name: project.name,
    client_name: project.client || null,
    status: project.status.toUpperCase().replace(/\s+/g, "_"),
    billing_model_name: project.commercialBillingModel ?? null,
    is_billable: billable,
    billable_locked: !billable,
    budgeted_hours: project.budgetHours ?? null,
    hours_left: project.budgetHours == null ? null : Math.max(0, project.budgetHours - (project.loggedHours ?? 0)),
    allow_weekend_logging: project.allowWeekend ?? project.governance?.weekendLogging ?? true,
    enforce_task_linkage: project.governance?.taskLinkage ?? project.enforceTask ?? false,
    tasks: (project.workPackages ?? []).map(task => ({
      id: String(task.id),
      code: task.taskCode ?? String(task.id),
      title: task.name,
      status: task.status ?? "OPEN",
      is_billable: billable && task.billing !== "Internal",
    })),
    assignable_by: people,
    default_assigned_by_id: people[0]?.id ?? null,
  };
}

export const GET = withDemoFallback(
  withAuthApi(async (_request, { accessToken }) => {
    const projects = await getPyApi<LoggableProject[]>(projectsEndpoint, accessToken);
    return NextResponse.json(projects, privateResponse);
  }),
  async (_request, { userId }) => {
    const projects = (await getDevelopmentProjectsForUser(userId))
      .filter(project => project.status !== "Draft" && project.status !== "Completed");
    return NextResponse.json(projects.map(toLoggableProject), privateResponse);
  },
);
