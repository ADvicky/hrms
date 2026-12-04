import type {
  Project,
  CreateProjectInput,
  ProjectCreationDefaults,
  SaveProjectDraftInput,
} from "@/app/type/projectTypes";

const API_URL = "/api/projects";
const CREATE_DEFAULTS_API_URL = "/api/projects/create-defaults";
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

// ======================================
// GET Projects
// ======================================

export function getProjects(): Promise<Project[]> {
  return request<Project[]>(API_URL, {
    method: "GET",
  });
}

export function getProjectCreationDefaults(): Promise<ProjectCreationDefaults> {
  return request<ProjectCreationDefaults>(CREATE_DEFAULTS_API_URL, {
    method: "GET",
  });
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
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function saveProjectDraft(draft: SaveProjectDraftInput): Promise<Project> {
  return request<Project>(DRAFTS_API_URL, {
    method: "POST",
    body: JSON.stringify(draft),
  });
}
