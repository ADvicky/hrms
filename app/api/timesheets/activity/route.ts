import axios from "axios";
import { NextResponse } from "next/server";
import {
  deletePyApi,
  getPyApi,
  patchPyApi,
  postPyApi,
  putPyApi,
} from "@/app/lib/api/pythonApi";
import type { BackendProject } from "@/app/lib/api/projectBackendAdapter";
import type { DailyTaskEntry } from "@/app/type/dailyTaskTypes";
import {
  type Approval,
  type TimesheetActivity,
  type TimesheetDraft,
  type TimeLog,
  type TimeLogInput,
} from "@/app/type/timesheetActivity";
import type { TaskStatus, TimesheetRow, WorkMode } from "@/app/type/timesheetTypes";
import { calculateTaskHours } from "@/app/utils/dailyTaskUtils";
import { addDays, getDateKey, getWeekStart } from "@/app/utils/timesheetUtils";
import { canReviewTimesheets } from "@/lib/auth/timesheetRoles";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const privateResponse = { headers: { "Cache-Control": "private, no-store" } };
const timeEntriesEndpoint = process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries";
const timesheetsEndpoint = process.env.PYTHON_TIMESHEETS_ENDPOINT?.trim() || "timesheets";
const approvalsEndpoint = process.env.PYTHON_TIMESHEET_APPROVALS_ENDPOINT?.trim() || `${timesheetsEndpoint}/approvals`;
const periodsEndpoint = process.env.PYTHON_TIMESHEET_PERIODS_ENDPOINT?.trim() || `${timesheetsEndpoint}/periods`;
const historyEndpoint = process.env.PYTHON_TIMESHEET_HISTORY_ENDPOINT?.trim() || `${timesheetsEndpoint}/history`;
const weekEndpoint = process.env.PYTHON_TIMESHEET_WEEK_ENDPOINT?.trim() || `${timesheetsEndpoint}/week`;
type BackendTaskStatus = "NOT_STARTED" | "IN_PROGRESS" | "ON_HOLD" | "UNDER_REVIEW" | "COMPLETED" | "BLOCKED";
type BackendWorkMode = "REMOTE" | "ON_SITE" | "CLIENT_SITE";
type BackendTimeEntry = {
  id: string;
  employee_id: string;
  employee_name: string;
  work_date: string;
  project_id: string;
  task_id: string | null;
  task_status: BackendTaskStatus | null;
  assigned_by_id: string | null;
  assigned_by_name: string | null;
  hours: number;
  start_time: string | null;
  end_time: string | null;
  work_mode: BackendWorkMode;
  description: string;
  is_billable: boolean;
};
type BackendPage<T> = { items: T[]; total: number; page: number; page_size: number };
type BackendPeriod = { week_start: string; has_timesheet: boolean; status: string | null };
type BackendDay = { work_date: string; hours: number };
type BackendRow = {
  id: string;
  project_id: string;
  task_id: string | null;
  task_status: BackendTaskStatus | null;
  work_mode: BackendWorkMode;
  description: string | null;
  is_billable: boolean;
  days: BackendDay[];
  total_hours: number;
};
type BackendTimesheet = {
  id: string | null;
  employee: { id: string; full_name: string; job_title: string | null };
  week_start: string;
  status: string;
  is_editable: boolean;
  note: string | null;
  submitted_at: string | null;
  rows: BackendRow[];
  history?: { actor_name: string | null; created_at: string; action: string }[];
};
type BackendApproval = {
  id: string;
  employee: { id: string; full_name: string; job_title: string | null };
  week_start: string;
  status: string;
  stage: string;
  week_total: number;
  billable_hours: number;
  project_hours: { project_id?: string; project_code: string; project_name: string; hours: number; billable_hours: number }[];
  submitted_at: string | null;
  note: string | null;
  available_actions: string[];
};
type BackendTimeEntryInput = {
  work_date: string;
  project_id: string;
  task_id: string | null;
  task_status: BackendTaskStatus | null;
  assigned_by_id: string | null;
  hours: number;
  start_time: string | null;
  end_time: string | null;
  work_mode: BackendWorkMode;
  description: string;
};

function backendTaskStatus(status: TaskStatus): BackendTaskStatus {
  switch (status) {
    case "In Review": return "UNDER_REVIEW";
    case "Blocked": return "BLOCKED";
    case "Completed": return "COMPLETED";
    default: return "IN_PROGRESS";
  }
}

