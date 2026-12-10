"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  FolderKanban,
  Copy,
  FilePlus,
  CircleCheck,
} from "lucide-react";

import type { Project } from "@/app/type/timesheetTypes";
import { addDays, getDateKey, getWeekStart } from "@/app/utils/timesheetUtils";
import { cn } from "@/lib/utils";

export type InitializeMode = "auto" | "copy" | "blank";
export type WeeklyInitialization = { date: Date; mode: InitializeMode; note: string };
interface CreateWeeklyTimesheetProps {
  project: Project;
  onSuccess: () => void;
  onCreate?: (sheet: WeeklyInitialization) => void | Promise<void>;
  onSubmittingChange?: (submitting: boolean) => void;
  memberName?: string;
  existingWeeks?: readonly string[];
}

const weekStartLabel = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });
const weekEndLabel = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });

function mondayFromKey(key: string) {
  const date = new Date(`${key}T00:00:00`);
  return date.getDay() === 1 && getDateKey(date) === key ? date : null;
}

function formatWeek(start: Date) {
  const end = addDays(start, 6);
  const startLabel = start.getFullYear() === end.getFullYear() ? weekStartLabel : weekEndLabel;
  return `${startLabel.format(start)} – ${weekEndLabel.format(end)}`;
}

const initializeOptions = [
  {
    value: "auto",
    title: "Auto-populate from Assigned Active Projects",
    description:
      "Loads active projects and default work packages with 0.0h placeholders.",
    icon: FolderKanban,
  },
  {
    value: "copy",
    title: "Copy Previous Week Structure & Hours",
    description:
      "Duplicates project rows, task selections, and billable settings from the preceding week.",
    icon: Copy,
  },
  {
    value: "blank",
    title: "Start with a Blank Timesheet",
    description:
      "Opens an empty weekly matrix so you can manually add project rows as needed.",
    icon: FilePlus,
  },
] as const;


export default function CreateWeeklyTimesheet({
  project,
  onSuccess,
  onCreate,
  onSubmittingChange,
  memberName,
  existingWeeks,
}: CreateWeeklyTimesheetProps) {

  const [member, setMember] = useState(memberName ?? project.lead);

  const [currentWeek] = useState(() => getWeekStart(new Date()));
  const [period, setPeriod] = useState(() => getDateKey(addDays(currentWeek, 7)));
  const [customWeek, setCustomWeek] = useState("");
  const knownWeeks = new Set(existingWeeks?.filter(mondayFromKey));
  const periodOptions = [...new Set([
    ...Array.from({ length: 7 }, (_, index) => getDateKey(addDays(currentWeek, (index - 2) * 7))),
    ...knownWeeks,
  ])].sort();

  const [initializeMode, setInitializeMode] =
    useState<InitializeMode>("blank");

  const [note, setNote] = useState("");

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const inputClass = `
    min-h-12 w-full min-w-0 px-3 py-3 text-base
    rounded-xl
    border border-gray-200
    dark:border-white/15
    bg-white dark:bg-slate-800
    outline-none focus:border-primary
  `;

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();
    if (saving) return;
    setError("");

    const weekStart = period === "custom" ? customWeek : period;
    const start = mondayFromKey(weekStart);

    if (!start) {
      setError("Please select a Monday as the week start.");
      return;
    }

    const timesheet = {
      projectId: project.id,
      member,
      weekStart,
      initializeMode,
      note,
    };

    setSaving(true);
    onSubmittingChange?.(true);
    try {
      if (onCreate) await onCreate({ date: start, mode: initializeMode, note });
      else console.log("Weekly Timesheet:", timesheet);
      onSuccess();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not create the timesheet.");
    } finally {
      setSaving(false);
      onSubmittingChange?.(false);
    }

  };

  return (

    <form
      id="weekly-timesheet-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="flex flex-col gap-2">

          <label className="text-sm font-medium">
            Team Member
          </label>

          <select
            aria-label="Team member"
            value={member}
            onChange={(e) => setMember(e.target.value)}
            className={inputClass}
          >

            <option value={memberName ?? project.lead}>
              {memberName ?? `${project.lead} (Project Lead)`}
            </option>

            {!memberName && project.assignees
              ?.filter((assignee) => assignee !== project.lead)
              .map((assignee) => (
                <option key={assignee} value={assignee}>
                  {assignee}
                </option>
              ))}

          </select>

        </div>


        <div className="flex flex-col gap-2">

          <label htmlFor="weekly-period" className="text-base font-medium">
            Timesheet Period (Mon–Sun) *
          </label>

          <select
            id="weekly-period"
            required
            value={period}
            onChange={(event) => {
              setPeriod(event.target.value);
              setError("");
            }}
            className={inputClass}
          >
            {periodOptions.map((key) => {
              const start = mondayFromKey(key);
              if (!start) return null;
              return (
                <option key={key} value={key}>
                  {formatWeek(start)}{existingWeeks ? (knownWeeks.has(key) ? " (Existing Sheet)" : " (New)") : ""}
                </option>
              );
            })}
            <option value="custom">Choose another week…</option>
          </select>
          {period === "custom" && (
            <label className="flex flex-col gap-2 text-sm font-medium">
              Week start (Monday)
              <input type="date" required value={customWeek} onChange={(event) => {
                setCustomWeek(event.target.value);
                setError("");
              }} className={inputClass} />
            </label>
          )}

        </div>

      </div>


      {/* INITIALIZE OPTIONS */}

      <div className="flex flex-col gap-3">

        <h3 className="text-sm font-medium">
          Initialize Project Rows From
        </h3>

        {initializeOptions.map((option) => {

          const Icon = option.icon;

          const isSelected =
            initializeMode === option.value;

          return (

            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                setInitializeMode(option.value)
              }
              className={cn(
                "flex w-full items-start gap-4 rounded-xl border p-5 text-left transition-colors",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 dark:border-white/15",
                "cursor-pointer",
              )}
            >

              <Icon
                size={22}
                className="text-primary shrink-0"
              />

              <div className="flex-1 min-w-0 space-y-1">

                <h4 className="font-semibold text-sm">
                  {option.title}
                </h4>

                <p className="
                  text-sm leading-6
                  text-gray-500 dark:text-gray-400
                ">
                  {option.description}
                </p>

              </div>

              {isSelected && (

                <CircleCheck
                  size={20}
                  className="text-primary shrink-0"
                />

              )}

            </button>

          );

        })}

      </div>


      {/* OPTIONAL NOTE */}

      <div className="flex flex-col gap-2">

        <label className="text-sm font-medium">
          Initial Period Note (Optional)
        </label>

        <textarea
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Enter an initial note for this timesheet..."
          className={inputClass}
        />

      </div>

      {error && (
        <p role="alert" className="text-red-600 text-sm">
          {error}
        </p>
      )}

    </form>

  );
}
