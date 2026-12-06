export const timesheetRoles = {
  employee: "Employee",
  project_manager: "Project Manager",
  hr_manager: "HR Manager",
  super_admin: "Super Admin",
} as const;

export type TimesheetRole = keyof typeof timesheetRoles;

export function getTimesheetRole(role?: string): TimesheetRole {
  switch (role?.toLowerCase().replace(/[\s_-]+/g, "")) {
    case "admin":
    case "superadmin": return "super_admin";
    case "hr":
    case "hrmanager": return "hr_manager";
    case "pm":
    case "projectmanager": return "project_manager";
    default: return "employee";
  }
}

export const canReviewTimesheets = (role: string) => getTimesheetRole(role) !== "employee";

export function canManageProjects(role?: string) {
  const access = getTimesheetRole(role);
  return access === "project_manager" || access === "super_admin";
}
