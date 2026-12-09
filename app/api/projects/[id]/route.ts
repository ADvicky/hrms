import { NextResponse, type NextRequest } from "next/server";

import {
  deleteDevelopmentProject,
  getDevelopmentProjectByIdForUser,
  updateDevelopmentProject,
} from "@/app/data/developmentProjects";
import { deletePyApi, getPyApi, patchPyApi } from "@/app/lib/api/pythonApi";
import {
  diffBackendProjectUpdate,
  fromBackendProject,
  getProjectLookups,
  toBackendProjectUpdateInput,
  type BackendProject,
} from "@/app/lib/api/projectBackendAdapter";
import type { CreateProjectInput } from "@/app/type/projectTypes";
import {
  projectDateOrderMessage,
  projectDatesOutOfOrder,
} from "@/app/utils/projectDates";
import {
  withProjectReadAccess,
  withProjectWriteAccess,
} from "@/lib/auth/projectWriteAccess";

const projectsEndpoint =
  process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

const getProjectId = (request: NextRequest) => {
  const projectId = request.nextUrl.pathname.split("/").filter(Boolean).at(-1);
  return projectId ? decodeURIComponent(projectId) : "";
};

export const GET = withProjectReadAccess(async (request, context) => {
  const projectId = getProjectId(request);
  const project = await getPyApi<BackendProject>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}`,
    context.accessToken,
  );

  return NextResponse.json(fromBackendProject(project));
}, async (request, user) => {
  const projectId = getProjectId(request);
  const project = await getDevelopmentProjectByIdForUser(projectId, user.userId);
  if (!project) return NextResponse.json({ message: "Project not found." }, { status: 404 });
  return NextResponse.json(project);
});



export const PATCH = withProjectWriteAccess(async (request, context) => {

console.log("PATCH request received for project update");
  const projectId = getProjectId(request);
  const projectInput = (await request.json()) as CreateProjectInput;
  if (projectDatesOutOfOrder(projectInput.startDate, projectInput.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const [currentProject, lookups] = await Promise.all([
    getPyApi<BackendProject>(
      `${projectsEndpoint}/${encodeURIComponent(projectId)}`,
      context.accessToken,
    ),
    getProjectLookups(context.accessToken),
  ]);
  const desiredInput = toBackendProjectUpdateInput(projectInput, lookups);
  const apiInput = diffBackendProjectUpdate(currentProject, desiredInput);
  if (Object.keys(apiInput).length === 0) {
    return NextResponse.json(fromBackendProject(currentProject));
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[Projects API] PATCH fields", Object.keys(apiInput));
  }

  const project = await patchPyApi<BackendProject, typeof apiInput>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}`,
    apiInput,
    context.accessToken,
  );

  return NextResponse.json(fromBackendProject(project));
}, async (request: NextRequest) => {
  const projectId = getProjectId(request);
  const projectInput = (await request.json()) as CreateProjectInput;
  const updatedProject = await updateDevelopmentProject(projectId, projectInput);
  if (!updatedProject) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  return NextResponse.json(updatedProject);
});

export const DELETE = withProjectWriteAccess(async (request, context) => {
  const projectId = getProjectId(request);
  if (!projectId) {
    return NextResponse.json({ message: "Project id is required." }, { status: 400 });
  }

  await deletePyApi(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}`,
    context.accessToken,
  );

  return NextResponse.json({ success: true });
}, async (request: NextRequest) => {
  const projectId = getProjectId(request);
  const deleted = await deleteDevelopmentProject(projectId);
  if (!deleted) {
    return NextResponse.json({ message: "Project not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
});
