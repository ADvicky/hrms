import { NextResponse } from "next/server";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { LoggableProject } from "@/app/type/timesheetProjects";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const timeEntriesEndpoint = process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries";
const projectsEndpoint = process.env.PYTHON_TIME_ENTRIES_PROJECTS_ENDPOINT?.trim()
  || `${timeEntriesEndpoint}/projects`;

export const GET = withAuthApi(async (_request, { accessToken }) => {
  const projects = await getPyApi<LoggableProject[]>(projectsEndpoint, accessToken);
  return NextResponse.json(projects, {
    headers: { "Cache-Control": "private, no-store" },
  });
});
