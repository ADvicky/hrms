import { NextResponse, type NextRequest } from "next/server";

import { setDevelopmentProjectStatus } from "@/app/data/developmentProjects";
import { patchPyApi } from "@/app/lib/api/pythonApi";
import {
  fromBackendProject,
  isProjectStatus,
  toBackendProjectStatus,
  type BackendProject,
} from "@/app/lib/api/projectBackendAdapter";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

function getProjectId(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const projectId = segments[segments.lastIndexOf("status") - 1];
  return projectId ? decodeURIComponent(projectId) : "";
}

async function readStatus(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const status = body && typeof body === "object" ? (body as { status?: unknown }).status : undefined;
  return isProjectStatus(status) ? status : null;
}

const invalidStatus = () => NextResponse.json({ message: "Choose a valid project status." }, { status: 400 });

/**
 * PATCH /projects/{id}/status. The Super Admin or the project's lead may change
 * the status in any state, including while the project details are locked.
 */
export const PATCH = withProjectWriteAccess(async (request, context) => {
  const projectId = getProjectId(request);
  if (!projectId) return NextResponse.json({ message: "Project id is required." }, { status: 400 });
  const status = await readStatus(request);
  if (!status) return invalidStatus();

  const project = await patchPyApi<BackendProject, { status: string }>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}/status`,
    { status: toBackendProjectStatus(status) },
    context.accessToken,
  );
  return NextResponse.json(fromBackendProject(project));
}, async (request) => {
  const status = await readStatus(request);
  if (!status) return invalidStatus();
  const project = await setDevelopmentProjectStatus(getProjectId(request), status);
  if (!project) return NextResponse.json({ message: "Project not found." }, { status: 404 });
  return NextResponse.json(project);
});
