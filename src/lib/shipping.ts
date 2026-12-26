import { z } from "zod";
import { COUNTRY_CODES, SHIPPING_CURRENCIES } from "./shipping-core";

export * from "./shipping-core";

export const shippingRouteConfigSchema = z.object({
  id: z.string().min(4).max(12),
  origin: z.enum(COUNTRY_CODES),
  destination: z.enum(COUNTRY_CODES),
  carrier: z.string().trim().min(2).max(80),
  basePriceDzd: z.number().min(0).max(500_000),
  pricePerKgDzd: z.number().min(0).max(100_000),
  currency: z.enum(SHIPPING_CURRENCIES).default("DZD"),
  duration: z.string().trim().min(2).max(80),
  enabled: z.boolean(),
  customsIncluded: z.boolean().default(false),
  travelerDeliveryEnabled: z.boolean().default(false),
});

export const manualPricesSchema = z
  .object({
    DZD: z.number().positive().max(50_000_000).optional(),
    TRY: z.number().positive().max(5_000_000).optional(),
    USD: z.number().positive().max(500_000).optional(),
    EUR: z.number().positive().max(500_000).optional(),
    TND: z.number().positive().max(500_000).optional(),
  })
  .optional();

export const productShippingMetaSchema = z.object({
  code: z.string().trim().toUpperCase().min(2).max(20),
  originCountry: z.enum(COUNTRY_CODES),
  allowedDestinations: z.array(z.enum(COUNTRY_CODES)).min(1).max(10),
  weightKg: z.number().min(0.05).max(50),
  manualPrices: manualPricesSchema,
});
