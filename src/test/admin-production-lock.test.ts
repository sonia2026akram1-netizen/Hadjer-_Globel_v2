import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  assertAdminPassword,
  claimInitialAdminPassword,
  getAdminAuthStatusSnapshot,
} from "@/lib/admin.server";

describe("Production admin password hardening", () => {
  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ADMIN_PANEL", "");
    vi.stubEnv("ADMIN_PANEL_PASSWORD", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("blocks setting admin password from the UI and keeps login locked when env vars are unset", () => {
    const status = getAdminAuthStatusSnapshot();
    expect(status.previewBypassEnabled).toBe(false);
    expect(status.envPasswordConfigured).toBe(false);
    expect(status.passwordClaimed).toBe(false);

    expect(() => claimInitialAdminPassword("strong-pass-123")).toThrow();
    expect(() => assertAdminPassword("strong-pass-123")).toThrow();
  });

  it("accepts login only against configured ADMIN_PANEL or ADMIN_PANEL_PASSWORD in production", () => {
    vi.stubEnv("ADMIN_PANEL", "prod-secret-pass-987");
    expect(getAdminAuthStatusSnapshot().envPasswordConfigured).toBe(true);
    expect(() => assertAdminPassword("wrong-pass")).toThrow();
    expect(() => assertAdminPassword("prod-secret-pass-987")).not.toThrow();

    vi.stubEnv("ADMIN_PANEL", "");
    vi.stubEnv("ADMIN_PANEL_PASSWORD", "fallback-env-pass-456");
    expect(() => assertAdminPassword("fallback-env-pass-456")).not.toThrow();
  });
});
