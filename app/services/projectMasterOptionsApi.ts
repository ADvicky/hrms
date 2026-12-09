import type {
  ProjectMasterOption,
  ProjectMasterOptionInput,
  ProjectMasterOptionKind,
  ProjectMasterOptions,
} from "@/app/type/projectTypes";

const API_URL = "/api/project-master-options";

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...options,
    credentials: "same-origin",
    cache: "no-store",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null) as { message?: string } | null;
    throw new Error(error?.message || "Could not update project master options.");
  }

  return response.json() as Promise<T>;
}

export function getProjectMasterOptions(): Promise<ProjectMasterOptions> {
  return request<ProjectMasterOptions>(API_URL);
}

export function createProjectMasterOption(
  kind: ProjectMasterOptionKind,
  input: ProjectMasterOptionInput,
): Promise<ProjectMasterOption> {
  return request<ProjectMasterOption>(`${API_URL}/${kind}`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateProjectMasterOption(
  kind: ProjectMasterOptionKind,
  id: string,
  input: ProjectMasterOptionInput,
): Promise<ProjectMasterOption> {
  return request<ProjectMasterOption>(`${API_URL}/${kind}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function deleteProjectMasterOption(
  kind: ProjectMasterOptionKind,
  id: string,
): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`${API_URL}/${kind}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
