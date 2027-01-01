import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { commerceRepo } from "./commerce-repository.server";
import {
  getMerchantLegalConsentStatusByAccount,
  recordLegalConsent,
} from "./legal-consents.server";
import { PRIVACY_VERSION, TERMS_VERSION } from "./legal-texts";

const tokenSchema = z.object({
  token: z.string().trim().min(1).max(256),
});

export const getMerchantLegalConsentStatus = createServerFn({ method: "POST" })
  .inputValidator((data) => tokenSchema.parse(data))
  .handler(async ({ data }) => {
    const session = await commerceRepo.verifySession(data.token);
    if (!session) {
      throw new Error("انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجدداً");
    }
    if (session.role === "mall_owner") {
      return {
        tableAvailable: true,
        acceptedCurrentVersion: true,
        latestConsent: null,
        currentTermsVersion: TERMS_VERSION,
        currentPrivacyVersion: PRIVACY_VERSION,
      };
    }
    return getMerchantLegalConsentStatusByAccount(session.userId);
  });

export const acceptMerchantLegalTerms = createServerFn({ method: "POST" })
  .inputValidator((data) => tokenSchema.parse(data))
  .handler(async ({ data }) => {
    const session = await commerceRepo.verifySession(data.token);
    if (!session) {
      throw new Error("انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجدداً");
    }
    if (session.role === "mall_owner") {
      return {
        ok: true,
        tableAvailable: true,
        record: null,
      };
    }
    return recordLegalConsent({
      accountId: session.userId,
      username: session.username,
      shopId: session.shopId,
      termsVersion: TERMS_VERSION,
      privacyVersion: PRIVACY_VERSION,
    });
  });
