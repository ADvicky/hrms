import { NextResponse } from "next/server";
import { developmentProjectStaff } from "@/app/data/projectCreationDefaults";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectStaffMember } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const endpoint = process.env.PYTHON_PROJECT_STAFF_ENDPOINT?.trim() || "projects/staff";
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

export const GET = withProjectWriteAccess(
  async (_request, { accessToken }) =>
    NextResponse.json(await getPyApi<ProjectStaffMember[]>(endpoint, accessToken), privateResponse),
  async () => NextResponse.json(developmentProjectStaff, privateResponse),
);
