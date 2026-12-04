import { NextResponse, type NextRequest } from "next/server";

import { updateDevelopmentProject } from "@/app/data/developmentProjects";
import { putPyApi } from "@/app/lib/api/pythonApi";
import type { CreateProjectInput, Project } from "@/app/type/projectTypes";
import {
  projectDateOrderMessage,
  projectDatesOutOfOrder,
} from "@/app/utils/projectDates";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const projectsEndpoint =
  process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

const getProjectId = (request: NextRequest) => {
  const projectId = request.nextUrl.pathname.split("/").filter(Boolean).at(-1);
  return projectId ? decodeURIComponent(projectId) : "";
};

const updatePythonProject = withAuthApi(async (request, context) => {
  const projectId = getProjectId(request);
  const projectInput = (await request.json()) as CreateProjectInput;
  if (projectDatesOutOfOrder(projectInput.startDate, projectInput.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const project = await putPyApi<Project, CreateProjectInput>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}`,
    projectInput,
    context.accessToken,
  );

  return NextResponse.json(project);
});

const updateMockProject = async (request: NextRequest) => {
  const projectId = getProjectId(request);
  const projectInput = (await request.json()) as CreateProjectInput;
  const updatedProject = await updateDevelopmentProject(projectId, projectInput);
  if (!updatedProject) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  return NextResponse.json(updatedProject);
};

export const PUT = isAuthBypassed
  ? updateMockProject
  : updatePythonProject;
