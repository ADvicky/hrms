import type { Project } from "@/app/type/projectTypes";
import { projects as timesheetProjects } from "./timesheetData";

const projectFixtures: Project[] = [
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
  {
    id: "PRJ-2026-22",
    name: "Biosphere IoT Fleet",
    client: "EcoSphere Systems",
    description: "Field telemetry and device integration for the connected fleet.",
    domain: "CleanEnergy Infra",
    lead: "Arjun Mehta",
    staff: 2,
    weeklyHours: 30,
    loggedHours: 320,
    budgetHours: 750,
    status: "At Risk",
    dueDate: "2027-03-10",
  },
  {
    id: "PRJ-2026-31",
    name: "Veritas Talent Suite",
    client: "Veritas Health",
    description: "Staffing and credentialing tools for healthcare operations.",
    domain: "HealthTech Core",
    lead: "Clara Evans",
    staff: 3,
    weeklyHours: 35,
    loggedHours: 540,
    budgetHours: 920,
    status: "In Progress",
    dueDate: "2027-04-04",
  },
  {
    id: "PRJ-2026-40",
    name: "GreenLeaf Analytics",
    client: "BioTerra Labs",
    description: "Carbon accounting and emissions reporting.",
    domain: "Sustainability Intelligence",
    lead: "David Song",
    staff: 1,
    weeklyHours: 15,
    loggedHours: 110,
    budgetHours: 500,
    status: "Planning",
    dueDate: "2027-05-20",
  },
];

export const initialProjects = projectFixtures.map((project): Project => {
  const internal = project.id === "OPS-1000";
  return {
    ...project,
    billingType: internal ? "Non-Billable" : "Billable",
    workPackages: timesheetProjects.find(({ id }) => id === project.id)?.tasks.map(task => ({
      ...task,
      taskCode: task.id,
      estimatedHours: 0,
      billing: internal ? "Internal" : "Billable",
    })),
  };
});
