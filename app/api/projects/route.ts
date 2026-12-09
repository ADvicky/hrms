import {
  NextResponse,
  type NextRequest,
} from "next/server";
import {
  getPyApi,
  postPyApi,
} from "@/app/lib/api/pythonApi";
import {
  addDevelopmentProject,
  getDevelopmentProjectsForUser,
} from "@/app/data/developmentProjects";
import type {
  CreateProjectInput,
  ProjectStatus,
} from "@/app/type/projectTypes";
import {
  fromBackendProject,
  getProjectClients,
  getProjectPractices,
  getProjectLookups,
  toBackendProjectInput,
  type BackendProject,
  type BackendProjectPage,
} from "@/app/lib/api/projectBackendAdapter";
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

const backendProjectStatuses = new Set([
  "DRAFT",
  "PLANNING",
  "IN_PROGRESS",
  "ON_TRACK",
  "AT_RISK",
  "COMPLETED",
]);
const backendProjectSorts = new Set([
  "created_at",
  "name",
  "project_code",
  "target_end_date",
  "status",
]);
const projectStatusToApi: Record<ProjectStatus, string> = {
  Draft: "DRAFT",
  Planning: "PLANNING",
  "In Progress": "IN_PROGRESS",
  "On Track": "ON_TRACK",
  "At Risk": "AT_RISK",
  Completed: "COMPLETED",
};

