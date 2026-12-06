import "server-only";

import type { TimesheetActivity } from "@/app/type/timesheetActivity";
import { defaultDailyGoal as dailyGoal, defaultWeeklyGoal as weeklyGoal, type CumulativeDay, type TimesheetDashboard } from "@/app/type/timesheetDashboard";
import { addDays, getDateKey, getWeekDays, getWeekStart } from "@/app/utils/timesheetUtils";

const departments = [
  { name: "Cloud & DevOps", onSite: 1, remote: 1, allocatedHours: 90 },
  { name: "Engineering", onSite: 1, remote: 1, allocatedHours: 64 },
  { name: "Operations", onSite: 1, remote: 0, allocatedHours: 33 },
  { name: "IT", onSite: 0, remote: 1, allocatedHours: 28 },
  { name: "Design", onSite: 0, remote: 1, allocatedHours: 24 },
  { name: "Human Resources", onSite: 1, remote: 0, allocatedHours: 15 },
].map((department) => {
  const headcount = department.onSite + department.remote;
  return { ...department, headcount, capacityHours: headcount * weeklyGoal };
});

const dateLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });
const weekdayLabel = new Intl.DateTimeFormat("en", { weekday: "short" });

export function getDevelopmentTimesheetDashboard(today: Date, activity: TimesheetActivity): TimesheetDashboard {
  const weekStart = getWeekStart(today);
  const rows = activity.drafts.find(draft => draft.week === getDateKey(weekStart))?.rows ?? [];
  const todayKey = getDateKey(today);
  const loggedByDate = new Map<string, { billable: number; internal: number }>();
  for (const log of activity.logs) {
    const hours = loggedByDate.get(log.date) ?? { billable: 0, internal: 0 };
    hours[log.billable ? "billable" : "internal"] += log.hours;
    loggedByDate.set(log.date, hours);
  }
  const loggedHours = (date: string) => {
    const hours = loggedByDate.get(date);
    return hours ? hours.billable + hours.internal : 0;
  };

  const weekDays = getWeekDays(today);
  const days = weekDays.map((day, index) => {
    const dateKey = getDateKey(day);
    const hours = rows.reduce((total, row) => {
      const category = row.billable ? "billable" : "internal";
      total[category] += row.hours[index] ?? 0;
      return total;
    }, { billable: 0, internal: 0 });

    return {
      label: weekdayLabel.format(day).toUpperCase(),
      dateLabel: String(day.getDate()).padStart(2, "0"),
      dateKey,
      isToday: dateKey === todayKey,
      ...(rows.length ? hours : loggedByDate.get(dateKey) ?? hours),
    };
  });

  let current = 0;
  let prior = 0;
  const cadence = days.map((day, index): CumulativeDay => {
    if (day.dateKey <= todayKey) current += loggedHours(day.dateKey);
    prior += loggedHours(getDateKey(addDays(weekDays[index], -7)));

    return {
      day: day.label,
      current,
      prior,
      target: Math.min((index + 1) * dailyGoal, weeklyGoal),
    };
  });

  return {
    dailyGoal,
    weeklyGoal,
    departments,
    days,
    cadence,
    weekLabel: `${dateLabel.format(weekStart)} – ${dateLabel.format(addDays(weekStart, 6))}`,
    todayHours: loggedHours(todayKey),
    weeklyHours: days.reduce((total, day) => total + day.billable + day.internal, 0),
    reviewRows: rows.filter((row) => row.status === "In Review"),
  };
}
