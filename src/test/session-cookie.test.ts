import { describe, expect, it } from "vitest";
import { commerceRepo } from "@/lib/commerce-repository.server";
import {
  createSignedSessionCookieValue,
  verifySignedSessionCookieValue,
} from "@/lib/session-cookie.server";

describe("Signed session cookie (hm_session)", () => {
  it("creates and verifies a valid mall_owner cookie payload", () => {
    const raw = createSignedSessionCookieValue({
      userId: "mall-owner-master",
      username: "admin",
      displayName: "مالك هاجر مول",
      role: "mall_owner",
      shopId: null,
    });
    const verified = verifySignedSessionCookieValue(raw);
    expect(verified).not.toBeNull();
    expect(verified?.u).toBe("mall-owner-master");
    expect(verified?.r).toBe("mall_owner");
    expect(verified?.s).toBeNull();
  });

  it("creates and verifies a valid shop_owner cookie payload", () => {
    const raw = createSignedSessionCookieValue({
      userId: "staff-123",
      username: "shop1",
      displayName: "مدير محل",
      role: "shop_owner",
      shopId: "dar-hadjer-dz",
    });
    const verified = verifySignedSessionCookieValue(raw);
    expect(verified?.u).toBe("staff-123");
    expect(verified?.r).toBe("shop_owner");
    expect(verified?.s).toBe("dar-hadjer-dz");
  });

  it("rejects tampered payload or signature", () => {
    const raw = createSignedSessionCookieValue({
      userId: "staff-123",
      username: "shop1",
      displayName: "مدير محل",
      role: "shop_owner",
      shopId: "dar-hadjer-dz",
    });
    const [payloadB64, sig] = raw.split(".");
    expect(verifySignedSessionCookieValue(`${payloadB64}x.${sig}`)).toBeNull();
    expect(verifySignedSessionCookieValue(`${payloadB64}.${sig}x`)).toBeNull();
    expect(verifySignedSessionCookieValue("not-a-valid-cookie")).toBeNull();
    expect(verifySignedSessionCookieValue("")).toBeNull();

    const forgedPayload = Buffer.from(
      JSON.stringify({
        u: "staff-123",
        n: "shop1",
        d: "Fake Admin",
        r: "mall_owner",
        s: null,
        exp: Date.now() + 60_000,
      }),
      "utf8",
    ).toString("base64url");
    expect(verifySignedSessionCookieValue(`${forgedPayload}.${sig}`)).toBeNull();
  });

  it("rejects expired cookies and inconsistent role/shopId pairings", () => {
    const expired = createSignedSessionCookieValue(
      {
        userId: "mall-owner-master",
        username: "admin",
        displayName: "مالك هاجر مول",
        role: "mall_owner",
        shopId: null,
      },
      -1000,
    );
    expect(verifySignedSessionCookieValue(expired)).toBeNull();

    const badOwner = createSignedSessionCookieValue({
      userId: "owner-bad",
      username: "admin",
      displayName: "مالك",
      role: "mall_owner",
      shopId: "dar-hadjer-dz",
    });
    expect(verifySignedSessionCookieValue(badOwner)).toBeNull();

    const badMerchant = createSignedSessionCookieValue({
      userId: "merchant-bad",
      username: "merchant",
      displayName: "تاجر",
      role: "shop_owner",
      shopId: null,
    });
    expect(verifySignedSessionCookieValue(badMerchant)).toBeNull();
  });

  it("rejects restoring an unknown or deactivated staff account", async () => {
    const fakePayload = verifySignedSessionCookieValue(
      createSignedSessionCookieValue({
        userId: "does-not-exist",
        username: "ghost",
        displayName: "Ghost",
        role: "shop_owner",
        shopId: "dar-hadjer-dz",
      }),
    );
    expect(fakePayload).not.toBeNull();
    const restored = await commerceRepo.restoreSessionFromPayload(fakePayload!);
    expect(restored).toBeNull();
  });

  it("restores an active shop owner session and rejects after shop deactivation", async () => {
    const shop = await commerceRepo.createShopWithManager({
      name: "Cookie Test Boutique",
      phone: "0550001122",
      city: "الجزائر",
      pavilion: "dz",
      commissionType: "percentage",
      commissionValue: 5,
      commissionCurrency: "DZD",
      managerDisplayName: "صاحب المتجر",
      managerUsername: `cookie_owner_${Date.now()}`,
      managerPassword: "StrongPassword123!",
    });
    const staffList = await commerceRepo.listStaff(shop.id);
    const owner = staffList.find((s) => s.role === "shop_owner");
    expect(owner).toBeDefined();

    const payload = verifySignedSessionCookieValue(
      createSignedSessionCookieValue({
        userId: owner!.id,
        username: owner!.username,
        displayName: owner!.displayName,
        role: owner!.role,
        shopId: shop.id,
      }),
    );
    expect(payload).not.toBeNull();

    const restoredActive = await commerceRepo.restoreSessionFromPayload(payload!);
    expect(restoredActive).not.toBeNull();
    expect(restoredActive?.username).toBe(owner!.username);
    expect(restoredActive?.shopId).toBe(shop.id);

    await commerceRepo.setShopActive(shop.id, false);
    const restoredInactive = await commerceRepo.restoreSessionFromPayload(payload!);
    expect(restoredInactive).toBeNull();
  });
});
