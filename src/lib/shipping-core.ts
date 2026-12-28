import { ALGERIAN_DELIVERY_OPTIONS, type AlgerianDeliveryType, type MallPavilionKey } from "./mall";
import { localizeCountryName, type AppLocale } from "./translations";

export const INTERNATIONAL_SHIPPING_PAVILIONS: readonly MallPavilionKey[] = ["fr", "tr", "tn"];

export const DESTINATION_COUNTRIES = [
  { code: "DZ", name: "الجزائر", flag: "🇩🇿" },
  { code: "TN", name: "تونس", flag: "🇹🇳" },
  { code: "TR", name: "تركيا", flag: "🇹🇷" },
  { code: "FR", name: "فرنسا", flag: "🇫🇷" },
  { code: "CN", name: "الصين", flag: "🇨🇳" },
  { code: "MA", name: "المغرب", flag: "🇲🇦" },
  { code: "LY", name: "ليبيا", flag: "🇱🇾" },
  { code: "SA", name: "السعودية", flag: "🇸🇦" },
  { code: "AE", name: "الإمارات", flag: "🇦🇪" },
  { code: "DE", name: "ألمانيا", flag: "🇩🇪" },
  { code: "ES", name: "إسبانيا", flag: "🇪🇸" },
] as const;

export type CountryCode = (typeof DESTINATION_COUNTRIES)[number]["code"];

export const COUNTRY_CODES = DESTINATION_COUNTRIES.map((c) => c.code) as [
  CountryCode,
  ...CountryCode[],
];

export const SHIPPING_CURRENCIES = ["DZD", "EUR", "TRY", "USD", "TND"] as const;
export type ShippingCurrency = (typeof SHIPPING_CURRENCIES)[number];

export const SHIPMENT_STATUSES = [
  "new",
  "pending_confirmation",
  "confirmed",
  "preparing",
  "awaiting_traveler",
  "shipped",
  "in_transit",
  "delivered",
  "returned",
  "cancelled",
] as const;
export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number];

export const CORE_ORDER_STATUSES = [
  "new",
  "confirmed",
  "shipped",
  "delivered",
  "returned",
] as const;

export const SHIPMENT_STATUS_LABELS: Record<ShipmentStatus, string> = {
  new: "جديد",
  pending_confirmation: "بانتظار تأكيد المدير وطريقة الدفع",
  confirmed: "مؤكد",
  preparing: "قيد التجهيز",
  awaiting_traveler: "بانتظار مسافر/سائق",
  shipped: "مشحون",
  in_transit: "في الطريق",
  delivered: "مسلّم",
  returned: "مرتجع (تم استرجاع المخزون)",
  cancelled: "ملغى (تم استرجاع المخزون)",
};

export type ShippingRoute = {
  enabled: boolean;
  priceDzd: number;
  duration: string;
};

export type ShippingRouteConfig = {
  id: string;
  origin: CountryCode;
  destination: CountryCode;
  carrier: string;
  basePriceDzd: number;
  pricePerKgDzd: number;
  currency: ShippingCurrency;
  duration: string;
  enabled: boolean;
  customsIncluded: boolean;
  travelerDeliveryEnabled: boolean;
};

export type ManualCurrencyPrices = {
  DZD?: number | undefined;
  TRY?: number | undefined;
  USD?: number | undefined;
  EUR?: number | undefined;
  TND?: number | undefined;
};

export type ProductShippingMeta = {
  code: string;
  originCountry: CountryCode;
  allowedDestinations: CountryCode[];
  weightKg: number;
  manualPrices?: ManualCurrencyPrices | undefined;
};

const DISABLED_ROUTE: ShippingRoute = {
  enabled: false,
  priceDzd: 0,
  duration: "",
};

