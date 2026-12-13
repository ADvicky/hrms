import { NextResponse } from "next/server";
import { clockOutDevelopmentUser } from "@/app/data/developmentAttendance";
import { fromBackendToday, type BackendToday } from "@/app/lib/api/attendanceBackendAdapter";
import { postPyApi } from "@/app/lib/api/pythonApi";
import { withDemoFallback } from "@/lib/auth/demoFallback";
import { withAuthApi } from "@/lib/middleware/withAuthApi";

export const POST = withDemoFallback(
  withAuthApi(async (_request, { accessToken }) => {
    const today = await postPyApi<BackendToday>("attendance/clock-out", {}, accessToken);
    return NextResponse.json(fromBackendToday(today));
  }),
  async (_request, user) => {
    const clock = clockOutDevelopmentUser(user.userId);
    return clock
      ? NextResponse.json(clock)
      : NextResponse.json({ message: "You are not clocked in." }, { status: 409 });
  },
);
