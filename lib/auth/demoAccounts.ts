import type { Project } from "@/app/type/projectTypes";
import type { TimesheetRole } from "./timesheetRoles";

type DemoAccount = {
  id: string;
  username: string;
  name: string;
  role: TimesheetRole;
  projectIds?: readonly string[];
};

export const demoAccounts: readonly DemoAccount[] = [
  { id: "demo-hr_manager", username: "divya", name: "Divya M", role: "hr_manager" },
  { id: "demo-project_manager", username: "maya", name: "Maya Patel", role: "project_manager" },
  {
    id: "demo-employee", username: "soren", name: "Soren Lindqvist", role: "employee",
    projectIds: ["OPS-1000", "PRJ-2026-14", "PRJ-2026-08", "PRJ-2026-40"],
  },
  {
    id: "demo-clara", username: "clara", name: "Clara Evans", role: "employee",
    projectIds: ["OPS-1000", "PRJ-2026-14", "PRJ-2026-08", "PRJ-2026-31"],
  },
  { id: "demo-super_admin", username: "admin", name: "Vikram Rao", role: "super_admin" },
];

export function canViewDemoProject(userId: string, project: Project) {
  const account = demoAccounts.find(user => user.id === userId);
  if (!account || !account.projectIds) return true;
  if (project.status === "Draft") return false;
  return account.projectIds.includes(project.id) || project.lead === account.name ||
    Boolean(project.teamMembers?.some(member => member.id === account.id || member.name === account.name));
}
