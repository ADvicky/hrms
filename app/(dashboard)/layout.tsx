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


// import { getServerSession } from "next-auth";
// import { redirect } from "next/navigation";

// import { authOptions } from "@/lib/auth/auth";
// import DashboardShell from "../components/layout/DashboardShell";

// export default async function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {

 
//   const session = await getServerSession(authOptions);

 
//   if (!session?.user?.id) {
//     redirect("/signin");
//   }

  
//   return (
//     <DashboardShell
//       role={session.user.role}
//       name={session.user.name ?? "User"}
//       email={session.user.email ?? ""}
//     >
//       {children}
//     </DashboardShell>
//   );
// }


// import { getServerSession } from "next-auth";
// import { redirect } from "next/navigation";

// import { authOptions } from "@/lib/auth/auth";
// import { isAuthBypassed } from "@/lib/auth/authConfig";

// import DashboardShell from "../components/layout/DashboardShell";

// export default async function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {

  
//   if (isAuthBypassed) {

//     return (
//       <DashboardShell
//         role="admin"
//         name="Developer"
//         email="admin@example.com"
//       >
//         {children}
//       </DashboardShell>
//     );

//   }


  
//   const session = await getServerSession(authOptions);

//   if (
//     !session?.user?.id ||
//     session.refreshError
//   ) {
//     redirect("/signin");
//   }


//   return (

//     <DashboardShell
//       role={session.user.role}
//       name={session.user.name || "User"}
//       email={session.user.email || ""}
//     >
//       {children}
//     </DashboardShell>

//   );

// }


import React from "react";

import DashboardShell from "../components/layout/DashboardShell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <DashboardShell
      role="admin"
      name="Admin"
      email="admin@example.com"
    >
      {children}
    </DashboardShell>
  );

}