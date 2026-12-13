import type {
  Project,
  ProjectPage,
  ProjectSummary,
  CreateProjectInput,
  ProjectCreationDefaults,
  ProjectStaffMember,
  ProjectTaskApiResponse,
  ProjectTaskInput,
  ProjectTaskUpdateInput,
  SaveProjectDraftInput,
} from "@/app/type/projectTypes";

const API_URL = "/api/projects";
const CREATE_DEFAULTS_API_URL = "/api/projects/create-defaults";
const STAFF_API_URL = "/api/projects/staff";
const SUMMARY_API_URL = `${API_URL}/summary`;
const DRAFTS_API_URL = `${API_URL}/drafts`;

// ======================================
// Reusable request function
// ======================================

async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {

  const response = await fetch(url, {
    ...options,

    credentials: "same-origin",

    headers: {
      ...(options.body
        ? { "Content-Type": "application/json" }
        : {}),

      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.message || "Something went wrong"
    );
  }

  return response.json();
}

async function requestText(url: string): Promise<string> {
  const response = await fetch(url, {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    headers: { Accept: "text/csv, text/plain" },
  });

  const body = await response.text();
  if (!response.ok) {
    let message = body || "Could not export projects.";
    try {
      const error = JSON.parse(body) as { message?: unknown; detail?: unknown };
      if (typeof error.message === "string") message = error.message;
      else if (typeof error.detail === "string") message = error.detail;
    } catch {
      // Keep a plain text backend error as-is.
    }
    throw new Error(message);
  }

  return body;
}

// ======================================
// GET Projects
// ======================================

export function getProjects(): Promise<Project[]> {
  return request<Project[]>(API_URL, {
    method: "GET",
    cache: "no-store",
  });
}

export type ProjectPageQuery = {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
  domain?: string;
  clientName?: string;
  sort?: string;
  order?: "asc" | "desc";
};

export function getProjectPage(query: ProjectPageQuery): Promise<ProjectPage> {
  const params = new URLSearchParams({
    page: String(query.page),
    page_size: String(query.pageSize),
  });
  if (query.search?.trim()) params.set("search", query.search.trim());
  if (query.status) params.set("status", query.status);
  if (query.domain) params.set("domain", query.domain);
  if (query.clientName?.trim()) params.set("client", query.clientName.trim());
  if (query.sort) params.set("sort", query.sort);
  if (query.order) params.set("order", query.order);

  return request<ProjectPage>(`${API_URL}?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });
}

export function getProjectSummary(): Promise<ProjectSummary> {
  return request<ProjectSummary>(SUMMARY_API_URL, {
    method: "GET",
    cache: "no-store",
  });
}

export type ProjectExportQuery = {
  search?: string;
  status?: string;
  domain?: string;
  clientName?: string;
  leadId?: string;
};

export function exportProjectsCsv(query: ProjectExportQuery): Promise<string> {
  const params = new URLSearchParams();
  if (query.search?.trim()) params.set("search", query.search.trim());
  if (query.status) params.set("status", query.status);
  if (query.domain) params.set("domain", query.domain);
  if (query.clientName?.trim()) params.set("client", query.clientName.trim());
  if (query.leadId) params.set("lead_id", query.leadId);

  const suffix = params.size ? `?${params.toString()}` : "";
  return requestText(`${API_URL}/export${suffix}`);
}

export function getProjectById(id: string): Promise<Project> {
  return request<Project>(`${API_URL}/${encodeURIComponent(id)}`, {
    method: "GET",
    cache: "no-store",
  });
}

export function getProjectCreationDefaults(): Promise<ProjectCreationDefaults> {
  return request<ProjectCreationDefaults>(CREATE_DEFAULTS_API_URL, {
    method: "GET",
  });
}

export async function getProjectStaff(): Promise<ProjectStaffMember[]> {
  const employees = await request<ProjectStaffMember[]>(STAFF_API_URL, {
    cache: "no-store",
  });

  if (process.env.NODE_ENV === "development") {
    console.log(`[GET /employees] Received ${employees.length} employees:`, employees);
  }

  return employees;
}

// ======================================
// POST Project
// ======================================

export function createProject(
  data: CreateProjectInput
): Promise<Project> {

  return request<Project>(API_URL, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateProject(
  id: string,
  data: CreateProjectInput,
): Promise<Project> {
  return request<Project>(`${API_URL}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

/** PATCH /projects/{id}/status: allowed for the Super Admin or the project's lead in any status. */
export function updateProjectStatus(
  id: string,
  status: Project["status"],
): Promise<Project> {
  return request<Project>(`${API_URL}/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

/** Preview of the code the backend will assign to the next project. */
export function getNextProjectCode(): Promise<{ code: string }> {
  return request<{ code: string }>(`${API_URL}/next-code`, {
    method: "GET",
    cache: "no-store",
  });
}

export function getProjectTasks(projectId: string): Promise<ProjectTaskApiResponse[]> {
  return request<ProjectTaskApiResponse[]>(
    `${API_URL}/${encodeURIComponent(projectId)}/tasks`,
    { method: "GET", cache: "no-store" },
  );
}

export function addProjectTask(
  projectId: string,
  task: ProjectTaskInput,
): Promise<ProjectTaskApiResponse> {
  return request<ProjectTaskApiResponse>(
    `${API_URL}/${encodeURIComponent(projectId)}/tasks`,
    {
      method: "POST",
      body: JSON.stringify(task),
    },
  );
}

export function updateProjectTask(
  projectId: string,
  taskId: string,
  task: ProjectTaskUpdateInput,
): Promise<ProjectTaskApiResponse> {
  return request<ProjectTaskApiResponse>(
    `${API_URL}/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(task),
    },
  );
}

export function deleteProjectTask(
  projectId: string,
  taskId: string,
): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(
    `${API_URL}/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}`,
    { method: "DELETE" },
  );
}

export function deleteProject(id: string): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`${API_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function saveProjectDraft(draft: SaveProjectDraftInput): Promise<Project> {
  return request<Project>(DRAFTS_API_URL, {
    method: "POST",
    body: JSON.stringify(draft),
  });
}