function frontendTaskStatus(status: BackendTaskStatus | null | undefined): TaskStatus {
  switch (status) {
    case "UNDER_REVIEW": return "In Review";
    case "BLOCKED": return "Blocked";
    case "COMPLETED": return "Completed";
    default: return "In Progress";
  }
}

function backendWorkMode(mode: WorkMode): BackendWorkMode {
  switch (mode) {
    case "On-Site": return "ON_SITE";
    case "Client Site": return "CLIENT_SITE";
    default: return "REMOTE";
  }
}

function frontendWorkMode(mode: BackendWorkMode): WorkMode {
  switch (mode) {
    case "ON_SITE": return "On-Site";
    case "CLIENT_SITE": return "Client Site";
    default: return "Remote";
  }
}

function statusForUi(status: string): Approval["status"] {
  if (status === "APPROVED") return "Approved";
  if (status === "REVISION_REQUESTED") return "Changes Requested";
  return "Pending";
}

function weekOf(date: string) {
  return getDateKey(getWeekStart(new Date(`${date}T00:00:00`)));
}

function mapTimeEntry(entry: BackendTimeEntry): TimeLog {
  return {
    id: entry.id,
    ownerId: entry.employee_id,
    date: entry.work_date,
    projectId: entry.project_id,
    taskId: entry.task_id ?? "",
    assignedBy: entry.assigned_by_name ?? "",
    taskStatus: frontendTaskStatus(entry.task_status),
    hours: entry.hours,
    startTime: entry.start_time?.slice(0, 5) ?? null,
    endTime: entry.end_time?.slice(0, 5) ?? null,
    location: frontendWorkMode(entry.work_mode),
    billable: entry.is_billable,
    description: entry.description,
  };
}

function mapDailyEntry(entry: BackendTimeEntry): DailyTaskEntry | null {
  // The daily task editor stores a time range. Duration-only backend logs remain in the log table.
  if (!entry.start_time || !entry.end_time) return null;
  return {
    id: entry.id,
    date: entry.work_date,
    projectId: entry.project_id,
    taskId: entry.task_id ?? "",
    description: entry.description,
    assignedBy: entry.assigned_by_name ?? "",
    status: frontendTaskStatus(entry.task_status),
    mode: frontendWorkMode(entry.work_mode),
    billable: entry.is_billable,
    login: entry.start_time.slice(0, 5),
    logout: entry.end_time.slice(0, 5),
  };
}

function mapBackendRow(row: BackendRow, weekStart: string): TimesheetRow {
  const start = new Date(`${weekStart}T00:00:00`);
  return {
    id: row.id,
    projectId: row.project_id,
    taskId: row.task_id ?? "",
    description: row.description ?? "",
    status: frontendTaskStatus(row.task_status),
    mode: frontendWorkMode(row.work_mode),
    billable: row.is_billable,
    // API day arrays may omit zero-hour dates. Keep each value at its actual
    // Monday-Sunday position instead of shifting sparse dates to the left.
    hours: Array.from({ length: 7 }, (_, index) => {
      const workDate = getDateKey(addDays(start, index));
      return row.days.find(day => day.work_date === workDate)?.hours ?? 0;
    }),
  };
}

function summarizeSheet(sheet: BackendTimesheet, ownerId: string): Approval {
  const projects = new Map<string, Approval["projects"][number]>();
  for (const row of sheet.rows) {
    const days = Array.isArray(row.days) ? row.days : [];
    const hours = Number.isFinite(row.total_hours)
      ? row.total_hours
      : days.reduce((total, day) => total + (Number.isFinite(day.hours) ? day.hours : 0), 0);
    if (hours <= 0) continue;
    const current = projects.get(row.project_id) ?? { id: row.project_id, hours: 0, billable: 0 };
    current.hours += hours;
    if (row.is_billable) current.billable += hours;
    projects.set(row.project_id, current);
  }
  const latestReview = [...(sheet.history ?? [])].reverse().find(event => event.actor_name);
  return {
    id: sheet.id ?? sheet.week_start,
    ownerId,
    name: sheet.employee.full_name,
    position: sheet.employee.job_title ?? "",
    week: sheet.week_start,
    submittedAt: sheet.submitted_at ?? "",
    status: statusForUi(sheet.status),
    ...(sheet.note ? { note: sheet.note } : {}),
    ...(latestReview?.actor_name ? { reviewedBy: latestReview.actor_name } : {}),
    ...(latestReview ? { reviewedAt: latestReview.created_at } : {}),
    projects: [...projects.values()],
  };
}