// Configured default shipping routes table (admin can edit live in /admin).
// travelerDeliveryEnabled is TRUE inside Algeria (DZ -> DZ) ONLY by default.
export const DEFAULT_ROUTE_TABLE: ShippingRouteConfig[] = [
  {
    id: "DZ->DZ",
    origin: "DZ",
    destination: "DZ",
    carrier: "Yalidine / ZR Express",
    basePriceDzd: 800,
    pricePerKgDzd: 0,
    currency: "DZD",
    duration: "1 – 3 أيام عمل",
    enabled: true,
    customsIncluded: true,
    travelerDeliveryEnabled: true,
  },
  {
    id: "DZ->FR",
    origin: "DZ",
    destination: "FR",
    carrier: "DHL Express",
    basePriceDzd: 3600,
    pricePerKgDzd: 650,
    currency: "EUR",
    duration: "7 – 10 أيام عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
  {
    id: "DZ->TR",
    origin: "DZ",
    destination: "TR",
    carrier: "Aramex International",
    basePriceDzd: 3200,
    pricePerKgDzd: 550,
    currency: "TRY",
    duration: "6 – 9 أيام عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
  {
    id: "DZ->TN",
    origin: "DZ",
    destination: "TN",
    carrier: "شحن بري سريع",
    basePriceDzd: 1800,
    pricePerKgDzd: 300,
    currency: "TND",
    duration: "3 – 5 أيام عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
  {
    id: "FR->FR",
    origin: "FR",
    destination: "FR",
    carrier: "Colissimo / Mondial Relay",
    basePriceDzd: 1800,
    pricePerKgDzd: 0,
    currency: "EUR",
    duration: "2 – 4 أيام عمل",
    enabled: true,
    customsIncluded: true,
    travelerDeliveryEnabled: false,
  },
  {
    id: "FR->DZ",
    origin: "FR",
    destination: "DZ",
    carrier: "DHL / شحن جوي معتمد",
    basePriceDzd: 3500,
    pricePerKgDzd: 600,
    currency: "DZD",
    duration: "7 – 10 أيام عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
  {
    id: "TR->TR",
    origin: "TR",
    destination: "TR",
    carrier: "Yurtiçi / Aras Kargo",
    basePriceDzd: 1500,
    pricePerKgDzd: 0,
    currency: "TRY",
    duration: "2 – 3 أيام عمل",
    enabled: true,
    customsIncluded: true,
    travelerDeliveryEnabled: false,
  },
  {
    id: "TR->DZ",
    origin: "TR",
    destination: "DZ",
    carrier: "Aramex / شحن جوي إسطنبول",
    basePriceDzd: 2900,
    pricePerKgDzd: 500,
    currency: "DZD",
    duration: "6 – 9 أيام عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
  {
    id: "TN->TN",
    origin: "TN",
    destination: "TN",
    carrier: "Rapid-Poste / Aramex TN",
    basePriceDzd: 1200,
    pricePerKgDzd: 0,
    currency: "TND",
    duration: "1 – 3 أيام عمل",
    enabled: true,
    customsIncluded: true,
    travelerDeliveryEnabled: false,
  },
  {
    id: "TN->DZ",
    origin: "TN",
    destination: "DZ",
    carrier: "شحن بري تونس – الجزائر",
    basePriceDzd: 1700,
    pricePerKgDzd: 280,
    currency: "DZD",
    duration: "3 – 5 أيام عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
  {
    id: "CN->DZ",
    origin: "CN",
    destination: "DZ",
    carrier: "شحن جوي غوانغتشو – الجزائر",
    basePriceDzd: 4300,
    pricePerKgDzd: 700,
    currency: "DZD",
    duration: "12 – 18 يوم عمل",
    enabled: true,
    customsIncluded: false,
    travelerDeliveryEnabled: false,
  },
];

// Legacy route matrix kept in sync for backwards compatibility with existing callers & tests.
export const SHIPPING_ROUTES: Record<
  MallPavilionKey,
  Partial<Record<CountryCode, ShippingRoute>>
> = {
  fr: {
    DZ: { enabled: true, priceDzd: 4500, duration: "7 – 10 أيام عمل" },
    FR: { enabled: true, priceDzd: 1800, duration: "2 – 4 أيام عمل" },
    TN: { enabled: true, priceDzd: 4200, duration: "6 – 9 أيام عمل" },
    DE: { enabled: true, priceDzd: 2400, duration: "3 – 5 أيام عمل" },
    ES: { enabled: true, priceDzd: 2400, duration: "3 – 5 أيام عمل" },
    MA: DISABLED_ROUTE,
    LY: DISABLED_ROUTE,
    SA: DISABLED_ROUTE,
    AE: DISABLED_ROUTE,
    TR: DISABLED_ROUTE,
  },
  tr: {
    DZ: { enabled: true, priceDzd: 3800, duration: "6 – 9 أيام عمل" },
    TR: { enabled: true, priceDzd: 1500, duration: "2 – 3 أيام عمل" },
    TN: { enabled: true, priceDzd: 3500, duration: "5 – 8 أيام عمل" },
    SA: { enabled: true, priceDzd: 4000, duration: "5 – 7 أيام عمل" },
    AE: { enabled: true, priceDzd: 4200, duration: "5 – 7 أيام عمل" },
    FR: DISABLED_ROUTE,
    MA: DISABLED_ROUTE,
    LY: DISABLED_ROUTE,
    DE: DISABLED_ROUTE,
    ES: DISABLED_ROUTE,
  },
  tn: {
    DZ: { enabled: true, priceDzd: 2200, duration: "3 – 5 أيام عمل" },
    TN: { enabled: true, priceDzd: 1200, duration: "1 – 3 أيام عمل" },
    FR: { enabled: true, priceDzd: 3900, duration: "6 – 8 أيام عمل" },
    MA: DISABLED_ROUTE,
    LY: DISABLED_ROUTE,
    TR: DISABLED_ROUTE,
    SA: DISABLED_ROUTE,
    AE: DISABLED_ROUTE,
    DE: DISABLED_ROUTE,
    ES: DISABLED_ROUTE,
  },
  dz: {
    DZ: { enabled: true, priceDzd: 800, duration: "1 – 3 أيام عمل" },
    FR: { enabled: true, priceDzd: 4800, duration: "7 – 10 أيام عمل" },
    TR: { enabled: true, priceDzd: 4200, duration: "6 – 9 أيام عمل" },
    TN: { enabled: true, priceDzd: 2400, duration: "3 – 5 أيام عمل" },
  },
  cn: {
    DZ: { enabled: true, priceDzd: 5500, duration: "12 – 18 يوم عمل" },
  },
};

export const PAVILION_DELIVERY_COUNTRIES: Record<MallPavilionKey, readonly CountryCode[]> = {
  dz: ["DZ", "FR", "TR", "TN"],
  fr: ["FR", "DZ"],
  tr: ["TR", "DZ"],
  tn: ["TN", "DZ"],
  cn: ["DZ"],
};

export const CUSTOMS_NOTICE_TEXT =
  "الرسوم الجمركية غير مشمولة في السعر وقد تُضاف عند الاستلام حسب قوانين بلد التوصيل.";

export const CUSTOMS_INCLUDED_TEXT = "الرسوم الجمركية مشمولة في هذا المسار حسب إعدادات الإدارة.";

export const INTERNATIONAL_PAYMENT_NOTICE =
  "في الشحن الدولي لا يتوفر الدفع عند الاستلام — اختر طريقة الدفع الدولية بالأسفل وسيتم تأكيد الطلب من المدير.";

export const INTL_LIGHT_PARCEL_THRESHOLD_KG = 3;

export type IntlShippingMethod = "qoffa_traveler" | "intl_cargo";
export type IntlPaymentMethod = "intl_card" | "mall_escrow";

export const INTL_TRAVELER_OPTION = {
  id: "qoffa_traveler" as const,
  label: "التوصيل السريع عبر مسافر موثوق (شبكة قفة كولي الدولية)",
  shortLabel: "مسافر موثوق (قفة كولي)",
  description: "للـطرود الخفيفة والصغيرة (أقل من 3 كغ) بتكلفة اقتصادية ومدة وصول سريعة.",
  duration: "3 – 5 أيام عمل",
  basePriceDzd: { fr: 1600, tr: 1400 } as Record<"fr" | "tr", number>,
  pricePerKgDzd: { fr: 450, tr: 400 } as Record<"fr" | "tr", number>,
};

export const INTL_CARGO_OPTION = {
  id: "intl_cargo" as const,
  label: "الشحن الدولي عبر شركات الشحن العالمية (DHL / Aramex / شحن جوي وبحري)",
  shortLabel: "DHL / Aramex / جوي وبحري",
  description: "للـطرود الكبيرة أو طلبات الجملة (3 كغ فأكثر) مع تتبع دولي كامل.",
  duration: "7 – 12 يوم عمل",
};

export const INTL_PAYMENT_OPTIONS: Record<
  IntlPaymentMethod,
  { id: IntlPaymentMethod; label: string; shortLabel: string; description: string }
> = {
  intl_card: {
    id: "intl_card",
    label: "البطاقة البنكية الدولية (Visa / Mastercard)",
    shortLabel: "Visa / Mastercard",
    description: "دفع إلكتروني دولي مؤكد عبر إدارة المول قبل الشحن.",
  },
  mall_escrow: {
    id: "mall_escrow",
    label: "الدفع الآمن بضمان المول (بريدي موب / البطاقة الذهبية)",
    shortLabel: "ضمان المول (بريدي موب / الذهبية)",
    description: "يحفظ هاجر مول حقوق الزبون والتاجر بالكامل حتى استلام الطرد.",
  },
};

export function getCustomsNoticeText(included: boolean, locale: AppLocale = "ar"): string {
  if (included) {
    switch (locale) {
      case "fr":
        return "Les frais de douane sont inclus sur cet itinéraire selon la configuration du mall.";
      case "en":
        return "Customs duties are included on this route per mall settings.";
      case "tr":
        return "Gümrük vergileri bu hatta alışveriş merkezi ayarlarına göre dahildir.";
      case "zh":
        return "根据商城设置，此配送线路已包含关税。";
      default:
        return CUSTOMS_INCLUDED_TEXT;
    }
  }
  switch (locale) {
    case "fr":
      return "Les frais de douane ne sont pas inclus dans le prix et peuvent s'appliquer à la livraison selon les lois du pays.";
    case "en":
      return "Customs duties are not included and may apply upon delivery depending on destination country laws.";
    case "tr":
      return "Gümrük vergileri fiyata dahil değildir ve teslimat ülkesinin mevzuatına göre teslimatta tahsil edilebilir.";
    case "zh":
      return "价格不含关税，送达时可能会根据收货国法规收取相关清关费用。";
    default:
      return CUSTOMS_NOTICE_TEXT;
  }
}

export function getInternationalPaymentNotice(locale: AppLocale = "ar"): string {
  switch (locale) {
    case "fr":
      return "Pour la livraison internationale, le paiement à la livraison n'est pas disponible — choisissez un mode ci-dessous ; la direction confirmera votre commande.";
    case "en":
      return "Cash on delivery is not available for international shipping — choose a payment method below and our team will confirm your order.";
    case "tr":
      return "Uluslararası kargoda kapıda ödeme yoktur — aşağıdan bir uluslararası ödeme yöntemi seçin, siparişiniz yönetim tarafından onaylanacaktır.";
    case "zh":
      return "跨境配送不支持货到付款——请在下方选择国际支付方式，管理团队将为您确认订单。";
    default:
      return INTERNATIONAL_PAYMENT_NOTICE;
  }
}

export function getLocalizedIntlPaymentOptions(
  locale: AppLocale = "ar",
): Record<
  IntlPaymentMethod,
  { id: IntlPaymentMethod; label: string; shortLabel: string; description: string }
> {
  if (locale === "ar") return INTL_PAYMENT_OPTIONS;
  const map: Record<Exclude<AppLocale, "ar">, typeof INTL_PAYMENT_OPTIONS> = {
    fr: {
      intl_card: {
        id: "intl_card",
        label: "Carte bancaire internationale (Visa / Mastercard)",
        shortLabel: "Visa / Mastercard",
        description: "Paiement international vérifié par l'administration avant expédition.",
      },
      mall_escrow: {
        id: "mall_escrow",
        label: "Paiement sécurisé garantie du mall (BaridiMob / Edahabia)",
        shortLabel: "Garantie Mall (BaridiMob / Edahabia)",
        description: "Hadjer Mall protège le client et le commerçant jusqu'à la livraison.",
      },
    },
    en: {
      intl_card: {
        id: "intl_card",
        label: "International Bank Card (Visa / Mastercard)",
        shortLabel: "Visa / Mastercard",
        description: "Verified international online payment confirmed prior to dispatch.",
      },
      mall_escrow: {
        id: "mall_escrow",
        label: "Mall Escrow Safe Payment (BaridiMob / Edahabia)",
        shortLabel: "Mall Escrow (BaridiMob / Edahabia)",
        description: "Hadjer Mall protects both buyer and merchant until parcel delivery.",
      },
    },
    tr: {
      intl_card: {
        id: "intl_card",
        label: "Uluslararası Banka Kartı (Visa / Mastercard)",
        shortLabel: "Visa / Mastercard",
        description: "Gönderim öncesi AVM yönetimi tarafından doğrulanan güvenli online ödeme.",
      },
      mall_escrow: {
        id: "mall_escrow",
        label: "AVM Güvenceli Ödeme (BaridiMob / Edahabia)",
        shortLabel: "AVM Güvencesi (BaridiMob / Edahabia)",
        description: "Hadjer Mall paket teslim edilene kadar alıcı ve satıcı haklarını korur.",
      },
    },
    zh: {
      intl_card: {
        id: "intl_card",
        label: "国际银行卡 (Visa / Mastercard)",
        shortLabel: "Visa / Mastercard",
        description: "发货前由商城管理团队核验确认的国际在线支付。",
      },
      mall_escrow: {
        id: "mall_escrow",
        label: "商城担保安全支付 (BaridiMob / Edahabia)",
        shortLabel: "商城担保 (BaridiMob / Edahabia)",
        description: "Hadjer Mall 全程保障买家与商家权益，直至包裹送达。",
      },
    },
  };
  return map[locale];
}

export type SmartIntlShippingRecommendation = {
  tier: IntlShippingMethod;
  carrierLabel: string;
  shortLabel: string;
  description: string;
  estimatedDuration: string;
  shippingCostDzd: number;
  weightKg: number;
  isLightParcel: boolean;
};

/**
 * Automatically selects between Qoffa Colis trusted traveler (< 3 kg) and
 * international cargo (DHL / Aramex / air & sea, >= 3 kg) for orders from
 * Turkey or France into Algeria.
 */
export function getSmartIntlShippingOption(
  pavilions: readonly MallPavilionKey[],
  destinationCountry: string,
  totalWeightKg: number,
  options?: {
    weightByPavilion?: Partial<Record<MallPavilionKey, number>>;
    routes?: readonly ShippingRouteConfig[];
  },
): SmartIntlShippingRecommendation | null {
  if (destinationCountry.toUpperCase() !== "DZ") return null;
  const intlOrigins = [...new Set(pavilions)].filter(
    (p): p is "fr" | "tr" => p === "fr" || p === "tr",
  );
  if (intlOrigins.length === 0) return null;

  const weightKg = Number(
    intlOrigins
      .reduce(
        (sum, origin) =>
          sum +
          (options?.weightByPavilion?.[origin] ??
            (intlOrigins.length === 1 ? totalWeightKg : totalWeightKg / intlOrigins.length)),
        0,
      )
      .toFixed(2),
  );
  const safeWeight = Math.max(0, weightKg);
  const isLightParcel = safeWeight < INTL_LIGHT_PARCEL_THRESHOLD_KG;

  if (isLightParcel) {
    const cost = Math.round(
      intlOrigins.reduce((sum, origin) => {
        const originWeight =
          options?.weightByPavilion?.[origin] ??
          (intlOrigins.length === 1 ? safeWeight : safeWeight / intlOrigins.length);
        return (
          sum +
          INTL_TRAVELER_OPTION.basePriceDzd[origin] +
          Math.max(0, originWeight) * INTL_TRAVELER_OPTION.pricePerKgDzd[origin]
        );
      }, 0),
    );
    return {
      tier: "qoffa_traveler",
      carrierLabel: INTL_TRAVELER_OPTION.label,
      shortLabel: INTL_TRAVELER_OPTION.shortLabel,
      description: INTL_TRAVELER_OPTION.description,
      estimatedDuration: INTL_TRAVELER_OPTION.duration,
      shippingCostDzd: cost,
      weightKg: safeWeight,
      isLightParcel: true,
    };
  }

  const routeTable = options?.routes ?? DEFAULT_ROUTE_TABLE;
  const cargoCost = Math.round(
    intlOrigins.reduce((sum, origin) => {
      const originWeight =
        options?.weightByPavilion?.[origin] ??
        (intlOrigins.length === 1 ? safeWeight : safeWeight / intlOrigins.length);
      const route = getRouteConfig(origin, "DZ", routeTable);
      if (route) {
        return sum + calculateWeightBasedShippingCost(route, originWeight, "standard");
      }
      return sum + 3500 + Math.max(0, originWeight) * 600;
    }, 0),
  );

  return {
    tier: "intl_cargo",
    carrierLabel: INTL_CARGO_OPTION.label,
    shortLabel: INTL_CARGO_OPTION.shortLabel,
    description: INTL_CARGO_OPTION.description,
    estimatedDuration: INTL_CARGO_OPTION.duration,
    shippingCostDzd: cargoCost,
    weightKg: safeWeight,
    isLightParcel: false,
  };
}

export function isInternationalPavilion(pavilion: MallPavilionKey): boolean {
  return INTERNATIONAL_SHIPPING_PAVILIONS.includes(pavilion);
}

export function getCountryInfo(code: string) {
  return (
    DESTINATION_COUNTRIES.find((country) => country.code === code.toUpperCase()) ?? {
      code: "DZ" as CountryCode,
      name: "الجزائر",
      flag: "🇩🇿",
    }
  );
}

export const CURRENCY_LABELS: Record<ShippingCurrency, string> = {
  DZD: "دج",
  EUR: "€",
  TRY: "₺",
  USD: "$",
  TND: "د.ت",
};

export function formatShippingAmount(value: number, currency: ShippingCurrency = "DZD"): string {
  const formatted = new Intl.NumberFormat("ar-DZ").format(Math.round(value));
  return `${formatted} ${CURRENCY_LABELS[currency]}`;
}

export function getDefaultProductWeightKg(category?: string, subcategory?: string): number {
  if (category === "kitchenware") return 1.2;
  if (category === "home_decor") return 1.5;
  if (category === "cosmetics") return 0.25;
  if (subcategory === "kids") return 0.3;
  if (subcategory === "pajamas") return 0.35;
  if (subcategory === "aprons") return 0.45;
  return 0.4;
}

export function getDefaultProductShippingMeta(
  code: string,
  originPavilion: MallPavilionKey,
  category?: string,
  subcategory?: string,
): ProductShippingMeta {
  const originCountry = originPavilion.toUpperCase() as CountryCode;
  return {
    code: code.toUpperCase(),
    originCountry,
    allowedDestinations: [...PAVILION_DELIVERY_COUNTRIES[originPavilion]],
    weightKg: getDefaultProductWeightKg(category, subcategory),
  };
}

export function getRouteConfig(
  originCountry: string,
  destinationCountry: string,
  routes: readonly ShippingRouteConfig[] = DEFAULT_ROUTE_TABLE,
): ShippingRouteConfig | undefined {
  const o = originCountry.toUpperCase();
  const d = destinationCountry.toUpperCase();
  return routes.find((r) => r.origin === o && r.destination === d);
}

export function calculateWeightBasedShippingCost(
  route: ShippingRouteConfig,
  weightKg: number,
  dzDeliveryType: AlgerianDeliveryType = "standard",
): number {
  if (
    route.origin === "DZ" &&
    route.destination === "DZ" &&
    dzDeliveryType === "shared" &&
    route.travelerDeliveryEnabled
  ) {
    return ALGERIAN_DELIVERY_OPTIONS.shared.priceDzd;
  }
  const safeWeight = Math.max(0, weightKg);
  return Math.round(route.basePriceDzd + safeWeight * route.pricePerKgDzd);
}

export function getAvailableCountriesForPavilions(
  pavilions: MallPavilionKey[],
  productAllowedLists?: CountryCode[][],
) {
  if (productAllowedLists && productAllowedLists.length > 0) {
    const primaryOrder = productAllowedLists[0]!;
    const sets = productAllowedLists.map((list) => new Set(list));
    return primaryOrder
      .filter((code) => sets.every((set) => set.has(code)))
      .map((code) => getCountryInfo(code));
  }
  const uniquePavilions = [...new Set(pavilions)];
  if (uniquePavilions.length === 0) {
    return [getCountryInfo("DZ")];
  }
  const primaryOrder = PAVILION_DELIVERY_COUNTRIES[uniquePavilions[0]!];
  const allowedSets = uniquePavilions.map((p) => new Set(PAVILION_DELIVERY_COUNTRIES[p]));
  return primaryOrder
    .filter((code) => allowedSets.every((set) => set.has(code)))
    .map((code) => getCountryInfo(code));
}

export function getShippingRoute(
  originPavilion: MallPavilionKey,
  destinationCountry: string,
): ShippingRoute {
  const routes = SHIPPING_ROUTES[originPavilion];
  const route = routes[destinationCountry as CountryCode];
  return route ?? DISABLED_ROUTE;
}

export function getRouteDisplayLabel(
  originPavilion: MallPavilionKey,
  destinationCountry: string,
  locale: AppLocale = "ar",
): string {
  const dest = getCountryInfo(destinationCountry);
  const origin = getCountryInfo(originPavilion.toUpperCase());
  const destName = localizeCountryName(dest.code, locale, dest.name);
  const originName = localizeCountryName(origin.code, locale, origin.name);
  if (originPavilion.toUpperCase() === destinationCountry.toUpperCase()) {
    switch (locale) {
      case "fr":
        return `Livraison nationale (${destName})`;
      case "en":
        return `Domestic delivery (${destName})`;
      case "tr":
        return `Yurt içi teslimat (${destName})`;
      case "zh":
        return `本地配送（${destName}）`;
      default:
        return `توصيل داخلي داخل ${dest.name}`;
    }
  }
  switch (locale) {
    case "fr":
      return `Expédié vers votre pays (${originName} → ${destName})`;
    case "en":
      return `Ships to your country (${originName} → ${destName})`;
    case "tr":
      return `Ülkenize gönderilir (${originName} → ${destName})`;
    case "zh":
      return `可配送至您的国家（${originName} → ${destName}）`;
    default:
      return `يُشحن إلى بلدك (من ${origin.name} إلى ${dest.name})`;
  }
}

export type OrderShippingEvaluation = {
  requiresCountryPrompt: boolean;
  available: boolean;
  blockedPavilions: MallPavilionKey[];
  totalShippingCost: number;
  estimatedDuration: string | null;
  hasCustomsNotice: boolean;
  customsIncluded: boolean;
  hasCrossBorder: boolean;
  travelerDeliveryAllowed: boolean;
  carrier: string | null;
  currency: ShippingCurrency;
  totalWeightKg: number;
};

export function evaluateOrderShipping(
  pavilions: MallPavilionKey[],
  destinationCountry: string,
  dzDeliveryType: AlgerianDeliveryType = "standard",
  options?: {
    weightByPavilion?: Partial<Record<MallPavilionKey, number>>;
    totalWeightKg?: number;
    routes?: readonly ShippingRouteConfig[];
    useLegacyStaticPricing?: boolean;
  },
): OrderShippingEvaluation {
  const uniquePavilions = [...new Set(pavilions)];
  const requiresCountryPrompt = uniquePavilions.some(isInternationalPavilion);
  const totalWeightKg = Number((options?.totalWeightKg ?? 0).toFixed(2));

  if (uniquePavilions.length === 0) {
    return {
      requiresCountryPrompt: false,
      available: true,
      blockedPavilions: [],
      totalShippingCost: 0,
      estimatedDuration: null,
      hasCustomsNotice: false,
      customsIncluded: true,
      hasCrossBorder: false,
      travelerDeliveryAllowed: false,
      carrier: null,
      currency: "DZD",
      totalWeightKg,
    };
  }

  const routeTable = options?.routes;
  const blockedPavilions: MallPavilionKey[] = [];
  let totalShippingCost = 0;
  const durations: string[] = [];
  const carriers: string[] = [];
  let hasCrossBorder = false;
  let hasCustomsNotice = false;
  let allCustomsIncluded = true;
  let travelerDeliveryAllowed = false;
  let currency: ShippingCurrency = "DZD";

  for (const pavilion of uniquePavilions) {
    const destUpper = destinationCountry.toUpperCase();
    const isCrossBorder = pavilion.toUpperCase() !== destUpper;
    const configuredRoute = routeTable
      ? getRouteConfig(pavilion, destUpper, routeTable)
      : undefined;

    if (configuredRoute) {
      if (!configuredRoute.enabled) {
        blockedPavilions.push(pavilion);
        continue;
      }
      const pavilionWeight =
        options?.weightByPavilion?.[pavilion] ??
        (uniquePavilions.length === 1 ? totalWeightKg : totalWeightKg / uniquePavilions.length);
      const useShared =
        dzDeliveryType === "shared" &&
        pavilion === "dz" &&
        destUpper === "DZ" &&
        configuredRoute.travelerDeliveryEnabled;
      const cost = calculateWeightBasedShippingCost(
        configuredRoute,
        pavilionWeight,
        useShared ? "shared" : "standard",
      );
      totalShippingCost += cost;
      const duration = useShared
        ? ALGERIAN_DELIVERY_OPTIONS.shared.duration
        : configuredRoute.duration;
      if (duration && !durations.includes(duration)) durations.push(duration);
      const carrier = useShared ? "توصيل تشاركي / مسافرين" : configuredRoute.carrier;
      if (carrier && !carriers.includes(carrier)) carriers.push(carrier);
      if (configuredRoute.travelerDeliveryEnabled) travelerDeliveryAllowed = true;
      currency = configuredRoute.currency;
      if (isCrossBorder) {
        hasCrossBorder = true;
        if (!configuredRoute.customsIncluded) {
          hasCustomsNotice = true;
          allCustomsIncluded = false;
        }
      }
    } else {
      const baseRoute = getShippingRoute(pavilion, destUpper);
      const defaultRoute = getRouteConfig(pavilion, destUpper, DEFAULT_ROUTE_TABLE);
      const route =
        pavilion === "dz" && destUpper === "DZ" && baseRoute.enabled
          ? {
              enabled: true,
              priceDzd: ALGERIAN_DELIVERY_OPTIONS[dzDeliveryType].priceDzd,
              duration: ALGERIAN_DELIVERY_OPTIONS[dzDeliveryType].duration,
            }
          : baseRoute;
      if (!route.enabled) {
        blockedPavilions.push(pavilion);
        continue;
      }
      totalShippingCost += route.priceDzd;
      if (route.duration && !durations.includes(route.duration)) durations.push(route.duration);
      const carrier =
        pavilion === "dz" && destUpper === "DZ" && dzDeliveryType === "shared"
          ? "توصيل تشاركي / مسافرين"
          : (defaultRoute?.carrier ?? "شركة شحن معتمدة");
      if (carrier && !carriers.includes(carrier)) carriers.push(carrier);
      if (defaultRoute?.travelerDeliveryEnabled) travelerDeliveryAllowed = true;
      if (isCrossBorder) {
        hasCrossBorder = true;
        if (!(defaultRoute?.customsIncluded ?? false)) {
          hasCustomsNotice = true;
          allCustomsIncluded = false;
        }
      }
    }
  }

  const ok = blockedPavilions.length === 0;
  return {
    requiresCountryPrompt,
    available: ok,
    blockedPavilions,
    totalShippingCost: ok ? totalShippingCost : 0,
    estimatedDuration: ok && durations.length > 0 ? durations.join(" / ") : null,
    hasCustomsNotice: ok && hasCustomsNotice,
    customsIncluded: ok && (!hasCrossBorder || allCustomsIncluded),
    hasCrossBorder: ok && hasCrossBorder,
    travelerDeliveryAllowed: ok && travelerDeliveryAllowed,
    carrier: ok && carriers.length > 0 ? carriers.join(" + ") : null,
    currency,
    totalWeightKg,
  };
}
