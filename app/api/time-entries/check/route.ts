import { NextResponse, type NextRequest } from "next/server";
import { postPyApi } from "@/app/lib/api/pythonApi";
import type { TimeEntryGovernanceInput, TimeEntryGovernanceResult } from "@/app/type/timeEntryGovernance";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

const endpoint = `${process.env.PYTHON_TIME_ENTRIES_ENDPOINT?.trim() || "time-entries"}/check`;

function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export const POST = withAuthApi(async (request: NextRequest, { accessToken }) => {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Enter a time-entry governance check." }, { status: 400 });
  }
  const input = body as Partial<TimeEntryGovernanceInput>;
  if (!isIsoDate(input.work_date) || typeof input.project_id !== "string" || !input.project_id ||
    !(typeof input.task_id === "string" || input.task_id === null) ||
    typeof input.hours !== "number" || !Number.isFinite(input.hours) || input.hours <= 0 || input.hours > 24) {
    return NextResponse.json({ message: "Provide a valid work date, project, task, and hours for the governance check." }, { status: 400 });
  }

  const result = await postPyApi<TimeEntryGovernanceResult, TimeEntryGovernanceInput>(
    endpoint,
    {
      work_date: input.work_date,
      project_id: input.project_id,
      task_id: input.task_id,
      hours: input.hours,
    },
    accessToken,
  );
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
});
