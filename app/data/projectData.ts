import type { Project } from "@/app/type/projectTypes";

export const initialProjects: Project[] = [
  {
    id: "OPS-1000",
    name: "Internal Operations & Mentoring",
    client: "Core HR & Operations",
    description:
      "Staff mentoring, weekly architecture guild syncs and internal operational reviews.",
    domain: "Internal Enablement",
    lead: "Divya M",
    staff: 2,
    weeklyHours: 10,
    loggedHours: 412,
    budgetHours: 640,
    status: "On Track",
    dueDate: "2026-12-31",
  },
  {
    id: "PRJ-2026-14",
    name: "Nordic Bank Portal",
    client: "Nordic Financial Group",
    description:
      "Multi-currency corporate treasury portal overhaul.",
    domain: "Digital Banking",
    lead: "Soren Lindqvist",
    staff: 2,
    weeklyHours: 40,
    loggedHours: 1122,
    budgetHours: 1200,
    status: "On Track",
    dueDate: "2027-01-29",
  },
  {
    id: "PRJ-2026-08",
    name: "Apex Cloud Migration",
    client: "Apex Financial Group",
    description:
      "Full cloud migration from on-premise infrastructure.",
    domain: "Cloud & DevOps",
    lead: "Maya Patel",
    staff: 3,
    weeklyHours: 70,
    loggedHours: 1424,
    budgetHours: 1800,
    status: "In Progress",
    dueDate: "2027-02-15",
  },
];