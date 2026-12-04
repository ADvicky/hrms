export type DailyTaskStatus =
  | "In Progress"
  | "In Review"
  | "Blocked"
  | "Completed";

export type WorkMode =
  | "Remote"
  | "Client Site"
  | "On-Site";

export interface DailyTaskEntry {
  id: string;
  date: string;

  projectId: string;
  taskId: string;

  description: string;
  assignedBy: string;

  status: DailyTaskStatus;
  mode: WorkMode;
  billable: boolean;

  login: string;
  logout: string;
}