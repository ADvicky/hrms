export type TimeEntryGovernanceInput = {
  work_date: string;
  project_id: string;
  task_id: string | null;
  hours: number;
};

export type TimeEntryGovernanceResult = {
  passed: boolean;
  errors: string[];
  warnings: string[];
  daily_before: number;
  daily_after: number;
  week_after: number;
  project_budget_hours: number | null;
  budget_remaining: number | null;
  budget_consumed_percent: number | null;
  is_billable: boolean;
  billable_locked: boolean;
};
