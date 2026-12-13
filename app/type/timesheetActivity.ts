import type { DailyTaskEntry } from "./dailyTaskTypes";
import type { TaskStatus, TimesheetRow, WorkMode } from "./timesheetTypes";
import { timesheetRoles, type TimesheetRole } from "@/lib/auth/timesheetRoles";

export const taskStatuses = ["In Progress", "In Review", "Blocked", "Completed"] as const;
export const workModes = ["Remote", "On-Site", "Client Site"] as const;

export type TimeLogInput = {
  date: string;
  projectId: string;
  taskId: string;
  assignedBy: string;
  taskStatus: TaskStatus;
  hours: number;
  startTime: string | null;
  endTime: string | null;
  location: WorkMode;
  billable: boolean;
  description: string;
};

export type TimeLog = TimeLogInput & { id: string; ownerId: string };
export type ActivitySaveResult = {
  saved: true;
  log?: TimeLog;
  dailyEntry?: DailyTaskEntry | null;
  /** Rows or entries the backend skipped while copying (copy-last-week, copy-day). */
  warnings?: string[];
  /** Number of time entries created by copy-day. */
  copied?: number;
  /** The day copy-day copied from, YYYY-MM-DD. */
  copiedFrom?: string;
};
export type TimesheetReviewEvent = {
  action: string;
  actorName?: string;
  actorRole?: string;
  comment?: string;
  createdAt?: string;
};
export type Approval = {
  id: string;
  ownerId: string;
  name: string;
  position: string;
  week: string;
  submittedAt: string;
  status: "Pending" | "Approved" | "Changes Requested";
  stage?: string;
  availableActions?: string[];
  /** What APPROVE does for the viewer: SEND_TO_HR (to the Super Admin), FINALIZE or OVERRIDE. */
  approveEffect?: string;
  note?: string;
  revisionNote?: string;
  reviewHistory?: TimesheetReviewEvent[];
  reviewedBy?: string;
  reviewer?: { name: string; role: TimesheetRole };
  reviewedAt?: string;
  projects: { id: string; code?: string; name?: string; hours: number; billable: number }[];
};

export type TimesheetDraft = { week: string; rows: TimesheetRow[]; entries: DailyTaskEntry[] };

export type TimesheetActivity = {
  logs: TimeLog[];
  logTotal?: number;
  /** Detailed time-entry rows for the weeks represented in the review queue. */
  approvalEntries?: TimeLog[];
  approvalEntryUnavailable?: { employeeId: string; week: string }[];
  /** Weekly matrix rows and employee notes fetched from GET /timesheets/{id}. */
  approvalMatrices?: {
    timesheetId: string;
    week: string;
    rows: TimesheetRow[];
    note?: string;
    revisionNote?: string;
    reviewHistory?: TimesheetReviewEvent[];
    unavailable?: boolean;
  }[];
  approvals: Approval[];
  approvalTotal?: number;
  ownSubmissions: Approval[];
  drafts: TimesheetDraft[];
};

export function isTimesheetLocked(status?: Approval["status"]) {
  return status === "Approved" || status === "Pending";
}

export function formatTimesheetReviewer(sheet: Approval) {
  const reviewer = sheet.reviewer;
  return reviewer ? `${reviewer.name} (${timesheetRoles[reviewer.role]})` : sheet.reviewedBy;
}
