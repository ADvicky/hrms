import { NextResponse, type NextRequest } from "next/server";
import {
  deleteDevelopmentProjectTask,
  updateDevelopmentProjectTask,
} from "@/app/data/developmentProjects";
import { deletePyApi, patchPyApi } from "@/app/lib/api/pythonApi";
import type {
  ProjectTaskApiResponse,
  ProjectTaskUpdateInput,
} from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

function getTaskPathIds(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const tasksIndex = segments.lastIndexOf("tasks");
  const projectId = segments[tasksIndex - 1];
  const taskId = segments[tasksIndex + 1];
  return {
    projectId: projectId ? decodeURIComponent(projectId) : "",
    taskId: taskId ? decodeURIComponent(taskId) : "",
  };
}

function isValidTaskUpdate(value: unknown): value is ProjectTaskUpdateInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const input = value as Record<string, unknown>;
  const allowedKeys = new Set(["title", "estimated_hours", "is_billable", "status"]);
  if (Object.keys(input).length === 0 || Object.keys(input).some((key) => !allowedKeys.has(key))) return false;
  if ("title" in input && (typeof input.title !== "string" || !input.title.trim() || input.title.length > 255)) return false;
  if (
    "estimated_hours" in input &&
    (typeof input.estimated_hours !== "number" || !Number.isFinite(input.estimated_hours) || input.estimated_hours < 0)
  ) return false;
  if ("is_billable" in input && typeof input.is_billable !== "boolean") return false;
  if ("status" in input && typeof input.status !== "string") return false;
  return true;
}

export const PATCH = withProjectWriteAccess(async (request, context) => {
  const { projectId, taskId } = getTaskPathIds(request);
  if (!projectId || !taskId) {
    return NextResponse.json({ message: "Project id and task id are required." }, { status: 400 });
  }

  const input: unknown = await request.json().catch(() => null);
  if (!isValidTaskUpdate(input)) {
    return NextResponse.json({ message: "Provide one or more valid task fields to update." }, { status: 400 });
  }

  const apiInput = {
    ...input,
    ...(typeof input.title === "string" ? { title: input.title.trim() } : {}),
  };
  const task = await patchPyApi<ProjectTaskApiResponse, typeof apiInput>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}`,
    apiInput,
    context.accessToken,
  );

  return NextResponse.json(task);
}, async (request) => {
  const { projectId, taskId } = getTaskPathIds(request);
  const input: unknown = await request.json().catch(() => null);
  if (!projectId || !taskId || !isValidTaskUpdate(input)) {
    return NextResponse.json({ message: "Provide one or more valid task fields to update." }, { status: 400 });
  }

  const task = await updateDevelopmentProjectTask(projectId, taskId, {
    ...input,
    ...(typeof input.title === "string" ? { title: input.title.trim() } : {}),
  });
  if (!task) return NextResponse.json({ message: "Project task not found." }, { status: 404 });

  return NextResponse.json({
    id: task.id,
    code: task.taskCode,
    title: task.name,
    estimated_hours: task.estimatedHours,
    is_billable: task.billable,
    status: task.status ?? "NOT_STARTED",
  });
});

export const DELETE = withProjectWriteAccess(async (request, context) => {
  const { projectId, taskId } = getTaskPathIds(request);
  if (!projectId || !taskId) {
    return NextResponse.json({ message: "Project id and task id are required." }, { status: 400 });
  }

  await deletePyApi(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}`,
    context.accessToken,
  );
  return NextResponse.json({ success: true });
}, async (request) => {
  const { projectId, taskId } = getTaskPathIds(request);
  if (!projectId || !taskId) {
    return NextResponse.json({ message: "Project id and task id are required." }, { status: 400 });
  }

  const deleted = await deleteDevelopmentProjectTask(projectId, taskId);
  if (!deleted) return NextResponse.json({ message: "Project task not found." }, { status: 404 });
  return NextResponse.json({ success: true });
});