export const GET = withProjectReadAccess(async (request, context) => {
  const query = request.nextUrl.searchParams;
  if (query.has("page") || query.has("page_size")) {
    const page = Number(query.get("page") ?? 1);
    const pageSize = Number(query.get("page_size") ?? 20);
    if (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
      return NextResponse.json({ message: "Page must be positive and page size must be between 1 and 100." }, { status: 400 });
    }

    const status = query.get("status")?.toUpperCase();
    if (status && !backendProjectStatuses.has(status)) {
      return NextResponse.json({ message: "Choose a valid project status." }, { status: 400 });
    }
    const sort = query.get("sort") ?? "created_at";
    const order = query.get("order") ?? "desc";
    if (!backendProjectSorts.has(sort) || (order !== "asc" && order !== "desc")) {
      return NextResponse.json({ message: "Choose a valid project sort order." }, { status: 400 });
    }

    const [practices, clients] = await Promise.all([
      getProjectPractices(context.accessToken),
      getProjectClients(context.accessToken),
    ]);
    const params = new URLSearchParams({
      page: String(page),
      page_size: String(pageSize),
      sort,
      order,
    });
    const search = query.get("search")?.trim();
    if (search) params.set("search", search);
    if (status) params.set("status", status);

    const clientName = query.get("client")?.trim();
    const requestedClientId = query.get("client_id")?.trim();
    const selectedClient = clientName
      ? clients.find((client) => client.name.toLocaleLowerCase() === clientName.toLocaleLowerCase())
      : clients.find((client) => client.id === requestedClientId);
    if (clientName || requestedClientId) {
      if (!selectedClient) {
        return NextResponse.json({
          items: [],
          total: 0,
          page,
          page_size: pageSize,
          status_counts: {},
          domains: practices.map((item) => item.name),
          clients,
        });
      }
      params.set("client_id", selectedClient.id);
    }

    const domain = query.get("domain")?.trim();
    if (domain) {
      const practice = practices.find((item) => item.name.toLocaleLowerCase() === domain.toLocaleLowerCase());
      if (!practice) {
        return NextResponse.json({
          items: [],
          total: 0,
          page,
          page_size: pageSize,
          status_counts: {},
          domains: practices.map((item) => item.name),
          clients,
        });
      }
      params.set("practice_id", practice.id);
    }

    if (process.env.NODE_ENV === "development") {
      console.info("[Projects API] Forwarding project list query", {
        page,
        page_size: pageSize,
        search: search || undefined,
        status,
        client: clientName || undefined,
        client_id: selectedClient?.id,
        domain: domain || undefined,
        sort,
        order,
      });
    }

    const pageRequest = getPyApi<BackendProjectPage>(
      `${projectsEndpoint}${projectsEndpoint.includes("?") ? "&" : "?"}${params.toString()}`,
      context.accessToken,
    );
    const pageData = await pageRequest;
    return NextResponse.json({
      items: pageData.items.map(fromBackendProject),
      total: pageData.total,
      page: pageData.page || page,
      page_size: pageData.page_size || pageSize,
      status_counts: pageData.status_counts ?? {},
      domains: practices.map((item) => item.name),
      clients,
    });
  }

  const projects = await getAllBackendProjects(context.accessToken);
  return NextResponse.json(projects.map(fromBackendProject));
}, async (request, user) => {
  const query = request.nextUrl.searchParams;
  const page = Number(query.get("page") ?? 1);
  const pageSize = Number(query.get("page_size") ?? 20);
  const sort = query.get("sort") ?? "created_at";
  const order = query.get("order") ?? "desc";

  if (
    (query.has("page") || query.has("page_size")) &&
    (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100)
  ) {
    return NextResponse.json(
      { message: "Page must be positive and page size must be between 1 and 100." },
      { status: 400 },
    );
  }
  if (
    (query.has("page") || query.has("page_size")) &&
    (!backendProjectSorts.has(sort) || (order !== "asc" && order !== "desc"))
  ) {
    return NextResponse.json({ message: "Choose a valid project sort order." }, { status: 400 });
  }

  const status = query.get("status")?.toUpperCase();
  if (status && !backendProjectStatuses.has(status)) {
    return NextResponse.json({ message: "Choose a valid project status." }, { status: 400 });
  }

  const allProjects = await getDevelopmentProjectsForUser(user.userId);
  const search = query.get("search")?.trim().toLocaleLowerCase();
  const client = query.get("client")?.trim().toLocaleLowerCase();
  const clientId = query.get("client_id")?.trim();
  const domain = query.get("domain")?.trim().toLocaleLowerCase();
  const practiceId = query.get("practice_id")?.trim();
  const leadId = query.get("lead_id")?.trim();

  const filteredWithoutStatus = allProjects.filter((project) => {
    if (search && !`${project.name} ${project.id}`.toLocaleLowerCase().includes(search)) return false;
    if (client && project.client.toLocaleLowerCase() !== client) return false;
    if (clientId && project.client !== clientId) return false;
    if (domain && project.domain.toLocaleLowerCase() !== domain) return false;
    if (practiceId && project.domain !== practiceId) return false;
    if (leadId && String(project.managerId ?? "") !== leadId) return false;
    return true;
  });

  const statusCounts = Object.fromEntries(
    [...backendProjectStatuses].map((projectStatus) => [
      projectStatus,
      filteredWithoutStatus.filter((project) => projectStatusToApi[project.status] === projectStatus).length,
    ]),
  );
  const filteredProjects = status
    ? filteredWithoutStatus.filter((project) => projectStatusToApi[project.status] === status)
    : filteredWithoutStatus;

  const sortedProjects = [...filteredProjects];
  if (sort === "created_at") {
    if (order === "asc") sortedProjects.reverse();
  } else {
    sortedProjects.sort((left, right) => {
      let comparison = 0;
      if (sort === "name") comparison = left.name.localeCompare(right.name);
      if (sort === "project_code") comparison = left.id.localeCompare(right.id);
      if (sort === "target_end_date") comparison = left.dueDate.localeCompare(right.dueDate);
      if (sort === "status") comparison = projectStatusToApi[left.status].localeCompare(projectStatusToApi[right.status]);
      return order === "asc" ? comparison : -comparison;
    });
  }

  if (!query.has("page") && !query.has("page_size")) {
    return NextResponse.json(sortedProjects);
  }

  const clients = [...new Set(allProjects.map((project) => project.client))]
    .filter(Boolean)
    .map((name) => ({ id: name, name }));
  const domains = [...new Set(allProjects.map((project) => project.domain))].filter(Boolean);
  const start = (page - 1) * pageSize;

  return NextResponse.json({
    items: sortedProjects.slice(start, start + pageSize),
    total: sortedProjects.length,
    page,
    page_size: pageSize,
    status_counts: statusCounts,
    domains,
    clients,
  });
});

export const POST = withProjectWriteAccess(async (request, context) => {
  const projectInput =
    (await request.json()) as CreateProjectInput;

  if (projectDatesOutOfOrder(projectInput.startDate, projectInput.dueDate)) {
    return NextResponse.json({ message: projectDateOrderMessage }, { status: 400 });
  }

  const lookups = await getProjectLookups(context.accessToken);
  let apiInput: ReturnType<typeof toBackendProjectInput>;
  try {
    apiInput = toBackendProjectInput(projectInput, lookups);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Project options are invalid." },
      { status: 400 },
    );
  }

  if (projectInput.status !== "Draft" && (!apiInput.client_id || !apiInput.billing_model_id)) {
    return NextResponse.json(
      { message: "Select an active client and commercial billing model before creating this project." },
      { status: 400 },
    );
  }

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
