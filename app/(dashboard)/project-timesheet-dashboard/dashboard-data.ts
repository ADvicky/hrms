import {
  defaultDailyGoal,
  defaultWeeklyGoal,
  type CadenceDay,
  type CumulativeDay,
  type TimesheetDashboard,
} from "@/app/type/timesheetDashboard";
import { addDays, getDateKey, getOfficeDate, getWeekDays } from "@/app/utils/timesheetUtils";

export const dailyGoal = defaultDailyGoal;
export const weeklyGoal = defaultWeeklyGoal;

export type { CadenceDay, CumulativeDay } from "@/app/type/timesheetDashboard";

export { getOfficeDate };

export function dailySheetHref(date: string) {
  return `/tasks-timesheets?date=${encodeURIComponent(date)}`;
}

export function emptyDashboardForDate(date: Date): TimesheetDashboard {
  const todayKey = getDateKey(date);
  const weekDays = getWeekDays(date);
  const days: CadenceDay[] = weekDays.map((day) => ({
    label: new Intl.DateTimeFormat("en", { weekday: "short" }).format(day).toUpperCase(),
    dateLabel: String(day.getDate()).padStart(2, "0"),
    dateKey: getDateKey(day),
    billable: 0,
    internal: 0,
    isToday: getDateKey(day) === todayKey,
  }));
  const cadence: CumulativeDay[] = weekDays.map((day, index) => ({
    day: days[index].label,
    current: 0,
    prior: 0,
    target: Math.min((index + 1) * dailyGoal, weeklyGoal),
  }));
  const dateLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });

  return {
    dailyGoal,
    weeklyGoal,
    clock: { state: "NOT_CLOCKED_IN", workMode: null, plannedMode: null, checkIn: null, checkOut: null },
    kpis: [],
    days,
    cadence,
    weekLabel: `${dateLabel.format(weekDays[0])} – ${dateLabel.format(addDays(weekDays[0], 6))}`,
    todayHours: 0,
    weeklyHours: 0,
    allocation: [],
    budgets: [],
    reviewQueue: null,
    reviewRows: [],
    presence: null,
    headcounts: [],
    departments: [],
  };
}
