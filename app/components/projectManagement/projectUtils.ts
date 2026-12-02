import {
  CircleCheck,
  Clock,
  TriangleAlert,
  FolderKanban,
  FileText,
} from "lucide-react";

import type { ProjectStatus } from "./projectTypes";
import type { LucideIcon } from "lucide-react";


// Calculate budget utilization

export const getBudgetPercentage = (
  loggedHours: number,
  budgetHours: number
) => {
  return budgetHours > 0
    ? Math.round((loggedHours / budgetHours) * 100)
    : 0;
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


// Format project due date

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
};


// Status configuration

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

  Planning: {
    icon: FolderKanban,
    className: "bg-gray-100 text-gray-600",
  },

  Draft: {
    icon: FileText,
    className: "bg-amber-100 text-amber-700",
  },
};