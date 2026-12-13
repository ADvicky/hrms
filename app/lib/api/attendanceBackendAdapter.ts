import type { ClockState } from "@/app/type/timesheetDashboard";
import type { WorkMode } from "@/app/type/timesheetTypes";

export type BackendWorkMode = "REMOTE" | "ON_SITE" | "CLIENT_SITE";

/** TodayOut: returned by clock-in, clock-out and the dashboard header. */
export type BackendToday = {
  state: ClockState["state"];
  work_mode: BackendWorkMode | null;
  planned_mode: BackendWorkMode | null;
  check_in: string | null;
  check_out: string | null;
};

const modeToApi: Record<WorkMode, BackendWorkMode> = {
  Remote: "REMOTE",
  "On-Site": "ON_SITE",
  "Client Site": "CLIENT_SITE",
};
const modeFromApi: Record<BackendWorkMode, WorkMode> = {
  REMOTE: "Remote",
  ON_SITE: "On-Site",
  CLIENT_SITE: "Client Site",
};

export function isWorkMode(value: unknown): value is WorkMode {
  return typeof value === "string" && Object.hasOwn(modeToApi, value);
}

export const toBackendWorkMode = (mode: WorkMode) => modeToApi[mode];

export function fromBackendToday(today: BackendToday): ClockState {
  return {
    state: today.state,
    workMode: today.work_mode && modeFromApi[today.work_mode],
    plannedMode: today.planned_mode && modeFromApi[today.planned_mode],
    checkIn: today.check_in,
    checkOut: today.check_out,
  };
}
