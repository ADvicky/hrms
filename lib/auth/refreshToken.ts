import "server-only";

import { postPyApi } from "@/app/lib/api/pythonApi";

import type { JWT } from "next-auth/jwt";

import type {
  RefreshPayload,
  RefreshResponse,
} from "@/app/type/auth";

import { getTokenExpiry } from "./tokenUtils";


export async function refreshTokenLogic(
  token: JWT
): Promise<JWT> {

  try {

    // 1. Check refresh token
    if (!token.refresh_token) {

      throw new Error("Refresh token missing");

    }


    // 2. Prepare request payload
    const payload: RefreshPayload = {

      refresh_token: token.refresh_token,

    };


    // 3. Call Python refresh API
    const response = await postPyApi<
      RefreshResponse,
      RefreshPayload
    >(
      process.env.PYTHON_REFRESH_ENDPOINT ||
        "auth/refresh",
      payload
    );


    // 4. Validate response
    const data = response?.data;

    if (!data?.access_token) {

      throw new Error("Invalid refresh response");

    }


    // 5. Calculate new expiration
    const expiresAt = getTokenExpiry(

      data.expires_at,

      data.expires_in

    );


    // 6. Return updated JWT
    return {

      ...token,

      access_token: data.access_token,

      refresh_token:
        data.refresh_token ?? token.refresh_token,

      token_type:
        data.token_type ?? token.token_type,

      expires_in: data.expires_in,

      expires_at: expiresAt,

      refreshError: false,

    };


  } catch {

    console.error("Access token refresh failed");


    // 7. Mark authentication as expired
    return {

      ...token,

      access_token: undefined,

      refreshError: true,

    };

  }

}