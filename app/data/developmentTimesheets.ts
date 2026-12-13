import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { initialDailyTasks } from "@/app/data/dailyTaskData";
import { getDevelopmentProjects } from "@/app/data/developmentProjects";
import { initialWeeklyData } from "@/app/data/timesheetData";
import type { DailyTaskEntry } from "@/app/type/dailyTaskTypes";
import type { TimesheetRow } from "@/app/type/timesheetTypes";
import { calculateTaskHours, getEntryHours } from "@/app/utils/dailyTaskUtils";
import { addDays, getDateKey, getRowTotal, getWeekStart } from "@/app/utils/timesheetUtils";
import { isTimesheetLocked, taskStatuses, workModes, type Approval, type TimeLog, type TimesheetActivity, type TimesheetDraft } from "@/app/type/timesheetActivity";
import { authOptions } from "@/lib/auth/auth";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { canViewDemoProject, demoAccounts } from "@/lib/auth/demoAccounts";
import { getTimesheetRole, timesheetRoles, type TimesheetRole } from "@/lib/auth/timesheetRoles";

const storage = join(process.cwd(), ".development-data", "timesheets");
const file = join(storage, "activity.json");
const employee = "demo-employee";
const managedProject = "PRJ-2026-08";
let pendingWrite = Promise.resolve();

type StoredDraft = TimesheetDraft & { ownerId: string; note?: string };
type StoredActivity = { logs: TimeLog[]; approvals: Approval[]; drafts: StoredDraft[] };

const approvedWeek = "2026-11-23";
const approvedRows = initialWeeklyData[approvedWeek];
const employeeProjects = demoAccounts.find(account => account.id === employee)?.projectIds ?? [];
const starterDrafts: StoredDraft[] = Object.entries(initialWeeklyData).map(([week, rows]) => ({
  ownerId: employee,
  week,
  rows: rows.filter(row => employeeProjects.includes(row.projectId)),
  entries: initialDailyTasks.filter(entry => employeeProjects.includes(entry.projectId) && weekOf(entry.date) === week),
}));
const approvedExample: Approval = {
  id: "demo-employee-approved-2026-11-23",
  ownerId: employee, name: "Soren Lindqvist", position: "",
  week: approvedWeek, submittedAt: "2026-11-27T11:00:00Z",
  status: "Approved", stage: "APPROVED", reviewer: { name: "Divya M", role: "hr_manager" }, reviewedAt: "2026-11-27T11:40:00Z",
  reviewHistory: [
    { action: "SUBMITTED", actorName: "Soren Lindqvist", actorRole: "Employee", createdAt: "2026-11-27T11:00:00Z" },
    { action: "APPROVED", actorName: "Maya Patel", actorRole: "Project Manager", createdAt: "2026-11-27T11:20:00Z" },
    { action: "FINALIZED", actorName: "Divya M", actorRole: "HR Manager", createdAt: "2026-11-27T11:40:00Z" },
  ],
  projects: approvedRows.map(row => ({
    id: row.projectId,
    hours: getRowTotal(row),
    billable: row.billable ? getRowTotal(row) : 0,
  })),
};

