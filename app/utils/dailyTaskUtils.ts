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

export function getTaskTotal(
  entries: DailyTaskEntry[]
): number {
  return entries.reduce(
    (total, entry) =>
      total + calculateTaskHours(
        entry.login,
        entry.logout
      ),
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