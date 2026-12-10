import { describe, expect, it, vi } from "vitest";
import { endInvalidSession, isInvalidSessionError } from "../src/lib/session";

const authError = (code: string) => Object.assign(new Error(code), { code });

describe("restored session check", () => {
  it.each([
    "auth/invalid-refresh-token",
    "auth/invalid-user-token",
    "auth/user-token-expired",
    "auth/user-disabled",
    "auth/user-not-found",
  ])("treats %s as an invalid session", (code) => {
    expect(isInvalidSessionError(authError(code))).toBe(true);
  });

  it.each([
    authError("auth/network-request-failed"),
    authError("auth/internal-error"),
    authError("permission-denied"),
    new Error("offline"),
    "auth/invalid-refresh-token",
    null,
    undefined,
  ])("keeps the session for %s", (error) => {
    expect(isInvalidSessionError(error)).toBe(false);
  });

  it("keeps a session that can still obtain a token", async () => {
    const signOut = vi.fn(async () => {});
    const user = { getIdToken: vi.fn(async () => "token") };
    await expect(endInvalidSession(user, signOut)).resolves.toBe(false);
    expect(signOut).not.toHaveBeenCalled();
  });

  it("signs out a session whose refresh token is rejected", async () => {
    const signOut = vi.fn(async () => {});
    const user = {
      getIdToken: vi.fn(async () => {
        throw authError("auth/invalid-refresh-token");
      }),
    };
    await expect(endInvalidSession(user, signOut)).resolves.toBe(true);
    expect(signOut).toHaveBeenCalledOnce();
  });

  it("keeps the session offline instead of signing out", async () => {
    const signOut = vi.fn(async () => {});
    const user = {
      getIdToken: vi.fn(async () => {
        throw authError("auth/network-request-failed");
      }),
    };
    await expect(endInvalidSession(user, signOut)).resolves.toBe(false);
    expect(signOut).not.toHaveBeenCalled();
  });

  it("reports a failed sign-out to the caller", async () => {
    const user = {
      getIdToken: vi.fn(async () => {
        throw authError("auth/user-disabled");
      }),
    };
    const signOut = vi.fn(async () => {
      throw new Error("sign-out failed");
    });
    await expect(endInvalidSession(user, signOut)).rejects.toThrow(
      "sign-out failed",
    );
  });
});
