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
  type TimesheetReviewEvent,
  type TimeLog,
  type TimeLogInput,
} from "@/app/type/timesheetActivity";
import type { TaskStatus, TimesheetRow, WorkMode } from "@/app/type/timesheetTypes";
import { calculateTaskHours, getEntryHours } from "@/app/utils/dailyTaskUtils";
import { addDays, getDateKey, getWeekStart } from "@/app/utils/timesheetUtils";
import { canReviewTimesheets, getTimesheetRole, timesheetRoles } from "@/lib/auth/timesheetRoles";
import { withAuthApi } from "@/lib/middleware/withAuthApi";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { getDevelopmentTimesheetActivity, postDevelopmentTimesheetActivity } from "@/app/data/developmentTimesheets";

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
  history?: unknown[];
  review_history?: unknown[];
  events?: unknown[];
  revision_note?: string | null;
  reviewer_comment?: string | null;
  review_comment?: string | null;
  available_actions?: string[];
  approve_effect?: string | null;
  warnings?: string[];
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
  approve_effect?: string | null;
  history?: unknown[];
  review_history?: unknown[];
  revision_note?: string | null;
  reviewer_comment?: string | null;
  review_comment?: string | null;
  weekly_note?: string | null;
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
  const normalized = status.trim().toUpperCase().replace(/[\s-]+/g, "_");
  if (normalized === "APPROVED") return "Approved";
  if (["REVISION_REQUESTED", "CHANGES_REQUESTED", "CHANGE_REQUESTED", "REVISION_REQUIRED", "RETURNED_FOR_REVISION"].includes(normalized)) {
    return "Changes Requested";
  }
  return "Pending";
}

function firstText(...values: unknown[]): string | undefined {
  return values.find((value): value is string => typeof value === "string" && Boolean(value.trim()))?.trim();
}

function mapReviewHistory(record: Record<string, unknown>): TimesheetReviewEvent[] {
  const rawEvents = [record.review_history, record.approval_history, record.reviews, record.history, record.review_events, record.events, record.audit_trail, record.audit_log]
    .find(Array.isArray) as unknown[] | undefined;
  if (!rawEvents) return [];

  const events = rawEvents.flatMap((value): TimesheetReviewEvent[] => {
    if (!isRecord(value)) return [];
    const actor = isRecord(value.actor) ? value.actor : isRecord(value.reviewer) ? value.reviewer : {};
    const rawAction = firstText(value.action, value.event_type, value.event, value.decision, value.review_action, value.status);
    if (!rawAction) return [];
    const normalizedAction = rawAction.toUpperCase().replace(/[\s-]+/g, "_");
    const action = normalizedAction.includes("REVISION") || normalizedAction === "RETURNED"
      ? "Revision Requested"
      : normalizedAction.includes("SUBMIT")
        ? "Submitted"
        : normalizedAction.includes("MANAGER_APPROV") || normalizedAction === "PM_APPROVED"
          ? "PM Approved"
          : normalizedAction.includes("HR") && normalizedAction.includes("APPROV")
            ? "HR Finalized"
            : normalizedAction.includes("APPROV")
              ? "Approved"
              : normalizedAction.split("_").map(part => part.charAt(0) + part.slice(1).toLowerCase()).join(" ");
    const comment = firstText(value.comment, value.reviewer_comment, value.revision_comment, value.revision_reason, value.reviewer_note, value.note, value.message);
    const actorName = firstText(value.actor_name, value.reviewer_name, value.user_name, actor.full_name, actor.name);
    const rawActorRole = firstText(value.actor_role, value.reviewer_role, actor.role, actor.job_title);
    const actorRole = rawActorRole
      ? getTimesheetRole(rawActorRole) === "employee"
        ? rawActorRole
        : timesheetRoles[getTimesheetRole(rawActorRole)]
      : undefined;
    const createdAt = firstText(value.created_at, value.timestamp, value.createdAt, value.reviewed_at, value.acted_at);
    return [{ action, ...(actorName ? { actorName } : {}), ...(actorRole ? { actorRole } : {}), ...(comment ? { comment } : {}), ...(createdAt ? { createdAt } : {}) }];
  });
  return events.sort((left, right) => (left.createdAt ?? "").localeCompare(right.createdAt ?? ""));
}

