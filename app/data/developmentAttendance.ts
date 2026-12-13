import "server-only";

import type { ClockState } from "@/app/type/timesheetDashboard";
import type { WorkMode } from "@/app/type/timesheetTypes";
import { getDateKey, getOfficeDate } from "@/app/utils/timesheetUtils";

// Kept on globalThis because each route can get its own copy of this module in development.
const store = globalThis as typeof globalThis & { developmentClock?: Map<string, ClockState> };
const clocks = (store.developmentClock ??= new Map<string, ClockState>());

const clockKey = (userId: string) => `${userId}:${getDateKey(getOfficeDate())}`;

export function getDevelopmentClock(userId: string): ClockState {
  return clocks.get(clockKey(userId)) ?? {
    state: "NOT_CLOCKED_IN",
    workMode: null,
    plannedMode: "On-Site",
    checkIn: null,
    checkOut: null,
  };
}

export function clockInDevelopmentUser(userId: string, mode: WorkMode): ClockState {
  const current = getDevelopmentClock(userId);
  if (current.state === "ACTIVE") return current;

  const clock: ClockState = {
    ...current,
    state: "ACTIVE",
    workMode: mode,
    checkIn: new Date().toISOString(),
    checkOut: null,
  };
  clocks.set(clockKey(userId), clock);
  return clock;
}

export function clockOutDevelopmentUser(userId: string): ClockState | null {
  const current = getDevelopmentClock(userId);
  if (current.state !== "ACTIVE") return null;

  const clock: ClockState = { ...current, state: "CLOCKED_OUT", checkOut: new Date().toISOString() };
  clocks.set(clockKey(userId), clock);
  return clock;
}
