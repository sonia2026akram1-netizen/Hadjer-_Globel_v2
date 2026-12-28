import { Tt as createLucideIcon } from "./dist-CVSYuQSx.js";
import { a as createClientRpc, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var EyeOff = createLucideIcon("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
//#endregion
//#region src/lib/commerce.functions.ts
var getAdminAuthStatus = createServerFn({ method: "GET" }).handler(createClientRpc("35da1e6e0c563cae8324bbb3366ffb8a97753c96e2d5279c7c772198d3e36b30"));
var restoreCommerceSession = createServerFn({ method: "POST" }).handler(createClientRpc("e8a41af00c9ee57b90d93c1544727451ce557dff97a1b79b330a29bc2ab86661"));
var enterPreviewMallOwnerSession = createServerFn({ method: "POST" }).handler(createClientRpc("367e2240d876751fedacdebd1d2cbda042d3bd3ee5bbee6b2d67bb387dd8aa9f"));
createServerFn({ method: "POST" }).handler(createClientRpc("a23de43f52ccc4869d430b582f5a7500795146d24312d1e89f4e8796331517f5"));
var loginOwnerSession = createServerFn({ method: "POST" }).handler(createClientRpc("e54f0305a744c905c6724d148e15cf562663563f2b1954678131d502c95b56b5"));
var loginStaffAccount = createServerFn({ method: "POST" }).handler(createClientRpc("0e57e567a4dfc946a9ca6e05d628bbcbe80757089166ce84ecfa7703bd2f08ec"));
createServerFn({ method: "POST" }).handler(createClientRpc("b8c3922f863eac325d0711e8e2e0afcb81adf58c9b7ff640143c9533be65113d"));
var registerPendingShop = createServerFn({ method: "POST" }).handler(createClientRpc("65daf1ba0055d2a15e28ea6ff63fb663e830e96f33fad31a7bf3c16f589d6916"));
var logoutCommerceSession = createServerFn({ method: "POST" }).handler(createClientRpc("9350fbb87fd4e432c253d4939a62b22891f30b841ae14d2bfe3c1188ec5ee483"));
var getMallOwnerOverview = createServerFn({ method: "POST" }).handler(createClientRpc("202fa55c631ffbe29ce80b0f607853e916dce81e73ff5786265f90414605c64d"));
var createMallShop = createServerFn({ method: "POST" }).handler(createClientRpc("5273d89b753db4b0035141cfc6d2ff6b5fe4e064838fd6a4b60730116fd95f05"));
var setMallShopActive = createServerFn({ method: "POST" }).handler(createClientRpc("8c361dea9cbea71bb73f7f821a9e15d27a63a8acb86ff296edf50fca42127328"));
var approvePendingMallShop = createServerFn({ method: "POST" }).handler(createClientRpc("6cb92f2b7ec80272f9a4dc17425e3c4c97204693ed08252b539c85596c49bd22"));
var rejectPendingMallShop = createServerFn({ method: "POST" }).handler(createClientRpc("b9b0c332718aff1f224f64c205813b7a58260fe0178a744046a9061336d7be79"));
var extendMallShopTrial = createServerFn({ method: "POST" }).handler(createClientRpc("05c870d0eff64613656673bc2df4594289072d0fc656cc60d3682ef2db82f04f"));
var upgradeMallShopPackage = createServerFn({ method: "POST" }).handler(createClientRpc("2c0ff2c53891a5acf18da98f5957448242c3ba5d8415dab5ca50aaa39e8267ad"));
var setMallShopVip = createServerFn({ method: "POST" }).handler(createClientRpc("a761587acc9d4ea81a23fe19ae2315102835396e4d72c503a2f4fa79b0ccd017"));
createServerFn({ method: "POST" }).handler(createClientRpc("aef8a5307c83789de7a024891e1500c46a8eed5c496f6b8bd5ae3b2846b5435d"));
createServerFn({ method: "POST" }).handler(createClientRpc("5e3cd608002b6066bf79426d9826f4290d20e0d3c52c792b752b223ab103df84"));
var setMallShopSubscriptionPaid = createServerFn({ method: "POST" }).handler(createClientRpc("71957cd8f0990c65864f7112ac5821cf74fd18df8d4761c5f87677dc4e848545"));
var updateMallShopCommission = createServerFn({ method: "POST" }).handler(createClientRpc("5dd00b4236f3667e668221221cb4416cde3d79151b911a579e03f3b5b4ede0cc"));
var assignMallShopManager = createServerFn({ method: "POST" }).handler(createClientRpc("1a2a11c481de46985e41cf32862f2fd6e3c83be79dddae31e56dfd0beb0c39f7"));
var recordMallCommissionPayment = createServerFn({ method: "POST" }).handler(createClientRpc("aa24a30fc03c12a842ad6781d1ab3c4883d29b407b86499fc59bc2d226907a47"));
var listMallCommissionPayments = createServerFn({ method: "POST" }).handler(createClientRpc("ead2127a494604aa35b8fa750b3f4c2930469d16cd6edbc26a9e84419638febb"));
var getDailySummary = createServerFn({ method: "POST" }).handler(createClientRpc("cb77d8379fbd5bade689446a42b15bfd8cca6e72c0a81dbafe1d875725eea1a9"));
var getShopReferralStatus = createServerFn({ method: "POST" }).handler(createClientRpc("81fd4507ce6a0e76272818d85eec935b9d27099054c8b1c34d81cec051c74bfb"));
var getShopSubscriptionStatus = createServerFn({ method: "POST" }).handler(createClientRpc("af1188be3dd094275c2b1eebe5c5a3f719ee359cfe720b96823dbdfb9dcf819e"));
var listEnrichedOrders = createServerFn({ method: "POST" }).handler(createClientRpc("d6326452391498ae0bfc56bfbbf5b8c85eeee1d1515e2ac64b2eed39f8a284e5"));
var updateOrderStatusAuthorized = createServerFn({ method: "POST" }).handler(createClientRpc("2a29d49126ee8b8ff619f3f5692a7291b7c9ccf2ece1c9759b060dc6572dc298"));
var getShopPosCatalog = createServerFn({ method: "POST" }).handler(createClientRpc("7deb31464adaa5e346323462f44a537f28c98b4262fc36781dc7f71ec051e906"));
var createDirectShopSale = createServerFn({ method: "POST" }).handler(createClientRpc("d9f6f3f35674fe601566d8f089bcb48ba50b35abd2307d542e38207fa78544c9"));
var getOrderInvoice = createServerFn({ method: "POST" }).handler(createClientRpc("9aba61f36fd60816a3477f969cc2027cb36802126d88025839ff3edaa8b2165c"));
var updateInvoiceVersement = createServerFn({ method: "POST" }).handler(createClientRpc("2cca306a44e19ee00856def372cde275260d31fed46b10443c2090a52ba0880c"));
var listCustomerLedgers = createServerFn({ method: "POST" }).handler(createClientRpc("4127f54fc155b6d0fb89cf16ae440d96dc18f6e41ed2ac8714d081d260a13bc3"));
var recordCustomerPayment = createServerFn({ method: "POST" }).handler(createClientRpc("e993b737016dfab7958bfd0f657c30d71cd3a4a56b9467daf664f8fc418fe2f1"));
var listStaffAccounts = createServerFn({ method: "POST" }).handler(createClientRpc("d40d412a0475c6f54fecd43da359f037ce988c56d831a6c63db62d897cd1c1dd"));
var createStaffAccount = createServerFn({ method: "POST" }).handler(createClientRpc("4fb853820c3f97099065497446db462f525a620c7b93945b5018f9f9e94dba1c"));
var updateStaffAccount = createServerFn({ method: "POST" }).handler(createClientRpc("d39b528b8ae7be219797015eaca321d8a42c9bb24c1e2447fc4abaa83c7a527d"));
var getSheetsSettings = createServerFn({ method: "POST" }).handler(createClientRpc("e9f25a99635535a88652cf6d2c9b2d12248399facc16bb2b9e845c5844d737da"));
var saveSheetsSettings = createServerFn({ method: "POST" }).handler(createClientRpc("c8c6b2d9f13d3d4d7f44c706aed0cf16a8066f093021b81fcec28c2f26546dda"));
var testSheetsWebhook = createServerFn({ method: "POST" }).handler(createClientRpc("f871e46f01e20953319d41677cfdbdd4ceb1e642146ac96868147af645314873"));
var resyncOrderToSheets = createServerFn({ method: "POST" }).handler(createClientRpc("fa9c8e7d5dc3447cd444e93218e91853682c540a5b1e7b93a2f44ffb8b67c791"));
//#endregion
export { setMallShopActive as A, EyeOff as B, recordCustomerPayment as C, restoreCommerceSession as D, rejectPendingMallShop as E, updateMallShopCommission as F, updateOrderStatusAuthorized as I, updateStaffAccount as L, setMallShopVip as M, testSheetsWebhook as N, resyncOrderToSheets as O, updateInvoiceVersement as P, upgradeMallShopPackage as R, logoutCommerceSession as S, registerPendingShop as T, listEnrichedOrders as _, createStaffAccount as a, loginOwnerSession as b, getAdminAuthStatus as c, getOrderInvoice as d, getSheetsSettings as f, listCustomerLedgers as g, getShopSubscriptionStatus as h, createMallShop as i, setMallShopSubscriptionPaid as j, saveSheetsSettings as k, getDailySummary as l, getShopReferralStatus as m, assignMallShopManager as n, enterPreviewMallOwnerSession as o, getShopPosCatalog as p, createDirectShopSale as r, extendMallShopTrial as s, approvePendingMallShop as t, getMallOwnerOverview as u, listMallCommissionPayments as v, recordMallCommissionPayment as w, loginStaffAccount as x, listStaffAccounts as y, Eye as z };
