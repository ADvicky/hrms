import { NextResponse, type NextRequest } from "next/server";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { TimesheetDashboard } from "@/app/type/timesheetDashboard";
import type { TaskStatus, TimesheetRow, WorkMode } from "@/app/type/timesheetTypes";
import { getDateKey, getOfficeDate } from "@/app/utils/timesheetUtils";
import { withAuthApi } from "@/lib/middleware/withAuthApi";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { getDevelopmentTimesheetActivity } from "@/app/data/developmentTimesheets";
import { getDevelopmentTimesheetDashboard } from "@/app/data/developmentTimesheetDashboard";

const dashboardEndpoint = process.env.PYTHON_DASHBOARD_ENDPOINT?.trim() || "dashboard";
const timeEntriesEndpoint = process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries";
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

type BackendDashboard = {
  header: {
    date: string;
    today_hours: number;
    daily_goal: number;
    week_hours: number;
    week_target: number;
  };
  weekly_cadence: {
    week_start: string;
    week_end: string;
    daily_target: number;
    days: { work_date: string; weekday: string; billable: number; internal: number }[];
  };
  velocity: {
    labels: string[];
    current: (number | null)[];
    prior: number[];
    target_pace: number[];
  };
  department_load: {
    department: string;
    members: number;
    allocated_hours: number;
    capacity_hours: number;
  }[];
  presence?: {
    people: { department: string | null; work_mode: string | null }[];
  } | null;
};

type BackendTimeEntry = {
  id: string;
  project_id: string;
  task_id: string | null;
  task_status: string | null;
  work_mode: string;
  description: string;
  hours: number;
  is_billable: boolean;
};
type BackendPage<T> = { items: T[] };

function dashboardDate(request: NextRequest) {
  const value = request.nextUrl.searchParams.get("date");
  if (value === null) return getOfficeDate();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00`);
  return getDateKey(date) === value ? date : null;
}

function taskStatus(status: string | null): TaskStatus {
  switch (status) {
    case "UNDER_REVIEW": return "In Review";
    case "BLOCKED": return "Blocked";
    case "COMPLETED": return "Completed";
    default: return "In Progress";
  }
}

function workMode(mode: string): WorkMode {
  switch (mode) {
    case "ON_SITE": return "On-Site";
    case "CLIENT_SITE": return "Client Site";
    default: return "Remote";
  }
}

function mapDashboard(data: BackendDashboard, date: Date, reviewEntries: BackendTimeEntry[]): TimesheetDashboard {
  const dateKey = getDateKey(date);
  const dailyGoal = data.header.daily_goal;
  const weeklyGoal = data.header.week_target;
  const weekDays = data.weekly_cadence.days;
  const dateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
  const weekStart = new Date(`${data.weekly_cadence.week_start}T00:00:00Z`);
  const weekEnd = new Date(`${data.weekly_cadence.week_end}T00:00:00Z`);
  const onSiteByDepartment = new Map<string, number>();
  const remoteByDepartment = new Map<string, number>();

  for (const person of data.presence?.people ?? []) {
    const department = person.department || "General";
    const mode = person.work_mode?.toUpperCase().replace(/[\s-]+/g, "_");
    if (mode === "REMOTE") remoteByDepartment.set(department, (remoteByDepartment.get(department) ?? 0) + 1);
    if (mode === "ON_SITE" || mode === "CLIENT_SITE") {
      onSiteByDepartment.set(department, (onSiteByDepartment.get(department) ?? 0) + 1);
    }
  }

  const departments = data.department_load.map(department => ({
    name: department.department,
    headcount: department.members,
    allocatedHours: department.allocated_hours,
    capacityHours: department.capacity_hours,
    onSite: onSiteByDepartment.get(department.department) ?? 0,
    remote: remoteByDepartment.get(department.department) ?? 0,
  }));
  const reviewRows: TimesheetRow[] = reviewEntries.map(entry => ({
    id: entry.id,
    projectId: entry.project_id,
    taskId: entry.task_id ?? "",
    description: entry.description,
    status: taskStatus(entry.task_status),
    mode: workMode(entry.work_mode),
    billable: entry.is_billable,
    hours: [entry.hours, 0, 0, 0, 0, 0, 0],
  }));

  return {
    dailyGoal,
    weeklyGoal,
    days: weekDays.map(day => ({
      label: day.weekday.slice(0, 3).toUpperCase(),
      dateLabel: day.work_date.slice(-2),
      dateKey: day.work_date,
      billable: day.billable,
      internal: day.internal,
      isToday: day.work_date === dateKey,
    })),
    cadence: data.velocity.labels.map((day, index) => ({
      day,
      current: data.velocity.current[index] ?? 0,
      prior: data.velocity.prior[index] ?? 0,
      target: data.velocity.target_pace[index] ?? Math.min((index + 1) * dailyGoal, weeklyGoal),
    })),
    weekLabel: `${dateFormat.format(weekStart)} – ${dateFormat.format(weekEnd)}`,
    todayHours: data.header.today_hours,
    weeklyHours: data.header.week_hours,
    reviewRows,
    departments,
  };
}

const getPythonDashboard = withAuthApi(async (request, { accessToken }) => {
  const date = dashboardDate(request);
  if (!date) {
    return NextResponse.json({ message: "Use a valid date in YYYY-MM-DD format." }, { status: 400 });
  }

  const dashboard = await getPyApi<BackendDashboard>(dashboardEndpoint, accessToken);
  const weekStart = dashboard.weekly_cadence.week_start;
  const weekEnd = dashboard.weekly_cadence.week_end;
  const params = new URLSearchParams({
    task_status: "UNDER_REVIEW",
    date_from: weekStart,
    date_to: weekEnd,
    page: "1",
    page_size: "100",
  });
  const reviewEntries = await getPyApi<BackendPage<BackendTimeEntry>>(
    `${timeEntriesEndpoint}?${params.toString()}`,
    accessToken,
  );

  return NextResponse.json(mapDashboard(dashboard, date, reviewEntries.items), privateResponse);
});

export const GET = withDemoFallback(getPythonDashboard, async request => {
  const date = dashboardDate(request);
  if (!date) {
    return NextResponse.json({ message: "Use a valid date in YYYY-MM-DD format." }, { status: 400 });
  }
  const activity = await getDevelopmentTimesheetActivity();
  if (activity instanceof Response) return activity;
  return NextResponse.json(getDevelopmentTimesheetDashboard(date, activity), privateResponse);
});
