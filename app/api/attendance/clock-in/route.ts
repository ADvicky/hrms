import { NextResponse, type NextRequest } from "next/server";
import { clockInDevelopmentUser } from "@/app/data/developmentAttendance";
import { fromBackendToday, isWorkMode, toBackendWorkMode, type BackendToday } from "@/app/lib/api/attendanceBackendAdapter";
import { postPyApi } from "@/app/lib/api/pythonApi";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

async function readMode(request: NextRequest) {
  const input: unknown = await request.json().catch(() => null);
  const mode = input && typeof input === "object" && "mode" in input ? input.mode : null;
  return isWorkMode(mode) ? mode : null;
}

const invalidMode = () => NextResponse.json({ message: "Choose a valid work mode." }, { status: 400 });

export const POST = withDemoFallback(
  withAuthApi(async (request, { accessToken }) => {
    const mode = await readMode(request);
    if (!mode) return invalidMode();

    const today = await postPyApi<BackendToday>(
      "attendance/clock-in",
      { work_mode: toBackendWorkMode(mode) },
      accessToken,
    );
    return NextResponse.json(fromBackendToday(today));
  }),
  async (request, user) => {
    const mode = await readMode(request);
    return mode ? NextResponse.json(clockInDevelopmentUser(user.userId, mode)) : invalidMode();
  },
);
