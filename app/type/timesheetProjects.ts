export type LoggableProjectTask = {
  id: string;
  code: string;
  title: string;
  status: string;
  is_billable: boolean;
};

export type LoggableProjectAssignee = {
  id: string;
  full_name: string;
  job_title: string | null;
};

export type LoggableProject = {
  id: string;
  project_code: string;
  name: string;
  client_name: string | null;
  status: string;
  billing_model_name: string | null;
  is_billable: boolean;
  billable_locked: boolean;
  budgeted_hours: number | null;
  hours_left: number | null;
  allow_weekend_logging: boolean;
  enforce_task_linkage: boolean;
  tasks: LoggableProjectTask[];
  assignable_by: LoggableProjectAssignee[];
  default_assigned_by_id: string | null;
};
