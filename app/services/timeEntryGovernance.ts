import type { TimeEntryGovernanceInput, TimeEntryGovernanceResult } from "@/app/type/timeEntryGovernance";

export async function checkTimeEntryGovernance(
  input: TimeEntryGovernanceInput,
  signal?: AbortSignal,
): Promise<TimeEntryGovernanceResult> {
  const response = await fetch("/api/time-entries/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    cache: "no-store",
    body: JSON.stringify(input),
    signal,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Could not check time-entry governance.");
  }

  return response.json();
}
