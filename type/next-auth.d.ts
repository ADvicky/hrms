// import type { DefaultSession } from "next-auth";

// declare module "next-auth" {

//   interface User {
//     role: string;
//   }

//   interface Session {
//     user: {
//       id: string;
//       role: string;
//     } & DefaultSession["user"];
//   }
// }

// declare module "next-auth/jwt" {

//   interface JWT {
//     id: string;
//     role: string;
//   }
// }


import type { DefaultSession } from "next-auth";

import type { AuthToken } from "./auth";

declare module "next-auth" {

  interface User {
    token?: AuthToken;
    demoRole?: import("@/lib/auth/timesheetRoles").TimesheetRole;
  }

  interface Session {
    demo?: boolean;

    expiresAt?: number;
    refreshError?: boolean;
    error?: string;

    user: {

      id: string;
      userId: string;
      role: string;
      username: string;

      organizationId?: string;
      organizationName?: string;

      permissions: Record<string, boolean>;

    } & DefaultSession["user"];

  }

}

declare module "next-auth/jwt" {

  interface JWT {
    demo?: boolean;

    access_token?: string;
    refresh_token?: string;
    token_type?: string;

    expires_in?: number;
    expires_at?: number;

    userId?: string;
    username?: string;
    role?: string;

    organizationId?: string;
    organizationName?: string;

    permissions?: Record<string, boolean>;

    refreshError?: boolean;

  }

}
