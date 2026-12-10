import { NextResponse } from "next/server";
import { developmentProjectStaff } from "@/app/data/projectCreationDefaults";
import { getProjectEmployees } from "@/app/lib/api/projectBackendAdapter";
import type { ProjectStaffMember } from "@/app/type/projectTypes";
import { withProjectWriteAccess } from "@/lib/auth/projectWriteAccess";

const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

export const GET = withProjectWriteAccess(
  async (_request, { accessToken }) => {
    const employees = await getProjectEmployees(accessToken);
    const staff: ProjectStaffMember[] = employees.map((employee) => ({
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
