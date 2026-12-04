"use client";

import { useEffect } from "react";

import {
  useSession,
  signOut,
} from "next-auth/react";


export default function SessionGuard() {

  const { data: session } = useSession();


  useEffect(() => {

    if (
      session?.error === "RefreshAccessTokenError"
    ) {

      void signOut({
        callbackUrl: "/signin",
      });

    }

  }, [session?.error]);


  return null;

}