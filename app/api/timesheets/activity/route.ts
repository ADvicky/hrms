import { NextResponse } from "next/server";
import { getDevelopmentTimesheetActivity, postDevelopmentTimesheetActivity } from "@/app/data/developmentTimesheets";
import { getPyApi, postPyApi } from "@/app/lib/api/pythonApi";
import type { TimesheetActivity } from "@/app/type/timesheetActivity";
import { isAuthBypassed } from "@/lib/auth/authConfig";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const endpoint = process.env.PYTHON_TIMESHEET_ACTIVITY_ENDPOINT?.trim() || "timesheets/activity";
const actions = new Set(["saveDraft", "submit", "review", "log", "delete"]);
const privateResponse = { headers: { "Cache-Control": "private, no-store" } };

const getPythonActivity = withAuthApi(async (_request, { accessToken }) => {
  const activity = await getPyApi<TimesheetActivity>(endpoint, accessToken);
  return NextResponse.json(activity, privateResponse);
});

const postPythonActivity = withAuthApi(async (request, { accessToken }) => {
  const input: unknown = await request.json().catch(() => null);
  if (!input || typeof input !== "object" || !("action" in input) ||
    typeof input.action !== "string" || !actions.has(input.action)) {
    return NextResponse.json({ message: "Invalid timesheet action." }, { status: 400 });
  }
  await postPyApi(endpoint, input, accessToken);
  return NextResponse.json({ saved: true });
});

export const GET = isAuthBypassed
  ? async () => {
      const activity = await getDevelopmentTimesheetActivity();
      return activity instanceof Response ? activity : NextResponse.json(activity, privateResponse);
    }
  : getPythonActivity;

export const POST = isAuthBypassed ? postDevelopmentTimesheetActivity : postPythonActivity;
