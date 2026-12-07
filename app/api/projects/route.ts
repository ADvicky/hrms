import {
  NextResponse,
  type NextRequest,
} from "next/server";
import {
  getPyApi,
  postPyApi,
} from "@/app/lib/api/pythonApi";
import { addDevelopmentProject } from "@/app/data/developmentProjects";
import type {
  CreateProjectInput,
} from "@/app/type/projectTypes";
import {
  fromBackendProject,
  getProjectLookups,
  toBackendProjectInput,
  type BackendProject,
  type BackendProjectPage,
} from "@/app/lib/api/projectBackendAdapter";
import {
  projectDateOrderMessage,
  projectDatesOutOfOrder,
} from "@/app/utils/projectDates";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const projectsEndpoint =
  process.env.PYTHON_PROJECTS_ENDPOINT || "projects";

async function getAllBackendProjects(accessToken: string) {
  const pageSize = 100;
  const separator = projectsEndpoint.includes("?") ? "&" : "?";
  const firstPage = await getPyApi<BackendProjectPage>(
    `${projectsEndpoint}${separator}page=1&page_size=${pageSize}`,
    accessToken,
  );
  const pageCount = Math.ceil(firstPage.total / (firstPage.page_size || pageSize));
  const remainingPages = await Promise.all(
    Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) =>
      getPyApi<BackendProjectPage>(
        `${projectsEndpoint}${separator}page=${index + 2}&page_size=${pageSize}`,
        accessToken,
      ),
    ),
  );

  return [...firstPage.items, ...remainingPages.flatMap((page) => page.items)];
}

const getPythonProjects = withAuthApi(async (_request, context) => {
  const projects = await getAllBackendProjects(context.accessToken);
  return NextResponse.json(projects.map(fromBackendProject));
});

export const GET = getPythonProjects;

export const POST = withProjectWriteAccess(async (request, context) => {
  const projectInput =
    (await request.json()) as CreateProjectInput;

  if (projectDatesOutOfOrder(projectInput.startDate, projectInput.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const lookups = await getProjectLookups(context.accessToken);
  const apiInput = toBackendProjectInput(projectInput, lookups);
  const project = await postPyApi<BackendProject, typeof apiInput>(
    projectsEndpoint,
    apiInput,
    context.accessToken,
  );

  return NextResponse.json(fromBackendProject(project), { status: 201 });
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
