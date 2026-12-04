
import type {
  Project,
  WeeklyTimesheetData,
} from "@/app/type/timesheetTypes";

export const projects: Project[] = [
  {
    id: "PRJ-2026-08",
    name: "Apex Cloud Migration",
    client: "Apex Financial Group",
    lead: "Maya Patel",
    remainingHours: 374.5,
    status: "In Progress",
    color: "var(--color-timesheet-project-1)",
    tasks: [
      {
        id: "TSK-101",
        name: "Architecture & IAM Migration",
      },
      {
        id: "TSK-102",
        name: "Cloud Infrastructure Setup",
      },
    ],
  },
  {
    id: "PRJ-2026-22",
    name: "Biosphere IoT Fleet",
    client: "EcoSphere Systems",
    lead: "Arjun Mehta",
    remainingHours: 429.5,
    status: "At Risk",
    color: "var(--color-timesheet-project-2)",
    tasks: [
      {
        id: "TSK-301",
        name: "Firmware Telemetry Protocol",
      },
      {
        id: "TSK-302",
        name: "Device Integration",
      },
    ],
  },
  {
    id: "OPS-1000",
    name: "Internal Operations & Mentoring",
    client: "Core HR & Operations",
    lead: "Divya M",
    remainingHours: 225,
    status: "On Track",
    color: "var(--color-timesheet-project-3)",
    tasks: [
      {
        id: "TSK-901",
        name: "Team Mentoring & Reviews",
      },
      {
        id: "TSK-902",
        name: "Internal Meetings",
      },
    ],
  },
  {
    id: "PRJ-2026-14",
    name: "Nordic Bank Portal",
    client: "Nordic Financial Group",
    lead: "Soren Lindqvist",
    remainingHours: 80,
    status: "On Track",
    color: "var(--color-timesheet-project-4)",
    tasks: [
      {
        id: "TSK-201",
        name: "Treasury Ledger UI",
      },
    ],
  },
  {
    id: "PRJ-2026-31",
    name: "Veritas Talent Suite",
    client: "Veritas Health",
    lead: "Clara Evans",
    remainingHours: 385,
    status: "In Progress",
    color: "var(--color-timesheet-project-5)",
    tasks: [
      {
        id: "TSK-401",
        name: "Design System & Accessibility",
      },
    ],
  },
  {
    id: "PRJ-2026-40",
    name: "GreenLeaf Analytics",
    client: "BioTerra Labs",
    lead: "David Song",
    remainingHours: 390,
    status: "Planning",
    color: "var(--color-timesheet-project-6)",
    tasks: [
      {
        id: "TSK-501",
        name: "Emissions Data Warehouse",
      },
    ],
  },
];



export const initialWeeklyData: WeeklyTimesheetData = {

  // Previous Week: Nov 23 - Nov 29

  "2026-11-23": [
    {
      id: "row-1",
      projectId: "PRJ-2026-08",
      taskId: "TSK-101",
      description: "Cloud architecture planning",
      status: "Completed",
      mode: "Remote",
      billable: true,
      hours: [5, 4, 4, 4, 3, 0, 0],
    },
    {
      id: "row-2",
      projectId: "PRJ-2026-22",
      taskId: "TSK-301",
      description: "Device telemetry testing",
      status: "Completed",
      mode: "Client Site",
      billable: true,
      hours: [2, 2, 2, 2, 2, 0, 0],
    },
    {
      id: "row-3",
      projectId: "OPS-1000",
      taskId: "TSK-901",
      description: "Internal team meetings",
      status: "Completed",
      mode: "On-Site",
      billable: false,
      hours: [1, 2, 2, 2, 3, 0, 0],
    },
  ],


  // Current Week: Nov 30 - Dec 6

  "2026-11-30": [
    {
      id: "row-1",
      projectId: "PRJ-2026-08",
      taskId: "TSK-101",
      description: "AWS IAM cross-account role mapping",
      status: "Completed",
      mode: "Remote",
      billable: true,
      hours: [4, 4, 4, 4, 4, 0, 0],
    },
    {
      id: "row-2",
      projectId: "PRJ-2026-22",
      taskId: "TSK-301",
      description: "Telemetry packet schema",
      status: "In Review",
      mode: "Client Site",
      billable: true,
      hours: [3, 3, 2, 2, 2, 0, 0],
    },
    {
      id: "row-3",
      projectId: "OPS-1000",
      taskId: "TSK-901",
      description: "Weekly onboarding reviews",
      status: "Completed",
      mode: "On-Site",
      billable: false,
      hours: [1, 1, 2, 2, 2, 0, 0],
    },
    {
      id: "row-4",
      projectId: "PRJ-2026-14",
      taskId: "TSK-201",
      description: "",
      status: "In Progress",
      mode: "Remote",
      billable: true,
      hours: [0, 0, 0, 0, 0, 0, 0],
    },
    {
      id: "row-5",
      projectId: "PRJ-2026-31",
      taskId: "TSK-401",
      description: "",
      status: "In Progress",
      mode: "Remote",
      billable: true,
      hours: [0, 0, 0, 0, 0, 0, 0],
    },
    {
      id: "row-6",
      projectId: "PRJ-2026-40",
      taskId: "TSK-501",
      description: "",
      status: "In Progress",
      mode: "Remote",
      billable: true,
      hours: [0, 0, 0, 0, 0, 0, 0],
    },
  ],


  // Next Week: Dec 7 - Dec 13

  "2026-12-07": [
    {
      id: "row-1",
      projectId: "PRJ-2026-08",
      taskId: "TSK-102",
      description: "Cloud infrastructure setup",
      status: "In Progress",
      mode: "Remote",
      billable: true,
      hours: [2, 2, 3, 3, 2, 0, 0],
    },
    {
      id: "row-2",
      projectId: "PRJ-2026-22",
      taskId: "TSK-302",
      description: "IoT device integration",
      status: "In Progress",
      mode: "Client Site",
      billable: true,
      hours: [2, 2, 2, 2, 2, 0, 0],
    },
    {
      id: "row-3",
      projectId: "OPS-1000",
      taskId: "TSK-902",
      description: "Weekly internal meetings",
      status: "In Progress",
      mode: "On-Site",
      billable: false,
      hours: [1, 1, 1, 1, 2, 0, 0],
    },
    {
      id: "row-4",
      projectId: "PRJ-2026-14",
      taskId: "TSK-201",
      description: "Banking dashboard development",
      status: "In Progress",
      mode: "Remote",
      billable: true,
      hours: [1, 1, 1, 1, 0, 0, 0],
    },
  ],
};