function seed(): StoredActivity {
  return {
    drafts: starterDrafts.map(draft => draft.week === approvedWeek ? { ...draft, rows: approvedRows } : draft),
    logs: initialDailyTasks.map((entry) => ({
      id: entry.id, ownerId: employee, projectId: entry.projectId, taskId: entry.taskId,
      date: entry.date, assignedBy: entry.assignedBy, taskStatus: entry.status,
      hours: calculateTaskHours(entry.login, entry.logout), startTime: entry.login,
      endTime: entry.logout, location: entry.mode, billable: entry.billable,
      description: entry.description,
    })),
    approvals: [
      { id: "demo-soren", ownerId: employee, name: "Soren Lindqvist", position: "Senior Cloud Architect",
        week: "2026-11-30", submittedAt: "2026-12-01T03:45:00Z", status: "Pending", stage: "PM_REVIEW",
        note: "Cutover rehearsal and runbook updates for the Apex migration.",
        reviewHistory: [{ action: "SUBMITTED", actorName: "Soren Lindqvist", actorRole: "Employee", createdAt: "2026-12-01T03:45:00Z" }],
        projects: [
          { id: managedProject, hours: 26, billable: 26 },
          { id: "PRJ-2026-40", hours: 10, billable: 10 },
          { id: "OPS-1000", hours: 4, billable: 0 },
        ] },
      { id: "demo-clara", ownerId: "demo-clara", name: "Clara Evans", position: "Full-Stack Engineer",
        week: "2026-11-30", submittedAt: "2026-12-01T04:32:00Z", status: "Pending", stage: "PM_REVIEW",
        reviewHistory: [{ action: "SUBMITTED", actorName: "Clara Evans", actorRole: "Employee", createdAt: "2026-12-01T04:32:00Z" }],
        projects: [
          { id: managedProject, hours: 22.5, billable: 22.5 },
          { id: "PRJ-2026-14", hours: 12, billable: 12 },
          { id: "OPS-1000", hours: 4, billable: 0 },
        ] },
      { id: "demo-david", ownerId: "demo-david", name: "David Song", position: "DevOps Specialist",
        week: "2026-11-30", submittedAt: "2026-12-01T06:00:00Z", status: "Changes Requested", stage: "PM_REVIEW",
        revisionNote: "Split the 42h across work packages and add notes for Thursday.",
        reviewer: { name: "Maya Patel", role: "project_manager" }, reviewedAt: "2026-12-02T05:10:00Z",
        reviewHistory: [
          { action: "SUBMITTED", actorName: "David Song", actorRole: "Employee", createdAt: "2026-12-01T06:00:00Z" },
          { action: "RETURNED", actorName: "Maya Patel", actorRole: "Project Manager", comment: "Split the 42h across work packages and add notes for Thursday.", createdAt: "2026-12-02T05:10:00Z" },
        ],
        projects: [{ id: "PRJ-2026-14", hours: 42, billable: 40 }] },
      approvedExample,
    ],
  };
}

async function read(): Promise<StoredActivity> {
  try {
    const data = JSON.parse(await readFile(file, "utf8")) as Omit<StoredActivity, "drafts"> & { drafts?: StoredDraft[] };
    const existingWeeks = new Set(data.approvals.filter(sheet => sheet.ownerId === employee).map(sheet => sheet.week));
    data.approvals = data.approvals.flatMap(sheet => {
      if (sheet.ownerId === "demo-soren") {
        return existingWeeks.has(sheet.week) ? [] : [{ ...sheet, ownerId: employee }];
      }
      if (sheet.name === "Demo Employee" && sheet.ownerId === employee) return [{ ...sheet, name: "Soren Lindqvist" }];
      return [sheet];
    });
    const drafts = data.drafts ?? [];
    if (!data.approvals.some(sheet => sheet.ownerId === employee && sheet.week === approvedWeek)) {
      data.approvals.push(approvedExample);
      if (!drafts.some(draft => draft.ownerId === employee && draft.week === approvedWeek)) {
        drafts.push({ ownerId: employee, week: approvedWeek, rows: approvedRows, entries: [] });
      }
    }
    for (const draft of starterDrafts) {
      if (!drafts.some(entry => entry.ownerId === draft.ownerId && entry.week === draft.week)) drafts.push(draft);
    }
    return { ...data, drafts };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return seed();
    throw error;
  }
}

async function save(data: StoredActivity) {
  await mkdir(storage, { recursive: true });
  const temp = join(storage, `${randomUUID()}.tmp`);
  try {
    await writeFile(temp, JSON.stringify(data));
    await rename(temp, file);
  } finally {
    await rm(temp, { force: true });
  }
}

const reject = (message: string, status: number) => NextResponse.json({ message }, { status });

async function getViewer() {
  if (!isAuthBypassed) return reject("The timesheet activity backend is not configured.", 503);
  const session = await getServerSession(authOptions);
  if (!session?.demo || !session.user?.id || session.refreshError) return reject("Sign in with a development account to use timesheet activity.", 401);
  const { id, name, role } = session.user;
  const access = getTimesheetRole(role);
  const roleLabel = timesheetRoles[access];
  return {
    id, name: name ?? "Employee", access, roleLabel,
    reviewer: { name: name?.trim() || session.user.email || "Reviewer", role: access },
    canReview: (sheet: Approval) => sheet.ownerId !== id && (
      access === "super_admin" || access === "hr_manager" ||
      (access === "project_manager" &&
        (demoAccounts.find(account => account.id === sheet.ownerId)?.role ?? "employee") === "employee")
    ),
  };
}

function validDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && getDateKey(new Date(`${value}T00:00:00`)) === value;
}

function validWeek(value: unknown): value is string {
  return validDate(value) && new Date(`${value}T00:00:00`).getDay() === 1;
}

function weekOf(date: string) {
  return getDateKey(getWeekStart(new Date(`${date}T00:00:00`)));
}

function validateDraft(draft: Partial<TimesheetDraft> | undefined): draft is TimesheetDraft {
  if (!draft || !validWeek(draft.week) || !Array.isArray(draft.rows) || !Array.isArray(draft.entries) ||
    draft.rows.length > 500 || draft.entries.length > 1000) return false;

  const text = (value: unknown, limit = 5000) => typeof value === "string" && value.length <= limit;
  const validTask = (entry: TimesheetRow | DailyTaskEntry) => entry &&
    text(entry.id, 200) && entry.id.length > 0 && text(entry.projectId, 200) && text(entry.taskId, 200) &&
    text(entry.description) && taskStatuses.includes(entry.status) && workModes.includes(entry.mode) &&
    typeof entry.billable === "boolean";
  const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
  const validTime = (value: unknown) => typeof value === "string" && (value === "" || time.test(value));
  return draft.rows.every(row => validTask(row) && Array.isArray(row.hours) && row.hours.length === 7 &&
    row.hours.every(hours => Number.isFinite(hours) && hours >= 0 && hours <= 24)) &&
    draft.entries.every(entry => validTask(entry) && validDate(entry.date) && weekOf(entry.date) === draft.week &&
      text(entry.assignedBy, 200) && validTime(entry.login) && validTime(entry.logout)) &&
    new Set(draft.rows.map(row => row.id)).size === draft.rows.length &&
    new Set(draft.entries.map(entry => entry.id)).size === draft.entries.length;
}

function saveWeekDraft(data: StoredActivity, ownerId: string, draft: TimesheetDraft) {
  const { week, rows, entries } = draft;
  const index = data.drafts.findIndex(entry => entry.ownerId === ownerId && entry.week === week);
  const note = index < 0 ? undefined : data.drafts[index].note;
  const savedDraft: StoredDraft = { ownerId, week, rows, entries, ...(note ? { note } : {}) };
  if (index < 0) data.drafts.push(savedDraft);
  else data.drafts[index] = savedDraft;
}

async function canSaveDraftProjects(ownerId: string, draft: TimesheetDraft) {
  const assigned = new Set((await getDevelopmentProjects())
    .filter(project => project.status !== "Draft" && canViewDemoProject(ownerId, project))
    .map(project => project.id));
  return [...draft.rows, ...draft.entries].every(entry => !entry.projectId || assigned.has(entry.projectId));
}

/** Stage 1 is the PM review, stage 2 HR finalization; a Super Admin can act on either. */
function actionsFor(access: TimesheetRole, sheet: Approval) {
  if (access === "super_admin" && sheet.status === "Approved") return ["REOPEN"];
  if (access === "super_admin" && sheet.status === "Changes Requested") return ["OVERRIDE_APPROVE"];
  if (sheet.status !== "Pending") return [];
  const stage = sheet.stage ?? "PM_REVIEW";
  const allowed = access === "super_admin" ||
    (access === "project_manager" && stage === "PM_REVIEW") ||
    (access === "hr_manager" && stage === "HR_REVIEW");
  return allowed ? ["APPROVE", "REQUEST_REVISION"] : [];
}

export async function getDevelopmentTimesheetActivity(): Promise<TimesheetActivity | Response> {
  const viewer = await getViewer();
  if (viewer instanceof Response) return viewer;
  const data = await read();
  return {
    logs: data.logs.filter((entry) => entry.ownerId === viewer.id),
    logTotal: data.logs.filter((entry) => entry.ownerId === viewer.id).length,
    approvals: data.approvals.filter(viewer.canReview).map(sheet => ({ ...sheet, availableActions: actionsFor(viewer.access, sheet) })),
    ownSubmissions: data.approvals.filter((sheet) => sheet.ownerId === viewer.id),
    drafts: data.drafts.filter(draft => draft.ownerId === viewer.id).map(({ week, rows, entries }) => ({ week, rows, entries })),
  };
}

