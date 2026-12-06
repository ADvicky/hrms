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

import type { Project } from "@/app/type/projectTypes";

interface LogTimeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  projects?: Project[];
  initialTab?: ActiveTab;
  onCreateWeek?: (sheet: WeeklyInitialization) => void;
  memberName?: string;
  existingWeeks?: readonly string[];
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
}: LogTimeDialogProps) {

  const [activeTab, setActiveTab] =
    useState<ActiveTab>(initialTab);
  const [projectId, setProjectId] = useState("");
  const selectedProject = projects?.find(({ id }) => id === projectId) ?? project;

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setActiveTab("log");
    onOpenChange(nextOpen);
  }

  const closeDialog = () => handleOpenChange(false);

  const tabClass = `
    flex items-center justify-center
    min-h-12 gap-2 px-3 py-3
    rounded-lg text-base font-medium
    cursor-pointer transition-colors
    data-[state=active]:bg-white
    dark:data-[state=active]:bg-slate-700
    data-[state=active]:text-primary
    data-[state=active]:shadow-sm
  `;

  const primaryButton = `
    flex items-center justify-center
    min-h-12 gap-2 px-5 py-3
    bg-secondary text-white
    rounded-lg text-base font-medium
    cursor-pointer hover:bg-primary
  `;

  if (!selectedProject) return null;

  return (

    <ModalDialog
      open={open}
      onOpenChange={handleOpenChange}
      width="920px"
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

          <p className="text-sm text-gray-500">
            Project Budgets & Weekly Matrix
          </p>

          <div className="
            flex flex-wrap items-center gap-3
          ">

            <button
              type="button"
              onClick={closeDialog}
              className="
                min-h-12 px-4 py-3 text-base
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
                    min-h-12 px-5 py-3 rounded-lg
                    border border-secondary/35
                    text-secondary text-base font-medium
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
                  <Check size={18} />
                  Save Time Entry
                </button>

              </>

            ) : (

              <button
                type="submit"
                form="weekly-timesheet-form"
                className={primaryButton}
              >
                <Check size={18} />
                Create & Open Timesheet
              </button>

            )}

          </div>

        </div>

      }
    >

      {activeTab === "log" ? (

        <LogTimeEntry
          project={selectedProject}
          projects={projects}
          onProjectChange={setProjectId}
          onSuccess={closeDialog}
        />

      ) : (

        <CreateWeeklyTimesheet
          project={selectedProject}
          onCreate={onCreateWeek}
          memberName={memberName}
          existingWeeks={existingWeeks}
          onSuccess={closeDialog}
        />

      )}

    </ModalDialog>

  );
}
