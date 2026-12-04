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

        if (
          status &&
          [400, 401, 403, 404, 409, 422, 429].includes(status)
        ) {

          return NextResponse.json(

            { message: "Backend request rejected" },

            { status }

          );

        }

        return NextResponse.json(

          { message: "Backend API unavailable" },

          { status: 502 }

        );

      }


      return NextResponse.json(

        { message: "Internal Server Error" },

        { status: 500 }

      );

    }

  };

}