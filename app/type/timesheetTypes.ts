export type TaskStatus =
  | "In Progress"
  | "In Review"
  | "Blocked"
  | "Completed";

export type WorkMode =
  | "Remote"
  | "On-Site"
  | "Client Site";

export interface Project {
  id: string;
  name: string;
  client: string;
  lead: string;
  remainingHours: number;
  status: string;
  color: string;
  billable?: boolean;
  assignees?: string[];
  tasks: {
    id: string;
    name: string;
  }[];
}

export interface TimesheetRow {
  id: string;
  projectId: string;
  taskId: string;
  description: string;
  status: TaskStatus;
  mode: WorkMode;
  billable: boolean;
  hours: number[];
}

export type WeeklyTimesheetData = Record<
  string,
  TimesheetRow[]
>;
