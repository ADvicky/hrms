import { NextResponse } from "next/server";
import { developmentProjectStaff } from "@/app/data/projectCreationDefaults";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { ProjectStaffMember } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const endpoint = process.env.PYTHON_PROJECT_STAFF_ENDPOINT?.trim() || "employees/directory?page=1&page_size=100";
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

export const GET = withProjectWriteAccess(
  async (_request, { accessToken }) => {
    const directory = await getPyApi<{ items: { id: string; full_name: string; job_title: string | null; work_email: string; department: string | null }[] }>(endpoint, accessToken);
    const staff: ProjectStaffMember[] = directory.items.map((employee) => ({
      id: employee.id,
      name: employee.full_name,
      designation: employee.job_title ?? "Team Member",
      email: employee.work_email,
      department: employee.department ?? "",
    }));
    return NextResponse.json(staff, privateResponse);
  },
  async () => NextResponse.json(developmentProjectStaff, privateResponse),
);
