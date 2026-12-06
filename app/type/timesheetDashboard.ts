import type { TimesheetRow } from "./timesheetTypes";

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
  current: number;
  prior: number;
  target: number;
};

export type WorkforceDepartment = {
  name: string;
  onSite: number;
  remote: number;
  headcount: number;
  allocatedHours: number;
  capacityHours: number;
};

export type TimesheetDashboard = {
  dailyGoal: number;
  weeklyGoal: number;
  days: CadenceDay[];
  cadence: CumulativeDay[];
  weekLabel: string;
  todayHours: number;
  weeklyHours: number;
  reviewRows: TimesheetRow[];
  departments: WorkforceDepartment[];
};
