import "server-only";

import { getServerSession } from "next-auth";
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
  if (!isAuthBypassed) {
    return withAuthApi(async (request, context) =>
      canManageProjects(context.role) ? production(request, context) : denied());
  }

  return async (request: NextRequest) => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.refreshError) {
      return NextResponse.json({ message: "Sign in to manage projects." }, { status: 401 });
    }
    if (!canManageProjects(session.user.role)) return denied();
    return development(request);
  };
}
