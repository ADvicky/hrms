import { initialDailyTasks } from "@/app/data/dailyTaskData";
import { initialWeeklyData } from "@/app/data/timesheetData";
import { calculateTaskHours } from "@/app/utils/dailyTaskUtils";
import { addDays, getDateKey, getWeekDays, getWeekStart } from "@/app/utils/timesheetUtils";

export const dailyGoal = 8;
export const weeklyGoal = 40;

export function dailySheetHref(date: string) {
  return `/tasks-timesheets?date=${encodeURIComponent(date)}#daily-task-sheet`;
}

export type CumulativeDay = {
  day: string;
  current: number;
  prior: number;
  target: number;
};

const sampleLoggedHours = new Map<string, number>();
for (const task of initialDailyTasks) {
  const logged = calculateTaskHours(task.login, task.logout);
  sampleLoggedHours.set(task.date, (sampleLoggedHours.get(task.date) ?? 0) + logged);
}

export const sampleDepartments = [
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

export function getOfficeDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const part = (name: string) => Number(parts.find(({ type }) => type === name)?.value);

  return new Date(part("year"), part("month") - 1, part("day"));
}

const dateLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });
const weekdayLabel = new Intl.DateTimeFormat("en", { weekday: "short" });

export function getDashboardWeek(today: Date) {
  const weekStart = getWeekStart(today);
  const rows = initialWeeklyData[getDateKey(weekStart)] ?? [];
  const todayKey = getDateKey(today);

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
      ...hours,
    };
  });

  let current = 0;
  let prior = 0;
  const cadence = days.map((day, index): CumulativeDay => {
    if (day.dateKey <= todayKey) current += sampleLoggedHours.get(day.dateKey) ?? 0;
    prior += sampleLoggedHours.get(getDateKey(addDays(weekDays[index], -7))) ?? 0;

    return {
      day: day.label,
      current,
      prior,
      target: Math.min((index + 1) * dailyGoal, weeklyGoal),
    };
  });

  return {
    days,
    cadence,
    weekLabel: `${dateLabel.format(weekStart)} – ${dateLabel.format(addDays(weekStart, 6))}`,
    todayHours: sampleLoggedHours.get(todayKey) ?? 0,
    weeklyHours: days.reduce((total, day) => total + day.billable + day.internal, 0),
    reviewRows: rows.filter((row) => row.status === "In Review"),
  };
}
