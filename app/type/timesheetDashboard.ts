import type { TimesheetRow, WorkMode } from "./timesheetTypes";

export const defaultDailyGoal = 8;
export const defaultWeeklyGoal = 40;

export type CadenceDay = {
  label: string;
  dateLabel: string;
  dateKey: string;
  billable: number;
  internal: number;
  isToday: boolean;
};

export type CumulativeDay = {
  day: string;
  /** Null for days still to come. */
  current: number | null;
  prior: number;
  target: number;
};

export type DepartmentLoad = {
  name: string;
  headcount: number;
  allocatedHours: number;
  capacityHours: number;
};

export type DepartmentHeadcount = {
  name: string;
  headcount: number;
  capacityHours?: number;
};

export type WorkforcePresence = {
  onSite: number;
  remote: number;
  clientSite: number;
};

export type DashboardKpi = {
  key: string;
  label: string;
  value: number;
  of: number | null;
  caption: string;
  trend: number[];
  alert: boolean;
};

export type AllocationSlice = { id: string; label: string; hours: number };

export type BudgetBand = "GREEN" | "AMBER" | "RED";

export type BudgetUtilization = {
  projectId: string;
  name: string;
  loggedHours: number;
  budgetHours: number;
  percent: number;
  band: BudgetBand;
};

export type ReviewQueueItem = {
  id: string;
  employee: string;
  weekLabel: string;
  hours: number;
  projects: string[];
  late: boolean;
};

export type ClockState = {
  state: "NOT_CLOCKED_IN" | "ACTIVE" | "CLOCKED_OUT";
  workMode: WorkMode | null;
  plannedMode: WorkMode | null;
  checkIn: string | null;
  checkOut: string | null;
};

export type TimesheetDashboard = {
  fullName?: string;
  dailyGoal: number;
  weeklyGoal: number;
  clock: ClockState;
  kpis: DashboardKpi[];
  days: CadenceDay[];
  cadence: CumulativeDay[];
  weekLabel: string;
  todayHours: number;
  weeklyHours: number;
  allocation: AllocationSlice[];
  budgets: BudgetUtilization[];
  /** Sheets waiting for the viewer's review; null for roles that do not review. */
  reviewQueue: { total: number; items: ReviewQueueItem[] } | null;
  /** The viewer's own entries marked In Review, used when there is no review queue. */
  reviewRows: TimesheetRow[];
  /** Null for roles that cannot see who is at work. */
  presence: WorkforcePresence | null;
  headcounts: DepartmentHeadcount[];
  departments: DepartmentLoad[];
};
