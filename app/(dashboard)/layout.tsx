// import React from "react";
// import DashboardShell from "@/app/components/layout/DashboardShell";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <DashboardShell
//       role="admin"
//       name="admin"
//       email="admin@example.com"
//     >
//       {children}
//     </DashboardShell>
//   );
// }


import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth/auth";
import DashboardShell from "../components/layout/DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

 
  const session = await getServerSession(authOptions);

 
  if (!session?.user?.id) {
    redirect("/signin");
  }

  
  return (
    <DashboardShell
      role={session.user.role}
      name={session.user.name ?? "User"}
      email={session.user.email ?? ""}
    >
      {children}
    </DashboardShell>
  );
}