import type { TimesheetDashboard } from "@/app/type/timesheetDashboard";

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
