import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  calculateOrderTotals,
  getLineUnitPrice,
  getOrderMode,
  productSchema,
  supportsRetail,
  supportsWholesale,
  type OrderReceipt,
  type Product,
} from "./catalog";
import type { z } from "zod";
import type { orderInputSchema } from "./catalog";
import {
  hasSupabasePublicEnv,
  isMissingSupabaseTableError,
  logSupabaseEnvStatusOnce,
  mockOrders,
  mockProducts,
  sortProducts,
} from "./mock-store.server";
import {
  ALGERIAN_DELIVERY_OPTIONS,
  getAlgerianDeliveryType,
  getProductPavilion,
  getProductShop,
  normalizeProductImages,
} from "./mall";
import { resolveProductCurrencyPrice } from "./pricing";
import {
  INTL_CARGO_OPTION,
  INTL_PAYMENT_OPTIONS,
  SHIPMENT_STATUS_LABELS,
  evaluateOrderShipping,
  getCountryInfo,
  getDefaultProductShippingMeta,
  getSmartIntlShippingOption,
  type CountryCode,
  type ShipmentStatus,
} from "./shipping";
import {
  getShippingConfigSnapshot,
  recordOrderTracking,
  setTrackingStockDeducted,
} from "./shipping-store.server";
import { sendTelegramOrderNotification } from "./telegram.server";
import { sendOrderEmailNotification } from "./email.server";
import {
  applyStockTransitionForOrder,
  checkDuplicateOrder24h,
  getOrInitInventory,
  isPhoneBlocked,
  recordOrderInSalesLedger,
  recordOrderPhonePlaced,
} from "./operations-store.server";
import { resolveProductOwnerShopId } from "./admin.server";
import {
  DEFAULT_SHOP_ID,
  commerceRepo,
  isShopTrialExpired,
  resolveOrderShopId,
} from "./commerce-repository.server";
import { attachProductDescriptions } from "./product-descriptions.server";
import { buildSheetsPayloadFromReceipt, postOrderToGoogleSheets } from "./sheets.server";

