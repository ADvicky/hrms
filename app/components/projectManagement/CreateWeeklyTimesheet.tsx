"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  FolderKanban,
  Copy,
  FilePlus,
  CircleCheck,
} from "lucide-react";

import type { Project } from "@/app/type/projectTypes";

interface CreateWeeklyTimesheetProps {
  project: Project;
  onSuccess: () => void;
}

type InitializeMode = "auto" | "copy" | "blank";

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
}: CreateWeeklyTimesheetProps) {

  const [member, setMember] = useState(project.lead);

  const [weekStart, setWeekStart] = useState("");

  const [initializeMode, setInitializeMode] =
    useState<InitializeMode>("auto");

  const [note, setNote] = useState("");

  const [error, setError] = useState("");

  const inputClass = `
    w-full px-3 py-3
    rounded-lg
    border border-gray-200
    dark:border-white/15
    bg-white dark:bg-slate-800
    outline-none focus:border-primary
  `;

  const handleSubmit = (
    e: FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    const start = new Date(`${weekStart}T00:00:00`);

    if (start.getDay() !== 1) {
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

    // Replace with your backend API request
    console.log("Weekly Timesheet:", timesheet);

    onSuccess();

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
            value={member}
            onChange={(e) => setMember(e.target.value)}
            className={inputClass}
          >

            <option value={project.lead}>
              {project.lead} (Project Lead)
            </option>

            {project.teamMembers
              ?.filter((item) => item.name !== project.lead)
              .map((item) => (

                <option key={item.id} value={item.name}>
                  {item.name} ({item.role})
                </option>

              ))}

          </select>

        </div>


        <div className="flex flex-col gap-2">

          <label className="text-sm font-medium">
            Timesheet Period (Monday Start) *
          </label>

          <input
            type="date"
            required
            value={weekStart}
            onChange={(e) => setWeekStart(e.target.value)}
            className={inputClass}
          />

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
              className={`
                flex items-start gap-4
                w-full p-5
                text-left rounded-xl
                border cursor-pointer
                transition-colors

                ${isSelected
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 dark:border-white/15"}
              `}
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