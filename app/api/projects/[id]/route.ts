import { NextResponse, type NextRequest } from "next/server";

import { developmentProjects } from "@/app/data/developmentProjects";
import { putPyApi } from "@/app/lib/api/pythonApi";
import type { CreateProjectInput, Project } from "@/app/type/projectTypes";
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
  const project = await putPyApi<Project, CreateProjectInput>(
    `${projectsEndpoint}/${encodeURIComponent(projectId)}`,
    projectInput,
    context.accessToken,
  );

  return NextResponse.json(project);
});

const updateDevelopmentProject = async (request: NextRequest) => {
  const projectId = getProjectId(request);
  const projectIndex = developmentProjects.findIndex(
    (project) => project.id === projectId,
  );

  const projectInput = (await request.json()) as CreateProjectInput;
  const existingProject =
    projectIndex >= 0 ? developmentProjects[projectIndex] : null;
  const updatedProject: Project = {
    ...(existingProject ?? {}),
    ...projectInput,
    id: existingProject?.id ?? projectId,
    loggedHours: existingProject?.loggedHours ?? 0,
  };

  if (projectIndex >= 0) {
    developmentProjects[projectIndex] = updatedProject;
  } else {
    // Keep Zustand-only development projects editable after a server restart.
    developmentProjects.unshift(updatedProject);
  }

  return NextResponse.json(updatedProject);
};

export const PUT = isAuthBypassed
  ? updateDevelopmentProject
  : updatePythonProject;
