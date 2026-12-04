import type { ProjectCreationDefaults } from "@/app/type/projectTypes";

export const projectCreationDefaults: ProjectCreationDefaults = {
  clients: [
    "Apex Financial Group",
    "Nordic Financial Group",
    "Infosys",
    "TCS",
    "Core HR & Operations",
  ],
  domains: [
    "Digital Banking",
    "Cloud & DevOps",
    "CleanEnergy Infra",
    "HealthTech Core",
    "Enterprise ERP",
    "Sustainable Intelligence",
    "Internal Enablement",
    "General",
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
