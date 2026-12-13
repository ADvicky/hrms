import {
  CircleCheck,
  Clock,
  TriangleAlert,
  FolderKanban,
  FileText,
} from "lucide-react";

import type { Project, ProjectPermissions, ProjectStatus } from "@/app/type/projectTypes";
import type { LucideIcon } from "lucide-react";

/**
 * Whether the backend lets the signed-in viewer take this action on the project
 * (`can_edit`, `can_change_status`, `can_delete`). Demo data carries no flags,
 * so the role check made by the caller is the only gate there.
 */
export function projectAllows(project: Pick<Project, "permissions">, action: keyof ProjectPermissions) {
  return project.permissions?.[action] ?? true;
}

const millisecondsPerWeek = 7 * 24 * 60 * 60 * 1000;

export function getProjectForecast(
  startDate: string,
  dueDate: string,
  budgetHours: number | "",
  weeklyHours: number,
) {
  const duration = Date.parse(`${dueDate}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`);
  const targetWeeks = Number.isFinite(duration) && duration >= 0
    ? duration / millisecondsPerWeek
    : null;
  const projectedWeeks =
    typeof budgetHours === "number" && Number.isFinite(budgetHours) && budgetHours >= 0 &&
    Number.isFinite(weeklyHours) && weeklyHours > 0
      ? budgetHours / weeklyHours
      : null;

  return {
    targetWeeks,
    projectedWeeks,
    runsShort: targetWeeks !== null && projectedWeeks !== null && projectedWeeks < targetWeeks,
  };
}


export const getBudgetPercentage = (
  loggedHours: number,
  budgetHours: number,
) => {
  return budgetHours > 0 ? Math.round((loggedHours / budgetHours) * 100) : 0;
};

// Generate employee initials

export const getInitials = (name: string) => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
};

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function getDisplayCode(value: string | null | undefined) {
  const code = value?.trim();
  if (!code) return undefined;
  const suffix = code.replace(/^(?:PRJ|TSK)-/i, "");
  return uuidPattern.test(suffix) ? undefined : code;
}



export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
};



export const statusConfig: Record<
  ProjectStatus,
  {
    icon: LucideIcon;
    className: string;
  }
> = {
  "On Track": {
    icon: CircleCheck,
    className: "bg-green-100 text-green-700",
  },

  "In Progress": {
    icon: Clock,
    className: "bg-emerald-100 text-emerald-700",
  },

  "At Risk": {
    icon: TriangleAlert,
    className: "bg-red-100 text-red-700",
  },

  Completed: {
    icon: CircleCheck,
    className: "bg-teal-100 text-teal-700",
  },

  Planning: {
    icon: FolderKanban,
    className: "bg-gray-100 text-gray-600",
  },

  Draft: {
    icon: FileText,
    className: "bg-amber-100 text-amber-700",
  },
};
