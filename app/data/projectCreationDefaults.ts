import type { ProjectCreationDefaults, ProjectStaffMember } from "@/app/type/projectTypes";

export const developmentProjectStaff: ProjectStaffMember[] = [
  { id: 1, name: "Divya M", designation: "HR Manager", department: "Human Resources", email: "divya@example.test" },
  { id: 2, name: "Clara Evans", designation: "Full-Stack Engineer", department: "Engineering", email: "clara@example.test" },
  { id: 3, name: "David Song", designation: "DevOps Specialist", department: "IT", email: "david@example.test" },
  { id: 4, name: "Arun Kumar", designation: "Project Manager", department: "Operations", email: "arun@example.test" },
  { id: 5, name: "Priya Sharma", designation: "UI/UX Designer", department: "Design", email: "priya@example.test" },
  { id: 6, name: "Karthik R", designation: "Backend Developer", department: "Engineering", email: "karthik@example.test" },
  { id: 7, name: "Maya Patel", designation: "Project Manager", department: "Engineering", email: "maya@example.test" },
  { id: 8, name: "Soren Lindqvist", designation: "Cloud Architect", department: "Engineering", email: "soren@example.test" },
];

export const projectCreationDefaults: ProjectCreationDefaults = {
  clients: [
    "Apex Financial Group",
    "Nordic Financial Group",
    "EcoSphere Systems",
    "Veritas Health",
    "BioTerra Labs",
    "Meridian Logistics",
    "Core HR & Operations",
    "Engineering Services",
  ],
  domains: [
    "Digital Banking",
    "Cloud & DevOps",
    "CleanEnergy Infra",
    "HealthTech Core",
    "Enterprise ERP",
    "Sustainability Intelligence",
    "Internal Enablement",
  ],
  billingModels: [
    { id: "dev-time", name: "Time & Material (Hourly Rate)", code: "TIME_AND_MATERIAL", requiresHourlyRate: true },
    { id: "dev-fixed", name: "Fixed Fee", code: "FIXED_FEE", requiresHourlyRate: false },
    { id: "dev-non", name: "Non-Billable", code: "NON_BILLABLE", requiresHourlyRate: false },
  ],
  managerId: 1,
  enforceTask: false,
  requirePM: false,
  proactive: false,
  allowWeekend: false,
  teamMembers: [
    {
      id: 2,
      name: "Clara Evans",
      designation: "Full-Stack Engineer",
      role: "Frontend Lead",
      hours: 30,
    },
    {
      id: 3,
      name: "David Song",
      designation: "DevOps Specialist",
      role: "Infrastructure",
      hours: 15,
    },
    {
      id: 1,
      name: "Divya M",
      designation: "HR Manager",
      role: "HR Manager",
      hours: 20,
    },
  ],
  workPackages: [
    {
      id: 101,
      taskCode: "TSK-101",
      name: "Architecture Discovery & Security Audit",
      hours: 120,
      billable: true,
    },
    {
      id: 102,
      taskCode: "TSK-102",
      name: "Core Infrastructure & VPC Provisioning",
      hours: 240,
      billable: true,
    },
    {
      id: 103,
      taskCode: "TSK-103",
      name: "",
      hours: 40,
      billable: true,
    },
  ],
};