function getPublicClient() {
  const env = typeof process !== "undefined" ? process.env : undefined;
  const url = (env?.["SUPABASE_URL"] ?? "").trim();
  const key =
    (env?.["SUPABASE_PUBLISHABLE_KEY"] ?? "").trim() ||
    (env?.["SUPABASE_SERVICE_ROLE_KEY"] ?? "").trim();
  if (!url || !key) throw new Error("إعدادات المتجر غير مكتملة");

  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function fetchPublicProducts(): Promise<Product[]> {
  logSupabaseEnvStatusOnce();
  if (!hasSupabasePublicEnv()) {
    console.warn("[AI Studio] Supabase not configured — serving in-memory catalog");
    return sortProducts(mockProducts.filter((product) => product.is_active)).map(
      attachProductDescriptions,
    );
  }

  const { data, error } = await getPublicClient()
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("code", { ascending: true })
    .range(0, 499);

  if (error) {
    if (isMissingSupabaseTableError(error)) {
      console.warn(
        "[AI Studio] Supabase table public.products missing — serving in-memory catalog",
      );
      return sortProducts(mockProducts.filter((product) => product.is_active)).map(
        attachProductDescriptions,
      );
    }
    console.error("Catalog read failed", error.message);
    throw new Error("تعذر تحميل التشكيلة، حاول مرة أخرى");
  }
  return productSchema
    .array()
    .parse(data ?? [])
    .map(normalizeProductImages)
    .map(attachProductDescriptions);
}

export async function placeOrder(input: z.infer<typeof orderInputSchema>): Promise<OrderReceipt> {
  logSupabaseEnvStatusOnce();
  const ids = input.items.map((item) => item.product_id);
  let products: Product[];
  let usingInMemoryProducts = false;

  if (!hasSupabasePublicEnv()) {
    console.warn("[AI Studio] Supabase not configured — verifying order against in-memory catalog");
    usingInMemoryProducts = true;
    products = mockProducts.filter((product) => product.is_active && ids.includes(product.id));
  } else {
    const { data, error } = await getPublicClient()
      .from("products")
      .select("*")
      .eq("is_active", true)
      .in("id", ids);

    if (error) {
      if (isMissingSupabaseTableError(error)) {
        console.warn(
          "[AI Studio] Supabase table public.products missing — verifying order against in-memory catalog",
        );
        usingInMemoryProducts = true;
        products = mockProducts.filter((product) => product.is_active && ids.includes(product.id));
      } else {
        console.error("Order product verification failed", error.message);
        throw new Error("تعذر التحقق من المنتجات");
      }
    } else {
      products = productSchema.array().parse(data ?? []);
    }
  }

  const destUpper = input.country.toUpperCase() as CountryCode;
  if (isPhoneBlocked(input.phone, destUpper)) {
    throw new Error("عذراً، هذا الرقم محظور من تقديم طلبات جديدة. يرجى التواصل مع إدارة المول.");
  }
  const duplicateCheck = checkDuplicateOrder24h(input.phone, destUpper);

  const byId = new Map(products.map((product) => [product.id, product]));
  const lines = input.items.map((item) => {
    const product = byId.get(item.product_id);
    if (!product) throw new Error("أحد الموديلات لم يعد متاحاً");
    if (product.status === "out_of_stock") throw new Error(`${product.name} نفذت كميته`);
    if (item.sale_mode === "retail" && !supportsRetail(product))
      throw new Error(`${product.name} متوفر بالسيري فقط`);
    if (item.sale_mode === "wholesale" && !supportsWholesale(product))
      throw new Error(`${product.name} متوفر بالحبة فقط`);
    const inv = getOrInitInventory(product);
    const requestedPieces =
      item.quantity * (item.sale_mode === "retail" ? 1 : product.pieces_per_series);
    if (inv.stockQty <= 0) {
      throw new Error(`${product.name} نفدت كميته حالياً`);
    }
    if (requestedPieces > inv.stockQty) {
      throw new Error(`الكمية المتوفرة من ${product.name} هي ${inv.stockQty} قطعة فقط`);
    }
    return { product, quantity: item.quantity, sale_mode: item.sale_mode };
  });

  const orderShopIds = new Set(
    lines.map(
      ({ product }) =>
        resolveProductOwnerShopId(product.code) ??
        getProductShop(product.code)?.id ??
        DEFAULT_SHOP_ID,
    ),
  );
  for (const shopId of orderShopIds) {
    const shop = await commerceRepo.getShop(shopId);
    if (shop) {
      if (!shop.isActive) {
        throw new Error("هذا المحل موقوف حالياً ولا يستقبل طلبات جديدة");
      }
      if (isShopTrialExpired(shop)) {
        throw new Error("انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار");
      }
    }
  }

  const { routes, productMeta } = getShippingConfigSnapshot();
  const weightByPavilion: Partial<Record<ReturnType<typeof getProductPavilion>, number>> = {};
  let totalWeightKg = 0;

  const linePavilions = lines.map(({ product, quantity, sale_mode }) => {
    const fallbackPavilion = getProductPavilion(product.code);
    const meta =
      productMeta[product.code.toUpperCase()] ??
      getDefaultProductShippingMeta(
        product.code,
        fallbackPavilion,
        product.category,
        product.subcategory,
      );
    if (!meta.allowedDestinations.includes(destUpper)) {
      throw new Error("غير متاح للشحن حالياً إلى بلد التوصيل المختار");
    }
    const originPavilion = meta.originCountry.toLowerCase() as ReturnType<
      typeof getProductPavilion
    >;
    const pieces = quantity * (sale_mode === "retail" ? 1 : product.pieces_per_series);
    const lineWeight = pieces * meta.weightKg;
    weightByPavilion[originPavilion] = (weightByPavilion[originPavilion] ?? 0) + lineWeight;
    totalWeightKg += lineWeight;
    return originPavilion;
  });

  const roundedWeightKg = Number(totalWeightKg.toFixed(2));
  const hasDzItems = linePavilions.includes("dz");
  const defaultDzDelivery = hasDzItems
    ? lines.some(
        (line) =>
          getProductPavilion(line.product.code) === "dz" &&
          getAlgerianDeliveryType(line.product.code) === "shared",
      )
      ? "shared"
      : "standard"
    : undefined;
  const requestedDzDelivery = hasDzItems
    ? (input.delivery_method ?? defaultDzDelivery ?? "standard")
    : undefined;

  const preliminaryShipping = evaluateOrderShipping(linePavilions, destUpper, requestedDzDelivery, {
    weightByPavilion,
    totalWeightKg: roundedWeightKg,
    routes,
  });
  if (!preliminaryShipping.available) {
    throw new Error("غير متاح للشحن حالياً إلى بلد التوصيل المختار");
  }

  // Enforce traveler/shared delivery restriction: only allowed when route enables travelerDeliveryEnabled (DZ->DZ by default).
  const dzDeliveryMethod =
    requestedDzDelivery === "shared" && !preliminaryShipping.travelerDeliveryAllowed
      ? "standard"
      : requestedDzDelivery;
  const dzDeliveryLabel = dzDeliveryMethod
    ? ALGERIAN_DELIVERY_OPTIONS[dzDeliveryMethod].label
    : undefined;

  const shipping =
    dzDeliveryMethod !== requestedDzDelivery
      ? evaluateOrderShipping(linePavilions, destUpper, dzDeliveryMethod, {
          weightByPavilion,
          totalWeightKg: roundedWeightKg,
          routes,
        })
      : preliminaryShipping;

  const countryInfo = getCountryInfo(destUpper);
  const effectiveCurrency = input.currency ?? shipping.currency;
  const totals = calculateOrderTotals(
    lines.map((line) => ({ ...line.product, quantity: line.quantity, sale_mode: line.sale_mode })),
  );
  const isDomesticCodEligible =
    !shipping.hasCrossBorder && (destUpper === "DZ" || destUpper === "TN");
  const paymentMode = isDomesticCodEligible ? "cod_domestic" : "manual_admin_confirmation";
  const shipmentStatus: ShipmentStatus = isDomesticCodEligible
    ? "preparing"
    : "pending_confirmation";
  const shipmentStatusLabel = SHIPMENT_STATUS_LABELS[shipmentStatus];
  const trackingNumber = `HJM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  const receiptItems = lines.map(({ product, quantity, sale_mode }) => {
    const meta = productMeta[product.code.toUpperCase()];
    const basePieceDzd =
      sale_mode === "retail"
        ? getLineUnitPrice(product, sale_mode)
        : getLineUnitPrice(product, sale_mode) / product.pieces_per_series;
    const resolvedUnitPrice = input.currency
      ? input.currency === "DZD" && meta?.manualPrices?.DZD === undefined
        ? basePieceDzd
        : resolveProductCurrencyPrice(basePieceDzd, input.currency, meta?.manualPrices)
      : basePieceDzd;
    const totalPieces = quantity * (sale_mode === "retail" ? 1 : product.pieces_per_series);
    return {
      product_id: product.id,
      code: product.code,
      name: product.name,
      quantity,
      sale_mode,
      pieces_per_series: sale_mode === "retail" ? 1 : product.pieces_per_series,
      unit_price: resolvedUnitPrice,
      total_pieces: totalPieces,
      total_amount: Number((totalPieces * resolvedUnitPrice).toFixed(2)),
    };
  });
  const smartIntlOption = getSmartIntlShippingOption(linePavilions, destUpper, roundedWeightKg, {
    weightByPavilion,
    routes,
  });
  const useQoffaTraveler = Boolean(
    smartIntlOption?.isLightParcel &&
    input.intl_shipping_method === "qoffa_traveler" &&
    !linePavilions.some((p) => p !== "fr" && p !== "tr"),
  );
  const useIntlCargoOverride = Boolean(
    smartIntlOption &&
    !smartIntlOption.isLightParcel &&
    input.intl_shipping_method === "intl_cargo",
  );
  const effectiveShippingCost = useQoffaTraveler
    ? smartIntlOption!.shippingCostDzd
    : shipping.totalShippingCost;
  const effectiveDuration = useQoffaTraveler
    ? smartIntlOption!.estimatedDuration
    : useIntlCargoOverride
      ? smartIntlOption!.estimatedDuration
      : shipping.estimatedDuration;
  const effectiveCarrier = useQoffaTraveler
    ? smartIntlOption!.carrierLabel
    : useIntlCargoOverride
      ? INTL_CARGO_OPTION.label
      : (shipping.carrier ?? undefined);
  const intlPaymentOption =
    shipping.hasCrossBorder && input.intl_payment_method
      ? INTL_PAYMENT_OPTIONS[input.intl_payment_method]
      : undefined;

  const computedItemsSubtotal =
    input.currency && input.currency !== "DZD"
      ? Number(receiptItems.reduce((sum, item) => sum + item.total_amount, 0).toFixed(2))
      : totals.total_amount;
  const grandTotal = Number((computedItemsSubtotal + effectiveShippingCost).toFixed(2));
  const orderMode = getOrderMode(lines.map((line) => line.sale_mode));

  const formattedWilaya =
    input.commune && !input.wilaya.includes(input.commune)
      ? `${input.wilaya} — ${input.commune}`
      : input.wilaya;

  const shippingFields = {
    shipping_cost: effectiveShippingCost,
    shipping_duration: effectiveDuration,
    grand_total: grandTotal,
    currency: effectiveCurrency,
    has_customs_notice: shipping.hasCustomsNotice,
    customs_included: shipping.customsIncluded,
    total_weight_kg: roundedWeightKg,
    carrier: effectiveCarrier,
    payment_mode: paymentMode as "cod_domestic" | "manual_admin_confirmation",
    ...(intlPaymentOption
      ? {
          payment_method_note: intlPaymentOption.label,
          intl_payment_method: intlPaymentOption.id,
          intl_payment_method_label: intlPaymentOption.label,
        }
      : {}),
    ...(useQoffaTraveler
      ? { intl_shipping_method: "qoffa_traveler" as const }
      : useIntlCargoOverride
        ? { intl_shipping_method: "intl_cargo" as const }
        : {}),
    tracking_number: trackingNumber,
    shipment_status: shipmentStatus,
    shipment_status_label: shipmentStatusLabel,
    ...(input.commune ? { commune: input.commune } : {}),
    ...(input.city ? { city: input.city } : {}),
    ...(input.district ? { district: input.district } : {}),
    ...(input.postal_code ? { postal_code: input.postal_code } : {}),
    ...(dzDeliveryMethod
      ? { delivery_method: dzDeliveryMethod, delivery_method_label: dzDeliveryLabel }
      : {}),
  };

  const saveInMemoryOrder = async (): Promise<OrderReceipt> => {
    const receipt: OrderReceipt = {
      order_number: `HH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      shop_name: input.shop_name,
      phone: input.phone,
      country: countryInfo.name,
      wilaya: formattedWilaya,
      created_at: new Date().toISOString(),
      order_mode: orderMode,
      items: receiptItems,
      ...totals,
      total_amount: computedItemsSubtotal,
      ...(duplicateCheck.duplicate24h
        ? { duplicate_warning: true, previous_order_number: duplicateCheck.previousOrderNumber }
        : {}),
      ...shippingFields,
    };
    const orderSource = input.source ?? "direct";
    const shopId = resolveOrderShopId(receipt);
    const invoice = commerceRepo.createOrGetInvoiceFromOrder(
      { ...receipt, source: orderSource },
      "system",
      shopId,
    );
    const orderShop = await commerceRepo.getShop(shopId);
    receipt.source = orderSource;
    receipt.facture_number = invoice.factureNumber;
    if (orderShop) {
      receipt.seller_shop_name = orderShop.name;
      receipt.seller_commercial_register = orderShop.commercialRegister;
      receipt.seller_phone = orderShop.phone;
      receipt.seller_city = orderShop.city;
    }
    commerceRepo.recordAttribution(receipt.order_number, orderSource, shopId);

    const productByCode = new Map(products.map((p) => [p.code.toUpperCase(), p]));
    mockOrders.unshift(receipt);
    recordOrderTracking(receipt, shopId);
    recordOrderPhonePlaced(input.phone, destUpper, receipt.order_number);
    recordOrderInSalesLedger(receipt, productByCode, shopId);
    if (isDomesticCodEligible) {
      const stockResult = applyStockTransitionForOrder(
        receipt.order_number,
        shipmentStatus,
        mockProducts,
      );
      setTrackingStockDeducted(receipt.order_number, stockResult.stockDeducted);
    }
    const sheetsUrl = commerceRepo.getSheetsWebhookUrl(shopId);
    await Promise.allSettled([
      sendTelegramOrderNotification(receipt),
      sendOrderEmailNotification(receipt),
      sheetsUrl
        ? postOrderToGoogleSheets(
            sheetsUrl,
            buildSheetsPayloadFromReceipt(receipt, orderSource, invoice.factureNumber),
          ).then((res) => {
            commerceRepo.updateSheetsSyncStatus(
              receipt.order_number,
              res.ok ? "synced" : "failed",
              res.error,
            );
          })
        : Promise.resolve(),
    ]);
    return receipt;
  };

  if (!hasSupabasePublicEnv() || usingInMemoryProducts) {
    console.warn("[AI Studio] Supabase not configured — storing order in memory");
    return saveInMemoryOrder();
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: inserted, error: insertError } = await supabaseAdmin
    .from("orders")
    .insert({
      shop_name: input.shop_name,
      phone: input.phone,
      wilaya: formattedWilaya,
      order_mode: orderMode,
      items: receiptItems,
      ...totals,
    })
    .select("order_number, created_at")
    .single();

  if (insertError || !inserted) {
    if (isMissingSupabaseTableError(insertError)) {
      console.warn("[AI Studio] Supabase table public.orders missing — storing order in memory");
      return saveInMemoryOrder();
    }
    console.error("Order insert failed", insertError?.message);
    throw new Error("لم نتمكن من تسجيل الطلب، حاول مرة أخرى");
  }

  const receipt: OrderReceipt = {
    order_number: inserted.order_number,
    shop_name: input.shop_name,
    phone: input.phone,
    country: countryInfo.name,
    wilaya: formattedWilaya,
    created_at: inserted.created_at,
    order_mode: orderMode,
    items: receiptItems,
    ...totals,
    total_amount: computedItemsSubtotal,
    ...(duplicateCheck.duplicate24h
      ? { duplicate_warning: true, previous_order_number: duplicateCheck.previousOrderNumber }
      : {}),
    ...shippingFields,
  };
  const orderSource = input.source ?? "direct";
  const shopId = resolveOrderShopId(receipt);
  const invoice = commerceRepo.createOrGetInvoiceFromOrder(
    { ...receipt, source: orderSource },
    "system",
    shopId,
  );
  const orderShop = await commerceRepo.getShop(shopId);
  receipt.source = orderSource;
  receipt.facture_number = invoice.factureNumber;
  if (orderShop) {
    receipt.seller_shop_name = orderShop.name;
    receipt.seller_commercial_register = orderShop.commercialRegister;
    receipt.seller_phone = orderShop.phone;
    receipt.seller_city = orderShop.city;
  }
  commerceRepo.recordAttribution(receipt.order_number, orderSource, shopId);

  const productByCode = new Map(products.map((p) => [p.code.toUpperCase(), p]));
  recordOrderTracking(receipt, shopId);
  recordOrderPhonePlaced(input.phone, destUpper, receipt.order_number);
  recordOrderInSalesLedger(receipt, productByCode, shopId);
  if (isDomesticCodEligible) {
    const stockResult = applyStockTransitionForOrder(
      receipt.order_number,
      shipmentStatus,
      products,
    );
    setTrackingStockDeducted(receipt.order_number, stockResult.stockDeducted);
  }
  const sheetsUrl = commerceRepo.getSheetsWebhookUrl(shopId);
  await Promise.allSettled([
    sendTelegramOrderNotification(receipt),
    sendOrderEmailNotification(receipt),
    sheetsUrl
      ? postOrderToGoogleSheets(
          sheetsUrl,
          buildSheetsPayloadFromReceipt(receipt, orderSource, invoice.factureNumber),
        ).then((res) => {
          commerceRepo.updateSheetsSyncStatus(
            receipt.order_number,
            res.ok ? "synced" : "failed",
            res.error,
          );
        })
      : Promise.resolve(),
  ]);
  return receipt;
}
