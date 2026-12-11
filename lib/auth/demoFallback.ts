import "server-only";

import { getServerSession } from "next-auth";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { authOptions } from "./auth";
import { isAuthBypassed } from "./authConfig";

export type DemoUser = { userId: string; name: string; role: string };

/**
 * Routes a request from a local development (demo) account to mock data.
 *
 * Demo accounts exist only when DEV_AUTH_BYPASS is on in development and have
 * no backend access token, so the real handler would answer 401. Anyone with a
 * backend token, and every request in production, still uses the real API.
 */
export function withDemoFallback(
  production: (request: NextRequest) => Promise<Response>,
  development: (request: NextRequest, user: DemoUser) => Promise<Response>,
) {
  if (!isAuthBypassed) return production;

  return async (request: NextRequest) => {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (token?.access_token) return production(request);

    const session = await getServerSession(authOptions);
    if (!session?.demo || !session.user?.id || session.refreshError) return production(request);

    return development(request, {
      userId: session.user.id,
      name: session.user.name ?? "Demo user",
      role: session.user.role ?? "employee",
    });
  };
}
