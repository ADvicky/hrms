"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";

import {
  Clock,
  FilePlus,
  Check,
} from "lucide-react";

import ModalDialog from "../common/ModalDialog";

import LogTimeEntry from "./LogTimeEntry";
import CreateWeeklyTimesheet, { type WeeklyInitialization } from "@/app/components/projectManagement/CreateWeeklyTimesheet";

import type { Project as ProjectManagementProject } from "@/app/type/projectTypes";
import type { Project as TimesheetProject } from "@/app/type/timesheetTypes";
import type { ActivitySaveResult } from "@/app/type/timesheetActivity";

type DialogProject = ProjectManagementProject | TimesheetProject;

function toTimesheetProject(project: DialogProject): TimesheetProject {
  if ("remainingHours" in project) return project;

  const leadAssignee = project.lead
    ? [{ id: project.lead, fullName: project.lead, jobTitle: "Project Lead" }]
    : [];
  const teamAssignees = (project.teamMembers ?? []).map(member => ({
    id: String(member.id),
    fullName: member.name,
    jobTitle: member.role,
  }));

  return {
    id: project.id,
    name: project.name,
    client: project.client,
    lead: project.lead,
    leadId: project.managerId == null ? null : String(project.managerId),
    remainingHours: project.budgetHours - project.loggedHours,
    status: project.status,
    color: "var(--color-timesheet-project-1)",
    billable: project.billingType === "Billable",
    billingModelName: project.commercialBillingModel ?? null,
    billableLocked: false,
    taskLinkageRequired: project.governance?.taskLinkage ?? project.enforceTask ?? false,
    allowWeekendLogging: project.allowWeekend ?? project.governance?.weekendLogging ?? true,
    defaultAssignedById: project.lead || null,
    assignableBy: [...leadAssignee, ...teamAssignees],
    assignees: [...new Set([...leadAssignee, ...teamAssignees].map(person => person.fullName))],
    tasks: (project.workPackages ?? []).map(task => ({
      id: String(task.id),
      name: task.name,
      code: task.taskCode,
      billable: task.billable,
    })),
  };
}

interface LogTimeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: DialogProject | null;
  projects?: DialogProject[];
  initialTab?: ActiveTab;
  onCreateWeek?: (sheet: WeeklyInitialization) => void | Promise<void>;
  memberName?: string;
  existingWeeks?: readonly string[];
  initialDate?: string;
  onEntrySaved?: (result: ActivitySaveResult) => void;
}

type ActiveTab = "log" | "weekly";

export default function LogTimeDialog({
  open,
  onOpenChange,
  project,
  projects,
  initialTab = "log",
  onCreateWeek,
  memberName,
  existingWeeks,
  initialDate,
  onEntrySaved,
}: LogTimeDialogProps) {

  const [activeTab, setActiveTab] =
    useState<ActiveTab>(initialTab);
  const [creatingWeek, setCreatingWeek] = useState(false);
  const [projectId, setProjectId] = useState("");
  const normalizedProjects = projects?.map(toTimesheetProject);
  const selectedProject = normalizedProjects?.find(({ id }) => id === projectId)
    ?? (project ? toTimesheetProject(project) : null);

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setActiveTab("log");
    onOpenChange(nextOpen);
  }

  const closeDialog = () => handleOpenChange(false);

  const tabClass = `
    flex items-center justify-center
    min-h-9 gap-2 px-3 py-2
    rounded-lg text-base font-medium
    cursor-pointer transition-colors
    data-[state=active]:bg-white
    dark:data-[state=active]:bg-slate-700
    data-[state=active]:text-primary
    data-[state=active]:shadow-sm
  `;

  const primaryButton = `
    flex items-center justify-center
    min-h-9 gap-2 px-3 py-1
    bg-secondary text-white
    rounded-lg text-[13px] font-semibold
    cursor-pointer hover:bg-primary
  `;

  if (!selectedProject) return null;

  return (

    <ModalDialog
      open={open}
      onOpenChange={handleOpenChange}
      width="720px"
      widthClassName="w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)]"

      title={
        activeTab === "log"
          ? "Log Time Entry"
          : "Create Weekly Timesheet"
      }

      description={
        activeTab === "log"
          ? "Record billable or internal project hours with task linkage and deliverable notes."
          : "Initialize a weekly timesheet period pre-populated from your assigned projects."
      }

      headerContent={

        <Tabs.Root
          value={activeTab}
          onValueChange={(value) =>
            setActiveTab(value as ActiveTab)
          }
        >

          <Tabs.List
            aria-label="Timesheet actions"
            className="
              grid grid-cols-2 gap-1 p-1
              rounded-xl border border-secondary/15
              bg-secondary/5 dark:bg-slate-800
            "
          >

            <Tabs.Trigger
              value="log"
              className={tabClass}
            >
              <Clock size={18} />
              Log Time Entry
            </Tabs.Trigger>

            <Tabs.Trigger
              value="weekly"
              className={tabClass}
            >
              <FilePlus size={18} />
              Create New Timesheet
            </Tabs.Trigger>

          </Tabs.List>

          <Tabs.Content value="log" className="sr-only">
            Log daily project hours.
          </Tabs.Content>

          <Tabs.Content value="weekly" className="sr-only">
            Initialize a weekly timesheet.
          </Tabs.Content>

        </Tabs.Root>

      }

      footer={

        <div className="flex flex-col gap-4">

          <p className="text-[14px] text-gray-500">
            Project Budgets & Weekly Matrix
          </p>

          <div className="
            flex flex-wrap items-center gap-3
          ">

            <button
              type="button"
              onClick={closeDialog}
              className="
                min-h-9 px-3 py-2 text-[13px]
                font-medium cursor-pointer
              "
            >
              Cancel
            </button>

            {activeTab === "log" ? (

              <>

                <button
                  type="submit"
                  form="log-time-form"
                  name="intent"
                  value="another"
                  className="
                    min-h-9 gap-2 px-3 py-1 text-[13px] font-semibold rounded-lg
                    border border-secondary/35
                    text-secondary 
                    cursor-pointer hover:bg-secondary/10
                  "
                >
                  Save & Add Another
                </button>

                <button
                  type="submit"
                  form="log-time-form"
                  name="intent"
                  value="save"
                  className={primaryButton}
                >
                  {/* <Check size={18} /> */}
                  Save Time Entry
                </button>

              </>

            ) : (

              <button
                type="submit"
                form="weekly-timesheet-form"
                disabled={creatingWeek}
                className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <Check size={18} />
                {creatingWeek ? "Creating Timesheet…" : "Create & Open Timesheet"}
              </button>

            )}

          </div>

        </div>

      }
    >

      {activeTab === "log" ? (

        <LogTimeEntry
          project={selectedProject}
          projects={normalizedProjects}
          onProjectChange={setProjectId}
          onSuccess={closeDialog}
          onEntrySaved={onEntrySaved}
          initialDate={initialDate}
        />

      ) : (

        <CreateWeeklyTimesheet
          project={selectedProject}
          onCreate={onCreateWeek}
          onSubmittingChange={setCreatingWeek}
          memberName={memberName}
          existingWeeks={existingWeeks}
          onSuccess={closeDialog}
        />

      )}

    </ModalDialog>

  );
}