export async function postDevelopmentTimesheetActivity(request: Request) {
  const viewer = await getViewer();
  if (viewer instanceof Response) return viewer;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reject("Invalid timesheet request.", 400);

  const operation = pendingWrite.then(async () => {
    const data = await read();
    const ownSheet = (week: string) => data.approvals.find(sheet => sheet.ownerId === viewer.id && sheet.week === week);
    const locked = () => reject("This timesheet is locked. Changes are disabled.", 409);
    switch (body.action) {
      case "saveDraft": {
        if (!validateDraft(body.draft)) return reject("Enter a valid timesheet draft.", 400);
        if (isTimesheetLocked(ownSheet(body.draft.week)?.status)) return locked();
        if (!await canSaveDraftProjects(viewer.id, body.draft)) return reject("Select projects available to your account.", 403);
        saveWeekDraft(data, viewer.id, body.draft);
        break;
      }
      case "log": {
        const entry = body.entry;
        if (!entry || !validDate(entry.date) || typeof entry.projectId !== "string" ||
          typeof entry.taskId !== "string" || typeof entry.assignedBy !== "string" ||
          !taskStatuses.includes(entry.taskStatus) || !workModes.includes(entry.location) ||
          typeof entry.billable !== "boolean" || typeof entry.description !== "string" ||
          entry.description.trim().length < 10 || entry.description.length > 5000 ||
          !Number.isFinite(entry.hours) || entry.hours <= 0 || entry.hours > 24) {
          return reject("Enter a valid date, project, description and working hours.", 400);
        }
        if (isTimesheetLocked(ownSheet(weekOf(entry.date))?.status)) return locked();
        const project = (await getDevelopmentProjects()).find(({ id }) => id === entry.projectId);
        if (!project || project.status === "Draft") return reject("Select an available project.", 400);
        if (!canViewDemoProject(viewer.id, project)) return reject("This project is not assigned to your account.", 403);
        if ((entry.taskId && !project.workPackages?.some(task => String(task.id) === entry.taskId)) ||
          (!entry.taskId && project.governance?.taskLinkage)) return reject("Select a valid work package.", 400);
        if (entry.assignedBy !== project.lead && !project.teamMembers?.some(member => member.name === entry.assignedBy)) {
          return reject("Select a project team member.", 400);
        }
        const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
        const validRange = typeof entry.startTime === "string" && time.test(entry.startTime) &&
          typeof entry.endTime === "string" && time.test(entry.endTime) &&
          Math.abs(calculateTaskHours(entry.startTime, entry.endTime) - entry.hours) < 0.001;
        if (!validRange && (entry.startTime !== null || entry.endTime !== null)) return reject("Enter a valid time range.", 400);
        const day = new Date(`${entry.date}T00:00:00`).getDay();
        if ((project.allowWeekend ?? project.governance?.weekendLogging) === false && (day === 0 || day === 6)) return reject("Weekend logging is disabled for this project.", 400);
        const record: TimeLog = {
          id: randomUUID(), ownerId: viewer.id, date: entry.date, projectId: entry.projectId,
          taskId: entry.taskId, assignedBy: entry.assignedBy, taskStatus: entry.taskStatus,
          hours: entry.hours, startTime: entry.startTime, endTime: entry.endTime,
          location: entry.location, billable: project.billingType !== "Non-Billable" && entry.billable,
          description: entry.description.trim(),
        };
        data.logs.push(record);
        break;
      }
      case "delete": {
        const index = data.logs.findIndex((log) => log.id === body.id && log.ownerId === viewer.id);
        if (index < 0) return reject("Time log not found.", 404);
        if (isTimesheetLocked(ownSheet(weekOf(data.logs[index].date))?.status)) return locked();
        const [removed] = data.logs.splice(index, 1);
        // A log can also be an entry in the daily sheet; take it and its weekly hours out too.
        const draft = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === weekOf(removed.date));
        if (draft?.entries.some(entry => entry.id === removed.id)) {
          draft.entries = draft.entries.filter(entry => entry.id !== removed.id);
          const day = (new Date(`${removed.date}T00:00:00`).getDay() + 6) % 7;
          const row = draft.rows.find(item => item.projectId === removed.projectId && item.taskId === removed.taskId);
          if (row) row.hours[day] = Math.max(0, row.hours[day] - removed.hours);
        }
        break;
      }
      case "review": {
        const sheet = data.approvals.find((entry) => entry.id === body.id);
        if (!sheet || !viewer.canReview(sheet)) return reject("Review access denied.", 403);
        // Super Admin "Override & Finalize" approves a sheet that was sent back for revision.
        const overriding = body.override === true && body.decision === "Approved" &&
          viewer.access === "super_admin" && sheet.status === "Changes Requested";
        if (sheet.status !== "Pending" && !overriding) return reject("This timesheet has already been reviewed.", 409);
        if (!overriding && !actionsFor(viewer.access, sheet).length) return reject("This timesheet is not at your review stage.", 403);
        if (body.decision !== "Approved" && body.decision !== "Changes Requested") return reject("Choose a review decision.", 400);
        const note = typeof body.note === "string" ? body.note.trim() : "";
        if (body.decision === "Changes Requested" && (!note || note.length > 2000)) return reject("Enter a revision note of up to 2,000 characters.", 400);
        const reviewedAt = new Date().toISOString();
        const finalStage = overriding || viewer.access === "hr_manager" || (viewer.access === "super_admin" && sheet.stage === "HR_REVIEW");
        if (body.decision === "Changes Requested") {
          sheet.status = "Changes Requested";
          sheet.revisionNote = note;
        } else if (finalStage) {
          sheet.status = "Approved";
          sheet.stage = "APPROVED";
        } else {
          // Level 1 approval keeps the sheet pending and hands it to HR finalization.
          sheet.stage = "HR_REVIEW";
        }
        sheet.reviewer = viewer.reviewer;
        sheet.reviewedAt = reviewedAt;
        sheet.reviewHistory = [...(sheet.reviewHistory ?? []), {
          action: body.decision === "Changes Requested" ? "RETURNED" : finalStage ? "FINALIZED" : "APPROVED",
          actorName: viewer.name, actorRole: viewer.roleLabel, createdAt: reviewedAt,
          ...(note ? { comment: note } : {}),
        }];
        break;
      }
      case "submit": {
        if (!validWeek(body.week)) return reject("Select a valid week.", 400);
        const previous = ownSheet(body.week);
        if (isTimesheetLocked(previous?.status)) return locked();
        if (body.draft !== undefined && (!validateDraft(body.draft) || body.draft.week !== body.week)) {
          return reject("Enter a valid timesheet draft.", 400);
        }
        const draft: TimesheetDraft | undefined = body.draft ?? data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === body.week);
        if (draft && !await canSaveDraftProjects(viewer.id, draft)) return reject("Select projects available to your account.", 403);
        const weekEnd = getDateKey(addDays(new Date(`${body.week}T00:00:00`), 6));
        const totals = new Map<string, Approval["projects"][number]>();
        const addHours = (id: string, hours: number, billable: boolean) => {
          if (!id || hours <= 0) return;
          const project = totals.get(id) ?? { id, hours: 0, billable: 0 };
          project.hours += hours;
          if (billable) project.billable += hours;
          totals.set(id, project);
        };
        for (const row of draft?.rows ?? []) addHours(row.projectId, getRowTotal(row), row.billable);
        if (!totals.size) {
          for (const entry of draft?.entries ?? []) {
            addHours(entry.projectId, getEntryHours(entry), entry.billable);
          }
        }
        if (!totals.size) {
          for (const log of data.logs) {
            if (log.ownerId !== viewer.id || log.date < body.week || log.date > weekEnd) continue;
            addHours(log.projectId, log.hours, log.billable);
          }
        }
        if (!totals.size) return reject("Enter hours for this week before submitting it.", 400);
        const projects = new Map((await getDevelopmentProjects()).map(project => [project.id, project]));
        for (const total of totals.values()) {
          const project = projects.get(total.id);
          if (!project || project.status === "Draft") return reject("Select an available project for each entry with hours.", 400);
          if (!canViewDemoProject(viewer.id, project)) return reject("Select projects available to your account.", 403);
          if (project.billingType === "Non-Billable") total.billable = 0;
        }
        const sheet: Approval = {
          id: previous?.id ?? randomUUID(), ownerId: viewer.id, name: viewer.name, position: previous?.position ?? "",
          week: body.week, submittedAt: new Date().toISOString(), status: "Pending", stage: "PM_REVIEW", projects: [...totals.values()],
          note: (typeof body.note === "string" && body.note.trim()) || data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === body.week)?.note || undefined,
          reviewHistory: [...(previous?.reviewHistory ?? []), {
            action: previous ? "RESUBMITTED" : "SUBMITTED", actorName: viewer.name, actorRole: viewer.roleLabel,
            createdAt: new Date().toISOString(),
          }],
        };
        if (previous) Object.assign(previous, sheet, { revisionNote: undefined, reviewer: undefined, reviewedBy: undefined, reviewedAt: undefined });
        else data.approvals.push(sheet);
        if (draft) saveWeekDraft(data, viewer.id, draft);
        break;
      }
      case "attachNote": {
        if (!validWeek(body.week) || !validateDraft(body.draft) || body.draft.week !== body.week) return reject("Enter a valid timesheet draft before attaching a note.", 400);
        const note = typeof body.note === "string" ? body.note.trim() : "";
        if (!note || note.length > 2000) return reject("Enter a note before attaching it.", 400);
        if (isTimesheetLocked(ownSheet(body.week)?.status)) return locked();
        if (!await canSaveDraftProjects(viewer.id, body.draft)) return reject("Select projects available to your account.", 403);
        saveWeekDraft(data, viewer.id, body.draft);
        const saved = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === body.week);
        if (saved) saved.note = note;
        break;
      }
      case "createWeek": {
        if (!validWeek(body.week)) return reject("Select a valid Monday for the timesheet week.", 400);
        if (!["AUTO_POPULATE", "COPY_PREVIOUS", "BLANK"].includes(body.source)) return reject("Choose a valid timesheet initialization source.", 400);
        if (isTimesheetLocked(ownSheet(body.week)?.status)) return locked();
        const previousWeek = getDateKey(addDays(new Date(`${body.week}T00:00:00`), -7));
        const previousRows = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === previousWeek)?.rows ?? [];
        const rows: TimesheetRow[] = body.source === "BLANK" ? [] : previousRows.map(row => ({
          ...row,
          id: randomUUID(),
          // Copy keeps last week's hours; auto-populate keeps the rows and starts the hours at zero.
          hours: body.source === "COPY_PREVIOUS" ? [...row.hours] : [0, 0, 0, 0, 0, 0, 0],
        }));
        const existing = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === body.week);
        saveWeekDraft(data, viewer.id, { week: body.week, rows, entries: existing?.entries ?? [] });
        const note = typeof body.note === "string" ? body.note.trim() : "";
        const saved = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === body.week);
        if (saved && note) saved.note = note;
        break;
      }
      case "reopen": {
        const sheet = data.approvals.find((entry) => entry.id === body.id);
        if (!sheet || viewer.access !== "super_admin") return reject("Only the Super Admin can reopen a timesheet.", 403);
        if (sheet.status !== "Approved") return reject("Only an approved timesheet can be reopened.", 409);
        const note = typeof body.note === "string" ? body.note.trim() : "";
        if (note.length < 3 || note.length > 1000) return reject("Enter a reason between 3 and 1,000 characters.", 400);
        const reopenedAt = new Date().toISOString();
        sheet.status = "Changes Requested";
        sheet.stage = "PM_REVIEW";
        sheet.revisionNote = note;
        sheet.reviewHistory = [...(sheet.reviewHistory ?? []), {
          action: "REOPENED", actorName: viewer.name, actorRole: viewer.roleLabel, createdAt: reopenedAt, comment: note,
        }];
        break;
      }
      case "copyLastWeek": {
        if (!validWeek(body.week)) return reject("Select a valid Monday for the timesheet week.", 400);
        if (isTimesheetLocked(ownSheet(body.week)?.status)) return locked();
        const previousWeek = getDateKey(addDays(new Date(`${body.week}T00:00:00`), -7));
        const previousRows = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === previousWeek)?.rows ?? [];
        if (!previousRows.length) return reject("There are no rows in the previous week to copy.", 409);
        const existing = data.drafts.find(entry => entry.ownerId === viewer.id && entry.week === body.week);
        const currentRows = existing?.rows ?? [];
        // Like the backend, keep last week's hours and skip rows this week already has.
        const copiedRows: TimesheetRow[] = previousRows
          .filter(row => !currentRows.some(current => current.projectId === row.projectId && current.taskId === row.taskId))
          .map(row => ({ ...row, id: randomUUID(), hours: [...row.hours] }));
        saveWeekDraft(data, viewer.id, { week: body.week, rows: [...currentRows, ...copiedRows], entries: existing?.entries ?? [] });
        break;
      }
      case "copyDay": {
        if (!validDate(body.date)) return reject("Select a valid day to copy entries into.", 400);
        if (isTimesheetLocked(ownSheet(weekOf(body.date))?.status)) return locked();
        const target = new Date(`${body.date}T00:00:00`);
        const week = weekOf(body.date);
        const available = new Set((await getDevelopmentProjects())
          .filter(project => project.status !== "Draft" && canViewDemoProject(viewer.id, project))
          .map(project => project.id));
        // A demo entry can be in the daily sheet, the time logs, or both under one id.
        const entriesOn = (date: string): DailyTaskEntry[] => [...new Map([
          ...data.logs
            .filter(log => log.ownerId === viewer.id && log.date === date)
            .map((log): [string, DailyTaskEntry] => [log.id, {
              id: log.id, date, projectId: log.projectId, taskId: log.taskId, description: log.description,
              assignedBy: log.assignedBy, status: log.taskStatus, mode: log.location, billable: log.billable,
              login: log.startTime ?? "", logout: log.endTime ?? "",
              ...(log.startTime && log.endTime ? {} : { durationHours: log.hours }),
            }]),
          ...data.drafts
            .filter(draft => draft.ownerId === viewer.id)
            .flatMap(draft => draft.entries)
            .filter(entry => entry.date === date)
            .map((entry): [string, DailyTaskEntry] => [entry.id, entry]),
        ]).values()].filter(entry => available.has(entry.projectId));
        const sourceDate = Array.from({ length: 7 }, (_, index) => getDateKey(addDays(target, -(index + 1))))
          .find(date => entriesOn(date).length > 0);
        if (!sourceDate) return reject("No entries in the previous 7 days to copy.", 409);

        const copies = entriesOn(sourceDate).map(entry => ({ ...entry, id: randomUUID(), date: body.date as string }));
        data.logs.push(...copies.map((entry): TimeLog => ({
          id: entry.id, ownerId: viewer.id, date: entry.date, projectId: entry.projectId, taskId: entry.taskId,
          assignedBy: entry.assignedBy, taskStatus: entry.status, hours: getEntryHours(entry),
          startTime: entry.login || null, endTime: entry.logout || null, location: entry.mode,
          billable: entry.billable, description: entry.description,
        })));
        const existing = data.drafts.find(draft => draft.ownerId === viewer.id && draft.week === week);
        const rows = (existing?.rows ?? []).map(row => ({ ...row, hours: [...row.hours] }));
        const dayIndex = (target.getDay() + 6) % 7;
        for (const entry of copies) {
          let row = rows.find(item => item.projectId === entry.projectId && item.taskId === entry.taskId);
          if (!row) {
            row = {
              id: randomUUID(), projectId: entry.projectId, taskId: entry.taskId, description: entry.description,
              status: entry.status, mode: entry.mode, billable: entry.billable, hours: [0, 0, 0, 0, 0, 0, 0],
            };
            rows.push(row);
          }
          row.hours[dayIndex] = Math.min(24, row.hours[dayIndex] + getEntryHours(entry));
        }
        saveWeekDraft(data, viewer.id, { week, rows, entries: [...(existing?.entries ?? []), ...copies] });
        await save(data);
        return NextResponse.json({ saved: true, copied: copies.length, copiedFrom: sourceDate, warnings: [] });
      }
      default: return reject("Unknown timesheet action.", 400);
    }
    await save(data);
    return NextResponse.json({ saved: true });
  });
  pendingWrite = operation.then(() => undefined, () => undefined);
  return operation;
}
