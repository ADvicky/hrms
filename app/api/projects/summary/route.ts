import { NextResponse } from "next/server";
import { getDevelopmentProjectSummary } from "@/app/data/developmentProjects";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectSummary } from "@/app/type/projectTypes";
import { withProjectReadAccess } from "@/lib/auth/projectWriteAccess";

const summaryEndpoint = process.env.PYTHON_PROJECT_SUMMARY_ENDPOINT?.trim() || "projects/summary";

export const GET = withProjectReadAccess(async (_request, { accessToken }) => {
  const summary = await getPyApi<ProjectSummary>(summaryEndpoint, accessToken);
  return NextResponse.json(summary, {
    headers: { "Cache-Control": "private, no-store" },
  });
}, async (_request, user) => NextResponse.json(
  await getDevelopmentProjectSummary(user.userId),
  { headers: { "Cache-Control": "private, no-store" } },
));
