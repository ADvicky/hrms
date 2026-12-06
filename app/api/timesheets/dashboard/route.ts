import { NextResponse, type NextRequest } from "next/server";
import { getDevelopmentTimesheetActivity } from "@/app/data/developmentTimesheets";
import { getDevelopmentTimesheetDashboard } from "@/app/data/developmentTimesheetDashboard";
import { getPyApi } from "@/app/lib/api/pythonApi";
import type { TimesheetDashboard } from "@/app/type/timesheetDashboard";
import { getDateKey, getOfficeDate } from "@/app/utils/timesheetUtils";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const endpoint = process.env.PYTHON_TIMESHEET_DASHBOARD_ENDPOINT?.trim() || "timesheets/dashboard";
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

function dashboardDate(request: NextRequest) {
  const value = request.nextUrl.searchParams.get("date");
  if (value === null) return getOfficeDate();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00`);
  return getDateKey(date) === value ? date : null;
}

const invalidDate = () => NextResponse.json({ message: "Use a valid date in YYYY-MM-DD format." }, { status: 400 });

const getPythonDashboard = withAuthApi(async (request, { accessToken }) => {
  const date = dashboardDate(request);
  if (!date) return invalidDate();
  const data = await getPyApi<TimesheetDashboard>(`${endpoint}?date=${getDateKey(date)}`, accessToken);
  return NextResponse.json(data, privateResponse);
});

export const GET = isAuthBypassed ? async (request: NextRequest) => {
  const date = dashboardDate(request);
  if (!date) return invalidDate();
  const activity = await getDevelopmentTimesheetActivity();
  if (activity instanceof Response) return activity;
  return NextResponse.json(getDevelopmentTimesheetDashboard(date, activity), privateResponse);
} : getPythonDashboard;
