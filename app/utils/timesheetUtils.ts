
import type { TimesheetRow } from "@/app/type/timesheetTypes";

export function getOfficeDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const part = (name: string) => Number(parts.find(({ type }) => type === name)?.value);
  return new Date(part("year"), part("month") - 1, part("day"));
}

// Get Monday of the selected week

export function getWeekStart(date: Date): Date {
  const start = new Date(date);

  const day = start.getDay();

  const difference = day === 0 ? -6 : 1 - day;

  start.setDate(start.getDate() + difference);

  start.setHours(0, 0, 0, 0);

  return start;
}


// Add or subtract days

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);

  result.setDate(result.getDate() + days);

  return result;
}


// Convert date to YYYY-MM-DD using local time

export function getDateKey(date: Date): string {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


// Generate all seven dates

export function getWeekDays(date: Date): Date[] {
  const start = getWeekStart(date);

  return Array.from(
    { length: 7 },
    (_, index) => addDays(start, index)
  );
}


// Format date for display

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}


// Calculate individual row total

export function getRowTotal(row: TimesheetRow): number {
  return row.hours.reduce(
    (total, hours) => total + hours,
    0
  );
}


// Calculate daily column total

export function getDailyTotal(
  rows: TimesheetRow[],
  dayIndex: number
): number {
  return rows.reduce(
    (total, row) => total + row.hours[dayIndex],
    0
  );
}


// Calculate weekly total

export function getWeeklyTotal(
  rows: TimesheetRow[]
): number {
  return rows.reduce(
    (total, row) => total + getRowTotal(row),
    0
  );
}
