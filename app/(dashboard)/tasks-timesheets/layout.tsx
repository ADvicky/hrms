import { Suspense, type ReactNode } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/auth";

async function TimesheetAccess({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.refreshError) redirect("/signin");
  return children;
}

export default function TimesheetLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p className="p-4 text-sm">Loading timesheets…</p>}><TimesheetAccess>{children}</TimesheetAccess></Suspense>;
}
