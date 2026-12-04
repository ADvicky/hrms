import CreateNewProject from "@/app/components/projectManagement/CreateNewProject";
import { Suspense } from "react";

export default function CreateProjectPage() {
  return (
    <Suspense fallback={<p className="p-6" role="status">Loading project form…</p>}>
      <CreateNewProject />
    </Suspense>
  );
}
