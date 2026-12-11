import { NextResponse, type NextRequest } from "next/server";
import { postPyApi } from "@/app/lib/api/pythonApi";
import type { TimeEntryGovernanceInput, TimeEntryGovernanceResult } from "@/app/type/timeEntryGovernance";
import { getDevelopmentProjects } from "@/app/data/developmentProjects";
import { getDevelopmentTimesheetActivity } from "@/app/data/developmentTimesheets";
import { getDateKey, getWeekStart } from "@/app/utils/timesheetUtils";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const endpoint = `${process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries"}/check`;

function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  // Compare in local time: toISOString() shifts the date back a day east of UTC (e.g. IST).
  return Number.isFinite(date.getTime()) && getDateKey(date) === value;
}

async function readInput(request: NextRequest): Promise<TimeEntryGovernanceInput | Response> {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Enter a time-entry governance check." }, { status: 400 });
  }
  const input = body as Partial<TimeEntryGovernanceInput>;
  if (!isIsoDate(input.work_date) || typeof input.project_id !== "string" || !input.project_id ||
    !(typeof input.task_id === "string" || input.task_id === null) ||
    typeof input.hours !== "number" || !Number.isFinite(input.hours) || input.hours <= 0 || input.hours > 24) {
    return NextResponse.json({ message: "Provide a valid work date, project, task, and hours for the governance check." }, { status: 400 });
  }
  return {
    work_date: input.work_date,
    project_id: input.project_id,
    task_id: input.task_id ?? null,
    hours: input.hours,
  };
}

/** Demo accounts: run the same daily/weekly/budget checks against the mock data. */
async function checkDemoEntry(request: NextRequest) {
  const input = await readInput(request);
  if (input instanceof Response) return input;
  const activity = await getDevelopmentTimesheetActivity();
  if (activity instanceof Response) return activity;
  const project = (await getDevelopmentProjects()).find(item => item.id === input.project_id);
  const weekStart = getDateKey(getWeekStart(new Date(`${input.work_date}T00:00:00`)));
  const dailyBefore = activity.logs.filter(log => log.date === input.work_date).reduce((sum, log) => sum + log.hours, 0);
  const weekBefore = activity.logs
    .filter(log => getDateKey(getWeekStart(new Date(`${log.date}T00:00:00`))) === weekStart)
    .reduce((sum, log) => sum + log.hours, 0);
  const budget = project?.budgetHours ?? null;
  const remaining = budget == null ? null : budget - (project?.loggedHours ?? 0) - input.hours;
  const errors = [
    ...(project ? [] : ["Select an available project."]),
    ...(dailyBefore + input.hours > 24 ? ["A day cannot have more than 24 logged hours."] : []),
  ];
  const warnings = [
    ...(dailyBefore + input.hours > 8 ? ["This entry takes the day past the 8-hour workday target."] : []),
    ...(weekBefore + input.hours > 40 ? ["Overtime beyond 40.0 hours/week requires project lead pre-authorization."] : []),
    ...(remaining != null && remaining < 0 ? ["This entry exceeds the project's budgeted hours."] : []),
  ];
  const billable = project?.billingType !== "Non-Billable";
  const result: TimeEntryGovernanceResult = {
    passed: errors.length === 0,
    errors,
    warnings,
    daily_before: dailyBefore,
    daily_after: dailyBefore + input.hours,
    week_after: weekBefore + input.hours,
    project_budget_hours: budget,
    budget_remaining: remaining,
    budget_consumed_percent: budget ? Math.round(((budget - (remaining ?? budget)) / budget) * 100) : null,
    is_billable: billable,
    billable_locked: !billable,
  };
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}

const checkBackendEntry = withAuthApi(async (request: NextRequest, { accessToken }) => {
  const input = await readInput(request);
  if (input instanceof Response) return input;

  const result = await postPyApi<TimeEntryGovernanceResult, TimeEntryGovernanceInput>(
    endpoint,
    input,
    accessToken,
  );
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
});

export const POST = withDemoFallback(checkBackendEntry, checkDemoEntry);
