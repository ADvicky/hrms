export function getCurrentTime(): number {

  return Math.floor(Date.now() / 1000);

}


export function getTokenExpiry(
  expiresAt?: number | string,
  expiresIn?: number
): number {

  if (typeof expiresAt === "string") {
    const parsedExpiry = Date.parse(expiresAt);
    if (Number.isFinite(parsedExpiry)) {
      return Math.floor(parsedExpiry / 1000);
    }
  }

  // Expiration already provided
  if (
    typeof expiresAt === "number" &&
    Number.isFinite(expiresAt) &&
    expiresAt > 0
  ) {

    // Convert milliseconds to seconds
    return expiresAt > 9999999999
      ? Math.floor(expiresAt / 1000)
      : expiresAt;

  }


  // Calculate expiration from duration
  if (
    typeof expiresIn === "number" &&
    Number.isFinite(expiresIn) &&
    expiresIn > 0
  ) {

    return getCurrentTime() + expiresIn;

  }


  throw new Error("Invalid token expiration");

}


export function isTokenExpired(
  expiresAt?: number
): boolean {

  const EXPIRY_BUFFER = 30;

  if (
    !expiresAt ||
    !Number.isFinite(expiresAt)
  ) {

    return true;

  }

  return getCurrentTime() >= expiresAt - EXPIRY_BUFFER;

}
