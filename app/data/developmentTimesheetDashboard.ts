import "server-only";

import { getDevelopmentClock } from "@/app/data/developmentAttendance";
import type { Project } from "@/app/type/projectTypes";
import type { TimesheetActivity } from "@/app/type/timesheetActivity";
import { defaultDailyGoal as dailyGoal, defaultWeeklyGoal as weeklyGoal, type CumulativeDay, type DashboardKpi, type TimesheetDashboard } from "@/app/type/timesheetDashboard";
import { addDays, getDateKey, getWeekDays, getWeekStart } from "@/app/utils/timesheetUtils";
import { getBudgetPercentage } from "@/app/utils/projectUtils";
import type { DemoUser } from "@/lib/auth/demoFallback";
import { canReviewTimesheets } from "@/lib/auth/timesheetRoles";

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

export function getDevelopmentTimesheetDashboard(
  today: Date,
  activity: TimesheetActivity,
  projects: Project[],
  user: DemoUser,
): TimesheetDashboard {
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
      current: day.dateKey <= todayKey ? current : null,
      prior,
      target: Math.min((index + 1) * dailyGoal, weeklyGoal),
    };
  });

  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  const onSite = sum(departments.map(department => department.onSite));
  const remote = sum(departments.map(department => department.remote));
  const pending = activity.approvals
    .filter(approval => approval.status === "Pending")
    .map(approval => ({ ...approval, hours: sum(approval.projects.map(project => project.hours)) }));
  const activeProjects = projects.filter(({ status }) => status !== "Completed" && status !== "Draft");
  const atRisk = activeProjects.filter(({ status }) => status === "At Risk").length;
  const kpis: DashboardKpi[] = [
    {
      key: "workforce-present", label: "Workforce Present", value: onSite + remote,
      of: sum(departments.map(department => department.headcount)),
      caption: `${onSite} On-Site · ${remote} Remote`,
      trend: departments.map(department => department.headcount), alert: false,
    },
    {
      key: "timesheet-approvals", label: "Timesheet Approvals", value: pending.length, of: activity.approvals.length,
      caption: `${sum(pending.map(({ hours }) => hours)).toFixed(1)}h awaiting review`,
      trend: pending.map(({ hours }) => hours), alert: false,
    },
    {
      key: "leave-requests", label: "Leave Requests", value: 3, of: null,
      caption: "5.0 days open", trend: [4, 3, 2, 3], alert: false,
    },
    {
      key: "active-projects", label: "Active Projects", value: activeProjects.length, of: null,
      caption: `${atRisk} At Risk`, trend: [atRisk, activeProjects.length], alert: atRisk > 0,
    },
  ];

  return {
    dailyGoal,
    weeklyGoal,
    clock: getDevelopmentClock(user.userId),
    kpis,
    allocation: activeProjects.map(project => ({ id: project.id, label: project.name, hours: project.weeklyHours })),
    budgets: activeProjects.map(project => {
      const percent = getBudgetPercentage(project.loggedHours, project.budgetHours);
      return {
        projectId: project.id,
        name: project.name,
        loggedHours: project.loggedHours,
        budgetHours: project.budgetHours,
        percent,
        band: project.status === "At Risk" || percent > 90 ? "RED" : "GREEN",
      };
    }),
    reviewQueue: canReviewTimesheets(user.role) ? {
      total: pending.length,
      items: pending.map(approval => {
        const start = new Date(`${approval.week}T00:00:00`);
        return {
          id: approval.id,
          employee: approval.name,
          weekLabel: `${dateLabel.format(start)} – ${dateLabel.format(addDays(start, 6))}`,
          hours: approval.hours,
          projects: approval.projects.map(project => project.code ?? project.id),
          late: false,
        };
      }),
    } : null,
    presence: { onSite, remote, clientSite: 0 },
    headcounts: departments,
    departments,
    days,
    cadence,
    weekLabel: `${dateLabel.format(weekStart)} – ${dateLabel.format(addDays(weekStart, 6))}`,
    todayHours: loggedHours(todayKey),
    weeklyHours: current,
    reviewRows: canReviewTimesheets(user.role) ? [] : rows.filter((row) => row.status === "In Review"),
  };
}
