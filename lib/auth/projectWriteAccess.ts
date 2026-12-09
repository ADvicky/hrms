import "server-only";

import { getServerSession } from "next-auth";
import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import { withAuthApi } from "@/lib/middleware/withAuthApi";
import { authOptions } from "./auth";
import { isAuthBypassed } from "./authConfig";
import { canManageProjects } from "./timesheetRoles";

const denied = () => NextResponse.json({ message: "You do not have permission to manage projects." }, { status: 403 });

export function withProjectWriteAccess(
  production: Parameters<typeof withAuthApi>[0],
  development: (request: NextRequest) => Promise<Response>,
) {
  const authenticatedHandler = withAuthApi(async (request, context) =>
    canManageProjects(context.role) ? production(request, context) : denied());

  if (!isAuthBypassed) return authenticatedHandler;

  return async (request: NextRequest) => {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (token?.access_token) return authenticatedHandler(request);

    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.refreshError) {
      return NextResponse.json({ message: "Sign in to manage projects." }, { status: 401 });
    }
    if (!canManageProjects(session.user.role)) return denied();
    return development(request);
  };
}

export function withProjectReadAccess(
  production: Parameters<typeof withAuthApi>[0],
  development: (
    request: NextRequest,
    user: { userId: string; role: string },
  ) => Promise<Response>,
) {
  const authenticatedHandler = withAuthApi(production);

  if (!isAuthBypassed) return authenticatedHandler;

  return async (request: NextRequest) => {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (token?.access_token) return authenticatedHandler(request);

    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.refreshError || !session.demo) {
      return NextResponse.json({ message: "Sign in with a development account to view projects." }, { status: 401 });
    }

    return development(request, {
      userId: session.user.id,
      role: session.user.role ?? "employee",
    });
  };
}
