"use client";

import { useState } from "react";
import { Check, Download, Plus, Trash2 } from "lucide-react";
import type { Project } from "@/app/type/projectTypes";
import { taskStatuses, type Approval, type TimeLog } from "@/app/type/timesheetActivity";
import type { ActivityAction } from "@/app/services/timesheetActivity";
import { addDays, getDateKey, getWeekStart } from "@/app/utils/timesheetUtils";
import { getInitials } from "@/app/utils/projectUtils";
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

export function TimeLogsView({ logs, projects, onLog, onAction, busy, lockedWeeks }: {
  logs: TimeLog[]; projects: Project[]; onLog: () => void;
  onAction: (action: ActivityAction, message: string) => void; busy: boolean;
  lockedWeeks: ReadonlySet<string>;
}) {
  const [projectId, setProject] = useState("");
  const [status, setStatus] = useState("");
  const [remove, setRemove] = useState<string | null>(null);
  const projectNames = new Map(projects.map((project) => [project.id, project.name]));
  for (const log of logs) if (!projectNames.has(log.projectId)) projectNames.set(log.projectId, log.projectId);
  const rows = logs.filter((log) => (!projectId || log.projectId === projectId) && (!status || status === log.taskStatus))
    .sort((a, b) => b.date.localeCompare(a.date) || (b.startTime ?? "").localeCompare(a.startTime ?? ""));

  function exportCsv() {
    const values = [
      ["Date", "Login", "Logout", "Task", "Assignee", "Project", "Work package", "Status", "Hours", "Mode", "Billing"],
      ...rows.map(row => [row.date, row.startTime, row.endTime, row.description, row.assignedBy,
        projectNames.get(row.projectId), row.taskId, row.taskStatus, row.hours, row.location, row.billable ? "Billable" : "Internal"]),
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
              const work = projects.find(project => project.id === row.projectId)?.workPackages?.find(task => String(task.id) === row.taskId);
              const locked = lockedWeeks.has(getDateKey(getWeekStart(new Date(`${row.date}T00:00:00`))));
              return <tr className="hover:bg-secondary/5" key={row.id}>
                <td className="whitespace-nowrap px-4 py-3"><p className="font-medium">{formatDate(row.date)}</p><p className={muted}>{row.startTime && row.endTime ? `${row.startTime} – ${row.endTime}` : "Duration"} · {row.location}</p></td>
                <td className="max-w-72 px-4 py-3">{row.description}</td>
                <td className="px-4 py-3">{row.assignedBy}</td>
                <td className="px-4 py-3"><p className="font-medium text-secondary">{projectNames.get(row.projectId)}</p><p className={muted}>{work?.name || row.taskId || "General"} · {row.billable ? "Billable" : "Internal"}</p></td>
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

export function TeamApprovalsView({ role, approvals, projects, onAction, busy }: {
  role: TimesheetRole;
  approvals: Approval[]; projects: Project[]; onAction: (action: ActivityAction, message: string) => void; busy: boolean;
}) {
  const [revision, setRevision] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const pending = approvals.filter(s => s.status === "Pending").length;
  const finalizesPayroll = role === "hr_manager";
  const reviewLabel = finalizesPayroll ? "HR Payroll Finalization"
    : role === "super_admin" ? "Super Admin Review" : "Project Manager Review";
  return (
    <section className={`${panel} space-y-3 p-4`} aria-labelledby="team-approvals-heading">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h1 id="team-approvals-heading" className="text-lg font-semibold">Team Timesheet Approvals</h1><p className={muted}>{reviewLabel} · Review submitted hours and verify the billable and internal split.</p></div>
        <p className="font-mono text-xs text-secondary">{pending} pending review</p>
      </div>
      {approvals.map(sheet => {
        const total = sheet.projects.reduce((hours, project) => hours + project.hours, 0);
        const billable = sheet.projects.reduce((hours, project) => hours + project.billable, 0);
        const actions = sheet.availableActions?.map(action => action.toUpperCase());
        const canApprove = actions ? actions.includes("APPROVE") : sheet.status === "Pending";
        const canRequestRevision = actions
          ? actions.some(action => action === "REQUEST_REVISION" || action === "RETURN")
          : sheet.status === "Pending";
        const stage = sheet.stage?.toUpperCase();
        const approvalLabel = stage === "PM_REVIEW" || role === "project_manager"
          ? "Approve & Send to Super Admin"
          : stage === "HR_REVIEW" || role === "super_admin" || role === "hr_manager"
            ? "Final Approve & Lock"
            : "Approve";
        const approvalMessage = stage === "PM_REVIEW" || role === "project_manager"
          ? `Approved ${sheet.name}'s timesheet and sent it for Super Admin review.`
          : `Finalized ${sheet.name}'s timesheet.`;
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
          <ul className="mt-3 flex flex-wrap gap-3 border-t border-secondary/10 pt-3 text-xs">{sheet.projects.map(project => <li key={project.id}><span className="font-medium text-secondary">{project.id}</span> {projects.find(p => p.id === project.id)?.name} · <strong>{project.hours.toFixed(1)}h</strong></li>)}</ul>
          {sheet.note && <p className="mt-2 text-sm">{sheet.note}</p>}
          {revision === sheet.id && canRequestRevision && <form className="mt-3 flex flex-wrap items-start gap-2" onSubmit={event => { event.preventDefault(); onAction({ action: "review", id: sheet.id, decision: "Changes Requested", note }, `Requested a revision from ${sheet.name}.`); }}>
            <textarea aria-label="Revision note" className={`${control} min-w-48 flex-1 bg-white dark:bg-slate-900`} value={note} onChange={e => setNote(e.target.value)} required minLength={3} maxLength={1000} placeholder="Explain what needs to change" />
            <button type="submit" className={primary} disabled={note.trim().length < 3 || busy}>Send Revision Note</button>
          </form>}
        </article>;
      })}
      {!approvals.length && <p className="p-5 text-sm text-gray-600 dark:text-gray-400">No team timesheets are available for review.</p>}
    </section>
  );
}
