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
  code?: string;
  name: string;
  client: string;
  lead: string;
  leadId?: string | null;
  remainingHours: number | null;
  status: string;
  color: string;
  billable?: boolean;
  billingModelName?: string | null;
  billableLocked?: boolean;
  taskLinkageRequired?: boolean;
  allowWeekendLogging?: boolean;
  defaultAssignedById?: string | null;
  assignableBy?: {
    id: string;
    fullName: string;
    jobTitle: string | null;
  }[];
  assignees?: string[];
  tasks: {
    id: string;
    name: string;
    code?: string;
    billable?: boolean;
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
