import CreateNewProject from "@/app/components/projectManagement/CreateNewProject";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/auth";
import { canManageProjects } from "@/lib/auth/timesheetRoles";

async function ProjectFormAccess() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.refreshError) redirect("/signin");
  if (!canManageProjects(session.user.role)) redirect("/project-management");
  return <CreateNewProject />;
}

export default function CreateProjectPage() {
  return (
    <Suspense fallback={<p className="p-6" role="status">Loading project form…</p>}>
      <ProjectFormAccess />
    </Suspense>
  );
}
