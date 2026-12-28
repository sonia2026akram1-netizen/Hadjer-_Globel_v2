import { c as string, i as boolean, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { d as SHIPPING_CURRENCIES, n as COUNTRY_CODES } from "./shipping-core-Dttym1_c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shipping-D7ixIIeq.js
var shippingRouteConfigSchema = object({
	id: string().min(4).max(12),
	origin: _enum(COUNTRY_CODES),
	destination: _enum(COUNTRY_CODES),
	carrier: string().trim().min(2).max(80),
	basePriceDzd: number().min(0).max(5e5),
	pricePerKgDzd: number().min(0).max(1e5),
	currency: _enum(SHIPPING_CURRENCIES).default("DZD"),
	duration: string().trim().min(2).max(80),
	enabled: boolean(),
	customsIncluded: boolean().default(false),
	travelerDeliveryEnabled: boolean().default(false)
});
var manualPricesSchema = object({
	DZD: number().positive().max(5e7).optional(),
	TRY: number().positive().max(5e6).optional(),
	USD: number().positive().max(5e5).optional(),
	EUR: number().positive().max(5e5).optional(),
	TND: number().positive().max(5e5).optional()
}).optional();
var productShippingMetaSchema = object({
	code: string().trim().toUpperCase().min(2).max(20),
	originCountry: _enum(COUNTRY_CODES),
	allowedDestinations: array(_enum(COUNTRY_CODES)).min(1).max(10),
	weightKg: number().min(.05).max(50),
	manualPrices: manualPricesSchema
});
//#endregion
export { shippingRouteConfigSchema as n, productShippingMetaSchema as t };
