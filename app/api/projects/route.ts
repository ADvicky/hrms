import {
  NextResponse,
  type NextRequest,
} from "next/server";
import { getServerSession } from "next-auth";

import {
  getPyApi,
  postPyApi,
} from "@/app/lib/api/pythonApi";
import {
  addDevelopmentProject,
  getDevelopmentProjects,
} from "@/app/data/developmentProjects";
import type {
  CreateProjectInput,
  Project,
} from "@/app/type/projectTypes";
import {
  projectDateOrderMessage,
  projectDatesOutOfOrder,
} from "@/app/utils/projectDates";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { authOptions } from "@/lib/auth/auth";
import { canViewDemoProject } from "@/lib/auth/demoAccounts";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const projectsEndpoint =
  process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

const getPythonProjects = withAuthApi(async (_request, context) => {
  const projects = await getPyApi<Project[]>(
    projectsEndpoint,
    context.accessToken,
  );

  return NextResponse.json(projects);
});

export const GET = isAuthBypassed
  ? async () => {
      const session = await getServerSession(authOptions);
      if (!session?.user?.id || session.refreshError) {
        return NextResponse.json({ message: "Sign in to view projects." }, { status: 401 });
      }
      const projects = await getDevelopmentProjects();
      return NextResponse.json(session.demo ? projects.filter(project => canViewDemoProject(session.user.id, project)) : projects);
    }
  : getPythonProjects;

export const POST = withProjectWriteAccess(async (request, context) => {
  const projectInput =
    (await request.json()) as CreateProjectInput;

  if (projectDatesOutOfOrder(projectInput.startDate, projectInput.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const project = await postPyApi<Project, CreateProjectInput>(
    projectsEndpoint,
    projectInput,
    context.accessToken,
  );

  return NextResponse.json(project, { status: 201 });
}, async (request: NextRequest) => {
  const projectInput =
    (await request.json()) as CreateProjectInput;

  if (
    !projectInput.name?.trim() ||
    !projectInput.client?.trim() ||
    !projectInput.lead?.trim() ||
    !projectInput.dueDate
  ) {
    return NextResponse.json(
      { message: "Please fill all required fields" },
      { status: 400 },
    );
  }

  if (projectDatesOutOfOrder(projectInput.startDate, projectInput.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const project = await addDevelopmentProject(projectInput);
  return NextResponse.json(project, { status: 201 });
});
