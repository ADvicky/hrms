import type { LoggableProject } from "@/app/type/timesheetProjects";

export async function getLoggableProjects(): Promise<LoggableProject[]> {
  const response = await fetch("/api/timesheets/projects", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Could not load projects available for time entry.");
  }

  return response.json();
}
