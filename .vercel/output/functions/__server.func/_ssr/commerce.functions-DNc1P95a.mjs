import { C as getPavilionInfo, I as recordCommissionPaymentSchema, J as updateShopCommissionSchema, L as recordPaymentSchema, N as postOrderToGoogleSheets, O as isPreviewAdminBypassEnabled, R as registerPendingShopSchema, V as resolveOrderSubtotalsByShop, Y as updateStaffSchema, Z as validateSheetsWebhookUrl, _ as commerceRepo, b as fetchAdminProducts, c as RENTAL_PLANS, d as assertShopTrialNotExpired, f as assignShopManagerSchema, g as claimInitialAdminPassword, l as assertMallOwnerSession, n as ADMIN_WHATSAPP_NUMBER, q as updateInvoiceVersementSchema, u as assertShopSession, v as createShopWithManagerSchema, x as getAdminAuthStatusSnapshot, y as createStaffSchema } from "./ssr.mjs";
import { c as string, i as boolean, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as SHIPMENT_STATUSES, u as SHIPMENT_STATUS_LABELS } from "./shipping-core-Dttym1_c.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { b as recordOrderInSalesLedger, n as applyStockTransitionForOrder, u as getOrInitInventory } from "./operations-store.server-0l4qkI0X.mjs";
import { a as setTrackingStockDeducted, i as recordOrderTracking, r as listTrackingRecords, s as updateTrackingRecord } from "./shipping-store.server-CkJWGgPn.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { n as sendTelegramPendingShopNotification } from "./telegram.server-Ie66Gi6A.mjs";
import { i as setResponseHeader, t as getCookie } from "./request-response-Devb_O3U.mjs";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/commerce.functions-DNc1P95a.js
var SESSION_COOKIE_NAME = "hm_session";
var SESSION_COOKIE_MAX_AGE_SECONDS = 43200;
var fallbackSigningKey = randomBytes(32).toString("hex");
function getSigningSecret() {
	return process.env["SESSION_SECRET"]?.trim() || process.env["ADMIN_PANEL_PASSWORD"]?.trim() || process.env["ADMIN_PANEL"]?.trim() || fallbackSigningKey;
}
function signPayloadB64(payloadB64) {
	return createHmac("sha256", getSigningSecret()).update(payloadB64).digest("base64url");
}
function createSignedSessionCookieValue(session, ttlMs = SESSION_COOKIE_MAX_AGE_SECONDS * 1e3) {
	const payload = {
		u: session.userId,
		n: session.username,
		d: session.displayName,
		r: session.role,
		s: session.shopId,
		exp: Date.now() + ttlMs
	};
	const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
	return `${payloadB64}.${signPayloadB64(payloadB64)}`;
}
function verifySignedSessionCookieValue(raw) {
	if (!raw || typeof raw !== "string") return null;
	const dot = raw.indexOf(".");
	if (dot <= 0 || dot === raw.length - 1) return null;
	const payloadB64 = raw.slice(0, dot);
	const sig = raw.slice(dot + 1);
	if (!payloadB64 || !sig || sig.includes(".")) return null;
	const expectedSig = signPayloadB64(payloadB64);
	const actualBuf = Buffer.from(sig, "utf8");
	const expectedBuf = Buffer.from(expectedSig, "utf8");
	if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) return null;
	try {
		const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
		if (typeof parsed.u !== "string" || typeof parsed.n !== "string" || typeof parsed.d !== "string" || typeof parsed.r !== "string" || parsed.s !== null && typeof parsed.s !== "string" || typeof parsed.exp !== "number" || !Number.isFinite(parsed.exp) || Date.now() > parsed.exp) return null;
		if (![
			"mall_owner",
			"shop_owner",
			"shop_manager",
			"order_agent",
			"accountant"
		].includes(parsed.r)) return null;
		if (parsed.r === "mall_owner" && parsed.s !== null) return null;
		if (parsed.r !== "mall_owner" && !parsed.s) return null;
		return parsed;
	} catch {
		return null;
	}
}
function emitSessionCookie(session) {
	try {
		const value = createSignedSessionCookieValue(session);
		setResponseHeader("Set-Cookie", `${SESSION_COOKIE_NAME}=${value}; HttpOnly; Path=/; Max-Age=${SESSION_COOKIE_MAX_AGE_SECONDS}; SameSite=None; Secure; Partitioned`);
	} catch {}
}
function clearSessionCookie() {
	try {
		setResponseHeader("Set-Cookie", `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure; Partitioned`);
	} catch {}
}
function readVerifiedSessionCookie() {
	try {
		return verifySignedSessionCookieValue(getCookie(SESSION_COOKIE_NAME));
	} catch {
		return null;
	}
}
var tokenSchema = string().trim().min(16).max(256);
var getAdminAuthStatus_createServerFn_handler = createServerRpc({
	id: "35da1e6e0c563cae8324bbb3366ffb8a97753c96e2d5279c7c772198d3e36b30",
	name: "getAdminAuthStatus",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getAdminAuthStatus.__executeServer(opts));
var getAdminAuthStatus = createServerFn({ method: "GET" }).handler(getAdminAuthStatus_createServerFn_handler, async () => {
	return getAdminAuthStatusSnapshot();
});
var restoreCommerceSession_createServerFn_handler = createServerRpc({
	id: "e8a41af00c9ee57b90d93c1544727451ce557dff97a1b79b330a29bc2ab86661",
	name: "restoreCommerceSession",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => restoreCommerceSession.__executeServer(opts));
var restoreCommerceSession = createServerFn({ method: "POST" }).handler(restoreCommerceSession_createServerFn_handler, async () => {
	const payload = readVerifiedSessionCookie();
	if (!payload) return {
		session: null,
		products: []
	};
	const session = await commerceRepo.restoreSessionFromPayload(payload);
	if (!session) {
		clearSessionCookie();
		return {
			session: null,
			products: []
		};
	}
	return {
		session,
		products: session.shopId && (session.role === "shop_owner" || session.role === "shop_manager" || session.role === "order_agent") ? await fetchAdminProducts(session.shopId) : []
	};
});
var enterPreviewMallOwnerSession_createServerFn_handler = createServerRpc({
	id: "367e2240d876751fedacdebd1d2cbda042d3bd3ee5bbee6b2d67bb387dd8aa9f",
	name: "enterPreviewMallOwnerSession",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => enterPreviewMallOwnerSession.__executeServer(opts));
var enterPreviewMallOwnerSession = createServerFn({ method: "POST" }).handler(enterPreviewMallOwnerSession_createServerFn_handler, async () => {
	if (!isPreviewAdminBypassEnabled()) throw new Error("الدخول المباشر معطل في النسخة المنشورة، يرجى تسجيل الدخول بكلمة السر");
	await commerceRepo.seedPreviewDemoData();
	const session = commerceRepo.createMallOwnerSession("صاحب المول (معاينة)");
	const userId = commerceRepo.getSessionUserId(session.token);
	if (userId) emitSessionCookie({
		...session,
		userId
	});
	return {
		session,
		status: getAdminAuthStatusSnapshot()
	};
});
var setupInitialAdminPassword_createServerFn_handler = createServerRpc({
	id: "a23de43f52ccc4869d430b582f5a7500795146d24312d1e89f4e8796331517f5",
	name: "setupInitialAdminPassword",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => setupInitialAdminPassword.__executeServer(opts));
var setupInitialAdminPassword = createServerFn({ method: "POST" }).inputValidator((data) => object({ password: string().trim().min(8, "كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل").max(128) }).parse(data)).handler(setupInitialAdminPassword_createServerFn_handler, async ({ data }) => {
	if (!isPreviewAdminBypassEnabled()) throw new Error("تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة؛ يجب ضبطها في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).");
	claimInitialAdminPassword(data.password);
	const session = commerceRepo.createMallOwnerSession("صاحب المول");
	const userId = commerceRepo.getSessionUserId(session.token);
	if (userId) emitSessionCookie({
		...session,
		userId
	});
	return {
		session,
		status: getAdminAuthStatusSnapshot()
	};
});
var loginOwnerSession_createServerFn_handler = createServerRpc({
	id: "e54f0305a744c905c6724d148e15cf562663563f2b1954678131d502c95b56b5",
	name: "loginOwnerSession",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => loginOwnerSession.__executeServer(opts));
var loginOwnerSession = createServerFn({ method: "POST" }).inputValidator((data) => object({ password: string().trim().min(4, "أدخل كلمة سر الإدارة").max(128) }).parse(data)).handler(loginOwnerSession_createServerFn_handler, async ({ data }) => {
	const session = await commerceRepo.authenticateMallOwner(data.password);
	const userId = commerceRepo.getSessionUserId(session.token);
	if (userId) emitSessionCookie({
		...session,
		userId
	});
	return { session };
});
var loginStaffAccount_createServerFn_handler = createServerRpc({
	id: "0e57e567a4dfc946a9ca6e05d628bbcbe80757089166ce84ecfa7703bd2f08ec",
	name: "loginStaffAccount",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => loginStaffAccount.__executeServer(opts));
var loginStaffAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	username: string().trim().min(3).max(40),
	password: string().min(6).max(120)
}).parse(data)).handler(loginStaffAccount_createServerFn_handler, async ({ data }) => {
	const session = await commerceRepo.authenticateStaff(data.username, data.password);
	const userId = commerceRepo.getSessionUserId(session.token);
	if (userId) emitSessionCookie({
		...session,
		userId
	});
	return {
		session,
		products: session.shopId && (session.role === "shop_owner" || session.role === "shop_manager" || session.role === "order_agent") ? await fetchAdminProducts(session.shopId) : []
	};
});
var loginMerchantAccount_createServerFn_handler = createServerRpc({
	id: "b8c3922f863eac325d0711e8e2e0afcb81adf58c9b7ff640143c9533be65113d",
	name: "loginMerchantAccount",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => loginMerchantAccount.__executeServer(opts));
var loginMerchantAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	username: string().trim().min(3).max(40),
	password: string().min(6).max(120)
}).parse(data)).handler(loginMerchantAccount_createServerFn_handler, async ({ data }) => {
	const session = await commerceRepo.authenticateStaff(data.username, data.password);
	if (session.role === "mall_owner" || !session.shopId) {
		commerceRepo.revokeSession(session.token);
		throw new Error("هذا الحساب مخصص لبوابة صاحب المول (/admin) وليس لبوابة التجار");
	}
	const userId = commerceRepo.getSessionUserId(session.token);
	if (userId) emitSessionCookie({
		...session,
		userId
	});
	return {
		session,
		products: session.role === "shop_owner" || session.role === "shop_manager" || session.role === "order_agent" ? await fetchAdminProducts(session.shopId) : []
	};
});
var registerPendingShop_createServerFn_handler = createServerRpc({
	id: "65daf1ba0055d2a15e28ea6ff63fb663e830e96f33fad31a7bf3c16f589d6916",
	name: "registerPendingShop",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => registerPendingShop.__executeServer(opts));
var registerPendingShop = createServerFn({ method: "POST" }).inputValidator((data) => registerPendingShopSchema.parse(data)).handler(registerPendingShop_createServerFn_handler, async ({ data }) => {
	const created = await commerceRepo.registerPendingShop(data);
	const pavilion = getPavilionInfo(created.pavilion);
	const plan = RENTAL_PLANS.find((p) => p.id === created.planId);
	try {
		const planPriceLabel = plan ? plan.price === 0 ? `${plan.name} (مجانية 0 دج — ${plan.period})` : `${plan.name} (${plan.period})` : created.planName || created.planId;
		await sendTelegramPendingShopNotification({
			shopName: created.shopName,
			ownerName: created.ownerName,
			phone: created.phone,
			pavilionLabel: `${pavilion.flag} ${pavilion.label}${created.city ? ` (${created.city})` : ""}`,
			specialty: created.specialty,
			planLabel: planPriceLabel
		});
	} catch {}
	return created;
});
var logoutCommerceSession_createServerFn_handler = createServerRpc({
	id: "9350fbb87fd4e432c253d4939a62b22891f30b841ae14d2bfe3c1188ec5ee483",
	name: "logoutCommerceSession",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => logoutCommerceSession.__executeServer(opts));
var logoutCommerceSession = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: string().max(256) }).parse(data)).handler(logoutCommerceSession_createServerFn_handler, async ({ data }) => {
	if (data.token) commerceRepo.revokeSession(data.token);
	clearSessionCookie();
	return { ok: true };
});
var getMallOwnerOverview_createServerFn_handler = createServerRpc({
	id: "202fa55c631ffbe29ce80b0f607853e916dce81e73ff5786265f90414605c64d",
	name: "getMallOwnerOverview",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getMallOwnerOverview.__executeServer(opts));
var getMallOwnerOverview = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getMallOwnerOverview_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return await commerceRepo.getMallOwnerOverview();
});
var createMallShop_createServerFn_handler = createServerRpc({
	id: "5273d89b753db4b0035141cfc6d2ff6b5fe4e064838fd6a4b60730116fd95f05",
	name: "createMallShop",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => createMallShop.__executeServer(opts));
var createMallShop = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shop: createShopWithManagerSchema
}).parse(data)).handler(createMallShop_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.createShopWithManager(data.shop),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var setMallShopActive_createServerFn_handler = createServerRpc({
	id: "8c361dea9cbea71bb73f7f821a9e15d27a63a8acb86ff296edf50fca42127328",
	name: "setMallShopActive",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => setMallShopActive.__executeServer(opts));
var setMallShopActive = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	isActive: boolean()
}).parse(data)).handler(setMallShopActive_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.setShopActive(data.shopId, data.isActive),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var approvePendingMallShop_createServerFn_handler = createServerRpc({
	id: "6cb92f2b7ec80272f9a4dc17425e3c4c97204693ed08252b539c85596c49bd22",
	name: "approvePendingMallShop",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => approvePendingMallShop.__executeServer(opts));
var approvePendingMallShop = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80)
}).parse(data)).handler(approvePendingMallShop_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.setShopActive(data.shopId, true),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var rejectPendingMallShop_createServerFn_handler = createServerRpc({
	id: "b9b0c332718aff1f224f64c205813b7a58260fe0178a744046a9061336d7be79",
	name: "rejectPendingMallShop",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => rejectPendingMallShop.__executeServer(opts));
var rejectPendingMallShop = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80)
}).parse(data)).handler(rejectPendingMallShop_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.setShopActive(data.shopId, false),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var extendMallShopTrial_createServerFn_handler = createServerRpc({
	id: "05c870d0eff64613656673bc2df4594289072d0fc656cc60d3682ef2db82f04f",
	name: "extendMallShopTrial",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => extendMallShopTrial.__executeServer(opts));
var extendMallShopTrial = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	extraDays: number().int().min(1).max(365).default(30)
}).parse(data)).handler(extendMallShopTrial_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.extendShopTrial(data.shopId, data.extraDays),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var upgradeMallShopPackage_createServerFn_handler = createServerRpc({
	id: "2c0ff2c53891a5acf18da98f5957448242c3ba5d8415dab5ca50aaa39e8267ad",
	name: "upgradeMallShopPackage",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => upgradeMallShopPackage.__executeServer(opts));
var upgradeMallShopPackage = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	packageType: _enum(["monthly", "lifetime"]).default("monthly")
}).parse(data)).handler(upgradeMallShopPackage_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.upgradeShopPackage(data.shopId, data.packageType),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var setMallShopVip_createServerFn_handler = createServerRpc({
	id: "a761587acc9d4ea81a23fe19ae2315102835396e4d72c503a2f4fa79b0ccd017",
	name: "setMallShopVip",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => setMallShopVip.__executeServer(opts));
var setMallShopVip = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	isVip: boolean()
}).parse(data)).handler(setMallShopVip_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.setShopVip(data.shopId, data.isVip),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var setMallShopVerified_createServerFn_handler = createServerRpc({
	id: "aef8a5307c83789de7a024891e1500c46a8eed5c496f6b8bd5ae3b2846b5435d",
	name: "setMallShopVerified",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => setMallShopVerified.__executeServer(opts));
var setMallShopVerified = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	isVerified: boolean()
}).parse(data)).handler(setMallShopVerified_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.setShopVerified(data.shopId, data.isVerified),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var updateMallShopVerification_createServerFn_handler = createServerRpc({
	id: "5e3cd608002b6066bf79426d9826f4290d20e0d3c52c792b752b223ab103df84",
	name: "updateMallShopVerification",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => updateMallShopVerification.__executeServer(opts));
var updateMallShopVerification = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	commercialRegister: string().trim().max(100).optional(),
	nif: string().trim().max(100).optional(),
	activityProof: string().trim().max(1e3).optional()
}).parse(data)).handler(updateMallShopVerification_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.updateShopVerification({
			shopId: data.shopId,
			commercialRegister: data.commercialRegister,
			nif: data.nif,
			activityProof: data.activityProof
		}),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var setMallShopSubscriptionPaid_createServerFn_handler = createServerRpc({
	id: "71957cd8f0990c65864f7112ac5821cf74fd18df8d4761c5f87677dc4e848545",
	name: "setMallShopSubscriptionPaid",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => setMallShopSubscriptionPaid.__executeServer(opts));
var setMallShopSubscriptionPaid = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	paidThisMonth: boolean()
}).parse(data)).handler(setMallShopSubscriptionPaid_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.setShopSubscriptionPaid(data.shopId, data.paidThisMonth),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var updateMallShopCommission_createServerFn_handler = createServerRpc({
	id: "5dd00b4236f3667e668221221cb4416cde3d79151b911a579e03f3b5b4ede0cc",
	name: "updateMallShopCommission",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => updateMallShopCommission.__executeServer(opts));
var updateMallShopCommission = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	commission: updateShopCommissionSchema
}).parse(data)).handler(updateMallShopCommission_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.updateShopCommission(data.commission),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var assignMallShopManager_createServerFn_handler = createServerRpc({
	id: "1a2a11c481de46985e41cf32862f2fd6e3c83be79dddae31e56dfd0beb0c39f7",
	name: "assignMallShopManager",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => assignMallShopManager.__executeServer(opts));
var assignMallShopManager = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	manager: assignShopManagerSchema
}).parse(data)).handler(assignMallShopManager_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return {
		shop: await commerceRepo.assignShopManager(data.manager),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var recordMallCommissionPayment_createServerFn_handler = createServerRpc({
	id: "aa24a30fc03c12a842ad6781d1ab3c4883d29b407b86499fc59bc2d226907a47",
	name: "recordMallCommissionPayment",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => recordMallCommissionPayment.__executeServer(opts));
var recordMallCommissionPayment = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	payment: recordCommissionPaymentSchema
}).parse(data)).handler(recordMallCommissionPayment_createServerFn_handler, async ({ data }) => {
	const session = await assertMallOwnerSession(data.token);
	return {
		...await commerceRepo.recordCommissionPayment(data.payment, session.displayName),
		overview: await commerceRepo.getMallOwnerOverview()
	};
});
var listMallCommissionPayments_createServerFn_handler = createServerRpc({
	id: "ead2127a494604aa35b8fa750b3f4c2930469d16cd6edbc26a9e84419638febb",
	name: "listMallCommissionPayments",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => listMallCommissionPayments.__executeServer(opts));
var listMallCommissionPayments = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80)
}).parse(data)).handler(listMallCommissionPayments_createServerFn_handler, async ({ data }) => {
	await assertMallOwnerSession(data.token);
	return commerceRepo.listCommissionPayments(data.shopId);
});
var getDailySummary_createServerFn_handler = createServerRpc({
	id: "cb77d8379fbd5bade689446a42b15bfd8cca6e72c0a81dbafe1d875725eea1a9",
	name: "getDailySummary",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getDailySummary.__executeServer(opts));
var getDailySummary = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getDailySummary_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"accountant"
	]);
	const todayPrefix = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const todayOrders = listTrackingRecords(shopId).filter((o) => o.created_at.startsWith(todayPrefix)).length;
	return commerceRepo.buildDailySummary(todayOrders, shopId);
});
var getShopReferralStatus_createServerFn_handler = createServerRpc({
	id: "81fd4507ce6a0e76272818d85eec935b9d27099054c8b1c34d81cec051c74bfb",
	name: "getShopReferralStatus",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getShopReferralStatus.__executeServer(opts));
var getShopReferralStatus = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getShopReferralStatus_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"accountant"
	]);
	return await commerceRepo.getShopReferralStatus(shopId);
});
var getShopSubscriptionStatus_createServerFn_handler = createServerRpc({
	id: "af1188be3dd094275c2b1eebe5c5a3f719ee359cfe720b96823dbdfb9dcf819e",
	name: "getShopSubscriptionStatus",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getShopSubscriptionStatus.__executeServer(opts));
var getShopSubscriptionStatus = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getShopSubscriptionStatus_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent",
		"accountant"
	]);
	return await commerceRepo.getShopSubscriptionStatus(shopId);
});
var listEnrichedOrders_createServerFn_handler = createServerRpc({
	id: "d6326452391498ae0bfc56bfbbf5b8c85eeee1d1515e2ac64b2eed39f8a284e5",
	name: "listEnrichedOrders",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => listEnrichedOrders.__executeServer(opts));
var listEnrichedOrders = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(listEnrichedOrders_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent",
		"accountant"
	]);
	const attrMap = new Map(commerceRepo.listAttributions(shopId).map((a) => [a.orderNumber.toUpperCase(), a]));
	const orders = listTrackingRecords(shopId);
	const uniqueShopIds = Array.from(new Set(orders.map((o) => o.shop_id ?? shopId)));
	const shopsMap = /* @__PURE__ */ new Map();
	await Promise.all(uniqueShopIds.map(async (id) => {
		shopsMap.set(id, await commerceRepo.getShop(id));
	}));
	return orders.map((order) => {
		const attr = attrMap.get(order.order_number.toUpperCase());
		const inv = commerceRepo.getInvoiceByOrderNumber(order.order_number, shopId);
		const orderShop = shopsMap.get(order.shop_id ?? shopId);
		return {
			...order,
			source: attr?.source ?? order.source ?? "direct",
			sheets_sync_status: attr?.sheetsSyncStatus ?? order.sheets_sync_status ?? "idle",
			facture_number: inv?.factureNumber ?? order.facture_number,
			sender_name: orderShop?.name,
			sender_commercial_register: orderShop?.commercialRegister,
			sender_phone: orderShop?.phone,
			sender_city: orderShop?.city
		};
	});
});
var updateOrderStatusAuthorized_createServerFn_handler = createServerRpc({
	id: "2a29d49126ee8b8ff619f3f5692a7291b7c9ccf2ece1c9759b060dc6572dc298",
	name: "updateOrderStatusAuthorized",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => updateOrderStatusAuthorized.__executeServer(opts));
var updateOrderStatusAuthorized = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	order_number: string().trim().min(3).max(40),
	shipment_status: _enum(SHIPMENT_STATUSES)
}).parse(data)).handler(updateOrderStatusAuthorized_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	await assertShopTrialNotExpired(shopId);
	const existing = listTrackingRecords(shopId).find((r) => r.order_number.toUpperCase() === data.order_number.toUpperCase());
	if (!existing) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
	const updated = updateTrackingRecord({
		order_number: existing.order_number,
		tracking_number: existing.tracking_number,
		carrier: existing.carrier,
		shipment_status: data.shipment_status,
		payment_method_note: existing.payment_method_note
	});
	const products = await fetchAdminProducts(shopId);
	const stockResult = applyStockTransitionForOrder(updated.order_number, data.shipment_status, products);
	setTrackingStockDeducted(updated.order_number, stockResult.stockDeducted);
	if (!existing.is_direct_pos && !updated.order_number.toUpperCase().startsWith("POS-")) {
		const subtotalsByShop = resolveOrderSubtotalsByShop(updated.items ?? []);
		commerceRepo.syncOrderCommission(updated.order_number, data.shipment_status, subtotalsByShop, updated.currency);
		await commerceRepo.persistShopCommissionAccruals(updated.order_number, data.shipment_status, subtotalsByShop, updated.currency);
	}
	return {
		...updated,
		shipment_status_label: SHIPMENT_STATUS_LABELS[data.shipment_status],
		stock_deducted: stockResult.stockDeducted
	};
});
var directSaleInputSchema = object({
	customerName: string().trim().min(1, "أدخل اسم الزبون").max(100),
	customerPhone: string().trim().max(24).default(""),
	wilaya: string().trim().max(100).default("بيع مباشر — المحل"),
	paidAmount: number().min(0, "المبلغ المدفوع يجب أن يكون موجباً").max(5e7),
	note: string().trim().max(160).default(""),
	items: array(object({
		code: string().trim().toUpperCase().min(2).max(20),
		quantity: number().int().min(1).max(999),
		saleMode: _enum(["retail", "wholesale"]).default("retail")
	})).min(1, "اختر منتجاً واحداً على الأقل").max(50)
});
var getShopPosCatalog_createServerFn_handler = createServerRpc({
	id: "7deb31464adaa5e346323462f44a537f28c98b4262fc36781dc7f71ec051e906",
	name: "getShopPosCatalog",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getShopPosCatalog.__executeServer(opts));
var getShopPosCatalog = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getShopPosCatalog_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return (await fetchAdminProducts(shopId)).map((product) => {
		return {
			product,
			stockQty: getOrInitInventory(product).stockQty
		};
	});
});
var createDirectShopSale_createServerFn_handler = createServerRpc({
	id: "d9f6f3f35674fe601566d8f089bcb48ba50b35abd2307d542e38207fa78544c9",
	name: "createDirectShopSale",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => createDirectShopSale.__executeServer(opts));
var createDirectShopSale = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	sale: directSaleInputSchema
}).parse(data)).handler(createDirectShopSale_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	await assertShopTrialNotExpired(shopId);
	const products = await fetchAdminProducts(shopId);
	const productByCode = new Map(products.map((p) => [p.code.toUpperCase(), p]));
	const grouped = /* @__PURE__ */ new Map();
	for (const rawItem of data.sale.items) {
		const key = `${rawItem.code.toUpperCase()}::${rawItem.saleMode}`;
		const existing = grouped.get(key);
		if (existing) existing.quantity += rawItem.quantity;
		else grouped.set(key, {
			code: rawItem.code.toUpperCase(),
			saleMode: rawItem.saleMode,
			quantity: rawItem.quantity
		});
	}
	const totalPiecesByCode = /* @__PURE__ */ new Map();
	const receiptItems = [];
	let totalSeries = 0;
	let totalPieces = 0;
	let totalAmount = 0;
	let hasWholesale = false;
	let hasRetail = false;
	for (const entry of grouped.values()) {
		const product = productByCode.get(entry.code);
		if (!product) throw new Error(`المنتج ${entry.code} غير تابع لهذا المحل`);
		const effectiveMode = product.sale_mode === "wholesale" ? "wholesale" : product.sale_mode === "retail" ? "retail" : entry.saleMode;
		const piecesPerSeries = Math.max(1, product.pieces_per_series || 1);
		const linePieces = effectiveMode === "wholesale" ? entry.quantity * piecesPerSeries : entry.quantity;
		const unitPrice = effectiveMode === "wholesale" ? product.wholesale_price ?? product.unit_price * piecesPerSeries : product.retail_price ?? product.unit_price;
		const lineTotal = Number((unitPrice * entry.quantity).toFixed(2));
		totalPiecesByCode.set(entry.code, (totalPiecesByCode.get(entry.code) ?? 0) + linePieces);
		const inv = getOrInitInventory(product);
		const requestedForCode = totalPiecesByCode.get(entry.code) ?? linePieces;
		if (inv.stockQty < requestedForCode) throw new Error(`الكمية غير كافية في المخزون للموديل ${product.code} (${product.name}) — المتوفر: ${inv.stockQty}`);
		if (effectiveMode === "wholesale") {
			hasWholesale = true;
			totalSeries += entry.quantity;
		} else hasRetail = true;
		totalPieces += linePieces;
		totalAmount = Number((totalAmount + lineTotal).toFixed(2));
		receiptItems.push({
			product_id: product.id,
			code: product.code,
			name: product.name,
			quantity: entry.quantity,
			sale_mode: effectiveMode,
			pieces_per_series: effectiveMode === "wholesale" ? piecesPerSeries : 1,
			unit_price: unitPrice,
			total_pieces: linePieces,
			total_amount: lineTotal
		});
	}
	const paidAmount = Number(Math.max(0, data.sale.paidAmount).toFixed(2));
	const remainingDebt = Number(Math.max(0, totalAmount - paidAmount).toFixed(2));
	const rawPhone = data.sale.customerPhone.trim();
	if (remainingDebt > 0 && rawPhone.replace(/\D/g, "").length < 6) throw new Error("أدخل رقم هاتف الزبون لتسجيل المبلغ الباقي ديناً في سجله");
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const orderNumber = `POS-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
	const customerPhone = rawPhone || "0000000000";
	const orderMode = hasWholesale && hasRetail ? "mixed" : hasWholesale ? "wholesale" : "retail";
	const receipt = {
		order_number: orderNumber,
		shop_name: data.sale.customerName.trim(),
		phone: customerPhone,
		country: "الجزائر",
		wilaya: data.sale.wilaya.trim() || "بيع مباشر — المحل",
		order_mode: orderMode,
		created_at: now,
		items: receiptItems,
		total_series: totalSeries,
		total_pieces: totalPieces,
		total_amount: totalAmount,
		shipping_cost: 0,
		grand_total: totalAmount,
		currency: "DZD",
		carrier: "بيع مباشر (المحل)",
		shipment_status: "delivered",
		payment_mode: "cod_domestic",
		payment_method_note: data.sale.note.trim() || (remainingDebt > 0 ? "بيع مباشر (مع دين)" : "بيع مباشر (خالص)"),
		source: "direct"
	};
	const invoice = commerceRepo.createOrGetInvoiceFromOrder(receipt, session.displayName, shopId);
	const finalInvoice = paidAmount > 0 ? commerceRepo.updateInvoiceVersement(orderNumber, paidAmount, data.sale.note.trim() || "دفعة بيع مباشر", session.displayName, shopId) : invoice;
	commerceRepo.recordAttribution(orderNumber, "direct", shopId);
	recordOrderTracking({
		...receipt,
		facture_number: finalInvoice.factureNumber
	}, shopId);
	recordOrderInSalesLedger(receipt, productByCode, shopId);
	const stockResult = applyStockTransitionForOrder(orderNumber, "delivered", products);
	setTrackingStockDeducted(orderNumber, stockResult.stockDeducted);
	return {
		orderNumber,
		invoice: finalInvoice,
		remainingDebt,
		products
	};
});
var getOrderInvoice_createServerFn_handler = createServerRpc({
	id: "9aba61f36fd60816a3477f969cc2027cb36802126d88025839ff3edaa8b2165c",
	name: "getOrderInvoice",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getOrderInvoice.__executeServer(opts));
var getOrderInvoice = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	orderNumber: string().trim().min(3).max(40)
}).parse(data)).handler(getOrderInvoice_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent",
		"accountant"
	]);
	const shop = await commerceRepo.getShop(shopId);
	const shopMeta = {
		name: shop?.name || session.shopName || "Hadjer Global Mall",
		wilaya: shop?.city || "الجزائر",
		phone: shop?.phone || "+213 656 95 05 34"
	};
	const existing = commerceRepo.getInvoiceByOrderNumber(data.orderNumber, shopId);
	const canEditVersement = session.role === "shop_owner" || session.role === "shop_manager" || session.role === "accountant";
	if (existing) return {
		invoice: existing,
		canEditVersement,
		shopMeta
	};
	const tracking = listTrackingRecords(shopId).find((r) => r.order_number.toUpperCase() === data.orderNumber.toUpperCase());
	if (!tracking) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
	return {
		invoice: commerceRepo.createOrGetInvoiceFromOrder({
			order_number: tracking.order_number,
			shop_name: tracking.shop_name,
			phone: tracking.phone,
			country: tracking.country,
			wilaya: tracking.wilaya,
			order_mode: "retail",
			created_at: tracking.created_at,
			items: (tracking.items ?? []).map((item) => ({
				product_id: crypto.randomUUID(),
				code: item.code,
				name: item.name,
				quantity: item.quantity,
				sale_mode: "retail",
				pieces_per_series: 1,
				unit_price: item.unit_price,
				total_pieces: item.quantity,
				total_amount: item.total_amount
			})),
			total_series: 0,
			total_pieces: (tracking.items ?? []).reduce((s, i) => s + i.quantity, 0),
			total_amount: Math.max(0, tracking.grand_total - tracking.shipping_cost),
			shipping_cost: tracking.shipping_cost,
			grand_total: tracking.grand_total,
			currency: tracking.currency
		}, session.username, shopId),
		canEditVersement,
		shopMeta
	};
});
var updateInvoiceVersement_createServerFn_handler = createServerRpc({
	id: "2cca306a44e19ee00856def372cde275260d31fed46b10443c2090a52ba0880c",
	name: "updateInvoiceVersement",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => updateInvoiceVersement.__executeServer(opts));
var updateInvoiceVersement = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	payload: updateInvoiceVersementSchema
}).parse(data)).handler(updateInvoiceVersement_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"accountant"
	]);
	return commerceRepo.updateInvoiceVersement(data.payload.orderNumber, data.payload.versement, data.payload.note, session.displayName, shopId);
});
var listCustomerLedgers_createServerFn_handler = createServerRpc({
	id: "4127f54fc155b6d0fb89cf16ae440d96dc18f6e41ed2ac8714d081d260a13bc3",
	name: "listCustomerLedgers",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => listCustomerLedgers.__executeServer(opts));
var listCustomerLedgers = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(listCustomerLedgers_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"accountant"
	]);
	return commerceRepo.listCustomerLedgers(shopId);
});
var recordCustomerPayment_createServerFn_handler = createServerRpc({
	id: "e993b737016dfab7958bfd0f657c30d71cd3a4a56b9467daf664f8fc418fe2f1",
	name: "recordCustomerPayment",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => recordCustomerPayment.__executeServer(opts));
var recordCustomerPayment = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	payment: recordPaymentSchema
}).parse(data)).handler(recordCustomerPayment_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"accountant"
	]);
	return commerceRepo.recordCustomerPayment(data.payment, session.displayName, shopId);
});
var listStaffAccounts_createServerFn_handler = createServerRpc({
	id: "d40d412a0475c6f54fecd43da359f037ce988c56d831a6c63db62d897cd1c1dd",
	name: "listStaffAccounts",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => listStaffAccounts.__executeServer(opts));
var listStaffAccounts = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(listStaffAccounts_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
	return await commerceRepo.listStaff(shopId);
});
var createStaffAccount_createServerFn_handler = createServerRpc({
	id: "4fb853820c3f97099065497446db462f525a620c7b93945b5018f9f9e94dba1c",
	name: "createStaffAccount",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => createStaffAccount.__executeServer(opts));
var createStaffAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	staff: createStaffSchema
}).parse(data)).handler(createStaffAccount_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
	return await commerceRepo.createStaff(data.staff, shopId);
});
var updateStaffAccount_createServerFn_handler = createServerRpc({
	id: "d39b528b8ae7be219797015eaca321d8a42c9bb24c1e2447fc4abaa83c7a527d",
	name: "updateStaffAccount",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => updateStaffAccount.__executeServer(opts));
var updateStaffAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	update: updateStaffSchema
}).parse(data)).handler(updateStaffAccount_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
	return await commerceRepo.updateStaff(data.update, shopId);
});
var getSheetsSettings_createServerFn_handler = createServerRpc({
	id: "e9f25a99635535a88652cf6d2c9b2d12248399facc16bb2b9e845c5844d737da",
	name: "getSheetsSettings",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => getSheetsSettings.__executeServer(opts));
var getSheetsSettings = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getSheetsSettings_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const url = commerceRepo.getSheetsWebhookUrl(shopId);
	return {
		webhookUrl: url,
		configured: Boolean(url)
	};
});
var saveSheetsSettings_createServerFn_handler = createServerRpc({
	id: "c8c6b2d9f13d3d4d7f44c706aed0cf16a8066f093021b81fcec28c2f26546dda",
	name: "saveSheetsSettings",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => saveSheetsSettings.__executeServer(opts));
var saveSheetsSettings = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	webhookUrl: string().trim().max(500)
}).parse(data)).handler(saveSheetsSettings_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const saved = commerceRepo.setSheetsWebhookUrl(shopId, data.webhookUrl);
	return {
		webhookUrl: saved,
		configured: Boolean(saved)
	};
});
var testSheetsWebhook_createServerFn_handler = createServerRpc({
	id: "f871e46f01e20953319d41677cfdbdd4ceb1e642146ac96868147af645314873",
	name: "testSheetsWebhook",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => testSheetsWebhook.__executeServer(opts));
var testSheetsWebhook = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	webhookUrl: string().trim().max(500).optional()
}).parse(data)).handler(testSheetsWebhook_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const targetUrl = data.webhookUrl?.trim() || commerceRepo.getSheetsWebhookUrl(shopId);
	const check = validateSheetsWebhookUrl(targetUrl);
	if (!check.valid) throw new Error(check.error);
	if (!check.url) throw new Error("أدخل رابط Google Apps Script أولاً");
	const result = await postOrderToGoogleSheets(check.url, {
		event: "test_connection",
		order_number: "TEST-CONNECTION",
		created_at: (/* @__PURE__ */ new Date()).toISOString(),
		shop_name: session.shopName || "متجر في هاجر مول",
		phone: `+${ADMIN_WHATSAPP_NUMBER}`,
		country: "الجزائر",
		wilaya: "الجزائر",
		source: "direct",
		items_summary: "Test Google Sheets Webhook",
		total_pieces: 1,
		items_total: 0,
		shipping_cost: 0,
		grand_total: 0,
		currency: "DZD",
		status: "new"
	});
	if (!result.ok) throw new Error(result.error ?? "تعذر الاتصال بـ Google Sheets");
	return { ok: true };
});
var resyncOrderToSheets_createServerFn_handler = createServerRpc({
	id: "fa9c8e7d5dc3447cd444e93218e91853682c540a5b1e7b93a2f44ffb8b67c791",
	name: "resyncOrderToSheets",
	filename: "src/lib/commerce.functions.ts"
}, (opts) => resyncOrderToSheets.__executeServer(opts));
var resyncOrderToSheets = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	orderNumber: string().trim().min(3).max(40)
}).parse(data)).handler(resyncOrderToSheets_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	const webhookUrl = commerceRepo.getSheetsWebhookUrl(shopId);
	if (!webhookUrl) throw new Error("رابط Google Sheets غير مضبوط بعد لهذا المحل");
	const order = listTrackingRecords(shopId).find((o) => o.order_number.toUpperCase() === data.orderNumber.toUpperCase());
	if (!order) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
	const attr = commerceRepo.getAttribution(order.order_number, shopId);
	const inv = commerceRepo.getInvoiceByOrderNumber(order.order_number, shopId);
	const result = await postOrderToGoogleSheets(webhookUrl, {
		event: "order_created",
		order_number: order.order_number,
		facture_number: inv?.factureNumber,
		created_at: order.created_at,
		shop_name: order.shop_name,
		phone: order.phone,
		country: order.country,
		wilaya: order.wilaya,
		source: attr?.source ?? "direct",
		items_summary: (order.items ?? []).map((i) => `${i.name} (x${i.quantity})`).join(" | "),
		total_pieces: (order.items ?? []).reduce((s, i) => s + i.quantity, 0),
		items_total: Math.max(0, order.grand_total - order.shipping_cost),
		shipping_cost: order.shipping_cost,
		grand_total: order.grand_total,
		currency: order.currency,
		status: order.shipment_status
	});
	commerceRepo.updateSheetsSyncStatus(order.order_number, result.ok ? "synced" : "failed", result.error);
	if (!result.ok) throw new Error(result.error ?? "تعذرت المزامنة");
	return {
		ok: true,
		sheets_sync_status: "synced"
	};
});
//#endregion
export { approvePendingMallShop_createServerFn_handler, assignMallShopManager_createServerFn_handler, createDirectShopSale_createServerFn_handler, createMallShop_createServerFn_handler, createStaffAccount_createServerFn_handler, enterPreviewMallOwnerSession_createServerFn_handler, extendMallShopTrial_createServerFn_handler, getAdminAuthStatus_createServerFn_handler, getDailySummary_createServerFn_handler, getMallOwnerOverview_createServerFn_handler, getOrderInvoice_createServerFn_handler, getSheetsSettings_createServerFn_handler, getShopPosCatalog_createServerFn_handler, getShopReferralStatus_createServerFn_handler, getShopSubscriptionStatus_createServerFn_handler, listCustomerLedgers_createServerFn_handler, listEnrichedOrders_createServerFn_handler, listMallCommissionPayments_createServerFn_handler, listStaffAccounts_createServerFn_handler, loginMerchantAccount_createServerFn_handler, loginOwnerSession_createServerFn_handler, loginStaffAccount_createServerFn_handler, logoutCommerceSession_createServerFn_handler, recordCustomerPayment_createServerFn_handler, recordMallCommissionPayment_createServerFn_handler, registerPendingShop_createServerFn_handler, rejectPendingMallShop_createServerFn_handler, restoreCommerceSession_createServerFn_handler, resyncOrderToSheets_createServerFn_handler, saveSheetsSettings_createServerFn_handler, setMallShopActive_createServerFn_handler, setMallShopSubscriptionPaid_createServerFn_handler, setMallShopVerified_createServerFn_handler, setMallShopVip_createServerFn_handler, setupInitialAdminPassword_createServerFn_handler, testSheetsWebhook_createServerFn_handler, updateInvoiceVersement_createServerFn_handler, updateMallShopCommission_createServerFn_handler, updateMallShopVerification_createServerFn_handler, updateOrderStatusAuthorized_createServerFn_handler, updateStaffAccount_createServerFn_handler, upgradeMallShopPackage_createServerFn_handler };
