import type { TimesheetActivity, TimesheetDraft, TimeLogInput } from "@/app/type/timesheetActivity";

export type ActivityAction =
  | { action: "log"; entry: TimeLogInput }
  | { action: "delete"; id: string }
  | { action: "review"; id: string; decision: "Approved" | "Changes Requested"; note?: string }
  | { action: "saveDraft"; draft: TimesheetDraft }
  | { action: "submit"; week: string; draft?: TimesheetDraft };

async function activityRequest<T>(options?: RequestInit): Promise<T> {
  const response = await fetch("/api/timesheets/activity", options);
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Could not load timesheet activity.");
  }
  return response.json();
}

export const getTimesheetActivity = () => activityRequest<TimesheetActivity>({ cache: "no-store" });
export const saveTimesheetActivity = (action: ActivityAction) => activityRequest<{ saved: true }>({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(action),
});
