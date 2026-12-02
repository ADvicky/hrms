export type ProjectStatus =
  | "On Track"
  | "In Progress"
  | "At Risk"
  | "Planning"
  | "Draft";

export interface Project {
  id: string;
  name: string;
  client: string;
  description: string;
  domain: string;
  lead: string;
  staff: number;
  weeklyHours: number;
  loggedHours: number;
  budgetHours: number;
  status: ProjectStatus;
  dueDate: string;
}

export interface ProjectViewProps {
  projects: Project[];
  totalProjects: number;
}