function reviewerNoteFor(record: Record<string, unknown>, events: TimesheetReviewEvent[], status: Approval["status"]): string | undefined {
  const revisionEvents = events.filter(event => event.action === "Revision Requested");
  const latestRevision = revisionEvents.at(-1);
  return firstText(
    record.revision_note,
    record.reviewer_comment,
    record.review_comment,
    record.reviewer_note,
    record.review_note,
    record.revision_reason,
    record.comment,
    latestRevision?.comment,
    revisionEvents.length || status === "Changes Requested" ? record.note : undefined,
  );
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

function mapDailyEntry(entry: BackendTimeEntry): DailyTaskEntry {
  // An entry can be saved with hours only (start_time and end_time null), for
  // example by copy-day. Keep its hours so the daily sheet still shows it.
  const hasTimes = Boolean(entry.start_time && entry.end_time);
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
    login: hasTimes ? entry.start_time!.slice(0, 5) : "",
    logout: hasTimes ? entry.end_time!.slice(0, 5) : "",
    ...(hasTimes ? {} : { durationHours: entry.hours }),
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
  const record = sheet as unknown as Record<string, unknown>;
  const reviewHistory = mapReviewHistory(record);
  const latestReview = [...reviewHistory].reverse().find(event => event.actorName);
  const status = statusForUi(sheet.status);
  const revisionNote = reviewerNoteFor(record, reviewHistory, status);
  return {
    id: sheet.id ?? sheet.week_start,
    ownerId,
    name: sheet.employee.full_name,
    position: sheet.employee.job_title ?? "",
    week: sheet.week_start,
    submittedAt: sheet.submitted_at ?? "",
    status,
    ...(sheet.note ? { note: sheet.note } : {}),
    ...(revisionNote ? { revisionNote } : {}),
    ...(reviewHistory.length ? { reviewHistory } : {}),
    ...(latestReview?.actorName ? { reviewedBy: latestReview.actorName } : {}),
    ...(latestReview?.createdAt ? { reviewedAt: latestReview.createdAt } : {}),
    ...(sheet.available_actions ? { availableActions: sheet.available_actions } : {}),
    ...(sheet.approve_effect ? { approveEffect: sheet.approve_effect } : {}),
    projects: [...projects.values()],
  };
}

function mapApproval(item: BackendApproval): Approval {
  const record = item as unknown as Record<string, unknown>;
  const status = statusForUi(item.status);
  const reviewHistory = mapReviewHistory(record);
  const revisionNote = reviewerNoteFor(record, reviewHistory, status);
  const weeklyNote = firstText(item.weekly_note, item.note);
  return {
    id: item.id,
    ownerId: item.employee.id,
    name: item.employee.full_name,
    position: item.employee.job_title ?? "",
    week: item.week_start,
    submittedAt: item.submitted_at ?? "",
    status,
    stage: item.stage,
    availableActions: item.available_actions,
    ...(item.approve_effect ? { approveEffect: item.approve_effect } : {}),
    ...(weeklyNote ? { note: weeklyNote } : {}),
    ...(revisionNote ? { revisionNote } : {}),
    ...(reviewHistory.length ? { reviewHistory } : {}),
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
  if (isRecord(value.timesheet)) {
    const nested = value.timesheet;
    return mapHistoryRecord({
      ...nested,
      history: nested.history ?? value.history,
      review_history: nested.review_history ?? value.review_history,
      approval_history: nested.approval_history ?? value.approval_history,
      reviews: nested.reviews ?? value.reviews,
      revision_note: nested.revision_note ?? value.revision_note,
      reviewer_comment: nested.reviewer_comment ?? value.reviewer_comment,
      review_comment: nested.review_comment ?? value.review_comment,
      reviewer_note: nested.reviewer_note ?? value.reviewer_note,
      comment: nested.comment ?? value.comment,
    });
  }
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

  const status = statusForUi(String(value.status ?? "PENDING"));
  const reviewHistory = mapReviewHistory(value);
  const revisionNote = reviewerNoteFor(value, reviewHistory, status);
  const rawActions = Array.isArray(value.available_actions) ? value.available_actions : value.availableActions;
  const availableActions = Array.isArray(rawActions)
    ? rawActions.filter((action): action is string => typeof action === "string")
    : undefined;
  const weeklyNote = firstText(value.weekly_note, value.timesheet_note, value.note);
  const latestReview = [...reviewHistory].reverse().find(event => event.actorName);
  return {
    id: String(value.id ?? value.timesheet_id ?? week),
    ownerId: String(employee.id ?? value.employee_id ?? value.owner_id ?? ""),
    name: String(employee.full_name ?? value.employee_name ?? value.name ?? "My Timesheet"),
    position: String(employee.job_title ?? value.position ?? ""),
    week,
    submittedAt: String(value.submitted_at ?? value.submittedAt ?? ""),
    status,
    ...(typeof value.stage === "string" ? { stage: value.stage } : {}),
    ...(availableActions ? { availableActions } : {}),
    ...(typeof value.approve_effect === "string" ? { approveEffect: value.approve_effect } : {}),
    ...(weeklyNote ? { note: weeklyNote } : {}),
    ...(revisionNote ? { revisionNote } : {}),
    ...(reviewHistory.length ? { reviewHistory } : {}),
    ...(typeof value.reviewed_by === "string"
      ? { reviewedBy: value.reviewed_by }
      : typeof value.reviewer_name === "string" ? { reviewedBy: value.reviewer_name }
        : latestReview?.actorName ? { reviewedBy: latestReview.actorName } : {}),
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

async function getTimesheetDetails(id: string, accessToken: string) {
  try {
    return await getPyApi<BackendTimesheet>(`${timesheetsEndpoint}/${encodeURIComponent(id)}`, accessToken);
  } catch {
    // The week endpoint remains the source for the sheet when detail access is
    // unavailable; this optional read enriches reviewer history and comments.
    return null;
  }
}

async function getWeekTimesheetWithDetails(week: string, accessToken: string) {
  const sheet = await getWeekTimesheet(week, accessToken);
  if (!sheet?.id || statusForUi(sheet.status) === "Pending") return sheet;
  return (await getTimesheetDetails(sheet.id, accessToken)) ?? sheet;
}

const getPythonActivity = withAuthApi(async (request, context) => {
  const requestedWeek = request.nextUrl.searchParams.get("week_start") ?? getDateKey(getWeekStart(new Date()));
  if (!isDate(requestedWeek)) {
    return NextResponse.json({ message: "Use a valid week_start date in YYYY-MM-DD format." }, { status: 400 });
  }
  const selectedWeekDate = getWeekStart(new Date(`${requestedWeek}T00:00:00`));
  const selectedWeek = getDateKey(selectedWeekDate);
  const selectedWeekEnd = getDateKey(addDays(selectedWeekDate, 6));
  const [timeEntries, periods, approvals, revisionApprovals, managerApprovedApprovals, approvedApprovals, selectedSheet, historyResponse] = await Promise.all([
    getAllItemsWithTotal<BackendTimeEntry>(timeEntriesEndpoint, context.accessToken, {
      date_from: selectedWeek,
      date_to: selectedWeekEnd,
    }, 200),
    getPyApi<BackendPeriod[]>(periodsEndpoint, context.accessToken),
    canReviewTimesheets(context.role)
      ? getAllItemsWithTotal<BackendApproval>(approvalsEndpoint, context.accessToken, {}, 100)
      : Promise.resolve({ items: [] as BackendApproval[], total: 0 }),
    canReviewTimesheets(context.role)
      ? getAllItemsWithTotal<BackendApproval>(approvalsEndpoint, context.accessToken, { status: "REVISION_REQUESTED" }, 100)
        .catch(() => ({ items: [] as BackendApproval[], total: 0 }))
      : Promise.resolve({ items: [] as BackendApproval[], total: 0 }),
    canReviewTimesheets(context.role)
      ? getAllItemsWithTotal<BackendApproval>(approvalsEndpoint, context.accessToken, { status: "MANAGER_APPROVED" }, 100)
      : Promise.resolve({ items: [] as BackendApproval[], total: 0 }),
    // The default approvals list is the active review queue. Fetch completed
    // approvals separately so an accepted sheet remains visible after it leaves
    // that queue, with its persisted history available in the card details.
    canReviewTimesheets(context.role)
      ? getAllItemsWithTotal<BackendApproval>(approvalsEndpoint, context.accessToken, { status: "APPROVED" }, 100)
      : Promise.resolve({ items: [] as BackendApproval[], total: 0 }),
    getWeekTimesheetWithDetails(selectedWeek, context.accessToken),
    getTimesheetHistory(context.accessToken),
  ]);
  const historySubmissions = getHistoryRecords(historyResponse)
    .map(mapHistoryRecord)
    .filter((item): item is Approval => item !== null);
  const backendApprovalsById = new Map<string, BackendApproval>();
  for (const item of [
    ...approvals.items,
    ...revisionApprovals.items,
    ...managerApprovedApprovals.items,
    ...approvedApprovals.items,
  ]) {
    const key = item.id || `${item.employee.id}|${item.week_start}`;
    const existing = backendApprovalsById.get(key);
    backendApprovalsById.set(key, existing ? { ...existing, ...item } : item);
  }
  const mappedApprovals = [...backendApprovalsById.values()].map(mapApproval);
  const isSuperAdmin = getTimesheetRole(context.role) === "super_admin";
  // A sheet sent back for revision can only be finalized by the Super Admin's
  // "Override & Finalize" (POST /timesheets/{id}/approve with override: true).
  const superAdminOverride = { availableActions: ["OVERRIDE_APPROVE"], approveEffect: "OVERRIDE" };
  const revisionHistory = historySubmissions.filter(sheet => sheet.status === "Changes Requested");
  const sameTimesheet = (left: Approval, right: Approval) =>
    (left.id === right.id && left.id !== left.week && right.id !== right.week) ||
    (Boolean(left.ownerId) && left.ownerId === right.ownerId && left.week === right.week);
  const approvalCards = mappedApprovals.map(sheet => {
    const history = historySubmissions.find(item => sameTimesheet(sheet, item));
    if (!history) {
      return sheet.status === "Changes Requested" && isSuperAdmin && !sheet.availableActions?.length
        ? { ...sheet, ...superAdminOverride }
        : sheet;
    }
    const status = sheet.status === "Pending" && history.status !== "Pending"
      ? history.status
      : sheet.status;
    return {
      ...history,
      ...sheet,
      status,
      note: sheet.note ?? history.note,
      revisionNote: history.revisionNote ?? sheet.revisionNote,
      reviewHistory: history.reviewHistory?.length ? history.reviewHistory : sheet.reviewHistory,
      projects: sheet.projects.length ? sheet.projects : history.projects,
      stage: sheet.stage ?? history.stage ?? "PM_REVIEW",
      ...(sheet.availableActions?.length
        ? { availableActions: sheet.availableActions, approveEffect: sheet.approveEffect ?? history.approveEffect }
        : status === "Changes Requested" && isSuperAdmin
          ? superAdminOverride
          : { availableActions: history.availableActions, approveEffect: sheet.approveEffect ?? history.approveEffect }),
    };
  });
  if (isSuperAdmin) {
    for (const sheet of revisionHistory) {
      if (approvalCards.some(item => sameTimesheet(item, sheet))) continue;
      approvalCards.push({
        ...sheet,
        stage: sheet.stage ?? "PM_REVIEW",
        ...(sheet.availableActions?.length ? { availableActions: sheet.availableActions } : superAdminOverride),
      });
    }
  }
  // Approval cards use the summary endpoint. Their detail panel combines the
  // timesheet matrix (row notes and daily hours) with the employee's detailed
  // time-entry descriptions for the same employee and week.
  const approvalScopes = [...new Map(approvalCards
    .filter(item => isDate(item.week) && item.ownerId)
    .map(item => [`${item.ownerId}|${item.week}`, {
      employeeId: item.ownerId,
      week: item.week,
    }] as const)).values()];
  const approvalEntryPages = await Promise.all(approvalScopes.map(async ({ employeeId, week }) => {
    const weekEnd = getDateKey(addDays(new Date(`${week}T00:00:00`), 6));
    try {
      if (!employeeId) throw new Error("Approval item has no employee ID.");
      const result = await getAllItemsWithTotal<BackendTimeEntry>(timeEntriesEndpoint, context.accessToken, {
        employee_id: employeeId,
        date_from: week,
        date_to: weekEnd,
      }, 200);
      return { employeeId, week, items: result.items, unavailable: false };
    } catch {
      return { employeeId, week, items: [] as BackendTimeEntry[], unavailable: true };
    }
  }));
  const approvalMatrices = await Promise.all(approvalCards.map(async item => {
    try {
      const sheet = await getPyApi<BackendTimesheet>(
        `${timesheetsEndpoint}/${encodeURIComponent(item.id)}`,
        context.accessToken,
      );
      const record = sheet as unknown as Record<string, unknown>;
      const reviewHistory = mapReviewHistory(record);
      const revisionNote = reviewerNoteFor(record, reviewHistory, statusForUi(sheet.status));
      return {
        timesheetId: item.id,
        week: sheet.week_start,
        rows: (sheet.rows ?? []).map(row => mapBackendRow(row, sheet.week_start)),
        ...(sheet.note ? { note: sheet.note } : {}),
        ...(revisionNote ? { revisionNote } : {}),
        ...(reviewHistory.length ? { reviewHistory } : {}),
        unavailable: false,
      };
    } catch {
      return {
        timesheetId: item.id,
        week: item.week,
        rows: [] as TimesheetRow[],
        unavailable: true,
      };
    }
  }));
  const approvalEntries = [...new Map(
    approvalEntryPages.flatMap(page => page.items).map(entry => [entry.id, mapTimeEntry(entry)] as const),
  ).values()];
  const approvalEntryUnavailable = approvalEntryPages
    .filter(page => page.unavailable)
    .map(({ employeeId, week }) => ({ employeeId, week }));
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
    // Daily time logs are the source of truth for task metadata on the matrix.
    // This prevents an older weekly row from overwriting a newly logged
    // billable/internal choice, status, description, or work mode.
    row.description = log.description ?? row.description;
    row.status = frontendTaskStatus(log.task_status);
    row.mode = frontendWorkMode(log.work_mode);
    row.billable = log.is_billable;
  }

  const ownSubmissionsByWeek = new Map<string, Approval>();
  for (const sheet of sheets) {
    if (sheet && sheet.status !== "DRAFT") {
      const summary = summarizeSheet(sheet, sheet.employee.id);
      ownSubmissionsByWeek.set(summary.week, summary);
    }
  }
  for (const submission of historySubmissions) {
    const current = ownSubmissionsByWeek.get(submission.week);
    ownSubmissionsByWeek.set(submission.week, current ? {
      ...current,
      ...submission,
      ownerId: submission.ownerId || current.ownerId,
      submittedAt: submission.submittedAt || current.submittedAt,
      note: submission.note ?? current.note,
      revisionNote: submission.revisionNote ?? current.revisionNote,
      reviewHistory: submission.reviewHistory?.length ? submission.reviewHistory : current.reviewHistory,
      projects: submission.projects.length ? submission.projects : current.projects,
    } : submission);
  }

  const activity: TimesheetActivity = {
    logs,
    logTotal: timeEntries.total,
    approvalEntries,
    approvalEntryUnavailable,
    approvalMatrices,
    approvals: approvalCards,
    approvalTotal: Math.max(
      approvals.total,
      approvalCards.filter(sheet => sheet.status !== "Approved").length,
    ),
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
      typeof entry.login === "string" && typeof entry.logout === "string" &&
      (entry.durationHours === undefined || Number.isFinite(entry.durationHours)));
}

function mapDraftEntry(entry: DailyTaskEntry): BackendTimeEntryInput {
  const hours = getEntryHours(entry);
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

/**
 * POST /time-entries/copy-day copies the hours but leaves start_time and end_time
 * empty, so fill them in from the original entry. When the source day is itself a
 * copy without times, use the latest identical entry from the 7 days before it.
 * Returns how many copied entries still have no times.
 */
async function restoreCopiedTimes(copies: BackendTimeEntry[], sourceDate: string, accessToken: string) {
  const missing = copies.filter(entry => !entry.start_time || !entry.end_time);
  if (!missing.length) return 0;
  let restored = 0;
  try {
    const originals = (await getAllItems<BackendTimeEntry>(timeEntriesEndpoint, accessToken, {
      date_from: getDateKey(addDays(new Date(`${sourceDate}T00:00:00`), -7)),
      date_to: sourceDate,
    }, 200))
      .filter(entry => entry.start_time && entry.end_time)
      .sort((a, b) => b.work_date.localeCompare(a.work_date));
    const used = new Set<string>();
    for (const copy of missing) {
      const original = originals.find(entry => !used.has(entry.id) &&
        entry.employee_id === copy.employee_id && entry.project_id === copy.project_id &&
        entry.task_id === copy.task_id && entry.description === copy.description &&
        Number(entry.hours) === Number(copy.hours));
      if (!original) continue;
      used.add(original.id);
      try {
        await patchPyApi<BackendTimeEntry, Partial<BackendTimeEntryInput>>(
          `${timeEntriesEndpoint}/${encodeURIComponent(copy.id)}`,
          { hours: copy.hours, start_time: original.start_time, end_time: original.end_time },
          accessToken,
        );
        restored += 1;
      } catch (error) {
        console.error("Could not set the times on a copied entry:", error instanceof Error ? error.message : error);
      }
    }
  } catch (error) {
    // The entries are already copied, so report the missing times instead of failing the copy.
    console.error("Could not load the original entry times:", error instanceof Error ? error.message : error);
  }
  return missing.length - restored;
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
    const hours = getEntryHours(entry);
    const durationOnly = !entry.login && !entry.logout && entry.durationHours !== undefined;
    if (entry.description.trim().length < 10 || !entry.projectId ||
      (!durationOnly && (!timePattern.test(entry.login) || !timePattern.test(entry.logout))) || hours <= 0 || hours > 24) {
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
    if (!retainedIds.has(entry.id)) {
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

async function saveWeeklyDraft(draft: TimesheetDraft, accessToken: string, note?: string) {
  let sheet = await getWeekTimesheet(draft.week, accessToken);
  if (!sheet?.id) {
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
      const payload = {
        cells: cells.slice(start, start + 200),
        ...(note?.trim() ? { note: note.trim() } : {}),
      };
      await putPyApi<BackendTimesheet, { cells: typeof cells; note?: string }>(
        `${timesheetsEndpoint}/${encodeURIComponent(sheetId)}/cells`,
        payload,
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
    const savedEntry = await postPyApi<BackendTimeEntry, BackendTimeEntryInput>(
      timeEntriesEndpoint,
      input,
      context.accessToken,
    );
    return NextResponse.json({
      saved: true,
      log: mapTimeEntry(savedEntry),
      dailyEntry: mapDailyEntry(savedEntry),
    });
  }

  if (body.action === "delete") {
    const id = (body as { id?: unknown }).id;
    if (typeof id !== "string" || !id) return NextResponse.json({ message: "Choose a time entry to delete." }, { status: 400 });
    await deletePyApi(`${timeEntriesEndpoint}/${encodeURIComponent(id)}`, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  if (body.action === "review") {
    const review = body as { id?: unknown; decision?: unknown; note?: unknown; override?: unknown };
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
      // override: true is the Super Admin "Override & Finalize" for a sheet that was
      // sent back (REVISION_REQUESTED or RETURNED_TO_MANAGER); false is the normal approve.
      const override = review.override === true;
      await postPyApi(
        `${timesheetsEndpoint}/${encodeURIComponent(review.id)}/approve`,
        { override, ...(note ? { comment: note } : {}) },
        context.accessToken,
      );
    }
    return NextResponse.json({ saved: true });
  }

  if (body.action === "reopen") {
    const reopen = body as { id?: unknown; note?: unknown };
    const note = typeof reopen.note === "string" ? reopen.note.trim() : "";
    if (typeof reopen.id !== "string" || !reopen.id) {
      return NextResponse.json({ message: "Choose a timesheet to reopen." }, { status: 400 });
    }
    if (note.length < 3 || note.length > 1000) {
      return NextResponse.json({ message: "Enter a reason between 3 and 1,000 characters." }, { status: 400 });
    }
    await postPyApi(
      `${timesheetsEndpoint}/${encodeURIComponent(reopen.id)}/reopen`,
      { comment: note },
      context.accessToken,
    );
    return NextResponse.json({ saved: true });
  }

  if (body.action === "copyLastWeek") {
    const week = (body as { week?: unknown }).week;
    if (!isDate(week) || new Date(`${week}T00:00:00`).getDay() !== 1) {
      return NextResponse.json({ message: "Select a valid Monday for the timesheet week." }, { status: 400 });
    }
    const sheet = await getWeekTimesheet(week, context.accessToken);
    // The sheet has no id until its first row exists; create it from last week instead.
    const copied = sheet?.id
      ? await postPyApi<BackendTimesheet>(
        `${timesheetsEndpoint}/${encodeURIComponent(sheet.id)}/copy-last-week`,
        undefined,
        context.accessToken,
      )
      : await postPyApi<BackendTimesheet, { week_start: string; source: "COPY_PREVIOUS" }>(
        timesheetsEndpoint,
        { week_start: week, source: "COPY_PREVIOUS" },
        context.accessToken,
      );
    return NextResponse.json({ saved: true, warnings: copied?.warnings ?? [] });
  }

  if (body.action === "copyDay") {
    const date = (body as { date?: unknown }).date;
    if (!isDate(date)) {
      return NextResponse.json({ message: "Select a valid day to copy entries into." }, { status: 400 });
    }
    // from_date is left out: the backend copies the latest earlier day (within 7 days) that has entries.
    const result = await postPyApi<{ from_date: string; copied: number; entries?: BackendTimeEntry[]; warnings?: string[] }, { to_date: string }>(
      `${timeEntriesEndpoint}/copy-day`,
      { to_date: date },
      context.accessToken,
    );
    const withoutTimes = await restoreCopiedTimes(result.entries ?? [], result.from_date, context.accessToken);
    return NextResponse.json({
      saved: true,
      copied: result.copied,
      copiedFrom: result.from_date,
      warnings: [
        ...(result.warnings ?? []),
        ...(withoutTimes ? [`${withoutTimes} copied ${withoutTimes === 1 ? "entry has" : "entries have"} no login and logout time. Add them on the daily sheet.`] : []),
      ],
    });
  }

  if (body.action === "saveDraft") {
    const draft = (body as { draft?: unknown }).draft;
    if (!isDraft(draft)) return NextResponse.json({ message: "Enter a valid timesheet draft." }, { status: 400 });
    const dailyEntryError = validateDailyEntries(draft);
    if (dailyEntryError) return NextResponse.json({ message: dailyEntryError }, { status: 400 });
    await saveWeeklyDraft(draft, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  if (body.action === "attachNote") {
    const attach = body as { week?: unknown; draft?: unknown; note?: unknown };
    if (!isDate(attach.week) || new Date(`${attach.week}T00:00:00`).getDay() !== 1) {
      return NextResponse.json({ message: "Select a valid Monday for the timesheet week." }, { status: 400 });
    }
    if (!isDraft(attach.draft)) {
      return NextResponse.json({ message: "Enter a valid timesheet draft before attaching a note." }, { status: 400 });
    }
    const note = typeof attach.note === "string" ? attach.note.trim() : "";
    if (!note) return NextResponse.json({ message: "Enter a note before attaching it." }, { status: 400 });
    const dailyEntryError = validateDailyEntries(attach.draft);
    if (dailyEntryError) return NextResponse.json({ message: dailyEntryError }, { status: 400 });

    await saveWeeklyDraft(attach.draft, context.accessToken, note);
    const sheet = await getWeekTimesheet(attach.week, context.accessToken);
    if (!sheet?.id) return NextResponse.json({ message: "The backend has no timesheet to attach a note to." }, { status: 400 });
    await patchPyApi<BackendTimesheet, { note: string }>(
      `${timesheetsEndpoint}/${encodeURIComponent(sheet.id)}`,
      { note },
      context.accessToken,
    );
    return NextResponse.json({ saved: true });
  }

  if (body.action === "createWeek") {
    const create = body as { week?: unknown; source?: unknown; note?: unknown };
    const sources = ["AUTO_POPULATE", "COPY_PREVIOUS", "BLANK"] as const;
    if (!isDate(create.week) || new Date(`${create.week}T00:00:00`).getDay() !== 1) {
      return NextResponse.json({ message: "Select a valid Monday for the timesheet week." }, { status: 400 });
    }
    if (!sources.includes(create.source as typeof sources[number])) {
      return NextResponse.json({ message: "Choose a valid timesheet initialization source." }, { status: 400 });
    }
    const note = typeof create.note === "string" ? create.note.trim() : "";
    const payload = {
      week_start: create.week,
      source: create.source,
      ...(note ? { note } : {}),
    };
    await postPyApi<BackendTimesheet, typeof payload>(timesheetsEndpoint, payload, context.accessToken);
    return NextResponse.json({ saved: true });
  }

  if (body.action === "submit") {
    const submit = body as { week?: unknown; draft?: unknown; note?: unknown };
    if (!isDate(submit.week) || new Date(`${submit.week}T00:00:00`).getDay() !== 1) {
      return NextResponse.json({ message: "Select a valid Monday for the timesheet week." }, { status: 400 });
    }
    if (submit.draft !== undefined && !isDraft(submit.draft)) {
      return NextResponse.json({ message: "Enter a valid timesheet draft." }, { status: 400 });
    }
    const draft = submit.draft as TimesheetDraft | undefined;
    const note = typeof submit.note === "string" ? submit.note.trim() : "";
    if (draft) {
      const dailyEntryError = validateDailyEntries(draft);
      if (dailyEntryError) return NextResponse.json({ message: dailyEntryError }, { status: 400 });
      await saveWeeklyDraft(draft, context.accessToken, note);
    }
    const sheet = await getWeekTimesheet(submit.week, context.accessToken);
    if (!sheet?.id) return NextResponse.json({ message: "The backend has no timesheet to submit for this week." }, { status: 400 });
    if (["SUBMITTED", "MANAGER_APPROVED", "APPROVED"].includes(sheet.status)) {
      return NextResponse.json({ message: "This timesheet is already submitted or approved." }, { status: 409 });
    }
    // Saving the draft above writes matrix rows/cells and daily entries first.
    // The submit endpoint then receives the optional reviewer note.
    await postPyApi(
      `${timesheetsEndpoint}/${encodeURIComponent(sheet.id)}/submit`,
      note ? { note } : {},
      context.accessToken,
    );
    return NextResponse.json({ saved: true });
  }

  return NextResponse.json({ message: "Unsupported timesheet action." }, { status: 400 });
});

export const GET = withDemoFallback(getPythonActivity, async () => {
  const activity = await getDevelopmentTimesheetActivity();
  return activity instanceof Response ? activity : NextResponse.json(activity, privateResponse);
});
export const POST = withDemoFallback(postPythonActivity, request => postDevelopmentTimesheetActivity(request));
