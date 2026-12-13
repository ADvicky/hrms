import type { ClockState, TimesheetDashboard } from "@/app/type/timesheetDashboard";
import type { WorkMode } from "@/app/type/timesheetTypes";

export async function getTimesheetDashboard(date: string): Promise<TimesheetDashboard> {
  const response = await fetch(
    `/api/timesheets/dashboard?date=${encodeURIComponent(date)}`,
    {
      credentials: "same-origin",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || "Could not load timesheet dashboard data.");
  }

  return response.json() as Promise<TimesheetDashboard>;
}

async function postClock(path: string, body: unknown): Promise<ClockState> {
  const response = await fetch(path, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || "Couldn’t save your clock entry. Try again.");
  }

  return response.json() as Promise<ClockState>;
}

export const clockIn = (mode: WorkMode) => postClock("/api/attendance/clock-in", { mode });
export const clockOut = () => postClock("/api/attendance/clock-out", {});