function mapApproval(item: BackendApproval): Approval {
  return {
    id: item.id,
    ownerId: item.employee.id,
    name: item.employee.full_name,
    position: item.employee.job_title ?? "",
    week: item.week_start,
    submittedAt: item.submitted_at ?? "",
    status: statusForUi(item.status),
    stage: item.stage,
    availableActions: item.available_actions,
    ...(item.note ? { note: item.note } : {}),
    projects: item.project_hours.map(project => ({
      id: project.project_id || project.project_code || project.project_name,
      ...(project.project_code ? { code: project.project_code } : {}),
      ...(project.project_name ? { name: project.project_name } : {}),
      hours: project.hours,
      billable: project.billable_hours,
    })),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function getHistoryRecords(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (!isRecord(value)) return [];
  for (const key of ["items", "history", "timesheets", "records", "results", "data"]) {
    const nested = value[key];
    if (Array.isArray(nested)) return nested;
    if (isRecord(nested)) {
      const records = getHistoryRecords(nested);
      if (records.length) return records;
    }
  }
  return [];
}

function mapHistoryRecord(value: unknown): Approval | null {
  if (!isRecord(value)) return null;
  if (isRecord(value.timesheet)) return mapHistoryRecord(value.timesheet);
  if (String(value.status ?? "").toUpperCase() === "DRAFT") return null;
  const employee = isRecord(value.employee) ? value.employee : {};
  if (Array.isArray(value.rows) && typeof employee.full_name === "string") {
    const ownerId = typeof employee.id === "string" ? employee.id : "";
    return summarizeSheet(value as unknown as BackendTimesheet, ownerId);
  }

  const week = typeof value.week_start === "string"
    ? value.week_start
    : typeof value.week === "string" ? value.week : "";
  if (!isDate(week)) return null;

  const projectsById = new Map<string, Approval["projects"][number]>();
  const sourceProjects = Array.isArray(value.project_hours)
    ? value.project_hours
    : Array.isArray(value.projects) ? value.projects : [];
  for (const item of sourceProjects) {
    if (!isRecord(item)) continue;
    const id = String(item.project_code ?? item.project_name ?? item.project_id ?? item.id ?? "");
    if (!id) continue;
    const hours = Number(item.hours ?? item.total_hours ?? 0);
    const billable = Number(item.billable_hours ?? item.billable ?? 0);
    projectsById.set(id, { id, hours: Number.isFinite(hours) ? hours : 0, billable: Number.isFinite(billable) ? billable : 0 });
  }
  if (Array.isArray(value.rows)) {
    for (const item of value.rows) {
      if (!isRecord(item)) continue;
      const id = String(item.project_id ?? item.project_code ?? "");
      if (!id) continue;
      const total = Number(item.total_hours ?? (Array.isArray(item.days)
        ? item.days.reduce((sum: number, day) => sum + (isRecord(day) ? Number(day.hours ?? 0) : 0), 0)
        : 0));
      const billable = item.is_billable ? total : 0;
      const current = projectsById.get(id) ?? { id, hours: 0, billable: 0 };
      current.hours += Number.isFinite(total) ? total : 0;
      current.billable += Number.isFinite(billable) ? billable : 0;
      projectsById.set(id, current);
    }
  }
  if (projectsById.size === 0) {
    const totalHours = Number(value.week_total ?? value.total_hours ?? value.hours ?? 0);
    const billableHours = Number(value.billable_hours ?? 0);
    if (Number.isFinite(totalHours) && totalHours > 0) {
      projectsById.set("Total", {
        id: "Total",
        hours: totalHours,
        billable: Number.isFinite(billableHours) ? billableHours : 0,
      });
    }
  }

  return {
    id: String(value.id ?? value.timesheet_id ?? week),
    ownerId: String(employee.id ?? value.employee_id ?? value.owner_id ?? ""),
    name: String(employee.full_name ?? value.employee_name ?? value.name ?? "My Timesheet"),
    position: String(employee.job_title ?? value.position ?? ""),
    week,
    submittedAt: String(value.submitted_at ?? value.submittedAt ?? ""),
    status: statusForUi(String(value.status ?? "PENDING")),
    ...(typeof value.note === "string" ? { note: value.note } : {}),
    ...(typeof value.reviewed_by === "string"
      ? { reviewedBy: value.reviewed_by }
      : typeof value.reviewer_name === "string" ? { reviewedBy: value.reviewer_name } : {}),
    projects: [...projectsById.values()],
  };
}

async function getTimesheetHistory(accessToken: string): Promise<unknown> {
  try {
    return await getPyApi<unknown>(historyEndpoint, accessToken);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return null;
    throw error;
  }
}

async function getAllItems<T>(
  endpoint: string,
  accessToken: string,
  filters: Record<string, string>,
  pageSize: number,
): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; ; page += 1) {
    const params = new URLSearchParams({ ...filters, page: String(page), page_size: String(pageSize) });
    const result = await getPyApi<BackendPage<T>>(`${endpoint}?${params.toString()}`, accessToken);
    items.push(...result.items);
    if (items.length >= result.total || result.items.length === 0) break;
  }
  return items;
}

