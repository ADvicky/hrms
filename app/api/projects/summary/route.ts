import { NextResponse } from "next/server";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectSummary } from "@/app/type/projectTypes";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const summaryEndpoint = process.env.PYTHON_PROJECT_SUMMARY_ENDPOINT?.trim() || "projects/summary";

export const GET = withAuthApi(async (_request, { accessToken }) => {
  const summary = await getPyApi<ProjectSummary>(summaryEndpoint, accessToken);
  return NextResponse.json(summary, {
    headers: { "Cache-Control": "private, no-store" },
  });
});
