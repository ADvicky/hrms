"use client";

import { useState } from "react";
import { Check, ChevronDown, CircleExclamationPoint, Download, Plus, Trash2 } from "lucide-react";
import ConfirmDialog from "@/app/components/common/ConfirmDialog";
import type { Project } from "@/app/type/projectTypes";
import { formatTimesheetReviewer, taskStatuses, type Approval, type TimeLog, type TimesheetReviewEvent } from "@/app/type/timesheetActivity";
import type { TimesheetRow } from "@/app/type/timesheetTypes";
import type { ActivityAction } from "@/app/services/timesheetActivity";
import { addDays, getDateKey, getWeekStart } from "@/app/utils/timesheetUtils";
import { getDisplayCode, getInitials } from "@/app/utils/projectUtils";
import type { TimesheetRole } from "@/lib/auth/timesheetRoles";

const panel = "min-w-0 rounded-xl border border-secondary/15 bg-white dark:border-white/15 dark:bg-slate-900";
const control = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-secondary/20 px-3 py-2 text-sm text-foreground hover:bg-secondary/10 disabled:opacity-50";
const primary = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-secondary px-3 py-2 text-sm font-medium text-white hover:bg-primary disabled:opacity-50";
const muted = "text-xs text-gray-600 dark:text-gray-400";
const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const formatDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00`));

type TimeLogProject = {
  id: string;
  code?: string;
  name: string;
  tasks?: { id: string; name: string; code?: string }[];
  workPackages?: { id: string | number; name: string; taskCode?: string }[];
};

export function TimeLogsView({ logs, projects, onLog, onDelete, busy, lockedWeeks }: {
  logs: TimeLog[]; projects: TimeLogProject[]; onLog: () => void;
  onDelete: (ids: string[]) => void; busy: boolean;
  lockedWeeks: ReadonlySet<string>;
}) {
  const [projectId, setProject] = useState("");
  const [status, setStatus] = useState("");
  const [checkedIds, setCheckedIds] = useState<ReadonlySet<string>>(new Set());
  const [confirmIds, setConfirmIds] = useState<string[]>([]);
  const projectNames = new Map(projects.map((project) => [project.id, project.name]));
  for (const log of logs) if (!projectNames.has(log.projectId)) projectNames.set(log.projectId, "Unavailable project");
  const rows = logs.filter((log) => (!projectId || log.projectId === projectId) && (!status || status === log.taskStatus))
    .sort((a, b) => b.date.localeCompare(a.date) || (b.startTime ?? "").localeCompare(a.startTime ?? ""));

  const isLocked = (log: TimeLog) => lockedWeeks.has(getDateKey(getWeekStart(new Date(`${log.date}T00:00:00`))));
  // Only visible, unlocked logs count as selected, so a filter never hides something about to be deleted.
  const selectable = rows.filter(row => !isLocked(row));
  const selected = selectable.filter(row => checkedIds.has(row.id));
  const allSelected = selectable.length > 0 && selected.length === selectable.length;
  const toConfirm = logs.filter(log => confirmIds.includes(log.id));

  function toggleRow(id: string) {
    const next = new Set(selected.map(row => row.id));
    if (!next.delete(id)) next.add(id);
    setCheckedIds(next);
  }

  function toggleAll() {
    setCheckedIds(new Set(allSelected ? [] : selectable.map(row => row.id)));
  }

  function taskLabel(log: Pick<TimeLog, "projectId" | "taskId">) {
    if (!log.taskId) return "General task";
    const project = projects.find(item => item.id === log.projectId);
    const task = project?.tasks?.find(item => item.id === log.taskId);
    const workPackage = project?.workPackages?.find(item => String(item.id) === log.taskId);
    if (!task && !workPackage) return "Task unavailable";
    const code = getDisplayCode(task?.code ?? workPackage?.taskCode);
    const name = task?.name ?? workPackage?.name;
    return [code, name].filter(Boolean).join(" · ") || "Task";
  }

  function exportCsv() {
    const values = [
      ["Date", "Login", "Logout", "Task", "Assignee", "Project", "Work package", "Status", "Hours", "Mode", "Billing"],
      ...rows.map(row => [row.date, row.startTime, row.endTime, row.description, row.assignedBy,
        projectNames.get(row.projectId) ?? "Unavailable project", taskLabel(row), row.taskStatus, row.hours, row.location, row.billable ? "Billable" : "Internal"]),
    ];
    const csv = values.map(row => row.map(value => {
      const text = String(value ?? "");
      const safe = /^[\s]*[=+@-]/.test(text) || /^[\t\r\n]/.test(text) ? "'" + text : text;
      return '"' + safe.replaceAll('"', '""') + '"';
    }).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "time-logs.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className={panel} aria-labelledby="time-logs-heading">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div><h1 id="time-logs-heading" className="text-lg font-semibold">Detailed Time Logs</h1><p className={muted}>Daily entries with work mode and deliverable descriptions</p></div>
        <div className="flex min-w-0 flex-wrap gap-2">
          <select aria-label="Filter logs by project" value={projectId} onChange={e => setProject(e.target.value)} className={`${control} min-w-0 max-w-full dark:bg-slate-900`}><option value="">All Projects</option>{[...projectNames].map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select>
          <select aria-label="Filter logs by task status" value={status} onChange={e => setStatus(e.target.value)} className={`${control} min-w-0 max-w-full dark:bg-slate-900`}><option value="">All Task Statuses</option>{taskStatuses.map(value => <option key={value}>{value}</option>)}</select>
          <button type="button" disabled={!rows.length} className={control} onClick={exportCsv}><Download size={15} /> Export CSV</button>
          <button type="button" className={primary} onClick={onLog}><Plus size={15} /> Log Time</button>
        </div>
      </div>
      {selected.length > 0 && (
        <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-y border-secondary/15 bg-white px-4 py-2 dark:bg-slate-900">
          <p role="status" className="text-sm font-medium">{selected.length} selected</p>
          <button type="button" disabled={busy} className={`${control} border-red-300 text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40`} onClick={() => setConfirmIds(selected.map(row => row.id))}><Trash2 size={15} /> Delete selected</button>
          <button type="button" className={control} onClick={() => setCheckedIds(new Set())}>Clear selection</button>
        </div>
      )}
      <div role="region" aria-label="Detailed time logs table" tabIndex={0} className="relative overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-secondary/8 text-xs uppercase text-gray-600 dark:text-gray-300"><tr><th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                className="size-4 accent-secondary"
                checked={allSelected}
                ref={input => { if (input) input.indeterminate = selected.length > 0 && !allSelected; }}
                disabled={busy || !selectable.length}
                onChange={toggleAll}
              />
              Select all
            </label>
          </th>{["Date & log in / out", "Task description", "Assigned by", "Project & task", "Task status", "Total hours", "Action"].map(heading => <th scope="col" className="px-4 py-3 font-semibold" key={heading}>{heading}</th>)}</tr></thead>
          <tbody className="divide-y divide-secondary/10">
            {rows.map(row => {
              const locked = isLocked(row);
              return <tr className="hover:bg-secondary/5" key={row.id}>
                <td className="px-4 py-3"><input type="checkbox" className="size-4 cursor-pointer accent-secondary disabled:cursor-not-allowed" aria-label={`Select time log for ${row.description}`} checked={!locked && checkedIds.has(row.id)} disabled={busy || locked} onChange={() => toggleRow(row.id)} /></td>
                <td className="whitespace-nowrap px-4 py-3"><p className="font-medium">{formatDate(row.date)}</p><p className={muted}>{row.startTime && row.endTime ? `${row.startTime} – ${row.endTime}` : "Duration"} · {row.location}</p></td>
                <td className="max-w-72 px-4 py-3">{row.description}</td>
                <td className="px-4 py-3">{row.assignedBy}</td>
                <td className="px-4 py-3"><p className="font-medium text-secondary">{projectNames.get(row.projectId) ?? "Unavailable project"}</p><p className={muted}>{taskLabel(row)} · {row.billable ? "Billable" : "Internal"}</p></td>
                <td className="px-4 py-3"><span className={`whitespace-nowrap rounded-md px-2 py-1 text-xs ${row.taskStatus === "In Review" ? "bg-amber-100 text-amber-900" : "bg-secondary/12 text-secondary"}`}>{row.taskStatus}</span></td>
                <td className="whitespace-nowrap px-4 py-3 font-mono">{row.hours.toFixed(1)} h</td>
                <td className="px-4 py-3">
                  {locked ? <span className={muted}>Locked</span> : (
                    <button type="button" className={control} disabled={busy} aria-label={`Delete time log for ${row.description}`} onClick={() => setConfirmIds([row.id])}><Trash2 size={15} /></button>
                  )}
                </td>
              </tr>;
            })}
            {!rows.length && <tr><td className="px-4 py-8 text-center text-gray-600 dark:text-gray-400" colSpan={8}>No time logs match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <ConfirmDialog
        open={toConfirm.length > 0}
        onOpenChange={open => { if (!open) setConfirmIds([]); }}
        title={toConfirm.length === 1 ? "Delete this time log?" : `Delete ${toConfirm.length} time logs?`}
        description={toConfirm.length === 1
          ? `${formatDate(toConfirm[0].date)} · ${toConfirm[0].hours.toFixed(1)} h · ${toConfirm[0].description}. This cannot be undone.`
          : `${toConfirm.reduce((total, log) => total + log.hours, 0).toFixed(1)} logged hours will be removed. This cannot be undone.`}
        confirmLabel={toConfirm.length === 1 ? "Delete" : `Delete ${toConfirm.length} logs`}
        destructive
        onConfirm={() => onDelete(toConfirm.map(log => log.id))}
      />
    </section>
  );
}

const weekStartFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const weekEndFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
const submittedDateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "Asia/Kolkata" });
const submittedTimeFormat = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
const historyFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

function formatWeekRange(week: string) {
  const start = new Date(`${week}T00:00:00`);
  return `${weekStartFormat.format(start)} – ${weekEndFormat.format(addDays(start, 6))}`;
}

function formatSubmittedStamp(value: string) {
  const date = new Date(value);
  if (!value || !Number.isFinite(date.getTime())) return "Not available";
  return `${submittedDateFormat.format(date)} · ${submittedTimeFormat.format(date)}`;
}

function formatHistoryStamp(value: string) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? historyFormat.format(date) : value;
}

/** Whole hours print without a decimal ("26h"); fractional hours keep one ("22.5h"). */
function formatHours(hours: number) {
  const rounded = Math.round(hours * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}h`;
}

