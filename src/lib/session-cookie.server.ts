import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { getCookie, setResponseHeader } from "@tanstack/react-start/server";
import type { PublicSessionInfo, StaffRole } from "./commerce-shared";

export const SESSION_COOKIE_NAME = "hm_session";
export const SESSION_COOKIE_MAX_AGE_SECONDS = 12 * 60 * 60;

const fallbackSigningKey = randomBytes(32).toString("hex");

function getSigningSecret(): string {
  return (
    process.env["SESSION_SECRET"]?.trim() ||
    process.env["ADMIN_PANEL_PASSWORD"]?.trim() ||
    process.env["ADMIN_PANEL"]?.trim() ||
    fallbackSigningKey
  );
}

export type SignedSessionPayload = {
  u: string; // userId
  n: string; // username
  d: string; // displayName
  r: StaffRole; // role
  s: string | null; // shopId
  exp: number; // unix ms expiry
};

function signPayloadB64(payloadB64: string): string {
  return createHmac("sha256", getSigningSecret()).update(payloadB64).digest("base64url");
}

export function createSignedSessionCookieValue(
  session: {
    userId: string;
    username: string;
    displayName: string;
    role: StaffRole;
    shopId: string | null;
  },
  ttlMs = SESSION_COOKIE_MAX_AGE_SECONDS * 1000,
): string {
  const payload: SignedSessionPayload = {
    u: session.userId,
    n: session.username,
    d: session.displayName,
    r: session.role,
    s: session.shopId,
    exp: Date.now() + ttlMs,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayloadB64(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySignedSessionCookieValue(
  raw: string | undefined,
): SignedSessionPayload | null {
  if (!raw || typeof raw !== "string") return null;
  const dot = raw.indexOf(".");
  if (dot <= 0 || dot === raw.length - 1) return null;
  const payloadB64 = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  if (!payloadB64 || !sig || sig.includes(".")) return null;

  const expectedSig = signPayloadB64(payloadB64);
  const actualBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8"),
    ) as Partial<SignedSessionPayload>;
    if (
      typeof parsed.u !== "string" ||
      typeof parsed.n !== "string" ||
      typeof parsed.d !== "string" ||
      typeof parsed.r !== "string" ||
      (parsed.s !== null && typeof parsed.s !== "string") ||
      typeof parsed.exp !== "number" ||
      !Number.isFinite(parsed.exp) ||
      Date.now() > parsed.exp
    ) {
      return null;
    }
    const validRoles: readonly StaffRole[] = [
      "mall_owner",
      "shop_owner",
      "shop_manager",
      "order_agent",
      "accountant",
    ];
    if (!validRoles.includes(parsed.r as StaffRole)) return null;
    if (parsed.r === "mall_owner" && parsed.s !== null) return null;
    if (parsed.r !== "mall_owner" && !parsed.s) return null;
    return parsed as SignedSessionPayload;
  } catch {
    return null;
  }
}

export function emitSessionCookie(
  session: Pick<PublicSessionInfo, "username" | "displayName" | "role" | "shopId"> & {
    userId: string;
  },
): void {
  try {
    const value = createSignedSessionCookieValue(session);
    setResponseHeader(
      "Set-Cookie",
      `${SESSION_COOKIE_NAME}=${value}; HttpOnly; Path=/; Max-Age=${SESSION_COOKIE_MAX_AGE_SECONDS}; SameSite=None; Secure; Partitioned`,
    );
  } catch {
    // Safe no-op outside HTTP request context (e.g., direct unit test calls)
  }
}

export function clearSessionCookie(): void {
  try {
    setResponseHeader(
      "Set-Cookie",
      `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure; Partitioned`,
    );
  } catch {
    // Safe no-op outside HTTP request context
  }
}

export function readVerifiedSessionCookie(): SignedSessionPayload | null {
  try {
    const raw = getCookie(SESSION_COOKIE_NAME);
    return verifySignedSessionCookieValue(raw);
  } catch {
    return null;
  }
}
