"use client";

import SideDrawer from "../common/SideDrawer";
import { Pencil, Sparkles } from "lucide-react";

import type { Project } from "@/app/type/projectTypes";

import {
  getInitials,
  formatDate,
} from "@/app/utils/projectUtils";

interface ProjectDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  onEditProject?: (project: Project) => void;
  onLogTime: (project: Project) => void;
}

export default function ProjectDetailsDrawer({
  open,
  onOpenChange,
  project,
  onEditProject,
  onLogTime,
}: ProjectDetailsDrawerProps) {

  if (!project) return null;

  const workPackages = project.workPackages ?? [];
  const teamMembers = project.teamMembers ?? [];
  const governance = project.governance;

  const sectionTitle =
    "text-sm font-semibold uppercase text-gray-600 dark:text-gray-400";

  const boxClass = `
    border border-gray-200
    dark:border-white/15
    rounded-xl
  `;

  return (

    <SideDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={project.name}
      description={`${project.id} · ${project.client} · ${
        project.billingType ?? "Billing not configured"
      }`}
      width="700px"

      footer={

        <div className="
          flex flex-wrap items-center
          justify-between gap-3
        ">

          <p className="text-sm text-gray-500">
            {onEditProject ? "Review or update project details" : "Review project details"}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {onEditProject && <button
              type="button"
              onClick={() => onEditProject(project)}
              className="
                flex items-center justify-center
                gap-2 px-5 py-3
                rounded-lg
                border border-gray-300 dark:border-white/20
                font-medium text-sm
                hover:bg-gray-100 dark:hover:bg-white/10
                cursor-pointer
              "
            >
              <Pencil size={18} />
              Edit Project
            </button>}

            <button
              type="button"
              onClick={() => onLogTime(project)}
              className="
                flex items-center justify-center
                gap-2 px-5 py-3
                rounded-lg
                bg-primary text-white
                font-medium text-sm
                hover:opacity-90
                cursor-pointer
              "
            >
              <Sparkles size={18} />
              Log Time to Project
            </button>
          </div>

        </div>

      }
    >

      <div className="flex flex-col gap-7">

        {/* PROJECT DESCRIPTION */}

        <section className="space-y-2">

          <h3 className={sectionTitle}>
            Project Overview
          </h3>

          <p className="
            text-sm leading-6
            text-gray-600 dark:text-gray-400
          ">
            {project.description}
          </p>

        </section>


        {/* TIMELINE AND BILLING */}

        <section className={`
          grid grid-cols-1 sm:grid-cols-3
          gap-4 p-4
          bg-gray-50 dark:bg-slate-800/50
          ${boxClass}
        `}>

          <div className="space-y-1">

            <p className="text-sm text-gray-500">
              Timeline
            </p>

            <p className="text-sm font-medium">

              {project.startDate
                ? formatDate(project.startDate)
                : "Not set"}

              {" – "}

              {formatDate(project.dueDate)}

            </p>

          </div>

          <div className="space-y-1">

            <p className="text-sm text-gray-500">
              Hours Burn
            </p>

            <p className="text-sm font-medium">
              {project.loggedHours} / {project.budgetHours} hrs
            </p>

          </div>

          <div className="space-y-1">

            <p className="text-sm text-gray-500">
              Billing Rate
            </p>

            <p className="text-sm font-medium">

              {project.billingType === "Non-Billable"
                ? "Internal"
                : project.billingRate !== undefined
                  ? `${project.billingRate}/hr`
                  : "Not set"}

            </p>

          </div>

        </section>


        {/* WORK PACKAGES */}

        <section className="space-y-3">

          <h3 className={sectionTitle}>
            Work Packages ({workPackages.length})
          </h3>

          <div className={`
            divide-y divide-gray-200
            dark:divide-white/10
            ${boxClass}
          `}>

            {workPackages.map((task) => (

              <div
                key={task.id}
                className="
                  flex flex-wrap
                  items-center justify-between
                  gap-3 px-4 py-4
                "
              >

                <div className="
                  flex flex-wrap items-center gap-2
                  min-w-0
                ">

                  <span className="
                    text-sm font-mono text-primary
                  ">
                    {task.id}
                  </span>

                  <span className="font-medium">
                    {task.name}
                  </span>

                </div>

                <div className="
                  flex items-center gap-3
                  text-sm text-gray-500
                ">

                  <span>
                    {task.estimatedHours}h est.
                  </span>

                  <span>{task.billing}</span>

                </div>

              </div>

            ))}

            {workPackages.length === 0 && (
              <p className="p-4 text-sm text-gray-500">
                No work packages assigned.
              </p>
            )}

          </div>

        </section>


        {/* TEAM STAFFING */}

        <section className="space-y-3">

          <h3 className={sectionTitle}>
            Team Staffing ({teamMembers.length})
          </h3>

          {teamMembers.map((member) => (

            <div
              key={member.id}
              className={`
                flex items-center
                justify-between gap-3 p-4
                ${boxClass}
              `}
            >

              <div className="
                flex items-center gap-3 min-w-0
              ">

                <div className="
                  flex items-center justify-center
                  size-10 shrink-0
                  rounded-full
                  bg-primary text-white
                  text-sm font-semibold
                ">
                  {getInitials(member.name)}
                </div>

                <div className="min-w-0">

                  <p className="font-medium truncate">
                    {member.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {member.role}
                  </p>

                </div>

              </div>

              <span className="
                font-mono text-sm font-semibold
                whitespace-nowrap
              ">
                {member.weeklyHours} hrs/wk
              </span>

            </div>

          ))}

          {teamMembers.length === 0 && (
            <p className="text-sm text-gray-500">
              No team members assigned.
            </p>
          )}

        </section>


        {/* TIMESHEET GOVERNANCE */}

        <section className="space-y-3">

          <h3 className={sectionTitle}>
            Timesheet Governance
          </h3>

          {governance ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              {[
                {
                  label: "Task linkage",
                  value: governance.taskLinkage
                    ? "Required"
                    : "Optional",
                },
                {
                  label: "PM approval",
                  value: governance.pmApproval
                    ? "Required"
                    : "Auto",
                },
                {
                  label: "80% alert",
                  value: governance.budgetAlert
                    ? "On"
                    : "Off",
                },
                {
                  label: "Weekend logging",
                  value: governance.weekendLogging
                    ? "Allowed"
                    : "Blocked",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className={`
                    p-3 text-sm
                    bg-gray-50 dark:bg-slate-800/50
                    ${boxClass}
                  `}
                >

                  {item.label}:{" "}

                  <span className="font-semibold">
                    {item.value}
                  </span>

                </div>

              ))}

            </div>

          ) : (

            <p className="text-sm text-gray-500">
              Governance rules not configured.
            </p>

          )}

        </section>

      </div>

    </SideDrawer>

  );
}
