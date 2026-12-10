"use client";

import { useState } from "react";
import { Check, ChevronDown, Download, Plus, Trash2 } from "lucide-react";
import type { Project } from "@/app/type/projectTypes";
import { taskStatuses, type Approval, type TimeLog, type TimesheetReviewEvent } from "@/app/type/timesheetActivity";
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
const submitted = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const formatDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00`));
const formatSubmittedAt = (value: string) => {
  const date = new Date(value);
  return value && Number.isFinite(date.getTime()) ? submitted.format(date) : "Not available";
};

type TimeLogProject = {
  id: string;
  code?: string;
  name: string;
  tasks?: { id: string; name: string; code?: string }[];
  workPackages?: { id: string | number; name: string; taskCode?: string }[];
};

export function TimeLogsView({ logs, projects, onLog, onAction, busy, lockedWeeks }: {
  logs: TimeLog[]; projects: TimeLogProject[]; onLog: () => void;
  onAction: (action: ActivityAction, message: string) => void; busy: boolean;
  lockedWeeks: ReadonlySet<string>;
}) {
  const [projectId, setProject] = useState("");
  const [status, setStatus] = useState("");
  const [remove, setRemove] = useState<string | null>(null);
  const projectNames = new Map(projects.map((project) => [project.id, project.name]));
  for (const log of logs) if (!projectNames.has(log.projectId)) projectNames.set(log.projectId, "Unavailable project");
  const rows = logs.filter((log) => (!projectId || log.projectId === projectId) && (!status || status === log.taskStatus))
    .sort((a, b) => b.date.localeCompare(a.date) || (b.startTime ?? "").localeCompare(a.startTime ?? ""));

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
      <div role="region" aria-label="Detailed time logs table" tabIndex={0} className="relative overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-secondary/8 text-xs uppercase text-gray-600 dark:text-gray-300"><tr>{["Date & log in / out", "Task description", "Assigned by", "Project & task", "Task status", "Total hours", "Action"].map(heading => <th scope="col" className="px-4 py-3 font-semibold" key={heading}>{heading}</th>)}</tr></thead>
          <tbody className="divide-y divide-secondary/10">
            {rows.map(row => {
              const locked = lockedWeeks.has(getDateKey(getWeekStart(new Date(`${row.date}T00:00:00`))));
              return <tr className="hover:bg-secondary/5" key={row.id}>
                <td className="whitespace-nowrap px-4 py-3"><p className="font-medium">{formatDate(row.date)}</p><p className={muted}>{row.startTime && row.endTime ? `${row.startTime} – ${row.endTime}` : "Duration"} · {row.location}</p></td>
                <td className="max-w-72 px-4 py-3">{row.description}</td>
                <td className="px-4 py-3">{row.assignedBy}</td>
                <td className="px-4 py-3"><p className="font-medium text-secondary">{projectNames.get(row.projectId) ?? "Unavailable project"}</p><p className={muted}>{taskLabel(row)} · {row.billable ? "Billable" : "Internal"}</p></td>
                <td className="px-4 py-3"><span className={`whitespace-nowrap rounded-md px-2 py-1 text-xs ${row.taskStatus === "In Review" ? "bg-amber-100 text-amber-900" : "bg-secondary/12 text-secondary"}`}>{row.taskStatus}</span></td>
                <td className="whitespace-nowrap px-4 py-3 font-mono">{row.hours.toFixed(1)} h</td>
                <td className="px-4 py-3">
                  {locked ? <span className={muted}>Locked</span> : remove === row.id ? (
                    <div className="flex gap-2"><button type="button" className={control} disabled={busy} onClick={() => { onAction({ action: "delete", id: row.id }, "Time log deleted."); setRemove(null); }}>Delete</button><button type="button" className={control} onClick={() => setRemove(null)}>Cancel</button></div>
                  ) : (
                    <button type="button" className={control} aria-label={`Delete time log for ${row.description}`} onClick={() => setRemove(row.id)}><Trash2 size={15} /></button>
                  )}
                </td>
              </tr>;
            })}
            {!rows.length && <tr><td className="px-4 py-8 text-center text-gray-600 dark:text-gray-400" colSpan={7}>No time logs match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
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
  const [queue, setQueue] = useState<"pm" | "hr" | "all">("all");
  const pending = approvals.filter(s => s.status === "Pending").length;
  const finalizesPayroll = role === "hr_manager";
  const reviewLabel = finalizesPayroll ? "HR Payroll Finalization"
    : role === "super_admin" ? "Super Admin Override"
      : "Project Manager Review";
  const reviewDescription = finalizesPayroll
    ? "Level 2 review · Final approval locks the timesheet for payroll."
    : role === "super_admin"
      ? "Level 1 Project Lead review advances sheets to Level 2 HR payroll finalization. Self-approval is disabled."
      : "Level 1 review · Approve team submissions to advance them for final review.";

  function queueFor(sheet: Approval): "pm" | "hr" {
    const stage = sheet.stage?.toUpperCase().replace(/[\s-]+/g, "_");
    if (["HR_REVIEW", "HR_FINALIZATION", "HR_FINALIZE", "MANAGER_APPROVED"].includes(stage ?? "")) return "hr";
    if (["APPROVED", "HR_FINALIZED", "FINALIZED"].includes(stage ?? "") || sheet.status === "Approved") return "hr";
    return "pm";
  }

  function isActionable(sheet: Approval) {
    const actions = sheet.availableActions?.map(action => action.toUpperCase());
    return actions
      ? actions.includes("APPROVE") || actions.includes("REQUEST_REVISION") || actions.includes("RETURN")
      : sheet.status === "Pending";
  }

  const pmCount = approvals.filter(sheet => queueFor(sheet) === "pm").length;
  const hrCount = approvals.filter(sheet => queueFor(sheet) === "hr").length;
  const actionableCount = approvals.filter(isActionable).length;
  const showStageTabs = role === "super_admin" || role === "project_manager";
  const activeQueue = role === "hr_manager" ? "hr" : queue;
  const visibleApprovals = approvals.filter(sheet => activeQueue === "all" || queueFor(sheet) === activeQueue);

  function projectLabel(item: Approval["projects"][number]) {
    const project = projects.find(candidate => candidate.id === item.id || candidate.code === item.id ||
      candidate.code === item.code || candidate.name === item.name);
    const code = getDisplayCode(item.code) || getDisplayCode(project?.code);
    const name = item.name || project?.name;
    return [code, name].filter(Boolean).join(" ") || "Project";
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
    <section className={`${panel} space-y-3 p-4`} aria-labelledby="team-approvals-heading">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h1 id="team-approvals-heading" className="text-lg font-semibold">Two-Stage Team Timesheet Approvals</h1><p className={muted}>{reviewLabel} · {reviewDescription}</p></div>
        <p className="font-mono text-xs text-secondary">{pending} pending review</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-secondary/10 pb-3">
        {showStageTabs ? (
          <div role="group" aria-label="Filter approvals by review stage" className="flex flex-wrap gap-1 rounded-lg bg-secondary/5 p-1">
            {([
              { value: "pm", label: "PM Queue", count: pmCount },
              { value: "hr", label: "HR Finalization", count: hrCount },
              { value: "all", label: "All", count: approvals.length },
            ] as const).map(option => (
              <button key={option.value} type="button" aria-pressed={queue === option.value}
                onClick={() => setQueue(option.value)}
                className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${queue === option.value ? "bg-white text-secondary shadow-sm dark:bg-slate-800 dark:text-green-300" : "text-gray-600 hover:bg-white/70 dark:text-gray-300 dark:hover:bg-slate-800"}`}>
                {option.label} ({option.count})
              </button>
            ))}
          </div>
        ) : (
          <p className="px-3 py-2 text-xs font-medium text-secondary">HR Finalization ({hrCount})</p>
        )}
        <p className="text-xs font-mono text-secondary">{actionableCount} actionable</p>
      </div>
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
        const stage = sheet.stage?.toUpperCase();
        // The reviewer role determines the action label. A PM forwards a team
        // member's submission; a Super Admin reviews the item already in their
        // queue, so it must never say it is sending it to a Super Admin again.
        const approvalLabel = role === "project_manager"
          ? "Approve & Send to Super Admin"
          : role === "super_admin"
            ? sheet.status === "Changes Requested" ? "Override & Approve" : "Approve"
            : role === "hr_manager" && stage === "HR_REVIEW"
              ? "Final Approve & Lock"
              : stage === "PM_REVIEW"
                ? "Approve & Send to Super Admin"
                : "Approve";
        const approvalMessage = role === "project_manager"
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
        const matrixNote = matrix?.note ?? sheet.note;
        const reviewHistory = matrix?.reviewHistory?.length ? matrix.reviewHistory : sheet.reviewHistory ?? [];
        const revisionNote = matrix?.revisionNote ?? sheet.revisionNote;
        return <article key={sheet.id} className={`${panel} bg-secondary/3 p-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-white">{getInitials(sheet.name)}</span>
              <div><div className="flex flex-wrap items-center gap-2"><h2 className="text-sm font-semibold">{sheet.name}</h2>{sheet.position && <span className={muted}>{sheet.position}</span>}<span className={`rounded-md px-2 py-0.5 text-xs font-medium ${sheet.status === "Pending" ? "bg-amber-100 text-amber-900" : sheet.status === "Approved" ? "bg-secondary/12 text-secondary" : "bg-red-100 text-red-800"}`}>{sheet.status}</span></div>
              <p className={muted}>{formatDate(sheet.week)} – {dateFormat.format(addDays(new Date(`${sheet.week}T00:00:00`), 6))} · Submitted {formatSubmittedAt(sheet.submittedAt)}</p></div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <dl className="flex divide-x divide-secondary/15 rounded-lg border border-secondary/15 bg-white p-1 dark:bg-slate-900">
                {([["Total", total], ["Billable", billable], ["Internal", total - billable]] as const).map(([label, value]) => <div key={label} className="px-2 py-1"><dt className={muted}>{label}</dt><dd className="font-mono text-sm font-medium">{value.toFixed(1)}h</dd></div>)}
              </dl>
              {canRequestRevision && <button type="button" className={control} aria-expanded={revision === sheet.id} onClick={() => { setRevision(revision === sheet.id ? null : sheet.id); setNote(""); }}>Request Revision</button>}
              {canApprove && <button type="button" disabled={busy} className={primary} onClick={() => onAction({ action: "review", id: sheet.id, decision: "Approved" }, approvalMessage)}>
                <Check size={15} aria-hidden /> {finalizesPayroll && stage === "HR_REVIEW" ? "Finalize Payroll" : approvalLabel}
              </button>}
            </div>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 border-t border-secondary/10 pt-3 text-xs">
            {sheet.projects.map((project, index) => <li key={`${project.id}-${index}`}>
              <span className="font-medium text-secondary">{projectLabel(project)}</span>: <strong>{project.hours.toFixed(1)}h</strong>
            </li>)}
          </ul>
          <div className="mt-3 border-t border-secondary/10 pt-3">
            <ol aria-label={`Approval progress for ${sheet.name}`} className="flex flex-wrap items-center gap-2 text-xs">
              <li className="font-medium text-secondary">Submitted</li><li aria-hidden="true" className={muted}>→</li>
              <li className={sheet.status === "Changes Requested" ? "font-semibold text-red-700 dark:text-red-300" : "font-medium text-secondary"}>PM Review</li><li aria-hidden="true" className={muted}>→</li>
              <li className={sheet.status === "Approved" || currentQueue === "hr" ? "font-medium text-secondary" : muted}>{hrStepLabel}</li>
            </ol>
            {revisionNote && <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
              <strong>Revision note:</strong> {revisionNote}
            </p>}
            {reviewHistory.length > 0 && <ol aria-label={`Review history for ${sheet.name}`} className="mt-3 space-y-2 border-l border-secondary/20 pl-3 text-xs">
              {reviewHistory.map((event, index) => <li key={`${sheet.id}-${event.action}-${event.createdAt ?? index}`} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span><strong>{event.action}</strong>{event.actorName && <> · {event.actorName}{event.actorRole ? ` (${event.actorRole})` : ""}</>}{event.comment && <> — “{event.comment}”</>}</span>
                {event.createdAt && <time className="font-mono text-gray-500 dark:text-gray-400" dateTime={event.createdAt}>{formatSubmittedAt(event.createdAt)}</time>}
              </li>)}
            </ol>}
            <details className="group mt-2">
              <summary className="ml-auto flex min-h-9 w-fit cursor-pointer list-none items-center gap-1.5 rounded-md border border-secondary/20 bg-white px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:bg-secondary/8 focus-visible:outline-2 focus-visible:outline-secondary dark:bg-slate-900">
                <span className="group-open:hidden">View Daily Tasks & Notes</span>
                <span className="hidden group-open:inline">Hide Daily Tasks & Notes</span>
                <ChevronDown size={14} aria-hidden className="transition-transform group-open:rotate-180" />
              </summary>
              <div id={`approval-details-${sheet.id}`} className="mt-3 rounded-lg border border-secondary/10 bg-white p-3 dark:bg-slate-900">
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
            {matrixNote && matrixNote !== revisionNote && <p className="mt-3 rounded-md bg-secondary/5 px-3 py-2 text-sm"><strong>Weekly Timesheet Note:</strong> {matrixNote}</p>}
              </div>
            </details>
          </div>
          {revision === sheet.id && canRequestRevision && <form className="mt-3 flex flex-wrap items-start gap-2" onSubmit={event => { event.preventDefault(); onAction({ action: "review", id: sheet.id, decision: "Changes Requested", note }, `Requested a revision from ${sheet.name}.`); setRevision(null); setNote(""); }}>
            <textarea aria-label="Revision note" className={`${control} min-w-48 flex-1 bg-white dark:bg-slate-900`} value={note} onChange={e => setNote(e.target.value)} required minLength={3} maxLength={1000} placeholder="Explain what needs to change" />
            <button type="submit" className={primary} disabled={note.trim().length < 3 || busy}>Send Revision Note</button>
          </form>}
        </article>;
      })}
      {!visibleApprovals.length && <p className="p-5 text-sm text-gray-600 dark:text-gray-400">{approvals.length ? `No timesheets are currently in the ${activeQueue === "pm" ? "PM Queue" : activeQueue === "hr" ? "HR Finalization" : "selected"} stage.` : "No team timesheets are available for review."}</p>}
    </section>
  );
}
