import type {
  DailyTaskEntry,
} from "@/app/type/dailyTaskTypes";

export const assignedEmployees = [
  "Maya Patel",
  "Arjun Mehta",
  "Divya M",
  "Soren Lindqvist",
  "Clara Evans",
  "David Song",
];

const projectAssignments = [
  {
    projectId: "PRJ-2026-08",
    taskId: "TSK-101",
    assignedBy: "Maya Patel",
    mode: "Remote",
    billable: true,
  },
  {
    projectId: "PRJ-2026-22",
    taskId: "TSK-301",
    assignedBy: "Arjun Mehta",
    mode: "Client Site",
    billable: true,
  },
  {
    projectId: "OPS-1000",
    taskId: "TSK-901",
    assignedBy: "Divya M",
    mode: "On-Site",
    billable: false,
  },
] as const;

const descriptions = [
  [
    "Completed IAM role migration review",
    "Validated field station MQTT packets",
    "Engineering onboarding and staffing",
  ],
  [
    "Configured multi-AZ VPC peering routes",
    "Verified firmware heartbeat intervals",
    "Weekly onboarding check-ins",
  ],
  [
    "Executed zero-downtime ledger failover drill",
    "Escalated hardware firmware patch dependency",
    "Mid-week HR staffing allocation review",
  ],
  [
    "Updated Terraform IAM policy templates",
    "Applied firmware hotfix on test bench",
    "Signed off headcount forecast",
  ],
  [
    "Prepared weekly client milestone summary",
    "Synced Friday field deployment checklist",
    "Engineering guild coaching",
  ],
];

const dates = [
  "2026-11-30",
  "2026-12-01",
  "2026-12-02",
  "2026-12-03",
  "2026-12-04",
];

const timeEntries = [
  [
    ["09:00", "12:30"],
    ["13:30", "16:30"],
    ["16:30", "18:00"],
  ],
  [
    ["09:30", "13:30"],
    ["14:00", "16:30"],
    ["16:30", "17:30"],
  ],
  [
    ["09:30", "13:00"],
    ["13:30", "16:00"],
    ["17:00", "18:00"],
  ],
  [
    ["09:30", "11:30"],
    ["12:00", "14:30"],
    ["16:00", "16:30"],
  ],
  [
    ["09:30", "11:00"],
    ["11:00", "12:00"],
    ["12:00", "14:00"],
  ],
];

export const initialDailyTasks: DailyTaskEntry[] =
  dates.flatMap((date, dayIndex) =>
    projectAssignments.map((project, index) => ({
      ...project,

      id: `ENTRY-${dayIndex}-${index}`,

      date,

      description: descriptions[dayIndex][index],

      login: timeEntries[dayIndex][index][0],

      logout: timeEntries[dayIndex][index][1],

      status:
        index === 1 && dayIndex === 2
          ? "Blocked"
          : index === 2 || dayIndex === 0
            ? "Completed"
            : "In Progress",
    }))
  );