type ApprovalQueue = "pm" | "hr" | "returned" | "all";

/** The Level 1 reviewer: the stored reviewer, else the first named actor in the review history. */
function levelOneReviewer(sheet: Approval, history: TimesheetReviewEvent[]) {
  const reviewer = formatTimesheetReviewer(sheet);
  if (reviewer) return reviewer;
  const event = history.find(item => item.actorName && !/^SUBMIT/i.test(item.action));
  return event?.actorName ? `${event.actorName}${event.actorRole ? ` (${event.actorRole})` : ""}` : undefined;
}

export function TeamApprovalsView({ role, approvals, approvalEntries, approvalEntryUnavailable, approvalMatrices, projects, onAction, busy }: {
  role: TimesheetRole;
  approvals: Approval[];
  approvalEntries?: TimeLog[];
  approvalEntryUnavailable?: { employeeId: string; week: string }[];
  approvalMatrices?: {
    timesheetId: string;
    week: string;
    rows: TimesheetRow[];
    note?: string;
    revisionNote?: string;
    reviewHistory?: TimesheetReviewEvent[];
    unavailable?: boolean;
  }[];
  projects: Project[];
  onAction: (action: ActivityAction, message: string) => void;
  busy: boolean;
}) {
  const [revision, setRevision] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [reopening, setReopening] = useState<string | null>(null);
  const [reopenNote, setReopenNote] = useState("");
  const [queue, setQueue] = useState<ApprovalQueue>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const pending = approvals.filter(s => s.status === "Pending").length;
  const finalizesPayroll = role === "hr_manager";
  const reviewLabel = finalizesPayroll ? "HR Payroll Finalization"
    : role === "super_admin" ? "Super Admin Override"
      : "Level 1 PM Review";
  const reviewDescription = finalizesPayroll
    ? "Level 2 review · Final approval locks the timesheet for payroll."
    : "Level 1 Project Lead review advances sheets to Level 2 HR payroll finalization. Self-approval is disabled.";

  function queueFor(sheet: Approval): Exclude<ApprovalQueue, "all"> {
    if (sheet.status === "Changes Requested") return "returned";
    const stage = sheet.stage?.toUpperCase().replace(/[\s-]+/g, "_");
    if (["HR_REVIEW", "HR_FINALIZATION", "HR_FINALIZE", "MANAGER_APPROVED"].includes(stage ?? "")) return "hr";
    if (["APPROVED", "HR_FINALIZED", "FINALIZED"].includes(stage ?? "") || sheet.status === "Approved") return "hr";
    return "pm";
  }

  function isActionable(sheet: Approval) {
    const actions = sheet.availableActions?.map(action => action.toUpperCase());
    return actions
      ? ["APPROVE", "OVERRIDE_APPROVE", "REQUEST_REVISION", "RETURN"].some(action => actions.includes(action))
      : sheet.status === "Pending";
  }

  const pmCount = approvals.filter(sheet => queueFor(sheet) === "pm").length;
  const hrCount = approvals.filter(sheet => queueFor(sheet) === "hr").length;
  const returnedCount = approvals.filter(sheet => queueFor(sheet) === "returned").length;
  const actionableCount = approvals.filter(isActionable).length;
  const showStageTabs = role === "super_admin" || role === "project_manager";
  const activeQueue: ApprovalQueue = role === "hr_manager" ? "hr" : queue;
  const visibleApprovals = approvals.filter(sheet => activeQueue === "all" || queueFor(sheet) === activeQueue);
  const queueOptions = [
    { value: "pm", label: "PM Queue", count: pmCount },
    { value: "hr", label: "HR Finalization", count: hrCount },
    { value: "returned", label: "Returned", count: returnedCount },
    { value: "all", label: "All", count: approvals.length },
  ] as const;

  function projectLabel(item: Approval["projects"][number]) {
    const project = projects.find(candidate => candidate.id === item.id || candidate.code === item.id ||
      candidate.code === item.code || candidate.name === item.name);
    return {
      code: getDisplayCode(item.code) || getDisplayCode(project?.code),
      name: item.name || project?.name || (item.code || project?.code ? "" : "Project"),
    };
  }

  function taskLabel(entry: Pick<TimeLog, "projectId" | "taskId">) {
    if (!entry.taskId) return "General task";
    const project = projects.find(candidate => candidate.id === entry.projectId);
    const task = project?.workPackages?.find(candidate =>
      String(candidate.id) === entry.taskId || candidate.taskCode === entry.taskId,
    );
    return task ? [task.taskCode, task.name].filter(Boolean).join(" · ") : "Task unavailable";
  }

  return (
    <section className={`${panel} space-y-4 p-4 sm:p-6`} aria-labelledby="team-approvals-heading">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-secondary/10 pb-4">
        <div className="min-w-0 max-w-2xl">
          <h1 id="team-approvals-heading" className="text-lg font-semibold">Two-Stage Team Timesheet Approvals</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">{reviewLabel} · {reviewDescription}</p>
          <p className="sr-only">{pending} pending review</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          {showStageTabs ? (
            <div role="group" aria-label="Filter approvals by review stage" className="flex flex-wrap gap-1 rounded-lg border border-secondary/10 bg-secondary/5 p-1">
              {queueOptions.map(option => {
                const active = queue === option.value;
                const returned = option.value === "returned" && option.count > 0;
                return (
                  <button key={option.value} type="button" aria-pressed={active}
                    onClick={() => setQueue(option.value)}
                    className={`min-h-9 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${active
                      ? "bg-white text-secondary shadow-sm dark:bg-slate-800 dark:text-green-300"
                      : returned
                        ? "text-red-700 hover:bg-white/70 dark:text-red-300 dark:hover:bg-slate-800"
                        : "text-gray-700 hover:bg-white/70 dark:text-gray-300 dark:hover:bg-slate-800"}`}>
                    {option.label} ({option.count})
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="px-3 py-2 text-sm font-medium text-secondary">HR Finalization ({hrCount})</p>
          )}
          <p className="font-mono text-sm text-secondary">{actionableCount} actionable</p>
        </div>
      </div>

      {showStageTabs && returnedCount > 0 && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
          <p className="flex items-start gap-2">
            <CircleExclamationPoint size={18} className="mt-0.5 shrink-0" aria-hidden />
            <span><strong>{returnedCount} timesheet{returnedCount === 1 ? "" : "s"} sent back for revision.</strong> Employees must update and resubmit before approval can continue.</span>
          </p>
          {queue !== "returned" && (
            <button type="button" onClick={() => setQueue("returned")}
              className="min-h-9 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-slate-900 dark:text-red-300">
              View Returned ({returnedCount})
            </button>
          )}
        </div>
      )}

      {visibleApprovals.map(sheet => {
        const total = sheet.projects.reduce((hours, project) => hours + project.hours, 0);
        const billable = sheet.projects.reduce((hours, project) => hours + project.billable, 0);
        const actions = sheet.availableActions?.map(action => action.toUpperCase());
        const canApprove = actions
          ? actions.some(action => ["APPROVE", "OVERRIDE_APPROVE", "FINALIZE"].includes(action))
          : sheet.status === "Pending";
        const canRequestRevision = sheet.status === "Pending" && (actions
          ? actions.some(action => action === "REQUEST_REVISION" || action === "RETURN")
          : true);
        const canReopen = actions?.includes("REOPEN") ?? false;
        const stage = sheet.stage?.toUpperCase();
        const approveEffect = sheet.approveEffect?.toUpperCase();
        // A sheet that was sent back can only be finalized with the Super Admin's
        // override (POST /timesheets/{id}/approve with override: true).
        const override = approveEffect === "OVERRIDE" ||
          (Boolean(actions?.includes("OVERRIDE_APPROVE")) && !actions?.includes("APPROVE")) ||
          (role === "super_admin" && sheet.status === "Changes Requested");
        // The backend's approve_effect says what Approve does for this viewer.
        // Without it, the reviewer role determines the label. A PM forwards a team
        // member's submission; a Super Admin reviews the item already in their
        // queue, so it must never say it is sending it to a Super Admin again.
        const sendsToSuperAdmin = approveEffect === "SEND_TO_HR" || (!approveEffect && role === "project_manager");
        const approvalLabel = override
          ? "Override & Finalize"
          : sendsToSuperAdmin
            ? "Approve & Send to Super Admin"
            : approveEffect === "FINALIZE"
              ? "Approve & Finalize"
              : role === "super_admin"
                ? "Approve"
                : role === "hr_manager" && stage === "HR_REVIEW"
                  ? "Final Approve & Lock"
                  : stage === "PM_REVIEW"
                    ? "Approve & Send to Super Admin"
                    : "Approve";
        const approvalMessage = override
          ? `Override approved and finalized ${sheet.name}'s timesheet.`
          : sendsToSuperAdmin
            ? `Approved ${sheet.name}'s timesheet and sent it for Super Admin review.`
            : role === "super_admin"
              ? `Approved ${sheet.name}'s timesheet.`
              : `Finalized ${sheet.name}'s timesheet.`;
        const currentQueue = queueFor(sheet);
        const weekEnd = getDateKey(addDays(new Date(`${sheet.week}T00:00:00`), 6));
        const hrStepLabel = sheet.status === "Approved" ? "HR Finalized" : "HR Finalization";
        const dailyEntries = (approvalEntries ?? []).filter(entry =>
          entry.ownerId === sheet.ownerId && entry.date >= sheet.week && entry.date <= weekEnd,
        ).sort((a, b) => a.date.localeCompare(b.date) || (a.startTime ?? "").localeCompare(b.startTime ?? ""));
        const detailsUnavailable = approvalEntryUnavailable?.some(item =>
          item.employeeId === sheet.ownerId && item.week === sheet.week,
        ) ?? false;
        const matrix = approvalMatrices?.find(item => item.timesheetId === sheet.id);
        const reviewHistory = matrix?.reviewHistory?.length ? matrix.reviewHistory : sheet.reviewHistory ?? [];
        const revisionNote = matrix?.revisionNote ?? sheet.revisionNote;
        const matrixNote = matrix?.note ?? sheet.note;
        const employeeNote = matrixNote && matrixNote !== revisionNote ? matrixNote : undefined;
        const reviewer = levelOneReviewer(sheet, reviewHistory);
        const isOpen = expanded[sheet.id] ?? false;
        const detailsId = `approval-details-${sheet.id}`;
        const statusLabel = sheet.status === "Changes Requested" ? "Returned" : sheet.status;

        return <article key={sheet.id} className={`${panel} bg-secondary/3 p-4 sm:p-5`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-4">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-base font-semibold text-white">{getInitials(sheet.name)}</span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold">{sheet.name}</h2>
                  {sheet.position && <span className="text-sm text-gray-600 dark:text-gray-400">· {sheet.position}</span>}
                  <span className={`rounded-md px-2 py-0.5 text-sm font-medium ${sheet.status === "Pending" ? "bg-amber-100 text-amber-900" : sheet.status === "Approved" ? "bg-secondary/12 text-secondary dark:text-green-300" : "bg-red-100 text-red-800"}`}>{statusLabel}</span>
                </div>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {formatWeekRange(sheet.week)} · Submitted {formatSubmittedStamp(sheet.submittedAt)}{reviewer && <> · L1 PM: {reviewer}</>}
                </p>
                {employeeNote && <p className="mt-2 text-sm italic text-gray-700 dark:text-gray-300">“{employeeNote}”</p>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {canRequestRevision && <button type="button" className={control} aria-expanded={revision === sheet.id} onClick={() => { setRevision(revision === sheet.id ? null : sheet.id); setNote(""); }}>Request Revision</button>}
              {canReopen && <button type="button" className={control} aria-expanded={reopening === sheet.id} onClick={() => { setReopening(reopening === sheet.id ? null : sheet.id); setReopenNote(""); }}>Reopen</button>}
              {canApprove && <button type="button" disabled={busy} className={primary} onClick={() => onAction({ action: "review", id: sheet.id, decision: "Approved", ...(override ? { override: true } : {}) }, approvalMessage)}>
                <Check size={15} aria-hidden /> {!override && !approveEffect && finalizesPayroll && stage === "HR_REVIEW" ? "Finalize Payroll" : approvalLabel}
              </button>}
              <dl className="flex divide-x divide-secondary/15 rounded-xl border border-secondary/15 bg-white px-1 py-2 dark:bg-slate-900">
                {([["Total", total, ""], ["Billable", billable, "text-secondary dark:text-green-300"], ["Internal", total - billable, ""]] as const).map(([label, value, tone]) =>
                  <div key={label} className="px-5">
                    <dt className="text-sm text-gray-600 dark:text-gray-400">{label}</dt>
                    <dd className={`font-mono text-base font-medium ${tone}`}>{value.toFixed(1)}h</dd>
                  </div>)}
              </dl>
            </div>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-secondary/10 pt-4 text-sm">
            {sheet.projects.map((project, index) => {
              const label = projectLabel(project);
              return <li key={`${project.id}-${index}`}>
                {label.code && <span className="font-mono font-semibold text-secondary dark:text-green-300">{label.code}</span>}
                {label.name && <span> {label.name}</span>}: <strong>{formatHours(project.hours)}</strong>
              </li>;
            })}
          </ul>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <ol aria-label={`Approval progress for ${sheet.name}`} className="flex flex-wrap items-center gap-2 text-sm">
              <li className="font-medium text-secondary dark:text-green-300">Submitted</li><li aria-hidden="true" className={muted}>→</li>
              <li className={sheet.status === "Changes Requested" ? "font-semibold text-red-700 dark:text-red-300" : "font-medium text-secondary dark:text-green-300"}>PM Review</li><li aria-hidden="true" className={muted}>→</li>
              <li className={sheet.status === "Approved" || currentQueue === "hr" ? "font-medium text-secondary dark:text-green-300" : "text-gray-500 dark:text-gray-400"}>{hrStepLabel}</li>
            </ol>
            <button type="button" aria-expanded={isOpen} aria-controls={detailsId}
              onClick={() => setExpanded(previous => ({ ...previous, [sheet.id]: !isOpen }))}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-secondary/20 bg-white px-3 py-1.5 text-sm font-medium text-secondary transition-colors hover:bg-secondary/8 dark:bg-slate-900 dark:text-green-300">
              {isOpen ? "Hide Daily Tasks & Notes" : "View Daily Tasks & Notes"}
              <ChevronDown size={14} aria-hidden className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
          </div>

          {revisionNote && <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
            <strong>Revision note:</strong> {revisionNote}
          </p>}

          {isOpen && <div id={detailsId} className="mt-3 rounded-lg border border-secondary/10 bg-white p-3 dark:bg-slate-900">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold">Daily Task Descriptions ({dailyEntries.length})</h3>
              <span className={muted}>Submitted task logs & deliverables</span>
            </div>
            {dailyEntries.length ? <ul className="divide-y divide-secondary/10">
              {dailyEntries.map(entry => {
                const project = projects.find(candidate => candidate.id === entry.projectId);
                const summary = sheet.projects.find(item => item.id === entry.projectId || item.code === entry.projectId);
                const projectTitle = [project?.code || summary?.code, project?.name || summary?.name].filter(Boolean).join(" ") || "Project";
                return <li key={entry.id} className="grid gap-1 py-3 text-sm sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-start sm:gap-3">
                  <span className={muted}>{formatDate(entry.date)}{entry.startTime && entry.endTime ? ` · ${entry.startTime}–${entry.endTime}` : ""}</span>
                  <span className="min-w-0"><strong className="font-medium">{projectTitle} · {taskLabel(entry)}</strong><span className="mt-1 block text-gray-600 dark:text-gray-300">{entry.description || "No description entered"}</span></span>
                  <span className="whitespace-nowrap font-mono text-xs">{entry.hours.toFixed(1)}h · {entry.billable ? "Billable" : "Internal"}</span>
                </li>;
              })}
            </ul> : <p className="rounded-md bg-secondary/5 px-3 py-3 text-sm text-gray-600 dark:text-gray-300">
              {detailsUnavailable
                ? "Daily task details could not be loaded for this week. Review the Weekly Matrix note below."
                : "No individual daily log rows recorded—review Weekly Matrix work notes below."}
            </p>}
            <div className="mt-4 border-t border-secondary/10 pt-3">
              <h3 className="mb-2 text-sm font-semibold">Weekly Matrix Rows &amp; Notes ({matrix?.rows.length ?? 0})</h3>
              {matrix?.rows.length ? <ul className="divide-y divide-secondary/10">
                {matrix.rows.map(row => {
                  const project = projects.find(candidate => candidate.id === row.projectId || candidate.code === row.projectId);
                  const projectTitle = [getDisplayCode(project?.code), project?.name].filter(Boolean).join(" ") || "Project unavailable";
                  const dayHours = row.hours.flatMap((hours, index) => hours > 0
                    ? [`${formatDate(getDateKey(addDays(new Date(`${sheet.week}T00:00:00`), index)))}: ${hours.toFixed(1)}h`]
                    : []);
                  return <li key={row.id} className="py-3 text-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <strong className="font-medium">{projectTitle} · {taskLabel(row)}</strong>
                      <span className="whitespace-nowrap font-mono text-xs">{row.hours.reduce((sum, hours) => sum + hours, 0).toFixed(1)}h</span>
                    </div>
                    <p className="mt-1 text-gray-600 dark:text-gray-300">{row.description || "No row note entered"}</p>
                    {dayHours.length > 0 && <p className={`mt-1 ${muted}`}>{dayHours.join(" · ")}</p>}
                  </li>;
                })}
              </ul> : <p className="rounded-md bg-secondary/5 px-3 py-3 text-sm text-gray-600 dark:text-gray-300">
                {matrix?.unavailable ? "Weekly matrix details could not be loaded." : "No weekly matrix rows recorded."}
              </p>}
            </div>
          </div>}

          {revision === sheet.id && canRequestRevision && <form className="mt-3 flex flex-wrap items-start gap-2" onSubmit={event => { event.preventDefault(); onAction({ action: "review", id: sheet.id, decision: "Changes Requested", note }, `Requested a revision from ${sheet.name}.`); setRevision(null); setNote(""); }}>
            <textarea aria-label="Revision note" className={`${control} min-w-48 flex-1 bg-white dark:bg-slate-900`} value={note} onChange={e => setNote(e.target.value)} required minLength={3} maxLength={1000} placeholder="Explain what needs to change" />
            <button type="submit" className={primary} disabled={note.trim().length < 3 || busy}>Send Revision Note</button>
          </form>}

          {reopening === sheet.id && canReopen && <form className="mt-3 flex flex-wrap items-start gap-2" onSubmit={event => { event.preventDefault(); onAction({ action: "reopen", id: sheet.id, note: reopenNote.trim() }, `Reopened ${sheet.name}'s timesheet.`); setReopening(null); setReopenNote(""); }}>
            <textarea aria-label="Reason for reopening" className={`${control} min-w-48 flex-1 bg-white dark:bg-slate-900`} value={reopenNote} onChange={e => setReopenNote(e.target.value)} required minLength={3} maxLength={1000} placeholder="Explain why this approved week is being reopened" />
            <button type="submit" className={primary} disabled={reopenNote.trim().length < 3 || busy}>Reopen Timesheet</button>
          </form>}

          {reviewHistory.length > 0 && <ol aria-label={`Review history for ${sheet.name}`} className="mt-4 space-y-2 border-t border-secondary/10 pt-3 text-sm">
            {reviewHistory.map((event, index) => <li key={`${sheet.id}-${event.action}-${event.createdAt ?? index}`} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span><strong className="uppercase">{event.action.replace(/_/g, " ")}</strong>{event.actorName && <span className="text-gray-600 dark:text-gray-400"> · {event.actorName}{event.actorRole ? ` (${event.actorRole})` : ""}</span>}{event.comment && <span className="text-gray-600 dark:text-gray-400"> — “{event.comment}”</span>}</span>
              {event.createdAt && <time className="font-mono text-xs text-gray-500 dark:text-gray-400" dateTime={event.createdAt}>{formatHistoryStamp(event.createdAt)}</time>}
            </li>)}
          </ol>}
        </article>;
      })}
      {!visibleApprovals.length && <p className="p-5 text-sm text-gray-600 dark:text-gray-400">{approvals.length
        ? `No timesheets are currently in the ${queueOptions.find(option => option.value === activeQueue)?.label ?? "selected"} stage.`
        : "No team timesheets are available for review."}</p>}
    </section>
  );
}

/** The signed-in user's own timesheets that a reviewer sent back for changes. */
export function RevisionRequestsView({ submissions, onOpenWeek }: {
  submissions: Approval[];
  onOpenWeek: (week: string) => void;
}) {
  const returned = submissions
    .filter(sheet => sheet.status === "Changes Requested")
    .sort((a, b) => b.week.localeCompare(a.week));

  return (
    <section className={`${panel} space-y-4 p-4 sm:p-6`} aria-labelledby="revision-requests-heading">
      <div>
        <h1 id="revision-requests-heading" className="text-lg font-semibold">Revision Requests</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Timesheets a reviewer sent back to you. Update the week and resubmit it for approval.</p>
      </div>
      {returned.length ? <ul className="space-y-3">
        {returned.map(sheet => {
          const total = sheet.projects.reduce((hours, project) => hours + project.hours, 0);
          const reviewer = levelOneReviewer(sheet, sheet.reviewHistory ?? []);
          return <li key={sheet.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50/60 p-4 dark:border-red-900 dark:bg-red-950/20">
            <div className="min-w-0">
              <p className="font-semibold">{formatWeekRange(sheet.week)} <span className="font-mono text-sm font-normal text-gray-600 dark:text-gray-400">· {total.toFixed(1)}h</span></p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {reviewer ? `Returned by ${reviewer}` : "Returned by the reviewer"}{sheet.reviewedAt && ` · ${formatHistoryStamp(sheet.reviewedAt)}`}
              </p>
              {sheet.revisionNote && <p className="mt-2 text-sm text-red-800 dark:text-red-200"><strong>Revision note:</strong> {sheet.revisionNote}</p>}
            </div>
            <button type="button" className={primary} onClick={() => onOpenWeek(sheet.week)}>Update &amp; Resubmit</button>
          </li>;
        })}
      </ul> : <p className="rounded-lg bg-secondary/5 px-4 py-5 text-sm text-gray-600 dark:text-gray-300">No timesheets have been sent back to you for revision.</p>}
    </section>
  );
}
