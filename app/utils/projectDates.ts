export const projectDateOrderMessage =
  "Expected Completion Date must be on or after Start Date.";

export function projectDatesOutOfOrder(startDate?: string, dueDate?: string) {
  if (typeof startDate !== "string" || typeof dueDate !== "string") return false;
  if (!startDate || !dueDate) return false;

  // Project dates represent calendar days, including when returned as timestamps.
  return dueDate.slice(0, 10) < startDate.slice(0, 10);
}
