import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  abandonedCartInputSchema,
  checkDuplicateOrder24h,
  isPhoneBlocked,
  saveAbandonedCartRecord,
} from "./operations-store.server";
import { validatePhoneForCountry } from "./phone";
import { findPublicTrackingByCode } from "./shipping-store.server";

export { getPublicShippingConfig } from "./public-store.functions";

export const trackShipment = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ code: z.string().trim().min(3).max(60) }).parse(data))
  .handler(async ({ data }) => {
    const result = findPublicTrackingByCode(data.code);
    if (!result) {
      throw new Error("لم يتم العثور على شحنة بهذا الرقم. تحقق من رقم الطلب أو رقم التتبع.");
    }
    return result;
  });

export const checkOrderPhoneStatus = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        phone: z.string().trim().min(4).max(24),
        country: z.string().trim().min(2).max(10).default("DZ"),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const validation = validatePhoneForCountry(data.phone, data.country);
    if (!validation.valid) {
      return { valid: false, message: validation.message, blocked: false, duplicate24h: false };
    }
    const blocked = isPhoneBlocked(data.phone, data.country);
    const dup = blocked
      ? { duplicate24h: false }
      : checkDuplicateOrder24h(data.phone, data.country);
    return {
      valid: true,
      normalized: validation.normalized,
      blocked,
      duplicate24h: dup.duplicate24h,
      previousOrderNumber: dup.previousOrderNumber,
    };
  });

export const saveAbandonedCart = createServerFn({ method: "POST" })
  .inputValidator((data) => abandonedCartInputSchema.parse(data))
  .handler(async ({ data }) => {
    const validation = validatePhoneForCountry(data.phone, data.country);
    if (!validation.valid) {
      throw new Error(validation.message);
    }
    if (isPhoneBlocked(data.phone, data.country)) {
      return { saved: false as const };
    }
    saveAbandonedCartRecord(data);
    return { saved: true as const };
  });