async function getAllItemsWithTotal<T>(
  endpoint: string,
  accessToken: string,
  filters: Record<string, string>,
  pageSize: number,
): Promise<{ items: T[]; total: number }> {
  const items: T[] = [];
  let total = 0;
  for (let page = 1; ; page += 1) {
    const params = new URLSearchParams({ ...filters, page: String(page), page_size: String(pageSize) });
    const result = await getPyApi<BackendPage<T>>(`${endpoint}?${params.toString()}`, accessToken);
    if (page === 1) total = result.total;
    items.push(...result.items);
    if (items.length >= result.total || result.items.length === 0) break;
  }
  return { items, total };
}

async function getWeekTimesheet(week: string, accessToken: string) {
  // Let the backend scope this request from the bearer token. The auth user ID
  // is not guaranteed to be the employee_id expected by the timesheet API.
  const params = new URLSearchParams({ week_start: week });
  try {
    return await getPyApi<BackendTimesheet>(`${weekEndpoint}?${params.toString()}`, accessToken);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return null;
    throw error;
  }
}

const getPythonActivity = withAuthApi(async (request, context) => {
  const requestedWeek = request.nextUrl.searchParams.get("week_start") ?? getDateKey(getWeekStart(new Date()));
  if (!isDate(requestedWeek)) {
    return NextResponse.json({ message: "Use a valid week_start date in YYYY-MM-DD format." }, { status: 400 });
  }
  const selectedWeekDate = getWeekStart(new Date(`${requestedWeek}T00:00:00`));
  const selectedWeek = getDateKey(selectedWeekDate);
  const selectedWeekEnd = getDateKey(addDays(selectedWeekDate, 6));
  const [timeEntries, periods, approvals, selectedSheet, historyResponse] = await Promise.all([
    getAllItemsWithTotal<BackendTimeEntry>(timeEntriesEndpoint, context.accessToken, {
      date_from: selectedWeek,
      date_to: selectedWeekEnd,
    }, 200),
    getPyApi<BackendPeriod[]>(periodsEndpoint, context.accessToken),
    canReviewTimesheets(context.role)
      ? getAllItemsWithTotal<BackendApproval>(approvalsEndpoint, context.accessToken, {}, 100)
      : Promise.resolve({ items: [] as BackendApproval[], total: 0 }),
    getWeekTimesheet(selectedWeek, context.accessToken),
    getTimesheetHistory(context.accessToken),
  ]);
  // The approval summary contains project totals, while the expanders need the
  // individual submitted task descriptions. Fetch those rows for each distinct
  // review week; if this optional detail endpoint is restricted, keep the queue
  // usable and show its empty-detail state.
  const approvalWeeks = [...new Set(approvals.items.map(item => item.week_start).filter(isDate))];
  const approvalEntryPages = await Promise.all(approvalWeeks.map(async week => {
    const weekEnd = getDateKey(addDays(new Date(`${week}T00:00:00`), 6));
    try {
      const result = await getAllItemsWithTotal<BackendTimeEntry>(timeEntriesEndpoint, context.accessToken, {
        date_from: week,
        date_to: weekEnd,
      }, 200);
      return { week, items: result.items, unavailable: false };
    } catch {
      return { week, items: [] as BackendTimeEntry[], unavailable: true };
    }
  }));
  const approvalEntries = [...new Map(
    approvalEntryPages.flatMap(page => page.items).map(entry => [entry.id, mapTimeEntry(entry)] as const),
  ).values()];
  const approvalEntryUnavailableWeeks = approvalEntryPages
    .filter(page => page.unavailable)
    .map(page => page.week);
  const historicalSheets = await Promise.all(
    periods.filter(period => period.has_timesheet && period.week_start !== selectedWeek).map(period =>
      getWeekTimesheet(period.week_start, context.accessToken),
    ),
  );
  const sheets = [selectedSheet, ...historicalSheets];
  const backendLogs = timeEntries.items;
  const logs = backendLogs.map(mapTimeEntry);
  const drafts = new Map<string, TimesheetDraft>();

  for (const sheet of sheets) {
    if (!sheet) continue;
    const rows = sheet.rows.map(row => mapBackendRow(row, sheet.week_start));
    drafts.set(sheet.week_start, { week: sheet.week_start, rows, entries: [] });
  }

  for (const backendLog of backendLogs) {
    const entry = mapDailyEntry(backendLog);
    if (!entry) continue;
    const week = weekOf(entry.date);
    const draft = drafts.get(week) ?? { week, rows: [], entries: [] };
    draft.entries.push(entry);
    drafts.set(week, draft);
  }

  // Time-entry records are the detailed source for hours. Project them into
  // the matching weekly matrix cell so the day, full-week view, and matrix
  // show the same hours. max() avoids counting logs twice when the matrix has
  // already been saved with those totals.
  const loggedHoursByCell = new Map<string, { log: BackendTimeEntry; hours: number }>();
  for (const log of backendLogs) {
    const week = weekOf(log.work_date);
    const key = `${week}|${log.project_id}|${log.task_id ?? ""}|${log.work_date}`;
    const current = loggedHoursByCell.get(key);
    if (current) current.hours += log.hours;
    else loggedHoursByCell.set(key, { log, hours: log.hours });
  }
  for (const [key, { log, hours }] of loggedHoursByCell) {
    const week = key.slice(0, 10);
    const draft = drafts.get(week) ?? { week, rows: [], entries: [] };
    drafts.set(week, draft);
    const dates = Array.from({ length: 7 }, (_, index) =>
      getDateKey(addDays(new Date(`${week}T00:00:00`), index)),
    );
    const dayIndex = dates.indexOf(log.work_date);
    if (dayIndex < 0) continue;
    let row = draft.rows.find(item =>
      item.projectId === log.project_id && item.taskId === (log.task_id ?? ""),
    );
    if (!row) {
      row = {
        id: `time-entry:${log.project_id}:${log.task_id ?? "general"}`,
        projectId: log.project_id,
        taskId: log.task_id ?? "",
        description: log.description ?? "",
        status: frontendTaskStatus(log.task_status),
        mode: frontendWorkMode(log.work_mode),
        billable: log.is_billable,
        hours: Array(7).fill(0),
      };
      draft.rows.push(row);
    }
    row.hours = Array.from({ length: 7 }, (_, index) =>
      index === dayIndex ? Math.max(row.hours[index] ?? 0, hours) : row.hours[index] ?? 0,
    );
  }

  const historySubmissions = getHistoryRecords(historyResponse)
    .map(mapHistoryRecord)
    .filter((item): item is Approval => item !== null);
  const ownSubmissionsByWeek = new Map<string, Approval>();
  for (const sheet of sheets) {
    if (sheet && sheet.status !== "DRAFT") {
      const summary = summarizeSheet(sheet, sheet.employee.id);
      ownSubmissionsByWeek.set(summary.week, summary);
    }
  }
  for (const submission of historySubmissions) {
    ownSubmissionsByWeek.set(submission.week, submission);
  }

  const activity: TimesheetActivity = {
    logs,
    logTotal: timeEntries.total,
    approvalEntries,
    approvalEntryUnavailableWeeks,
    approvals: approvals.items.map(mapApproval),
    approvalTotal: approvals.total,
    ownSubmissions: [...ownSubmissionsByWeek.values()],
    drafts: [...drafts.values()].sort((a, b) => b.week.localeCompare(a.week)),
  };
  return NextResponse.json(activity, privateResponse);
});

function isDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    getDateKey(new Date(`${value}T00:00:00`)) === value;
}

function isDraft(value: unknown): value is TimesheetDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as Partial<TimesheetDraft>;
  if (!isDate(draft.week) || new Date(`${draft.week}T00:00:00`).getDay() !== 1 ||
    !Array.isArray(draft.rows) || !Array.isArray(draft.entries)) return false;
  const weekEnd = getDateKey(addDays(new Date(`${draft.week}T00:00:00`), 6));
  return draft.rows.every(row => row && typeof row.id === "string" && typeof row.projectId === "string" &&
      typeof row.taskId === "string" && typeof row.description === "string" && Array.isArray(row.hours) &&
      row.hours.length === 7 && row.hours.every(hours => Number.isFinite(hours) && hours >= 0 && hours <= 24)) &&
    draft.entries.every(entry => entry && typeof entry.id === "string" && isDate(entry.date) &&
      entry.date >= draft.week! && entry.date <= weekEnd && typeof entry.projectId === "string" &&
      typeof entry.taskId === "string" && typeof entry.description === "string" &&
      typeof entry.assignedBy === "string" && typeof entry.billable === "boolean" &&
      typeof entry.login === "string" && typeof entry.logout === "string");
}

function mapDraftEntry(entry: DailyTaskEntry): BackendTimeEntryInput {
  const hours = calculateTaskHours(entry.login, entry.logout);
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return {
    work_date: entry.date,
    project_id: entry.projectId,
    task_id: entry.taskId || null,
    task_status: backendTaskStatus(entry.status),
    assigned_by_id: uuidPattern.test(entry.assignedBy) ? entry.assignedBy : null,
    hours,
    start_time: entry.login || null,
    end_time: entry.logout || null,
    work_mode: backendWorkMode(entry.mode),
    description: entry.description.trim(),
  };
}

