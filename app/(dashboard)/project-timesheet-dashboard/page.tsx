import type { Metadata } from "next";
import ProjectTimesheetDashboard from "./ProjectTimesheetDashboard";

export const metadata: Metadata = {
  title: "Project & Timesheet Dashboard | iProtecs",
};

export default function ProjectTimesheetDashboardPage() {
  return <ProjectTimesheetDashboard />;
}
