// import React from "react";

// export default function AuthLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <main className="w-full min-h-dvh bg-white dark:bg-black">
//       {children}
//     </main>
//   );
// }

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { authOptions } from "@/lib/auth/auth";
import { isAuthBypassed } from "@/lib/auth/authConfig";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const session = await getServerSession(authOptions);

  if (session?.user?.id && !isAuthBypassed) {
    redirect("/dashboard");
  }

  return (
    <main className="w-full min-h-dvh">
      {children}
    </main>
  );
}
