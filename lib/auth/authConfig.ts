import "server-only";

export const isAuthBypassed =
  process.env.NODE_ENV === "development" &&
  process.env.DEV_AUTH_BYPASS === "true";