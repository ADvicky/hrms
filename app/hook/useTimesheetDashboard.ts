"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { clockIn, clockOut, getTimesheetDashboard } from "@/app/services/timesheetDashboardApi";
import type { TimesheetDashboard } from "@/app/type/timesheetDashboard";
import type { WorkMode } from "@/app/type/timesheetTypes";

export function useTimesheetDashboard(date: string) {
  const { data: session, status } = useSession();

  return useQuery({
    queryKey: ["timesheet-dashboard", session?.user?.id, date],
    queryFn: () => getTimesheetDashboard(date),
    enabled: status === "authenticated" && Boolean(date),
    retry: false,
    // Hours, approvals and attendance change on other pages, so refresh on every visit.
    staleTime: 0,
  });
}

/** Clocks in with a work mode, or out when called with null. */
export function useClock() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (mode: WorkMode | null) => mode ? clockIn(mode) : clockOut(),
    onSuccess: (clock) => {
      queryClient.setQueriesData<TimesheetDashboard>(
        { queryKey: ["timesheet-dashboard"] },
        (dashboard) => dashboard && { ...dashboard, clock },
      );
    },
    // Also after a failure: the clock may have been changed from another device.
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["timesheet-dashboard"] });
    },
  });
}
