"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { getLoggableProjects } from "@/app/services/timesheetProjects";

export function useLoggableProjects() {
  const { data: session, status } = useSession();

  return useQuery({
    queryKey: ["timesheet-project-options", session?.user?.id],
    queryFn: getLoggableProjects,
    enabled: status === "authenticated",
    staleTime: 60_000,
    retry: false,
  });
}
