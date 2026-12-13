import { NextResponse } from "next/server";

import { getDevelopmentNextProjectCode } from "@/app/data/developmentProjects";
import { getPyApi } from "@/app/lib/api/pythonApi";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const projectsEndpoint = process.env.PYTHON_PROJECTS_ENDPOINT || "projects";
const noStore = { headers: { "Cache-Control": "private, no-store" } };

/** GET /projects/next-code: a preview only; the backend assigns the real code on create. */
export const GET = withProjectWriteAccess(async (_request, { accessToken }) => {
  const result = await getPyApi<{ project_code: string }>(`${projectsEndpoint}/next-code`, accessToken);
  return NextResponse.json({ code: result.project_code }, noStore);
}, async () => NextResponse.json({ code: await getDevelopmentNextProjectCode() }, noStore));
