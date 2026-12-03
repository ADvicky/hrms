import "server-only";

import { NextRequest, NextResponse } from "next/server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth/auth";

import type { Session } from "next-auth";


// Handler type
type ApiHandler = (
  request: NextRequest,
  session: Session
) => Promise<Response>;


// Authentication wrapper
export function withAuthApi(handler: ApiHandler) {

  return async function (request: NextRequest) {

    try {

      // Step 1: Get authenticated session
      const session = await getServerSession(authOptions);


      // Step 2: Validate session
      if (!session?.user?.id) {

        return NextResponse.json(
          {
            message: "Unauthorized",
          },
          {
            status: 401,
          }
        );

      }


      // Step 3: Execute actual API handler
      return await handler(request, session);


    } catch (error) {

      console.error("API request failed");

      return NextResponse.json(
        {
          message: "Internal Server Error",
        },
        {
          status: 500,
        }
      );

    }

  };

}