async function resolveAssignedById(projectId: string, name: string, accessToken: string) {
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (uuidPattern.test(name)) return name;
  if (!name.trim()) return null;
  const project = await getPyApi<BackendProject>(`projects/${encodeURIComponent(projectId)}`, accessToken);
  const normalized = name.trim().toLocaleLowerCase();
  if (project.lead_name?.trim().toLocaleLowerCase() === normalized) return project.lead_id ?? null;
  return project.team?.find(member => member.employee_name?.trim().toLocaleLowerCase() === normalized)?.employee_id ?? null;
}

function validateDailyEntries(draft: TimesheetDraft) {
  const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
  for (const entry of draft.entries) {
    const hours = calculateTaskHours(entry.login, entry.logout);
    if (entry.description.trim().length < 10 || !entry.projectId || !entry.login || !entry.logout ||
      !timePattern.test(entry.login) || !timePattern.test(entry.logout) || hours <= 0 || hours > 24) {
      return "The backend only saves completed daily entries. Add a project, a 10-character description, and a valid start and end time before saving.";
    }
  }
  return null;
}

async function saveDailyEntries(draft: TimesheetDraft, accessToken: string) {
  const weekEnd = getDateKey(addDays(new Date(`${draft.week}T00:00:00`), 6));
  const existing = await getAllItems<BackendTimeEntry>(timeEntriesEndpoint, accessToken, {
    date_from: draft.week,
    date_to: weekEnd,
  }, 200);
  const existingById = new Map(existing.map(entry => [entry.id, entry]));
  const retainedIds = new Set(draft.entries.map(entry => entry.id));

  for (const entry of existing) {
    // Duration-only time entries are not represented in the daily editor, so leave those intact.
    if (entry.start_time && entry.end_time && !retainedIds.has(entry.id)) {
      await deletePyApi(`${timeEntriesEndpoint}/${encodeURIComponent(entry.id)}`, accessToken);
    }
  }

  for (const entry of draft.entries) {
    const input = mapDraftEntry(entry);
    input.assigned_by_id = await resolveAssignedById(entry.projectId, entry.assignedBy, accessToken);
    if (existingById.has(entry.id)) {
      await patchPyApi<BackendTimeEntry, Partial<BackendTimeEntryInput>>(
        `${timeEntriesEndpoint}/${encodeURIComponent(entry.id)}`,
        input,
        accessToken,
      );
    } else {
      await postPyApi<BackendTimeEntry, BackendTimeEntryInput>(timeEntriesEndpoint, input, accessToken);
    }
  }
}

