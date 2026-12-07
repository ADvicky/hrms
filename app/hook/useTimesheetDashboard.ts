"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { getTimesheetDashboard } from "@/app/services/timesheetDashboardApi";

export function useTimesheetDashboard(date: string) {
  const { data: session, status } = useSession();

  return useQuery({
    queryKey: ["timesheet-dashboard", session?.user?.id, date],
    queryFn: () => getTimesheetDashboard(date),
    enabled: status === "authenticated" && Boolean(date),
    retry: false,
  });
}
