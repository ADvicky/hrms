import { NextResponse, type NextRequest } from "next/server";
import { addDevelopmentProjectTask, getDevelopmentProjectByIdForUser } from "@/app/data/developmentProjects";
import { getPyApi, postPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectTaskApiResponse, ProjectTaskInput } from "@/app/type/projectTypes";
import { withProjectReadAccess, withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

function getProjectId(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const tasksIndex = segments.lastIndexOf("tasks");
  const projectId = segments[tasksIndex - 1];
  return projectId ? decodeURIComponent(projectId) : "";
}

function isValidTaskInput(value: unknown): value is ProjectTaskInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const input = value as Partial<ProjectTaskInput>;
  return typeof input.title === "string" &&
    input.title.trim().length > 0 &&
    input.title.length <= 255 &&
    typeof input.estimated_hours === "number" &&
    Number.isFinite(input.estimated_hours) &&
    input.estimated_hours >= 0 &&
    typeof input.is_billable === "boolean";
}

/** GET /projects/{id}/tasks: the project's tasks in their saved order. */
export const GET = withProjectReadAccess(async (request, context) => {
  const projectId = getProjectId(request);
  if (!projectId) return NextResponse.json({ message: "Project id is required." }, { status: 400 });

  const tasks = await getPyApi<ProjectTaskApiResponse[]>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}/tasks`,
    context.accessToken,
  );
  return NextResponse.json(tasks, { headers: { "Cache-Control": "private, no-store" } });
}, async (request, user) => {
  const project = await getDevelopmentProjectByIdForUser(getProjectId(request), user.userId);
  if (!project) return NextResponse.json({ message: "Project not found." }, { status: 404 });
  return NextResponse.json((project.workPackages ?? []).map((task): ProjectTaskApiResponse => ({
    id: String(task.id),
    code: task.taskCode,
    title: task.name,
    estimated_hours: task.estimatedHours ?? task.hours ?? 0,
    is_billable: task.billable ?? task.billing === "Billable",
    status: task.status ?? "NOT_STARTED",
  })));
});

export const POST = withProjectWriteAccess(async (request, context) => {
  const projectId = getProjectId(request);
  if (!projectId) return NextResponse.json({ message: "Project id is required." }, { status: 400 });

  const input: unknown = await request.json().catch(() => null);
  if (!isValidTaskInput(input)) {
    return NextResponse.json({ message: "Provide a task title, non-negative estimated hours, and billable flag." }, { status: 400 });
  }

  const task = await postPyApi<ProjectTaskApiResponse, ProjectTaskInput>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}/tasks`,
    { ...input, title: input.title.trim() },
    context.accessToken,
  );

  return NextResponse.json(task, { status: 201 });
}, async (request) => {
  const projectId = getProjectId(request);
  const input: unknown = await request.json().catch(() => null);
  if (!isValidTaskInput(input)) {
    return NextResponse.json({ message: "Provide a task title, non-negative estimated hours, and billable flag." }, { status: 400 });
  }

  const task = await addDevelopmentProjectTask(projectId, {
    ...input,
    title: input.title.trim(),
  });
  if (!task) return NextResponse.json({ message: "Project not found." }, { status: 404 });

  return NextResponse.json({
    id: task.id,
    code: task.taskCode,
    title: task.name,
    estimated_hours: task.estimatedHours,
    is_billable: task.billable,
    status: task.status ?? "NOT_STARTED",
  }, { status: 201 });
});