async function saveWeeklyDraft(draft: TimesheetDraft, accessToken: string) {
  let sheet = await getWeekTimesheet(draft.week, accessToken);
  if (!sheet?.id && !draft.rows.length) {
    sheet = await postPyApi<BackendTimesheet, { week_start: string; source: "BLANK" }>(
      timesheetsEndpoint,
      { week_start: draft.week, source: "BLANK" },
      accessToken,
    );
  }

  const currentRows = new Map((sheet?.rows ?? []).map(row => [row.id, row]));
  const requestedIds = new Set(draft.rows.map(row => row.id));
  for (const row of currentRows.values()) {
    if (!requestedIds.has(row.id)) {
      await deletePyApi(`${timesheetsEndpoint}/rows/${encodeURIComponent(row.id)}`, accessToken);
    }
  }

  const savedRows = new Map<string, BackendRow>();
  for (const row of draft.rows) {
    let backendRow = currentRows.get(row.id);
    if (backendRow && (backendRow.project_id !== row.projectId || (backendRow.task_id ?? "") !== row.taskId)) {
      await deletePyApi(`${timesheetsEndpoint}/rows/${encodeURIComponent(backendRow.id)}`, accessToken);
      backendRow = undefined;
    }
    if (!backendRow) {
      backendRow = await postPyApi<BackendRow, {
        week_start: string;
        project_id: string;
        task_id: string | null;
        task_status: BackendTaskStatus;
        work_mode: BackendWorkMode;
        description: string;
      }>(`${timesheetsEndpoint}/rows`, {
        week_start: draft.week,
        project_id: row.projectId,
        task_id: row.taskId || null,
        task_status: backendTaskStatus(row.status),
        work_mode: backendWorkMode(row.mode),
        description: row.description,
      }, accessToken);
    } else {
      const status = backendTaskStatus(row.status);
      const mode = backendWorkMode(row.mode);
      const description = row.description || "";
      if (backendRow.task_status !== status || backendRow.work_mode !== mode ||
        (backendRow.description ?? "") !== description) {
        backendRow = await patchPyApi<BackendRow, {
          task_status: BackendTaskStatus;
          work_mode: BackendWorkMode;
          description: string;
        }>(`${timesheetsEndpoint}/rows/${encodeURIComponent(backendRow.id)}`, {
          task_status: status,
          work_mode: mode,
          description,
        }, accessToken);
      }
    }
    savedRows.set(row.id, backendRow);
  }

  const cells: { row_id: string; work_date: string; hours: number }[] = [];
  for (const [clientRowId, backendRow] of savedRows) {
    const requested = draft.rows.find(row => row.id === clientRowId);
    if (!requested) continue;
    for (let day = 0; day < 7; day += 1) {
      const workDate = getDateKey(addDays(new Date(`${draft.week}T00:00:00`), day));
      const previousHours = backendRow.days.find(cell => cell.work_date === workDate)?.hours ?? 0;
      const nextHours = requested.hours[day] ?? 0;
      if (Math.abs(previousHours - nextHours) > 0.001) {
        cells.push({ row_id: backendRow.id, work_date: workDate, hours: nextHours });
      }
    }
  }

  const refreshed = await getWeekTimesheet(draft.week, accessToken);
  const sheetId = refreshed?.id ?? sheet?.id;
  if (sheetId) {
    for (let start = 0; start < cells.length; start += 200) {
      await putPyApi<BackendTimesheet, { cells: typeof cells }>(
        `${timesheetsEndpoint}/${encodeURIComponent(sheetId)}/cells`,
        { cells: cells.slice(start, start + 200) },
        accessToken,
      );
    }
  } else if (cells.length) {
    throw new Error("The backend did not return a timesheet ID after adding rows.");
  }
  await saveDailyEntries(draft, accessToken);
  return refreshed;
}

