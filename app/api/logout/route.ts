import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import { postPyApi } from "@/app/lib/api/pythonApi";

export async function POST(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.userId) {
    return NextResponse.json({ message: "Sign in to log out." }, { status: 401 });
  }

  // Development demo sessions have no backend access token to revoke.
  if (!token.access_token) {
    return new Response(null, { status: 204 });
  }

  try {
    await postPyApi<void, undefined>("auth/logout", undefined, token.access_token);
    return new Response(null, { status: 204 });
  } catch {
    return NextResponse.json({ message: "Backend logout could not be completed." }, { status: 502 });
  }
}
