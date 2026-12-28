import type { PublicSessionInfo } from "./commerce-shared";

// Strictly in-memory handoff (never persisted to localStorage or sessionStorage)
// so signing in as mall_owner on /merchant transitions cleanly to /admin.
let pendingOwnerSession: PublicSessionInfo | null = null;

export function setPendingMallOwnerSession(session: PublicSessionInfo): void {
  pendingOwnerSession = session.role === "mall_owner" && session.shopId === null ? session : null;
}

export function consumePendingMallOwnerSession(): PublicSessionInfo | null {
  const session = pendingOwnerSession;
  pendingOwnerSession = null;
  return session;
}