const postPythonActivity = withAuthApi(async (request, context) => {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || !("action" in body) || typeof body.action !== "string") {
    return NextResponse.json({ message: "Invalid timesheet action." }, { status: 400 });
  }

  if (body.action === "log") {
    const entry = (body as { entry?: TimeLogInput }).entry;
    const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    const startTime = entry?.startTime ?? "";
    const endTime = entry?.endTime ?? "";
    const hasValidTimes = timePattern.test(startTime) && timePattern.test(endTime);
    const hoursFromTimes = hasValidTimes
      ? calculateTaskHours(startTime, endTime)
      : 0;
    if (!entry || !isDate(entry.date) || !entry.projectId || !entry.description?.trim() ||
      entry.description.trim().length < 10 || !Number.isFinite(entry.hours) || entry.hours <= 0 || entry.hours > 24 ||
      !hasValidTimes || hoursFromTimes <= 0 || Math.abs(hoursFromTimes - entry.hours) > 0.01) {
      return NextResponse.json({ message: "Enter a valid date, project, 10-character description, start and end time, and working hours." }, { status: 400 });
    }
    const input = mapDraftEntry({
      id: "",
      date: entry.date,
      projectId: entry.projectId,
      taskId: entry.taskId,
      description: entry.description,
      assignedBy: entry.assignedBy,
      status: entry.taskStatus,
      mode: entry.location,
      billable: entry.billable,
      login: entry.startTime ?? "",
      logout: entry.endTime ?? "",
    });
    input.assigned_by_id = await resolveAssignedById(entry.projectId, entry.assignedBy, context.accessToken);
    await postPyApi<BackendTimeEntry, BackendTimeEntryInput>(timeEntriesEndpoint, input, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  if (body.action === "delete") {
    const id = (body as { id?: unknown }).id;
    if (typeof id !== "string" || !id) return NextResponse.json({ message: "Choose a time entry to delete." }, { status: 400 });
    await deletePyApi(`${timeEntriesEndpoint}/${encodeURIComponent(id)}`, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  if (body.action === "review") {
    const review = body as { id?: unknown; decision?: unknown; note?: unknown };
    if (typeof review.id !== "string" || !review.id ||
      (review.decision !== "Approved" && review.decision !== "Changes Requested")) {
      return NextResponse.json({ message: "Choose a valid timesheet review action." }, { status: 400 });
    }
    const note = typeof review.note === "string" ? review.note.trim() : "";
    if (review.decision === "Changes Requested") {
      if (note.length < 3 || note.length > 1000) {
        return NextResponse.json({ message: "Enter a revision note between 3 and 1,000 characters." }, { status: 400 });
      }
      await postPyApi(`${timesheetsEndpoint}/${encodeURIComponent(review.id)}/request-revision`, { comment: note }, context.accessToken);
    } else {
      await postPyApi(
        `${timesheetsEndpoint}/${encodeURIComponent(review.id)}/approve`,
        { comment: note },
        context.accessToken,
      );
    }
    return NextResponse.json({ saved: true });
  }

  if (body.action === "saveDraft") {
    const draft = (body as { draft?: unknown }).draft;
    if (!isDraft(draft)) return NextResponse.json({ message: "Enter a valid timesheet draft." }, { status: 400 });
    const dailyEntryError = validateDailyEntries(draft);
    if (dailyEntryError) return NextResponse.json({ message: dailyEntryError }, { status: 400 });
    await saveWeeklyDraft(draft, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  if (body.action === "submit") {
    const submit = body as { week?: unknown; draft?: unknown };
    if (!isDate(submit.week) || new Date(`${submit.week}T00:00:00`).getDay() !== 1) {
      return NextResponse.json({ message: "Select a valid Monday for the timesheet week." }, { status: 400 });
    }
    if (submit.draft !== undefined && !isDraft(submit.draft)) {
      return NextResponse.json({ message: "Enter a valid timesheet draft." }, { status: 400 });
    }
    const draft = submit.draft as TimesheetDraft | undefined;
    if (draft) {
      const dailyEntryError = validateDailyEntries(draft);
      if (dailyEntryError) return NextResponse.json({ message: dailyEntryError }, { status: 400 });
      await saveWeeklyDraft(draft, context.accessToken);
    }
    const sheet = await getWeekTimesheet(submit.week, context.accessToken);
    if (!sheet?.id) return NextResponse.json({ message: "The backend has no timesheet to submit for this week." }, { status: 400 });
    if (["SUBMITTED", "MANAGER_APPROVED", "APPROVED"].includes(sheet.status)) {
      return NextResponse.json({ message: "This timesheet is already submitted or approved." }, { status: 409 });
    }
    await postPyApi(`${timesheetsEndpoint}/${encodeURIComponent(sheet.id)}/submit`, {}, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  return NextResponse.json({ message: "Unsupported timesheet action." }, { status: 400 });
});

export const GET = getPythonActivity;
export const POST = postPythonActivity;
