import { I as recordCommissionPaymentSchema, J as updateShopCommissionSchema, L as recordPaymentSchema, R as registerPendingShopSchema, Y as updateStaffSchema, f as assignShopManagerSchema, q as updateInvoiceVersementSchema, v as createShopWithManagerSchema, y as createStaffSchema } from "./ssr.mjs";
import { c as string, i as boolean, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as SHIPMENT_STATUSES } from "./shipping-core-Dttym1_c.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-Wk1qECDc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/commerce.functions-DjsQoeJP.js
var tokenSchema = string().trim().min(16).max(256);
var getAdminAuthStatus = createServerFn({ method: "GET" }).handler(createSsrRpc("35da1e6e0c563cae8324bbb3366ffb8a97753c96e2d5279c7c772198d3e36b30"));
var restoreCommerceSession = createServerFn({ method: "POST" }).handler(createSsrRpc("e8a41af00c9ee57b90d93c1544727451ce557dff97a1b79b330a29bc2ab86661"));
var enterPreviewMallOwnerSession = createServerFn({ method: "POST" }).handler(createSsrRpc("367e2240d876751fedacdebd1d2cbda042d3bd3ee5bbee6b2d67bb387dd8aa9f"));
createServerFn({ method: "POST" }).inputValidator((data) => object({ password: string().trim().min(8, "كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل").max(128) }).parse(data)).handler(createSsrRpc("a23de43f52ccc4869d430b582f5a7500795146d24312d1e89f4e8796331517f5"));
var loginOwnerSession = createServerFn({ method: "POST" }).inputValidator((data) => object({ password: string().trim().min(4, "أدخل كلمة سر الإدارة").max(128) }).parse(data)).handler(createSsrRpc("e54f0305a744c905c6724d148e15cf562663563f2b1954678131d502c95b56b5"));
var loginStaffAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	username: string().trim().min(3).max(40),
	password: string().min(6).max(120)
}).parse(data)).handler(createSsrRpc("0e57e567a4dfc946a9ca6e05d628bbcbe80757089166ce84ecfa7703bd2f08ec"));
createServerFn({ method: "POST" }).inputValidator((data) => object({
	username: string().trim().min(3).max(40),
	password: string().min(6).max(120)
}).parse(data)).handler(createSsrRpc("b8c3922f863eac325d0711e8e2e0afcb81adf58c9b7ff640143c9533be65113d"));
var registerPendingShop = createServerFn({ method: "POST" }).inputValidator((data) => registerPendingShopSchema.parse(data)).handler(createSsrRpc("65daf1ba0055d2a15e28ea6ff63fb663e830e96f33fad31a7bf3c16f589d6916"));
var logoutCommerceSession = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: string().max(256) }).parse(data)).handler(createSsrRpc("9350fbb87fd4e432c253d4939a62b22891f30b841ae14d2bfe3c1188ec5ee483"));
var getMallOwnerOverview = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("202fa55c631ffbe29ce80b0f607853e916dce81e73ff5786265f90414605c64d"));
var createMallShop = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shop: createShopWithManagerSchema
}).parse(data)).handler(createSsrRpc("5273d89b753db4b0035141cfc6d2ff6b5fe4e064838fd6a4b60730116fd95f05"));
var setMallShopActive = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	isActive: boolean()
}).parse(data)).handler(createSsrRpc("8c361dea9cbea71bb73f7f821a9e15d27a63a8acb86ff296edf50fca42127328"));
var approvePendingMallShop = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80)
}).parse(data)).handler(createSsrRpc("6cb92f2b7ec80272f9a4dc17425e3c4c97204693ed08252b539c85596c49bd22"));
var rejectPendingMallShop = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80)
}).parse(data)).handler(createSsrRpc("b9b0c332718aff1f224f64c205813b7a58260fe0178a744046a9061336d7be79"));
var extendMallShopTrial = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	extraDays: number().int().min(1).max(365).default(30)
}).parse(data)).handler(createSsrRpc("05c870d0eff64613656673bc2df4594289072d0fc656cc60d3682ef2db82f04f"));
var upgradeMallShopPackage = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	packageType: _enum(["monthly", "lifetime"]).default("monthly")
}).parse(data)).handler(createSsrRpc("2c0ff2c53891a5acf18da98f5957448242c3ba5d8415dab5ca50aaa39e8267ad"));
var setMallShopVip = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	isVip: boolean()
}).parse(data)).handler(createSsrRpc("a761587acc9d4ea81a23fe19ae2315102835396e4d72c503a2f4fa79b0ccd017"));
createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	isVerified: boolean()
}).parse(data)).handler(createSsrRpc("aef8a5307c83789de7a024891e1500c46a8eed5c496f6b8bd5ae3b2846b5435d"));
createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	commercialRegister: string().trim().max(100).optional(),
	nif: string().trim().max(100).optional(),
	activityProof: string().trim().max(1e3).optional()
}).parse(data)).handler(createSsrRpc("5e3cd608002b6066bf79426d9826f4290d20e0d3c52c792b752b223ab103df84"));
var setMallShopSubscriptionPaid = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80),
	paidThisMonth: boolean()
}).parse(data)).handler(createSsrRpc("71957cd8f0990c65864f7112ac5821cf74fd18df8d4761c5f87677dc4e848545"));
var updateMallShopCommission = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	commission: updateShopCommissionSchema
}).parse(data)).handler(createSsrRpc("5dd00b4236f3667e668221221cb4416cde3d79151b911a579e03f3b5b4ede0cc"));
var assignMallShopManager = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	manager: assignShopManagerSchema
}).parse(data)).handler(createSsrRpc("1a2a11c481de46985e41cf32862f2fd6e3c83be79dddae31e56dfd0beb0c39f7"));
var recordMallCommissionPayment = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	payment: recordCommissionPaymentSchema
}).parse(data)).handler(createSsrRpc("aa24a30fc03c12a842ad6781d1ab3c4883d29b407b86499fc59bc2d226907a47"));
var listMallCommissionPayments = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	shopId: string().trim().min(2).max(80)
}).parse(data)).handler(createSsrRpc("ead2127a494604aa35b8fa750b3f4c2930469d16cd6edbc26a9e84419638febb"));
var getDailySummary = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("cb77d8379fbd5bade689446a42b15bfd8cca6e72c0a81dbafe1d875725eea1a9"));
var getShopReferralStatus = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("81fd4507ce6a0e76272818d85eec935b9d27099054c8b1c34d81cec051c74bfb"));
var getShopSubscriptionStatus = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("af1188be3dd094275c2b1eebe5c5a3f719ee359cfe720b96823dbdfb9dcf819e"));
var listEnrichedOrders = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("d6326452391498ae0bfc56bfbbf5b8c85eeee1d1515e2ac64b2eed39f8a284e5"));
var updateOrderStatusAuthorized = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	order_number: string().trim().min(3).max(40),
	shipment_status: _enum(SHIPMENT_STATUSES)
}).parse(data)).handler(createSsrRpc("2a29d49126ee8b8ff619f3f5692a7291b7c9ccf2ece1c9759b060dc6572dc298"));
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
var getShopPosCatalog = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("7deb31464adaa5e346323462f44a537f28c98b4262fc36781dc7f71ec051e906"));
var createDirectShopSale = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	sale: directSaleInputSchema
}).parse(data)).handler(createSsrRpc("d9f6f3f35674fe601566d8f089bcb48ba50b35abd2307d542e38207fa78544c9"));
var getOrderInvoice = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	orderNumber: string().trim().min(3).max(40)
}).parse(data)).handler(createSsrRpc("9aba61f36fd60816a3477f969cc2027cb36802126d88025839ff3edaa8b2165c"));
var updateInvoiceVersement = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	payload: updateInvoiceVersementSchema
}).parse(data)).handler(createSsrRpc("2cca306a44e19ee00856def372cde275260d31fed46b10443c2090a52ba0880c"));
var listCustomerLedgers = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("4127f54fc155b6d0fb89cf16ae440d96dc18f6e41ed2ac8714d081d260a13bc3"));
var recordCustomerPayment = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	payment: recordPaymentSchema
}).parse(data)).handler(createSsrRpc("e993b737016dfab7958bfd0f657c30d71cd3a4a56b9467daf664f8fc418fe2f1"));
var listStaffAccounts = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("d40d412a0475c6f54fecd43da359f037ce988c56d831a6c63db62d897cd1c1dd"));
var createStaffAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	staff: createStaffSchema
}).parse(data)).handler(createSsrRpc("4fb853820c3f97099065497446db462f525a620c7b93945b5018f9f9e94dba1c"));
var updateStaffAccount = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	update: updateStaffSchema
}).parse(data)).handler(createSsrRpc("d39b528b8ae7be219797015eaca321d8a42c9bb24c1e2447fc4abaa83c7a527d"));
var getSheetsSettings = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(createSsrRpc("e9f25a99635535a88652cf6d2c9b2d12248399facc16bb2b9e845c5844d737da"));
var saveSheetsSettings = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	webhookUrl: string().trim().max(500)
}).parse(data)).handler(createSsrRpc("c8c6b2d9f13d3d4d7f44c706aed0cf16a8066f093021b81fcec28c2f26546dda"));
var testSheetsWebhook = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	webhookUrl: string().trim().max(500).optional()
}).parse(data)).handler(createSsrRpc("f871e46f01e20953319d41677cfdbdd4ceb1e642146ac96868147af645314873"));
var resyncOrderToSheets = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	orderNumber: string().trim().min(3).max(40)
}).parse(data)).handler(createSsrRpc("fa9c8e7d5dc3447cd444e93218e91853682c540a5b1e7b93a2f44ffb8b67c791"));
//#endregion
export { setMallShopActive as A, recordCustomerPayment as C, restoreCommerceSession as D, rejectPendingMallShop as E, updateMallShopCommission as F, updateOrderStatusAuthorized as I, updateStaffAccount as L, setMallShopVip as M, testSheetsWebhook as N, resyncOrderToSheets as O, updateInvoiceVersement as P, upgradeMallShopPackage as R, logoutCommerceSession as S, registerPendingShop as T, listEnrichedOrders as _, createStaffAccount as a, loginOwnerSession as b, getAdminAuthStatus as c, getOrderInvoice as d, getSheetsSettings as f, listCustomerLedgers as g, getShopSubscriptionStatus as h, createMallShop as i, setMallShopSubscriptionPaid as j, saveSheetsSettings as k, getDailySummary as l, getShopReferralStatus as m, assignMallShopManager as n, enterPreviewMallOwnerSession as o, getShopPosCatalog as p, createDirectShopSale as r, extendMallShopTrial as s, approvePendingMallShop as t, getMallOwnerOverview as u, listMallCommissionPayments as v, recordMallCommissionPayment as w, loginStaffAccount as x, listStaffAccounts as y };
