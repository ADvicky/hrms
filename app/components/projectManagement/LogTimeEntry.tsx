"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, CalendarDays, CircleCheck, Clock, Laptop, MapPin, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { saveTimesheetActivity } from "@/app/services/timesheetActivity";
import { checkTimeEntryGovernance } from "@/app/services/timeEntryGovernance";
import { taskStatuses } from "@/app/type/timesheetActivity";
import type { ActivitySaveResult } from "@/app/type/timesheetActivity";
import type { TimeEntryGovernanceResult } from "@/app/type/timeEntryGovernance";
import type { Project } from "@/app/type/timesheetTypes";
import type { TaskStatus, WorkMode } from "@/app/type/timesheetTypes";
import { calculateTaskHours, timeToMinutes } from "@/app/utils/dailyTaskUtils";
import { getDateKey, getWeekDays } from "@/app/utils/timesheetUtils";

interface LogTimeEntryProps {
  project: Project;
  onSuccess: () => void;
  onEntrySaved?: (result: ActivitySaveResult) => void;
  projects?: Project[];
  onProjectChange?: (id: string) => void;
  initialDate?: string;
}

type GovernanceState =
  | { key: string; status: "loading" }
  | { key: string; status: "ready"; result: TimeEntryGovernanceResult }
  | { key: string; status: "error"; message: string };

const hoursStep = 0.25;
const maxHours = 24;
const presets = [1, 2, 4, 8];
const workLocations = [
  { value: "Remote", icon: Laptop },
  { value: "On-Site", icon: Building2 },
  { value: "Client Site", icon: MapPin },
] as const;
const timeLabel = new Intl.DateTimeFormat("en-US", {
  hour: "numeric", minute: "2-digit", hour12: true, timeZone: "UTC",
});
const dayLabel = new Intl.DateTimeFormat("en-IN", { weekday: "short" });
const fullDateLabel = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" });
const fieldClass = "flex min-w-0 flex-col gap-2";
const labelClass = "text-[13px] font-medium";
const inputClass = "min-h-9 w-full min-w-0 rounded-xl border border-secondary/20 bg-white px-3 py-2 text-base outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 dark:border-white/15 dark:bg-slate-800";
const quietButton = "rounded-lg bg-secondary/8 text-foreground transition-colors hover:bg-secondary/18 focus-visible:outline-2 focus-visible:outline-secondary disabled:opacity-40";

