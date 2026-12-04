"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Clock,
  Laptop,
  Building2,
  MapPin,
} from "lucide-react";

import type { Project } from "@/app/type/projectTypes";

interface LogTimeEntryProps {
  project: Project;
  onSuccess: () => void;
}

export default function LogTimeEntry({
  project,
  onSuccess,
}: LogTimeEntryProps) {

  const [date, setDate] = useState("");
  const [taskId, setTaskId] = useState("");
  const [taskStatus, setTaskStatus] =
    useState("In Progress");

  const [mode, setMode] =
    useState<"duration" | "range">("range");

  const [startTime, setStartTime] = useState("09:30");
  const [endTime, setEndTime] = useState("13:30");

  const [duration, setDuration] = useState("");

  const [location, setLocation] = useState("Remote");

  const [description, setDescription] = useState("");

  const [billable, setBillable] = useState(
    project.billingType === "Billable"
  );

  const [message, setMessage] = useState("");

  const inputClass = `
    w-full min-w-0
    px-3 py-3
    border border-gray-200
    dark:border-white/15
    rounded-lg
    bg-white dark:bg-slate-800
    text-sm outline-none
    focus:border-primary
  `;

  const fieldClass = "flex flex-col gap-2";

  const remainingHours =
    project.budgetHours - project.loggedHours;

  const toMinutes = (time: string) => {

    const [hours, minutes] =
      time.split(":").map(Number);

    return hours * 60 + minutes;
  };

  const totalHours =
    mode === "duration"
      ? Number(duration)
      : (toMinutes(endTime) - toMinutes(startTime)) / 60;


  const handleSubmit = (
    e: FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    if (
      !Number.isFinite(totalHours) ||
      totalHours <= 0 ||
      totalHours > 24
    ) {
      setMessage("Please enter valid working hours.");
      return;
    }

    if (description.trim().length < 10) {
      setMessage("Enter at least 10 characters.");
      return;
    }

    const day = new Date(`${date}T00:00:00`).getDay();

    if (
      project.governance?.weekendLogging === false &&
      (day === 0 || day === 6)
    ) {
      setMessage("Weekend logging is blocked.");
      return;
    }

    const submitter =
      (e.nativeEvent as SubmitEvent)
        .submitter as HTMLButtonElement | null;

    const intent = submitter?.value;

    const timeEntry = {
      projectId: project.id,
      taskId,
      date,
      taskStatus,
      hours: totalHours,
      startTime: mode === "range" ? startTime : null,
      endTime: mode === "range" ? endTime : null,
      location,
      billable:
        project.billingType === "Billable" && billable,
      description: description.trim(),
    };

    // Replace with your backend API request
    console.log("Time Entry:", timeEntry);

    if (intent === "another") {

      setDescription("");
      setDuration("");
      setMessage("Demo entry prepared. See console.");

    } else {

      onSuccess();

    }

  };

  return (

    <form
      id="log-time-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >

      {/* DATE AND PROJECT INFORMATION */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div className={fieldClass}>

          <label className="text-sm font-medium">
            Date *
          </label>

          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />

        </div>

        <div className="flex flex-col gap-4">

          <div className={fieldClass}>

            <div className="flex justify-between gap-2">

              <label className="text-sm font-medium">
                Project & Client *
              </label>

              <span className="text-primary text-sm">
                {remainingHours}h left
              </span>

            </div>

            <input
              readOnly
              value={`${project.id} · ${project.name}`}
              className={inputClass}
            />

            <p className="text-xs text-gray-500">
              {project.client} · {project.billingType}
              {" · "}
              {project.status}
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            <div className={fieldClass}>

              <label className="text-sm font-medium">
                Task / Work Package
              </label>

              <select
                required={project.governance?.taskLinkage}
                value={taskId}
                onChange={(e) => setTaskId(e.target.value)}
                className={inputClass}
              >

                <option value="">Select Task</option>

                {project.workPackages?.map((task) => (

                  <option key={task.id} value={task.id}>
                    {task.id} · {task.name}
                  </option>

                ))}

              </select>

            </div>

            <div className={fieldClass}>

              <label className="text-sm font-medium">
                Task Status *
              </label>

              <select
                value={taskStatus}
                onChange={(e) =>
                  setTaskStatus(e.target.value)
                }
                className={inputClass}
              >
                <option>In Progress</option>
                <option>Completed</option>
                <option>Pending</option>
              </select>

            </div>

          </div>

          <div className={fieldClass}>

            <label className="text-sm font-medium">
              Task Assigned by
            </label>

            <input
              readOnly
              value={project.lead}
              className={inputClass}
            />

          </div>

        </div>

      </div>


      {/* HOURS AND WORK MODALITY */}

      <section className="
        p-5 rounded-xl
        bg-gray-50 dark:bg-slate-800/50
        border border-gray-200
        dark:border-white/15
        space-y-5
      ">

        <div className="
          flex flex-wrap items-center
          justify-between gap-3
        ">

          <h3 className="flex items-center gap-2 font-semibold">

            <Clock size={20} className="text-primary" />

            Hours & Work Modality

          </h3>

          <div className="
            flex gap-1 p-1 rounded-lg
            bg-gray-100 dark:bg-slate-800
          ">

            {(["duration", "range"] as const).map((item) => (

              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                className={`
                  px-3 py-2 rounded-md
                  text-sm cursor-pointer
                  ${mode === item
                    ? "bg-primary/15 text-primary"
                    : "text-gray-500"}
                `}
              >

                {item === "duration"
                  ? "Duration Input"
                  : "Start / End Range"}

              </button>

            ))}

          </div>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="flex flex-col gap-3">

            <label className="text-sm font-medium">
              Hours Logged *
            </label>

            {mode === "duration" ? (

              <input
                type="number"
                min="0.25"
                max="24"
                step="0.25"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Enter hours"
                className={inputClass}
              />

            ) : (

              <div className="grid grid-cols-2 gap-3">

                <div className={fieldClass}>

                  <label className="text-sm text-gray-500">
                    Log In
                  </label>

                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className={inputClass}
                  />

                </div>

                <div className={fieldClass}>

                  <label className="text-sm text-gray-500">
                    Log Out
                  </label>

                  <input
                    type="time"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className={inputClass}
                  />

                </div>

              </div>

            )}

            <p className="text-primary font-medium text-sm">
              Total Hours: {
                Number.isFinite(totalHours)
                  ? Math.max(0, totalHours).toFixed(2)
                  : "0"
              } hrs
            </p>

          </div>


          <div className="flex flex-col gap-4">

            <label className="
              flex items-center justify-between gap-3
              p-3 rounded-lg
              bg-white dark:bg-slate-900
              border border-gray-200
              dark:border-white/15
            ">

              <div>

                <p className="text-sm font-medium">
                  Billable Time
                </p>

                <p className="text-xs text-gray-500">
                  {project.billingType === "Billable"
                    ? "Include in client billing"
                    : "Locked to Non-Billable by project"}
                </p>

              </div>

              <input
                type="checkbox"
                disabled={project.billingType !== "Billable"}
                checked={
                  project.billingType === "Billable" &&
                  billable
                }
                onChange={(e) => setBillable(e.target.checked)}
                className="size-5 accent-primary"
              />

            </label>

            <div className={fieldClass}>

              <label className="text-sm font-medium">
                Work Location Modality
              </label>

              <div className="flex flex-wrap gap-2">

                {[
                  { name: "Remote", icon: Laptop },
                  { name: "On-Site", icon: Building2 },
                  { name: "Client Site", icon: MapPin },
                ].map((item) => (

                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setLocation(item.name)}
                    className={`
                      flex items-center gap-2
                      px-3 py-2.5 rounded-lg
                      border border-gray-200
                      dark:border-white/15
                      text-sm cursor-pointer
                      ${location === item.name
                        ? "bg-primary text-white"
                        : "bg-white dark:bg-slate-900"}
                    `}
                  >

                    <item.icon size={16} />

                    {item.name}

                  </button>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* DESCRIPTION */}

      <div className={fieldClass}>

        <div className="flex justify-between gap-3">

          <label className="text-sm font-medium">
            Task Description & Deliverables *
          </label>

          <span className="text-xs text-gray-500">
            {description.length} chars (min 10)
          </span>

        </div>

        <textarea
          required
          minLength={10}
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe completed deliverables, ticket IDs, or milestone progress..."
          className={inputClass}
        />

      </div>


      {/* BUDGET WARNING */}

      {totalHours > remainingHours && (

        <div className="
          p-4 rounded-lg
          bg-amber-50 text-amber-800
          border border-amber-200
          text-sm
        ">
          Warning: This entry exceeds the remaining
          project hours budget.
        </div>

      )}

      {message && (
        <p role="status" className="text-sm text-primary">
          {message}
        </p>
      )}

    </form>

  );
}