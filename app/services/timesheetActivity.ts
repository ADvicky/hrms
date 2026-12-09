import type { TimesheetActivity, TimesheetDraft, TimeLogInput } from "@/app/type/timesheetActivity";

export type ActivityAction =
  | { action: "log"; entry: TimeLogInput }
  | { action: "delete"; id: string }
  | { action: "review"; id: string; decision: "Approved" | "Changes Requested"; note?: string }
  | { action: "saveDraft"; draft: TimesheetDraft }
  | { action: "submit"; week: string; draft?: TimesheetDraft };

async function activityRequest<T>(options?: RequestInit, url = "/api/timesheets/activity"): Promise<T> {
  const response = await fetch(url, options);
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Could not load timesheet activity.");
  }
  return response.json();
}

export const getTimesheetActivity = (weekStart?: string) => {
  const query = weekStart ? `?week_start=${encodeURIComponent(weekStart)}` : "";
  return activityRequest<TimesheetActivity>({ cache: "no-store" }, `/api/timesheets/activity${query}`);
};
export const saveTimesheetActivity = (action: ActivityAction) => activityRequest<{ saved: true }>({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(action),
});
