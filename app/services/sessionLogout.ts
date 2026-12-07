"use client";

import { signOut } from "next-auth/react";

export async function logoutSession() {
  try {
    const response = await fetch("/api/logout", {
      method: "POST",
      credentials: "same-origin",
    });

    if (!response.ok) {
      console.warn(`[auth] Backend logout returned ${response.status}; clearing the local session.`);
    }
  } catch {
    console.warn("[auth] Backend logout was unreachable; clearing the local session.");
  }

  await signOut({ callbackUrl: "/signin" });
}