function formatTimeFromMinutes(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(remainingMinutes).padStart(2, "0")}`;
}

export default function LogTimeEntry({ project, onSuccess, onEntrySaved, projects, onProjectChange, initialDate }: LogTimeEntryProps) {
  const queryClient = useQueryClient();
  const [date, setDate] = useState(() => initialDate ?? getDateKey(new Date()));
  const [taskId, setTaskId] = useState(project.tasks[0]?.id ?? "");
  const [taskStatus, setTaskStatus] = useState<TaskStatus>("In Progress");
  const [mode, setMode] = useState<"duration" | "range">("duration");
  const [startTime, setStartTime] = useState("09:30");
  const [endTime, setEndTime] = useState("13:30");
  const [duration, setDuration] = useState("4");
  const [location, setLocation] = useState<WorkMode>("Remote");
  const [assignedBy, setAssignedBy] = useState(project.defaultAssignedById ?? project.assignableBy?.[0]?.id ?? "");
  const [description, setDescription] = useState("");
  const [governance, setGovernance] = useState<GovernanceState | null>(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const remainingHours = project.remainingHours;
  const selectedDate = new Date(`${date}T00:00:00`);
  const weekDays = Number.isFinite(selectedDate.getTime()) ? getWeekDays(selectedDate) : [];
  const durationHours = Number(duration);
  const startMinutes = timeToMinutes(startTime);
  const estimatedEnd = startMinutes + Math.round(durationHours * 60);
  const totalHours = mode === "duration" ? durationHours : calculateTaskHours(startTime, endTime);
  const validHours = Number.isFinite(totalHours) && totalHours > 0 && totalHours <= maxHours &&
    (mode !== "duration" || (Number.isFinite(startMinutes) && estimatedEnd < 24 * 60));
  const timingPreview = mode === "duration" && validHours && Number.isFinite(startMinutes);
  const selectedTask = project.tasks.find(task => task.id === taskId);
  const governanceKey = JSON.stringify([date, project.id, taskId, totalHours]);
  const currentGovernance = governance?.key === governanceKey ? governance : null;
  const canCheckGovernance = Boolean(date && project.id && validHours &&
    (taskId || !project.taskLinkageRequired));

  useEffect(() => {
    if (!canCheckGovernance) {
      setGovernance(null);
      return;
    }

    const controller = new AbortController();
    const requestKey = governanceKey;
    setGovernance({ key: requestKey, status: "loading" });
    const timer = window.setTimeout(() => {
      void checkTimeEntryGovernance({
        work_date: date,
        project_id: project.id,
        task_id: taskId || null,
        hours: totalHours,
      }, controller.signal).then(result => {
        if (!controller.signal.aborted) setGovernance({ key: requestKey, status: "ready", result });
      }).catch(error => {
        if (controller.signal.aborted) return;
        setGovernance({
          key: requestKey,
          status: "error",
          message: error instanceof Error ? error.message : "Could not check time-entry governance.",
        });
      });
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [canCheckGovernance, date, governanceKey, project.id, taskId, totalHours]);

  function stepDuration(direction: -1 | 1) {
    const current = Number.isFinite(durationHours) ? Math.round(durationHours / hoursStep) * hoursStep : 0;
    setDuration(String(Math.min(maxHours, Math.max(hoursStep, current + direction * hoursStep))));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setMessage("");

    if (!validHours) {
      setMessage(mode === "duration" && estimatedEnd >= 24 * 60
        ? "Choose a start time and duration that fit within one day."
        : "Enter working hours greater than zero and up to 24 hours.");
      return;
    }
    if (description.trim().length < 10) {
      setMessage("Enter at least 10 characters.");
      return;
    }
    if (!currentGovernance || currentGovernance.status === "loading") {
      setMessage("Wait for the governance check to finish before saving.");
      return;
    }
    if (currentGovernance.status === "error") {
      setMessage(currentGovernance.message);
      return;
    }
    if (!currentGovernance.result.passed) {
      setMessage(currentGovernance.result.errors.join(" ") || "This time entry does not pass governance checks.");
      return;
    }
    const weekday = selectedDate.getDay();
    if (project.allowWeekendLogging === false && (weekday === 0 || weekday === 6)) {
      setMessage("Weekend logging is blocked.");
      return;
    }

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const submittedEndTime = mode === "duration" ? formatTimeFromMinutes(estimatedEnd) : endTime;
    setSaving(true);
    try {
      const result = await saveTimesheetActivity({
        action: "log",
        entry: {
          projectId: project.id, taskId, date, taskStatus,
          assignedBy: assignedBy || project.defaultAssignedById || "",
          hours: totalHours,
          startTime,
          endTime: submittedEndTime,
          location,
          billable: currentGovernance.result.is_billable,
          description: description.trim(),
        },
      });
      onEntrySaved?.(result);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["timesheet-activity"] }),
        queryClient.invalidateQueries({ queryKey: ["timesheet-dashboard"] }),
      ]);
      toast.success("Time entry saved.");
      if (submitter?.value === "another") {
        setDescription("");
        setDuration("");
      } else {
        onSuccess();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save time entry.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form id="log-time-form" onSubmit={handleSubmit} className="flex flex-col gap-6 text-base" aria-busy={saving}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className={fieldClass}>
          <label htmlFor="log-date" className={labelClass}>Date *</label>
          <input id="log-date" type="date" required value={date} onChange={event => setDate(event.target.value)} className={inputClass} />
          {weekDays.length > 0 && (
            <>
              <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <CalendarDays size={16} aria-hidden /> {fullDateLabel.format(selectedDate)}
              </p>
              <div role="group" aria-label="Select a day this week" className="grid grid-cols-7 gap-1.5">
                {weekDays.map(day => {
                  const key = getDateKey(day);
                  const selected = key === date;
                  return (
                    <button key={key} type="button" aria-label={fullDateLabel.format(day)} aria-pressed={selected} onClick={() => setDate(key)} className={`flex min-h-12 flex-col items-center justify-center rounded-lg border text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-secondary ${selected ? "border-secondary bg-secondary text-white" : "border-secondary/15 bg-secondary/5 hover:bg-secondary/15"}`}>
                      {dayLabel.format(day).slice(0, 2)}
                      <span className="text-sm tabular-nums">{day.getDate()}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        <div className="grid min-w-0 gap-4">
          <div className={fieldClass}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="log-project" className={labelClass}>Project &amp; Client *</label>
              <span className="text-sm font-medium text-secondary">{remainingHours == null ? "Hours left unavailable" : `${remainingHours}h left`}</span>
            </div>
            {projects && onProjectChange ? (
              <select id="log-project" aria-label="Project & Client" className={inputClass} value={project.id} onChange={event => {
                const selectedProject = projects.find(option => option.id === event.target.value);
                setTaskId(selectedProject?.tasks[0]?.id ?? "");
                setAssignedBy(selectedProject?.defaultAssignedById ?? selectedProject?.assignableBy?.[0]?.id ?? "");
                onProjectChange(event.target.value);
              }}>
                {projects.map(option => <option key={option.id} value={option.id}>{option.name}{option.client ? ` · ${option.client}` : ""}</option>)}
              </select>
            ) : <input id="log-project" readOnly value={`${project.name}${project.client ? ` · ${project.client}` : ""}`} className={inputClass} />}
            <p className="text-sm text-gray-600 dark:text-gray-300">{[project.client, project.billingModelName, project.status].filter(Boolean).join(" · ")}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={fieldClass}>
              <span className={labelClass}>Task / Work Package</span>
              <select required={project.taskLinkageRequired} value={taskId} onChange={event => setTaskId(event.target.value)} className={inputClass}>
                <option value="">Select Task</option>
                {project.tasks.map(task => <option key={task.id} value={task.id}>{task.name}</option>)}
              </select>
            </label>
            <label className={fieldClass}>
              <span className={labelClass}>Task Status</span>
              <select value={taskStatus} onChange={event => {
                const status = taskStatuses.find(option => option === event.target.value);
                if (status) setTaskStatus(status);
              }} className={inputClass}>
                {taskStatuses.map(status => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>
          <label className={fieldClass}>
            <span className={labelClass}>Task Assigned by</span>
            <select value={assignedBy} onChange={event => setAssignedBy(event.target.value)} className={inputClass}>
              <option value="">Select an assigner</option>
              {project.assignableBy?.map(person => <option key={person.id} value={person.id}>{person.fullName}{person.jobTitle ? ` · ${person.jobTitle}` : ""}</option>)}
            </select>
          </label>
        </div>
      </div>

      <section aria-labelledby="time-work-heading" className="space-y-5 rounded-2xl border border-secondary/20 bg-secondary/5 p-4 sm:p-5 dark:border-white/15">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id="time-work-heading" className="flex items-center gap-2 text-md font-semibold"><Clock size={20} className="text-secondary" aria-hidden /> Hours &amp; Work Modality</h3>
          <div role="group" aria-label="Hours input method" className="grid grid-cols-2 gap-1 rounded-xl border border-secondary/15 bg-white p-1 dark:bg-slate-900">
            {(["duration", "range"] as const).map(item => (
              <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)} className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-secondary sm:text-[12px] ${mode === item ? "bg-secondary/15 text-secondary" : "hover:bg-secondary/8"}`}>
                {item === "duration" ? "Duration Input" : "Start / End Range"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className={fieldClass}>
            {mode === "duration" ? (
              <>
                <label className={fieldClass}>
                  <span className={labelClass}>Start Time *</span>
                  <input type="time" required value={startTime} onChange={event => setStartTime(event.target.value)} className={inputClass} />
                </label>
                <label htmlFor="log-duration" className={labelClass}>Hours Logged *</label>
                <div className="flex min-h-15 items-center gap-2 rounded-xl border border-secondary/20 bg-white p-2 dark:border-white/15 dark:bg-slate-800">
                  <button type="button" aria-label="Decrease duration by 15 minutes" disabled={durationHours <= hoursStep} onClick={() => stepDuration(-1)} className={`${quietButton} grid size-10 shrink-0 place-items-center`}><Minus size={21} aria-hidden /></button>
                  <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
                    <input id="log-duration" type="number" min={hoursStep} max={maxHours} step={hoursStep} required value={duration} onChange={event => setDuration(event.target.value)} className="w-20 min-w-0 appearance-none rounded-md bg-transparent text-center font-mono text-2xl font-semibold tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-secondary/35 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">hrs</span>
                  </div>
                  <button type="button" aria-label="Increase duration by 15 minutes" disabled={durationHours >= maxHours} onClick={() => stepDuration(1)} className={`${quietButton} grid size-10 shrink-0 place-items-center`}><Plus size={21} aria-hidden /></button>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <div role="group" aria-label="Duration presets" className="flex gap-1.5">
                    {presets.map(hours => (
                      <button key={hours} type="button" aria-label={`${hours} hour${hours === 1 ? "" : "s"}`} aria-pressed={durationHours === hours} onClick={() => setDuration(String(hours))} className={`min-h-9 min-w-9 rounded-lg border px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-secondary ${durationHours === hours ? "border-secondary bg-secondary/12 text-secondary" : "border-secondary/15 bg-white hover:bg-secondary/10 dark:bg-slate-800"}`}>{hours}h</button>
                    ))}
                  </div>
                  {timingPreview && <p className="text-sm text-gray-600 dark:text-gray-300">Log In {timeLabel.format(startMinutes * 60000)} → Est. Log Out {timeLabel.format(estimatedEnd * 60000)}{estimatedEnd >= 1440 ? " next day" : ""}</p>}
                </div>
              </>
            ) : (
              <fieldset className="grid min-w-0 gap-3 sm:grid-cols-2">
                <legend className="mb-2 text-base font-medium">Hours Logged *</legend>
                <label className={fieldClass}>Log In<input type="time" required value={startTime} onChange={event => setStartTime(event.target.value)} className={inputClass} /></label>
                <label className={fieldClass}>Log Out<input type="time" required value={endTime} onChange={event => setEndTime(event.target.value)} className={inputClass} /></label>
                <p className="text-sm font-medium text-secondary sm:col-span-2">Total Hours: {totalHours.toFixed(2)} hrs</p>
              </fieldset>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-secondary/20 bg-white px-3 py-2.5 dark:border-white/15 dark:bg-slate-800">
              <span>
                <span className="block font-medium">Billing Classification</span>
                <span className="block text-[13px] text-gray-600 dark:text-gray-300">
                  {currentGovernance?.status === "ready"
                    ? currentGovernance.result.billable_locked
                      ? "Set by the project's billing policy"
                      : "Calculated from the selected task and project"
                    : "Checking the selected task and project policy"}
                </span>
              </span>
              <span className={`shrink-0 rounded-full px-3 py-1 text-[13px] font-medium ${
                currentGovernance?.status === "ready" && currentGovernance.result.is_billable
                  ? "bg-secondary/12 text-secondary"
                  : "bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-gray-300"
              }`}>
                {currentGovernance?.status === "ready"
                  ? currentGovernance.result.is_billable ? "Billable" : "Internal"
                  : (selectedTask?.billable ?? project.billable ?? false) ? "Billable" : "Internal"}
              </span>
            </div>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-[14px] font-medium">Work Location Modality</legend>
              <div className="grid grid-cols-3 gap-2">
                {workLocations.map(({ value, icon: Icon }) => (
                  <button key={value} type="button" aria-pressed={location === value} onClick={() => setLocation(value)} className={`flex min-h-10 min-w-0 flex-wrap items-center justify-center gap-1.5 rounded-xl border px-1 py-1 text-center text-[13px] font-medium leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-secondary sm:text-[13px] ${location === value ? "border-secondary bg-secondary text-white" : "border-secondary/20 bg-white hover:bg-secondary/10 dark:border-white/15 dark:bg-slate-800"}`}>
                    <Icon size={14} className="shrink-0" aria-hidden /> <span>{value}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </section>

      <div className={fieldClass}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label htmlFor="log-description" className={labelClass}>Task Description &amp; Deliverables *</label>
          <span className="font-mono text-sm text-gray-600 dark:text-gray-300">{description.length} chars (min 10)</span>
        </div>
        <textarea id="log-description" required minLength={10} maxLength={5000} rows={4} value={description} onChange={event => setDescription(event.target.value)} placeholder="Describe completed deliverables, ticket IDs, or milestone progress…" className={`${inputClass} bg-secondary/4`} />
      </div>

      {currentGovernance?.status === "loading" && <p role="status" className="rounded-xl border border-secondary/15 bg-secondary/5 p-4 text-sm">Checking governance…</p>}
      {currentGovernance?.status === "error" && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">Governance check unavailable: {currentGovernance.message}</p>}
      {currentGovernance?.status === "ready" && (
        <div className={`space-y-3 rounded-xl border p-4 text-sm ${currentGovernance.result.passed
          ? "border-secondary/20 bg-secondary/5"
          : "border-red-200 bg-red-50 text-red-800"}`}>
          <div className="flex items-center gap-2 font-semibold">
            {currentGovernance.result.passed && <CircleCheck size={18} aria-hidden className="text-secondary" />}
            {currentGovernance.result.passed ? "Governance Check Passed" : "Governance Check Failed"}
          </div>
          {currentGovernance.result.passed && (
            <div className="grid gap-2 text-gray-700 dark:text-gray-200 sm:grid-cols-2">
              <p>Today: {currentGovernance.result.daily_before.toFixed(1)}h → {currentGovernance.result.daily_after.toFixed(1)}h</p>
              <p>This week: {currentGovernance.result.week_after.toFixed(1)}h</p>
              <p>Project hours left: {currentGovernance.result.budget_remaining == null ? "Unavailable" : `${currentGovernance.result.budget_remaining.toFixed(1)}h`}</p>
              <p>Budget consumed: {currentGovernance.result.budget_consumed_percent == null ? "Unavailable" : `${currentGovernance.result.budget_consumed_percent.toFixed(1)}%`}</p>
              <p>Billing: {currentGovernance.result.is_billable ? "Billable" : "Internal"}</p>
            </div>
          )}
          {currentGovernance.result.errors.map((error, index) => <p key={`error-${index}`} role="alert">{error}</p>)}
          {currentGovernance.result.warnings.map((warning, index) => <p key={`warning-${index}`} className="text-amber-700 dark:text-amber-300">{warning}</p>)}
        </div>
      )}
      {message && <p role="alert" className="text-base text-red-700 dark:text-red-300">{message}</p>}
    </form>
  );
}
