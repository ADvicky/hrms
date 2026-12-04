"use client";

import { SessionProvider } from "next-auth/react";
import SessionGuard from "./auth/SessionGuard";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <SessionProvider
      refetchInterval={60}
      refetchOnWindowFocus={true}
    >
      <SessionGuard />
      {children}
     
    </SessionProvider>
  );
}