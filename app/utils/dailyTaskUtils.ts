import type {
  DailyTaskEntry,
} from "@/app/type/dailyTaskTypes";

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
}

export function calculateTaskHours(
  login: string,
  logout: string
): number {
  if (!login || !logout) return 0;

  const start = timeToMinutes(login);
  const end = timeToMinutes(logout);

  if (!Number.isFinite(start) ||
      !Number.isFinite(end)) {
    return 0;
  }

  return Math.max(0, (end - start) / 60);
}

/** Hours from the time range, or the saved duration when the entry has no times. */
export function getEntryHours(
  { login, logout, durationHours }: Pick<DailyTaskEntry, "login" | "logout" | "durationHours">
): number {
  return !login && !logout ? durationHours ?? 0 : calculateTaskHours(login, logout);
}

export function getTaskTotal(
  entries: DailyTaskEntry[]
): number {
  return entries.reduce(
    (total, entry) =>
      total + getEntryHours(entry),
    0
  );
}

export function getProjectCount(
  entries: DailyTaskEntry[]
): number {
  return new Set(
    entries.map((entry) => entry.projectId)
  ).size;
}