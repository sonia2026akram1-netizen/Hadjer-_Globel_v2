import { B as resolveOrderShopId, F as productSchema, H as resolveProductOwnerShopId, N as postOrderToGoogleSheets, S as getAlgerianDeliveryType, _ as commerceRepo, i as DEFAULT_SHOP_ID, j as normalizeProductImages, k as isShopTrialExpired, m as buildSheetsPayloadFromReceipt, p as attachProductDescriptions, r as ALGERIAN_DELIVERY_OPTIONS, w as getProductPavilion } from "./ssr.mjs";
import { f as resolveProductCurrencyPrice, g as supportsWholesale, h as supportsRetail, l as getLineUnitPrice, n as calculateOrderTotals, o as formatMarketPrice, s as formatPrice, u as getOrderMode } from "./pricing-TrW4S6XA.mjs";
import { a as mockProducts, i as mockOrders, n as hasSupabasePublicEnv, s as sortProducts } from "./mock-store.server-CktrpiC0.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { C as getSmartIntlShippingOption, c as INTL_PAYMENT_OPTIONS, g as getCountryInfo, i as CUSTOMS_NOTICE_TEXT, o as INTERNATIONAL_PAYMENT_NOTICE, p as evaluateOrderShipping, r as CUSTOMS_INCLUDED_TEXT, s as INTL_CARGO_OPTION, u as SHIPMENT_STATUS_LABELS, v as getDefaultProductShippingMeta } from "./shipping-core-Dttym1_c.mjs";
import { b as recordOrderInSalesLedger, g as isPhoneBlocked, n as applyStockTransitionForOrder, o as checkDuplicateOrder24h, u as getOrInitInventory, x as recordOrderPhonePlaced } from "./operations-store.server-0l4qkI0X.mjs";
import { a as setTrackingStockDeducted, i as recordOrderTracking, n as getShippingConfigSnapshot } from "./shipping-store.server-CkJWGgPn.mjs";
import { t as sendTelegramOrderNotification } from "./telegram.server-Ie66Gi6A.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog.server-DKvEqIwk.js
function escapeHtml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function money(amount, currency) {
	if (currency === "TRY" || currency === "USD" || currency === "EUR" || currency === "TND") return formatMarketPrice(amount, currency);
	return formatPrice(amount);
}
function buildOrderEmailHtml(receipt) {
	const currency = receipt.currency ?? "DZD";
	const shippingCost = receipt.shipping_cost ?? 0;
	const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
	const country = receipt.country ?? "الجزائر";
	const isManualPayment = receipt.payment_mode === "manual_admin_confirmation";
	const duplicatePrefix = receipt.duplicate_warning ? "⚠️ [مكرر خلال 24 ساعة] " : "";
	const subject = `${duplicatePrefix}طلب جديد #${receipt.order_number} — ${receipt.shop_name}`;
	const itemRows = receipt.items.map((item, idx) => {
		const modeLabel = item.sale_mode === "retail" ? "بالحبة" : "بالسيري";
		return `<tr>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${idx + 1}</td>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${escapeHtml(item.name)} (${escapeHtml(item.code)})</td>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${item.quantity} ${modeLabel} (${item.total_pieces} قطعة)</td>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${escapeHtml(money(item.total_amount, currency))}</td>
      </tr>`;
	}).join("");
	const noticeBlocks = [];
	if (receipt.duplicate_warning) noticeBlocks.push(`<div style="margin-top:12px;padding:10px;border-radius:8px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;"><strong>تنبيه:</strong> يوجد طلب سابق بنفس رقم الهاتف خلال آخر 24 ساعة.</div>`);
	if (isManualPayment) noticeBlocks.push(`<div style="margin-top:12px;padding:10px;border-radius:8px;background:#1c1917;color:#f5ebd6;">${escapeHtml(INTERNATIONAL_PAYMENT_NOTICE)}</div>`);
	if (receipt.has_customs_notice) noticeBlocks.push(`<div style="margin-top:12px;padding:10px;border-radius:8px;background:#fefce8;border:1px solid #d4af37;">${escapeHtml(CUSTOMS_NOTICE_TEXT)}</div>`);
	else if (receipt.customs_included && isManualPayment) noticeBlocks.push(`<div style="margin-top:12px;padding:10px;border-radius:8px;background:#f0fdf4;border:1px solid #86efac;">${escapeHtml(CUSTOMS_INCLUDED_TEXT)}</div>`);
	return {
		subject,
		html: `<!doctype html>
<html lang="ar" dir="rtl">
  <body style="font-family:Tahoma,Arial,sans-serif;background:#faf8f4;color:#1f1c18;padding:20px;direction:rtl;text-align:right;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #d6c39c;border-radius:16px;padding:24px;">
      <h2 style="margin:0 0 8px;color:#1f1c18;">طلب جديد — هاجر مول العالمي</h2>
      <p style="margin:0 0 16px;color:#6b6357;font-size:13px;">رقم الطلب: <strong>${escapeHtml(receipt.order_number)}</strong>${receipt.tracking_number ? ` • رقم التتبع: <strong>${escapeHtml(receipt.tracking_number)}</strong>` : ""}</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">
        <tr><td style="padding:4px 0;color:#6b6357;">الزبون / المحل:</td><td style="padding:4px 0;font-weight:bold;">${escapeHtml(receipt.shop_name)}</td></tr>
        <tr><td style="padding:4px 0;color:#6b6357;">رقم الهاتف:</td><td style="padding:4px 0;direction:ltr;text-align:right;">${escapeHtml(receipt.phone)}</td></tr>
        <tr><td style="padding:4px 0;color:#6b6357;">الدولة والعنوان:</td><td style="padding:4px 0;">${escapeHtml(country)} — ${escapeHtml(receipt.wilaya)}${receipt.commune ? ` (${escapeHtml(receipt.commune)})` : ""}</td></tr>
        <tr><td style="padding:4px 0;color:#6b6357;">طريقة الدفع:</td><td style="padding:4px 0;">${isManualPayment ? "تأكيد يدوي من المدير" : "الدفع عند الاستلام"}</td></tr>
        ${receipt.carrier ? `<tr><td style="padding:4px 0;color:#6b6357;">شركة الشحن:</td><td style="padding:4px 0;">${escapeHtml(receipt.carrier)}</td></tr>` : ""}
      </table>
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:right;">
        <thead>
          <tr style="background:#f5efe2;">
            <th style="padding:8px;">#</th>
            <th style="padding:8px;">المنتج</th>
            <th style="padding:8px;">الكمية</th>
            <th style="padding:8px;">المبلغ</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
      </table>
      <div style="margin-top:16px;padding-top:12px;border-top:1px solid #e5e0d5;font-size:14px;">
        <p style="margin:4px 0;">مجموع المنتجات: <strong>${escapeHtml(money(receipt.total_amount, currency))}</strong></p>
        <p style="margin:4px 0;">سعر التوصيل: <strong>${escapeHtml(money(shippingCost, currency))}</strong>${receipt.shipping_duration ? ` (${escapeHtml(receipt.shipping_duration)})` : ""}</p>
        <p style="margin:8px 0 0;font-size:16px;">المجموع الكلي: <strong>${escapeHtml(money(grandTotal, currency))}</strong> (${escapeHtml(currency)})</p>
      </div>
      ${noticeBlocks.join("")}
    </div>
  </body>
</html>`,
		text: [
			`${duplicatePrefix}طلب جديد — هاجر مول العالمي`,
			`رقم الطلب: ${receipt.order_number}`,
			`الزبون / المحل: ${receipt.shop_name}`,
			`الهاتف: ${receipt.phone}`,
			`الدولة: ${country} — ${receipt.wilaya}`,
			`مجموع المنتجات: ${money(receipt.total_amount, currency)}`,
			`سعر التوصيل: ${money(shippingCost, currency)}`,
			`المجموع الكلي: ${money(grandTotal, currency)} (${currency})`
		].join("\n")
	};
}
async function sendOrderEmailNotification(receipt) {
	const apiKey = process.env["RESEND_API_KEY"];
	const toEmail = process.env["ORDER_NOTIFY_EMAIL"];
	const fromEmail = process.env["ORDER_FROM_EMAIL"] || "orders@hadjermall.com";
	if (!apiKey || !toEmail) {
		console.warn("[Email] RESEND_API_KEY or ORDER_NOTIFY_EMAIL is not configured — skipping email notification for order", receipt.order_number);
		return;
	}
	const { subject, html, text } = buildOrderEmailHtml(receipt);
	try {
		const response = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				from: fromEmail,
				to: [toEmail],
				subject,
				html,
				text
			}),
			signal: AbortSignal.timeout(6e3)
		});
		if (!response.ok) {
			const body = await response.text().catch(() => "");
			console.error("[Email] Notification failed", response.status, body.slice(0, 300));
		}
	} catch (error) {
		console.error("[Email] Notification request error", error instanceof Error ? error.message : String(error));
	}
}
function getPublicClient() {
	const url = process.env["SUPABASE_URL"];
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
	if (!url || !key) throw new Error("إعدادات المتجر غير مكتملة");
	return createClient(url, key, {
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		},
		global: { fetch: (input, init) => {
			const headers = new Headers(init?.headers);
			if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
			headers.set("apikey", key);
			return fetch(input, {
				...init,
				headers
			});
		} }
	});
}
async function fetchPublicProducts() {
	if (!hasSupabasePublicEnv()) {
		console.warn("[AI Studio] Supabase not configured — serving in-memory catalog");
		return sortProducts(mockProducts.filter((product) => product.is_active)).map(attachProductDescriptions);
	}
	const { data, error } = await getPublicClient().from("products").select("*").eq("is_active", true).order("sort_order", { ascending: true }).order("code", { ascending: true }).range(0, 499);
	if (error) {
		console.error("Catalog read failed", error.message);
		throw new Error("تعذر تحميل التشكيلة، حاول مرة أخرى");
	}
	return productSchema.array().parse(data ?? []).map(normalizeProductImages).map(attachProductDescriptions);
}
async function placeOrder(input) {
	const ids = input.items.map((item) => item.product_id);
	let products;
	if (!hasSupabasePublicEnv()) {
		console.warn("[AI Studio] Supabase not configured — verifying order against in-memory catalog");
		products = mockProducts.filter((product) => product.is_active && ids.includes(product.id));
	} else {
		const { data, error } = await getPublicClient().from("products").select("*").eq("is_active", true).in("id", ids);
		if (error) {
			console.error("Order product verification failed", error.message);
			throw new Error("تعذر التحقق من المنتجات");
		}
		products = productSchema.array().parse(data ?? []);
	}
	const destUpper = input.country.toUpperCase();
	if (isPhoneBlocked(input.phone, destUpper)) throw new Error("عذراً، هذا الرقم محظور من تقديم طلبات جديدة. يرجى التواصل مع إدارة المول.");
	const duplicateCheck = checkDuplicateOrder24h(input.phone, destUpper);
	const byId = new Map(products.map((product) => [product.id, product]));
	const lines = input.items.map((item) => {
		const product = byId.get(item.product_id);
		if (!product) throw new Error("أحد الموديلات لم يعد متاحاً");
		if (product.status === "out_of_stock") throw new Error(`${product.name} نفذت كميته`);
		if (item.sale_mode === "retail" && !supportsRetail(product)) throw new Error(`${product.name} متوفر بالسيري فقط`);
		if (item.sale_mode === "wholesale" && !supportsWholesale(product)) throw new Error(`${product.name} متوفر بالحبة فقط`);
		const inv = getOrInitInventory(product);
		const requestedPieces = item.quantity * (item.sale_mode === "retail" ? 1 : product.pieces_per_series);
		if (inv.stockQty <= 0) throw new Error(`${product.name} نفدت كميته حالياً`);
		if (requestedPieces > inv.stockQty) throw new Error(`الكمية المتوفرة من ${product.name} هي ${inv.stockQty} قطعة فقط`);
		return {
			product,
			quantity: item.quantity,
			sale_mode: item.sale_mode
		};
	});
	const orderShopIds = new Set(lines.map(({ product }) => resolveProductOwnerShopId(product.code) ?? getProductShop(product.code)?.id ?? DEFAULT_SHOP_ID));
	for (const shopId of orderShopIds) {
		const shop = await commerceRepo.getShop(shopId);
		if (shop) {
			if (!shop.isActive) throw new Error("هذا المحل موقوف حالياً ولا يستقبل طلبات جديدة");
			if (isShopTrialExpired(shop)) throw new Error("انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار");
		}
	}
	const { routes, productMeta } = getShippingConfigSnapshot();
	const weightByPavilion = {};
	let totalWeightKg = 0;
	const linePavilions = lines.map(({ product, quantity, sale_mode }) => {
		const fallbackPavilion = getProductPavilion(product.code);
		const meta = productMeta[product.code.toUpperCase()] ?? getDefaultProductShippingMeta(product.code, fallbackPavilion, product.category, product.subcategory);
		if (!meta.allowedDestinations.includes(destUpper)) throw new Error("غير متاح للشحن حالياً إلى بلد التوصيل المختار");
		const originPavilion = meta.originCountry.toLowerCase();
		const lineWeight = quantity * (sale_mode === "retail" ? 1 : product.pieces_per_series) * meta.weightKg;
		weightByPavilion[originPavilion] = (weightByPavilion[originPavilion] ?? 0) + lineWeight;
		totalWeightKg += lineWeight;
		return originPavilion;
	});
	const roundedWeightKg = Number(totalWeightKg.toFixed(2));
	const hasDzItems = linePavilions.includes("dz");
	const defaultDzDelivery = hasDzItems ? lines.some((line) => getProductPavilion(line.product.code) === "dz" && getAlgerianDeliveryType(line.product.code) === "shared") ? "shared" : "standard" : void 0;
	const requestedDzDelivery = hasDzItems ? input.delivery_method ?? defaultDzDelivery ?? "standard" : void 0;
	const preliminaryShipping = evaluateOrderShipping(linePavilions, destUpper, requestedDzDelivery, {
		weightByPavilion,
		totalWeightKg: roundedWeightKg,
		routes
	});
	if (!preliminaryShipping.available) throw new Error("غير متاح للشحن حالياً إلى بلد التوصيل المختار");
	const dzDeliveryMethod = requestedDzDelivery === "shared" && !preliminaryShipping.travelerDeliveryAllowed ? "standard" : requestedDzDelivery;
	const dzDeliveryLabel = dzDeliveryMethod ? ALGERIAN_DELIVERY_OPTIONS[dzDeliveryMethod].label : void 0;
	const shipping = dzDeliveryMethod !== requestedDzDelivery ? evaluateOrderShipping(linePavilions, destUpper, dzDeliveryMethod, {
		weightByPavilion,
		totalWeightKg: roundedWeightKg,
		routes
	}) : preliminaryShipping;
	const countryInfo = getCountryInfo(destUpper);
	const effectiveCurrency = input.currency ?? shipping.currency;
	const totals = calculateOrderTotals(lines.map((line) => ({
		...line.product,
		quantity: line.quantity,
		sale_mode: line.sale_mode
	})));
	const isDomesticCodEligible = !shipping.hasCrossBorder && (destUpper === "DZ" || destUpper === "TN");
	const paymentMode = isDomesticCodEligible ? "cod_domestic" : "manual_admin_confirmation";
	const shipmentStatus = isDomesticCodEligible ? "preparing" : "pending_confirmation";
	const shipmentStatusLabel = SHIPMENT_STATUS_LABELS[shipmentStatus];
	const trackingNumber = `HJM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
	const receiptItems = lines.map(({ product, quantity, sale_mode }) => {
		const meta = productMeta[product.code.toUpperCase()];
		const basePieceDzd = sale_mode === "retail" ? getLineUnitPrice(product, sale_mode) : getLineUnitPrice(product, sale_mode) / product.pieces_per_series;
		const resolvedUnitPrice = input.currency ? input.currency === "DZD" && meta?.manualPrices?.DZD === void 0 ? basePieceDzd : resolveProductCurrencyPrice(basePieceDzd, input.currency, meta?.manualPrices) : basePieceDzd;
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
			total_amount: Number((totalPieces * resolvedUnitPrice).toFixed(2))
		};
	});
	const smartIntlOption = getSmartIntlShippingOption(linePavilions, destUpper, roundedWeightKg, {
		weightByPavilion,
		routes
	});
	const useQoffaTraveler = Boolean(smartIntlOption?.isLightParcel && input.intl_shipping_method === "qoffa_traveler" && !linePavilions.some((p) => p !== "fr" && p !== "tr"));
	const useIntlCargoOverride = Boolean(smartIntlOption && !smartIntlOption.isLightParcel && input.intl_shipping_method === "intl_cargo");
	const effectiveShippingCost = useQoffaTraveler ? smartIntlOption.shippingCostDzd : shipping.totalShippingCost;
	const effectiveDuration = useQoffaTraveler ? smartIntlOption.estimatedDuration : useIntlCargoOverride ? smartIntlOption.estimatedDuration : shipping.estimatedDuration;
	const effectiveCarrier = useQoffaTraveler ? smartIntlOption.carrierLabel : useIntlCargoOverride ? INTL_CARGO_OPTION.label : shipping.carrier ?? void 0;
	const intlPaymentOption = shipping.hasCrossBorder && input.intl_payment_method ? INTL_PAYMENT_OPTIONS[input.intl_payment_method] : void 0;
	const computedItemsSubtotal = input.currency && input.currency !== "DZD" ? Number(receiptItems.reduce((sum, item) => sum + item.total_amount, 0).toFixed(2)) : totals.total_amount;
	const grandTotal = Number((computedItemsSubtotal + effectiveShippingCost).toFixed(2));
	const orderMode = getOrderMode(lines.map((line) => line.sale_mode));
	const formattedWilaya = input.commune && !input.wilaya.includes(input.commune) ? `${input.wilaya} — ${input.commune}` : input.wilaya;
	const shippingFields = {
		shipping_cost: effectiveShippingCost,
		shipping_duration: effectiveDuration,
		grand_total: grandTotal,
		currency: effectiveCurrency,
		has_customs_notice: shipping.hasCustomsNotice,
		customs_included: shipping.customsIncluded,
		total_weight_kg: roundedWeightKg,
		carrier: effectiveCarrier,
		payment_mode: paymentMode,
		...intlPaymentOption ? {
			payment_method_note: intlPaymentOption.label,
			intl_payment_method: intlPaymentOption.id,
			intl_payment_method_label: intlPaymentOption.label
		} : {},
		...useQoffaTraveler ? { intl_shipping_method: "qoffa_traveler" } : useIntlCargoOverride ? { intl_shipping_method: "intl_cargo" } : {},
		tracking_number: trackingNumber,
		shipment_status: shipmentStatus,
		shipment_status_label: shipmentStatusLabel,
		...input.commune ? { commune: input.commune } : {},
		...input.city ? { city: input.city } : {},
		...input.district ? { district: input.district } : {},
		...input.postal_code ? { postal_code: input.postal_code } : {},
		...dzDeliveryMethod ? {
			delivery_method: dzDeliveryMethod,
			delivery_method_label: dzDeliveryLabel
		} : {}
	};
	if (!hasSupabasePublicEnv()) {
		console.warn("[AI Studio] Supabase not configured — storing order in memory");
		const receipt = {
			order_number: `HH-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
			shop_name: input.shop_name,
			phone: input.phone,
			country: countryInfo.name,
			wilaya: formattedWilaya,
			created_at: (/* @__PURE__ */ new Date()).toISOString(),
			order_mode: orderMode,
			items: receiptItems,
			...totals,
			total_amount: computedItemsSubtotal,
			...duplicateCheck.duplicate24h ? {
				duplicate_warning: true,
				previous_order_number: duplicateCheck.previousOrderNumber
			} : {},
			...shippingFields
		};
		const orderSource = input.source ?? "direct";
		const shopId = resolveOrderShopId(receipt);
		const invoice = commerceRepo.createOrGetInvoiceFromOrder({
			...receipt,
			source: orderSource
		}, "system", shopId);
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
			const stockResult = applyStockTransitionForOrder(receipt.order_number, shipmentStatus, mockProducts);
			setTrackingStockDeducted(receipt.order_number, stockResult.stockDeducted);
		}
		const sheetsUrl = commerceRepo.getSheetsWebhookUrl(shopId);
		await Promise.allSettled([
			sendTelegramOrderNotification(receipt),
			sendOrderEmailNotification(receipt),
			sheetsUrl ? postOrderToGoogleSheets(sheetsUrl, buildSheetsPayloadFromReceipt(receipt, orderSource, invoice.factureNumber)).then((res) => {
				commerceRepo.updateSheetsSyncStatus(receipt.order_number, res.ok ? "synced" : "failed", res.error);
			}) : Promise.resolve()
		]);
		return receipt;
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: inserted, error: insertError } = await supabaseAdmin.from("orders").insert({
		shop_name: input.shop_name,
		phone: input.phone,
		wilaya: formattedWilaya,
		order_mode: orderMode,
		items: receiptItems,
		...totals
	}).select("order_number, created_at").single();
	if (insertError || !inserted) {
		console.error("Order insert failed", insertError?.message);
		throw new Error("لم نتمكن من تسجيل الطلب، حاول مرة أخرى");
	}
	const receipt = {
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
		...duplicateCheck.duplicate24h ? {
			duplicate_warning: true,
			previous_order_number: duplicateCheck.previousOrderNumber
		} : {},
		...shippingFields
	};
	const orderSource = input.source ?? "direct";
	const shopId = resolveOrderShopId(receipt);
	const invoice = commerceRepo.createOrGetInvoiceFromOrder({
		...receipt,
		source: orderSource
	}, "system", shopId);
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
		const stockResult = applyStockTransitionForOrder(receipt.order_number, shipmentStatus, products);
		setTrackingStockDeducted(receipt.order_number, stockResult.stockDeducted);
	}
	const sheetsUrl = commerceRepo.getSheetsWebhookUrl(shopId);
	await Promise.allSettled([
		sendTelegramOrderNotification(receipt),
		sendOrderEmailNotification(receipt),
		sheetsUrl ? postOrderToGoogleSheets(sheetsUrl, buildSheetsPayloadFromReceipt(receipt, orderSource, invoice.factureNumber)).then((res) => {
			commerceRepo.updateSheetsSyncStatus(receipt.order_number, res.ok ? "synced" : "failed", res.error);
		}) : Promise.resolve()
	]);
	return receipt;
}
//#endregion
export { placeOrder as n, fetchPublicProducts as t };
