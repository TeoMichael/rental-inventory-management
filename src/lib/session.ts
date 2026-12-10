// A restored Firebase session is trusted until its token is next refreshed.
// The SDK signs out by itself only for disabled or expired users; a refresh
// token the server rejects outright (for example after an account reset or a
// project change) leaves Firestore retrying forever while the app waits.
const INVALID_SESSION_CODES = new Set([
  "auth/invalid-refresh-token",
  "auth/invalid-user-token",
  "auth/user-token-expired",
  "auth/user-disabled",
  "auth/user-not-found",
]);

export function isInvalidSessionError(error: unknown) {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? (error as { code: unknown }).code
      : undefined;
  return typeof code === "string" && INVALID_SESSION_CODES.has(code);
}

/**
 * Confirms that a restored session can still obtain a token. Returns true
 * when the session was rejected and signed out. Network failures are not
 * proof the session is invalid, so they keep the session for offline use.
 */
export async function endInvalidSession(
  user: { getIdToken: () => Promise<string> },
  signOut: () => Promise<void>,
) {
  try {
    await user.getIdToken();
    return false;
  } catch (error) {
    if (!isInvalidSessionError(error)) return false;
    await signOut();
    return true;
  }
}
