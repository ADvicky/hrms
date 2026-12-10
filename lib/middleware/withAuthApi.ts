// import "server-only";

// import { NextRequest, NextResponse } from "next/server";

// import { getServerSession } from "next-auth";

// import { authOptions } from "@/lib/auth/auth";

// import type { Session } from "next-auth";


// // Handler type
// type ApiHandler = (
//   request: NextRequest,
//   session: Session
// ) => Promise<Response>;


// // Authentication wrapper
// export function withAuthApi(handler: ApiHandler) {

//   return async function (request: NextRequest) {

//     try {

//       // Step 1: Get authenticated session
//       const session = await getServerSession(authOptions);


//       // Step 2: Validate session
//       if (!session?.user?.id) {

//         return NextResponse.json(
//           {
//             message: "Unauthorized",
//           },
//           {
//             status: 401,
//           }
//         );

//       }


//       // Step 3: Execute actual API handler
//       return await handler(request, session);


//     } catch (error) {

//       console.error("API request failed");

//       return NextResponse.json(
//         {
//           message: "Internal Server Error",
//         },
//         {
//           status: 500,
//         }
//       );

//     }

//   };

// }


import "server-only";

import { NextRequest, NextResponse } from "next/server";

import { getToken } from "next-auth/jwt";

import axios from "axios";


type AuthContext = {

  userId: string;

  role: string;

  accessToken: string;

  organizationId?: string;

  permissions: Record<string, boolean>;

};


type ApiHandler = (

  request: NextRequest,

  context: AuthContext

) => Promise<Response>;


type AuthOptions = {

  roles?: string[];

  permissions?: string[];

};

function getBackendErrorMessage(data: unknown): string | undefined {
  if (typeof data === "string") return data;
  if (!data || typeof data !== "object") return undefined;

  const payload = data as Record<string, unknown>;
  const detail = payload.detail ?? payload.message;

  if (typeof detail === "string") return detail;
  if (!Array.isArray(detail)) return undefined;

  const messages = detail.flatMap((issue: unknown) => {
    if (typeof issue === "string") return [issue];
    if (!issue || typeof issue !== "object") return [];

    const validationIssue = issue as { loc?: unknown; msg?: unknown };
    if (typeof validationIssue.msg !== "string") return [];

    const location = Array.isArray(validationIssue.loc)
      ? validationIssue.loc.filter((part): part is string | number =>
          typeof part === "string" || typeof part === "number",
        ).join(".")
      : "";

    return [location ? `${location}: ${validationIssue.msg}` : validationIssue.msg];
  });

  return messages.length > 0 ? messages.join("; ") : undefined;
}


export function withAuthApi(

  handler: ApiHandler,

  options: AuthOptions = {}

) {

  return async function (request: NextRequest) {

    try {

      
      const token = await getToken({

        req: request,

        secret: process.env.NEXTAUTH_SECRET,

      });


      
      if (
        !token?.userId ||
        !token.access_token ||
        !token.role
      ) {

        return NextResponse.json(

          { message: "Unauthorized" },

          { status: 401 }

        );

      }


      
      const now = Math.floor(Date.now() / 1000);

      if (
        token.refreshError ||
        !token.expires_at ||
        !Number.isFinite(token.expires_at) ||
        now >= token.expires_at - 30
      ) {

        return NextResponse.json(

          {
            message: "Access token expired",
            code: "TOKEN_EXPIRED",
          },

          { status: 401 }

        );

      }


     
      if (
        options.roles &&
        !options.roles.includes(token.role)
      ) {

        return NextResponse.json(

          { message: "Access denied" },

          { status: 403 }

        );

      }


      
      const permissions = token.permissions || {};

      if (
        options.permissions &&
        !options.permissions.every(
          (permission) => permissions[permission] === true
        )
      ) {

        return NextResponse.json(

          { message: "Insufficient permissions" },

          { status: 403 }

        );

      }


     
      const context: AuthContext = {

        userId: token.userId,

        role: token.role,

        accessToken: token.access_token,

        organizationId: token.organizationId,

        permissions,

      };


      
      return await handler(request, context);


    } catch (error: unknown) {


      if (axios.isAxiosError(error)) {

        const status = error.response?.status;
        const message = getBackendErrorMessage(error.response?.data);

        if (process.env.NODE_ENV === "development") {
          console.error("[Backend API] Request failed", {
            method: error.config?.method?.toUpperCase(),
            url: error.config?.url,
            status,
            message,
          });
        }

        if (
          status &&
          [400, 401, 403, 404, 409, 422, 429].includes(status)
        ) {

          return NextResponse.json(

            { message: message ?? "Backend request rejected" },

            { status }

          );

        }

        return NextResponse.json(

          {
            message: process.env.NODE_ENV === "development"
              ? message ?? (status ? `Backend returned HTTP ${status}` : "Backend could not be reached")
              : "Backend API unavailable",
            backendStatus: status ?? null,
            ...(process.env.NODE_ENV === "development"
              ? {
                  backendMethod: error.config?.method?.toUpperCase(),
                  backendUrl: error.config?.baseURL
                    ? `${error.config.baseURL}${error.config.url ?? ""}`
                    : error.config?.url,
                }
              : {}),
          },

          { status: 502 }

        );

      }


      if (process.env.NODE_ENV === "development") {
        console.error("[API] Unhandled route error", error);
      }

      return NextResponse.json(

        { message: "Internal Server Error" },

        { status: 500 }

      );

    }

  };

}
