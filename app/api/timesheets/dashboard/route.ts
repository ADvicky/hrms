import { NextResponse, type NextRequest } from "next/server";
import { getPyApi } from "@/app/lib/api/pythonApi";
import { fromBackendToday, type BackendToday } from "@/app/lib/api/attendanceBackendAdapter";
import type { BudgetBand, DashboardKpi, TimesheetDashboard } from "@/app/type/timesheetDashboard";
import type { TaskStatus, TimesheetRow, WorkMode } from "@/app/type/timesheetTypes";
import { getDateKey, getOfficeDate } from "@/app/utils/timesheetUtils";
import { withAuthApi } from "@/lib/middleware/withAuthApi";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { getDevelopmentProjectsForUser } from "@/app/data/developmentProjects";
import { getDevelopmentTimesheetActivity } from "@/app/data/developmentTimesheets";
import { getDevelopmentTimesheetDashboard } from "@/app/data/developmentTimesheetDashboard";

const dashboardEndpoint = process.env.PYTHON_DASHBOARD_ENDPOINT?.trim() || "dashboard";
const timeEntriesEndpoint = process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries";
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

type BackendDashboard = {
  header: {
    date: string;
    full_name: string;
    today: BackendToday;
    today_hours: number;
    daily_goal: number;
    week_hours: number;
    week_target: number;
  };
  kpis: DashboardKpi[];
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
  allocation_split: { label: string; code: string | null; hours: number }[];
  budget_utilization: {
    project_id: string;
    name: string;
    logged_hours: number;
    budgeted_hours: number;
    percent: number;
    band: BudgetBand;
  }[];
  approval_queue: {
    timesheets: {
      id: string;
      employee: { full_name: string };
      week_start: string;
      week_end: string;
      week_total: number;
      projects: string[];
      submitted_late: boolean;
    }[];
    timesheet_count: number;
  } | null;
  presence: {
    counts: { on_site: number; remote: number; client_site: number };
    departments: { department: string; headcount: number }[];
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

const shortDate = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const formatWeek = (start: string, end: string) =>
  `${shortDate.format(new Date(`${start}T00:00:00Z`))} – ${shortDate.format(new Date(`${end}T00:00:00Z`))}`;

function mapDashboard(data: BackendDashboard, reviewEntries: BackendTimeEntry[]): TimesheetDashboard {
  const dailyGoal = data.header.daily_goal;
  const weeklyGoal = data.header.week_target;
  const departments = data.department_load.map(department => ({
    name: department.department,
    headcount: department.members,
    allocatedHours: department.allocated_hours,
    capacityHours: department.capacity_hours,
  }));
  const capacityByDepartment = new Map(departments.map(({ name, capacityHours }) => [name, capacityHours]));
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
    fullName: data.header.full_name,
    dailyGoal,
    weeklyGoal,
    clock: fromBackendToday(data.header.today),
    kpis: data.kpis,
    days: data.weekly_cadence.days.map(day => ({
      label: day.weekday.slice(0, 3).toUpperCase(),
      dateLabel: day.work_date.slice(-2),
      dateKey: day.work_date,
      billable: day.billable,
      internal: day.internal,
      isToday: day.work_date === data.header.date,
    })),
    cadence: data.velocity.labels.map((day, index) => ({
      day,
      current: data.velocity.current[index] ?? null,
      prior: data.velocity.prior[index] ?? 0,
      target: data.velocity.target_pace[index] ?? Math.min((index + 1) * dailyGoal, weeklyGoal),
    })),
    weekLabel: formatWeek(data.weekly_cadence.week_start, data.weekly_cadence.week_end),
    todayHours: data.header.today_hours,
    weeklyHours: data.header.week_hours,
    allocation: data.allocation_split.map(slice => ({
      id: slice.code ?? slice.label,
      label: slice.label,
      hours: slice.hours,
    })),
    budgets: data.budget_utilization.map(project => ({
      projectId: project.project_id,
      name: project.name,
      loggedHours: project.logged_hours,
      budgetHours: project.budgeted_hours,
      percent: project.percent,
      band: project.band,
    })),
    reviewQueue: data.approval_queue && {
      total: data.approval_queue.timesheet_count,
      items: data.approval_queue.timesheets.map(sheet => ({
        id: sheet.id,
        employee: sheet.employee.full_name,
        weekLabel: formatWeek(sheet.week_start, sheet.week_end),
        hours: sheet.week_total,
        projects: sheet.projects,
        late: sheet.submitted_late,
      })),
    },
    reviewRows,
    presence: data.presence && {
      onSite: data.presence.counts.on_site,
      remote: data.presence.counts.remote,
      clientSite: data.presence.counts.client_site,
    },
    headcounts: data.presence
      ? data.presence.departments.map(({ department, headcount }) => ({
          name: department,
          headcount,
          capacityHours: capacityByDepartment.get(department),
        }))
      : departments,
    departments,
  };
}

const getPythonDashboard = withAuthApi(async (request, { accessToken }) => {
  const date = dashboardDate(request);
  if (!date) {
    return NextResponse.json({ message: "Use a valid date in YYYY-MM-DD format." }, { status: 400 });
  }

  const dashboard = await getPyApi<BackendDashboard>(dashboardEndpoint, accessToken);
  // Reviewers get a queue of sheets; everyone else sees their own entries marked In Review.
  let reviewEntries: BackendTimeEntry[] = [];
  if (!dashboard.approval_queue) {
    const params = new URLSearchParams({
      task_status: "UNDER_REVIEW",
      date_from: dashboard.weekly_cadence.week_start,
      date_to: dashboard.weekly_cadence.week_end,
      page: "1",
      page_size: "100",
    });
    const page = await getPyApi<BackendPage<BackendTimeEntry>>(
      `${timeEntriesEndpoint}?${params.toString()}`,
      accessToken,
    );
    reviewEntries = page.items;
  }

  return NextResponse.json(mapDashboard(dashboard, reviewEntries), privateResponse);
});

export const GET = withDemoFallback(getPythonDashboard, async (request, user) => {
  const date = dashboardDate(request);
  if (!date) {
    return NextResponse.json({ message: "Use a valid date in YYYY-MM-DD format." }, { status: 400 });
  }
  const activity = await getDevelopmentTimesheetActivity();
  if (activity instanceof Response) return activity;
  const projects = await getDevelopmentProjectsForUser(user.userId);
  return NextResponse.json(getDevelopmentTimesheetDashboard(date, activity, projects, user), privateResponse);
});
