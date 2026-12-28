import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Ct as localizeStatus, Et as require_jsx_runtime, J as cn, Ot as require_react, St as localizeStaffRole, Tt as createLucideIcon, bt as localizeShipmentStatus, dt as localizeHighlightTag, ft as localizeOrderSource, gt as localizeReferralAlert, ht as localizeProductName, lt as localizeCountryName, ot as localizeCategory, q as Button, rt as useLanguage, vt as localizeSaleMode, wt as X } from "./dist-CVSYuQSx.js";
import { a as createClientRpc, n as useServerFn, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
import { t as Link } from "./link-B7VqbjB3.js";
import { M as useQueryClient } from "./mutation-CjcUfm9U.js";
import { t as useMutation } from "./useMutation-DYsVxLCb.js";
import { A as CircleCheck, D as translateChatMessageWithGemini, E as suggestSellerReplyWithGemini, M as useQuery, O as Receipt, S as parseInvoiceMessage, _ as encodeInvoiceMessage, a as readStoredShopLogo, c as getAdminChatUnreadCount, d as markAdminChatThreadRead, f as replyAdminChatThread, g as compressChatImageFile, h as SELLER_QUICK_REPLIES_I18N, i as processLogoFileToDataUrl, j as CheckCheck, k as Languages, n as getShopInitial, o as saveStoredShopLogo, r as normalizeShopLogoKey, s as subscribeShopLogo, t as ChatInvoiceCard, u as listAdminChatThreads, v as formatChatTime, w as subscribeChatUpdated, x as notifyChatUpdated } from "./chat-invoice-card-DqD4-uBr.js";
import { a as catalogQueryOptions, i as subscribeMerchantVerification, r as saveMerchantVerification, t as getMerchantVerification } from "./merchant-verification-GBAfk1gI.js";
import { c as highlightOptions, l as saleModeLabels, n as categoryOptions, r as clothingSubcategoryOptions, u as statusLabels } from "./catalog-core-DGtxdEaG.js";
import { n as BadgeCheck, t as VerifiedMerchantBadge } from "./verified-merchant-badge-agplzTDF.js";
import { t as Banknote } from "./banknote-DBVj8_wt.js";
import { i as Check, n as formatMarketPrice } from "./pricing-DzMaewXv.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CwpL_7Bc.js";
import { n as Layers, r as Copy, t as Share2 } from "./share-2-BSI3f1h4.js";
import { n as CreditCard, t as TriangleAlert } from "./triangle-alert-ChM82quh.js";
import { B as EyeOff, C as recordCustomerPayment, I as updateOrderStatusAuthorized, L as updateStaffAccount, N as testSheetsWebhook, O as resyncOrderToSheets, P as updateInvoiceVersement, _ as listEnrichedOrders, a as createStaffAccount, d as getOrderInvoice, f as getSheetsSettings, g as listCustomerLedgers, h as getShopSubscriptionStatus, k as saveSheetsSettings, l as getDailySummary, m as getShopReferralStatus, p as getShopPosCatalog, r as createDirectShopSale, y as listStaffAccounts, z as Eye } from "./commerce.functions-D_qFs4Oy.js";
import { t as FileText } from "./file-text-KRE8Go9Q.js";
import { a as generateRandomModelCode, c as require_browser, d as buildOfficialInvoiceFromTracking, f as E, i as generateAutoModelCode, l as INVOICE_COPY, n as buildQrDataUrl, o as getCode128Bars, p as Printer, r as extractScannedProductCode, s as renderBarcodeLabelPng, t as PrintableInvoiceDialog } from "./printable-invoice-dialog-BtEbgCxH.js";
import { t as LockKeyhole } from "./lock-keyhole-16NEHwCE.js";
import { t as LogOut } from "./log-out-DdYLa_qD.js";
import { t as Minus } from "./minus-CMhldHTU.js";
import { t as Package } from "./package-GdzSLGCQ.js";
import { t as Send } from "./send-DC6h8jEP.js";
import { t as ShieldCheck } from "./shield-check-BZYJrqKd.js";
import { t as Trash2 } from "./trash-2-CErUL45x.js";
import { D as getProductShop, E as getProductPavilion, F as MANAGED_SHOP_STAFF_ROLES, I as isShopTrialExpired, N as ADMIN_WHATSAPP_DISPLAY, P as ADMIN_WHATSAPP_NUMBER, d as getCountryInfo, i as DEFAULT_ROUTE_TABLE, m as getDefaultProductWeightKg, o as SHIPMENT_STATUSES, p as getDefaultProductShippingMeta, s as SHIPPING_CURRENCIES, t as CORE_ORDER_STATUSES } from "./shipping-core-DmLNdsWW.js";
import { n as useShippingConfig } from "./shipping-config-provider-D5Zdic72.js";
import { a as markMerchantThreadRead, c as sendMerchantSupabaseReply, d as subscribeChatRealtime, l as signInCustomer, n as isSafeChatImageSrc, o as requestPasswordReset, p as validateChatImageFile, r as listMerchantChatThreads, t as getOwnedShopRecord } from "./supabase-chat-DT7dGsVW.js";
import { A as toast, C as useCustomerAuth, D as DialogDescription, E as DialogContent, F as Square, G as LoaderCircle, H as MessageCircle, I as Sparkles, L as ShoppingBag, M as UserRound, N as Truck, O as DialogHeader, P as Store, R as Search, T as Dialog, V as Mic, X as Earth, Y as Globe, Z as Download, _ as LanguageMenuButton, d as canvasToCompressedFile, et as Camera, f as compressImageFile, h as useVoiceRecorder, j as Users, k as DialogTitle, nt as ArrowLeft, p as formatBytesCompact, tt as ArrowRight, w as Input, z as Plus } from "./index-BCCYsoId.js";
import { t as Label } from "./label-DCLfa-O2.js";
import { i as generateProductDescriptionWithGemini, n as analyzeProductVoiceWithGemini, r as auditProductQualityWithGemini, t as analyzeProductImageWithGemini } from "./ai-listing.functions-CLb145AQ.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Ban = createLucideIcon("ban", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M4.929 4.929 19.07 19.071",
	key: "196cmz"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CameraOff = createLucideIcon("camera-off", [
	["path", {
		d: "M14.564 14.558a3 3 0 1 1-4.122-4.121",
		key: "1rnrzw"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175",
		key: "1x3arw"
	}],
	["path", {
		d: "M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344",
		key: "1i84u0"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardList = createLucideIcon("clipboard-list", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "M12 11h4",
		key: "1jrz19"
	}],
	["path", {
		d: "M12 16h4",
		key: "n85exb"
	}],
	["path", {
		d: "M8 11h.01",
		key: "1dfujw"
	}],
	["path", {
		d: "M8 16h.01",
		key: "18s6g9"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheckCorner = createLucideIcon("file-check-corner", [
	["path", {
		d: "M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6",
		key: "g5mvt7"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "m14 20 2 2 4-4",
		key: "15kota"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileDown = createLucideIcon("file-down", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M12 18v-6",
		key: "17g6i2"
	}],
	["path", {
		d: "m9 15 3 3 3-3",
		key: "1npd3o"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Gift = createLucideIcon("gift", [
	["path", {
		d: "M12 7v14",
		key: "1akyts"
	}],
	["path", {
		d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",
		key: "1sqzm4"
	}],
	["path", {
		d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",
		key: "kc0143"
	}],
	["rect", {
		x: "3",
		y: "7",
		width: "18",
		height: "4",
		rx: "1",
		key: "1hberx"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ImagePlus = createLucideIcon("image-plus", [
	["path", {
		d: "M16 5h6",
		key: "1vod17"
	}],
	["path", {
		d: "M19 2v6",
		key: "4bpg5p"
	}],
	["path", {
		d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",
		key: "1ue2ih"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link2 = createLucideIcon("link-2", [
	["path", {
		d: "M9 17H7A5 5 0 0 1 7 7h2",
		key: "8i5ue5"
	}],
	["path", {
		d: "M15 7h2a5 5 0 1 1 0 10h-2",
		key: "1b9ql8"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12",
		key: "1jonct"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Megaphone = createLucideIcon("megaphone", [
	["path", {
		d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
		key: "q8bfy3"
	}],
	["path", {
		d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",
		key: "1853fq"
	}],
	["path", {
		d: "M8 6v8",
		key: "15ugcq"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var QrCode = createLucideIcon("qr-code", [
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "3",
		rx: "1",
		key: "1tu5fj"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "16",
		y: "3",
		rx: "1",
		key: "1v8r4q"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "1x03jg"
	}],
	["path", {
		d: "M21 16h-3a2 2 0 0 0-2 2v3",
		key: "177gqh"
	}],
	["path", {
		d: "M21 21v.01",
		key: "ents32"
	}],
	["path", {
		d: "M12 7v3a2 2 0 0 1-2 2H7",
		key: "8crl2c"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M12 3h.01",
		key: "n36tog"
	}],
	["path", {
		d: "M12 16v.01",
		key: "133mhm"
	}],
	["path", {
		d: "M16 12h1",
		key: "1slzba"
	}],
	["path", {
		d: "M21 12v.01",
		key: "1lwtk9"
	}],
	["path", {
		d: "M12 21v-1",
		key: "1880an"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCw = createLucideIcon("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ScanLine = createLucideIcon("scan-line", [
	["path", {
		d: "M3 7V5a2 2 0 0 1 2-2h2",
		key: "aa7l1z"
	}],
	["path", {
		d: "M17 3h2a2 2 0 0 1 2 2v2",
		key: "4qcy5o"
	}],
	["path", {
		d: "M21 17v2a2 2 0 0 1-2 2h-2",
		key: "6vwrx8"
	}],
	["path", {
		d: "M7 21H5a2 2 0 0 1-2-2v-2",
		key: "ioqczr"
	}],
	["path", {
		d: "M7 12h10",
		key: "b7w52i"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sheet = createLucideIcon("sheet", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["line", {
		x1: "3",
		x2: "21",
		y1: "9",
		y2: "9",
		key: "1vqk6q"
	}],
	["line", {
		x1: "3",
		x2: "21",
		y1: "15",
		y2: "15",
		key: "o2sbyz"
	}],
	["line", {
		x1: "9",
		x2: "9",
		y1: "9",
		y2: "21",
		key: "1ib60c"
	}],
	["line", {
		x1: "15",
		x2: "15",
		y1: "9",
		y2: "21",
		key: "1n26ft"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldBan = createLucideIcon("shield-ban", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m4.243 5.21 14.39 12.472",
	key: "1c9a7c"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shield = createLucideIcon("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShoppingCart = createLucideIcon("shopping-cart", [
	["circle", {
		cx: "8",
		cy: "21",
		r: "1",
		key: "jimo8o"
	}],
	["circle", {
		cx: "19",
		cy: "21",
		r: "1",
		key: "13723u"
	}],
	["path", {
		d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
		key: "9zh506"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sun = createLucideIcon("sun", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "4",
		key: "4exip2"
	}],
	["path", {
		d: "M12 2v2",
		key: "tus03m"
	}],
	["path", {
		d: "M12 20v2",
		key: "1lh1kg"
	}],
	["path", {
		d: "m4.93 4.93 1.41 1.41",
		key: "149t6j"
	}],
	["path", {
		d: "m17.66 17.66 1.41 1.41",
		key: "ptbguv"
	}],
	["path", {
		d: "M2 12h2",
		key: "1t8f8n"
	}],
	["path", {
		d: "M20 12h2",
		key: "1q8mjw"
	}],
	["path", {
		d: "m6.34 17.66-1.41 1.41",
		key: "1m8zz5"
	}],
	["path", {
		d: "m19.07 4.93-1.41 1.41",
		key: "1shlcs"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Tag = createLucideIcon("tag", [["path", {
	d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
	key: "vktsd0"
}], ["circle", {
	cx: "7.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "kqv944"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingUp = createLucideIcon("trending-up", [["path", {
	d: "M16 7h6v6",
	key: "box55l"
}], ["path", {
	d: "m22 7-8.5 8.5-5-5L2 17",
	key: "1t1m79"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCheck = createLucideIcon("user-check", [
	["path", {
		d: "m16 11 2 2 4-4",
		key: "9rsbq5"
	}],
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserX = createLucideIcon("user-x", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["line", {
		x1: "17",
		x2: "22",
		y1: "8",
		y2: "13",
		key: "3nzzx3"
	}],
	["line", {
		x1: "22",
		x2: "17",
		y1: "8",
		y2: "13",
		key: "1swrse"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UsersRound = createLucideIcon("users-round", [
	["path", {
		d: "M18 21a8 8 0 0 0-16 0",
		key: "3ypg7q"
	}],
	["circle", {
		cx: "10",
		cy: "8",
		r: "5",
		key: "o932ke"
	}],
	["path", {
		d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",
		key: "10s06x"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wallet = createLucideIcon("wallet", [["path", {
	d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
	key: "18etb6"
}], ["path", {
	d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
	key: "xoc0q4"
}]]);
//#endregion
//#region src/lib/session-handoff.ts
var pendingOwnerSession = null;
function setPendingMallOwnerSession(session) {
	pendingOwnerSession = session.role === "mall_owner" && session.shopId === null ? session : null;
}
function consumePendingMallOwnerSession() {
	const session = pendingOwnerSession;
	pendingOwnerSession = null;
	return session;
}
//#endregion
//#region src/lib/admin.functions.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
createServerFn({ method: "POST" }).handler(createClientRpc("be89d9609832320cde8bceea123c378285db708e3ed11c71c8c450e6d25627f9"));
var upsertAdminProduct = createServerFn({ method: "POST" }).handler(createClientRpc("5531a0135ee81507b0e495a270d3ce8472d5051d8c02110013b2cce4d1b6e863"));
var setAdminProductVisibility = createServerFn({ method: "POST" }).handler(createClientRpc("38a22b9b2e2dcb9f65513519259dba2e736f1a4a812fc56d72741299ce80c1f8"));
var uploadAdminProductImage = createServerFn({ method: "POST" }).handler(createClientRpc("4def36c8e4e702895a848ae0dde670ea0b13ae14b8bb5d60773b54bea2c0c9b6"));
var getAdminShippingData = createServerFn({ method: "POST" }).handler(createClientRpc("7aab450cbd29c6deea6a4cdd1bc9a4e2cbf7fe2b2b894bea1b71d893a9595668"));
var saveAdminShippingRoute = createServerFn({ method: "POST" }).handler(createClientRpc("4569c9bd09eb8bcd47d359ed5c86d45643bdef6cb659463281fbb82166df92cd"));
var saveAdminProductShipping = createServerFn({ method: "POST" }).handler(createClientRpc("6754ccd8a06f613797860c6e78ac853c4d7883aec242abd911f21e96ad82d4d4"));
var updateAdminShipmentTracking = createServerFn({ method: "POST" }).handler(createClientRpc("9526824b52649e774b54aa145c7af129e5e4b72ac9e80b604264689a1b81efbf"));
var publishOrderToSharedTransport = createServerFn({ method: "POST" }).handler(createClientRpc("725cb75d94a7e91b17ef14ecec026c8dbac19354ff076c2cfd3a8924653129ad"));
var getAdminOperationsData = createServerFn({ method: "POST" }).handler(createClientRpc("441d85999d1709ea993e8004f4d9c2fb9ec835002b65e321209f68bb2677d90f"));
var saveAdminInventoryItem = createServerFn({ method: "POST" }).handler(createClientRpc("cf349317d5916c3dc454462c6033c26ad6e50d9bcbb5e88894d264f52627987c"));
var getAdminProductCostMap = createServerFn({ method: "POST" }).handler(createClientRpc("55f3d14feaea2c3860f0aa5613f88ca40751e0899c51fc4342a28e70b1c2ccc6"));
var getDailyCashRegister = createServerFn({ method: "POST" }).handler(createClientRpc("d414e8db97e09ef1bd5caa8fc92011a2341b6f782126a87d1f3b59e011924277"));
var closeDailyCashRegister = createServerFn({ method: "POST" }).handler(createClientRpc("aeee6692d3fba9e5390e82e6f0d6970036a9002059f9349de0f04683182956ec"));
var blockAdminPhone = createServerFn({ method: "POST" }).handler(createClientRpc("bdf7049fee7a7cca98558bee36780654d0749ca634746435d3689b93fc543ea1"));
var unblockAdminPhone = createServerFn({ method: "POST" }).handler(createClientRpc("4a9e0a45d83f081cc7862a5b67c3b2a7a21ff7e48b8e38d5a2deb46dd6d3232e"));
var removeAdminAbandonedCart = createServerFn({ method: "POST" }).handler(createClientRpc("92558a598bea4fbb33ccaeb6f86bac2f1fc54f93ced903d5242fa0b912f2018e"));
var saveAdminPixels = createServerFn({ method: "POST" }).handler(createClientRpc("3c0d594f5ae28ca5810bc95c8b3bce654adae61e05da2584d2e52b1d60a2deca"));
//#endregion
//#region src/components/admin-chat-inbox.tsx
var import_jsx_runtime = require_jsx_runtime();
var INBOX_COPY = {
	ar: {
		sellerDefaultName: "صاحب المحل",
		sendReplyFailed: "تعذر إرسال الرد",
		translateFailed: "تعذر ترجمة الرسالة حالياً",
		noMessagesToAnalyze: "لا توجد رسائل نصية لتحليلها بعد.",
		aiSuggestFailed: "تعذر اقتراح رد ذكي حالياً",
		prepareImageFailed: "تعذر تجهيز الصورة",
		customOrderFallback: "طلب خاص",
		invoiceSentSuccess: "تم إرسال بطاقة تأكيد الطلب / الفاتورة للزبون",
		headerTitle: "💬 رسائل الزبائن",
		chatsCountSuffix: "محادثة",
		emptyTitle: "لا توجد رسائل جديدة بعد",
		emptyDesc: "عندما يضغط أي زبون على زر «تواصل مع البائع» من صفحة المحل أو تفاصيل المنتج، ستظهر محادثته هنا فوراً لترد عليه وترسل له بطاقة تأكيد الطلب.",
		invoicePreview: "🧾 بطاقة تأكيد طلب / فاتورة",
		photoPreview: "📷 صورة",
		selectThreadHint: "اختر محادثة من القائمة لعرضها والرد",
		backToListAria: "العودة للقائمة",
		onlineInMall: "متصل في محادثة المول",
		closeInvoiceBtn: "إغلاق الفاتورة",
		createInvoiceBtn: "إنشاء فاتورة / طلب",
		topicProductLabel: "المنتج موضوع المحادثة:",
		youSeller: "أنت (البائع)",
		customerPhotoAlt: "صورة من الزبون",
		translatedLabel: "مترجمة",
		translateBtn: "ترجمة",
		readReceiptAria: "تمت القراءة",
		invoiceBuilderTitle: "إنشاء بطاقة تأكيد طلب / فاتورة تفاعلية",
		closeAria: "إغلاق",
		invProductLabel: "اسم المنتج / البيان",
		invProductPlaceholder: "مثال: فستان سهرة ساتان فاخر",
		invQtyLabel: "الكمية",
		invUnitPriceLabel: "سعر الوحدة (دج)",
		invShippingLabel: "رسوم التوصيل (دج)",
		invNoteLabel: "ملاحظة (المقاس / اللون)",
		invNotePlaceholder: "اختياري...",
		invTotalPrefix: "الإجمالي:",
		invSendBtn: "إرسال الفاتورة داخل المحادثة",
		aiSuggestionTitle: "اقتراح الرد الذكي بـ Gemini (تم وضعه في خانة الكتابة)",
		aiPrepareInvoiceBtn: "تجهيز الفاتورة المقترحة تلقائياً",
		aiSuggestBtn: "اقتراح رد ذكي",
		readyPhotoAlt: "صورة جاهزة للإرسال",
		attachedPhotoHint: "صورة مرفقة — اضغط «إرسال» لإرسالها الآن",
		removePhotoAria: "إزالة الصورة",
		invoiceTriggerAria: "إنشاء بطاقة تأكيد طلب أو فاتورة",
		replyPlaceholder: "اكتب ردك للزبون...",
		sendBtn: "إرسال",
		previewDialogAria: "معاينة الصورة",
		closePreviewAria: "إغلاق المعاينة",
		fullPhotoAlt: "صورة الزبون بالحجم الكامل"
	},
	fr: {
		sellerDefaultName: "Vendeur",
		sendReplyFailed: "Impossible d'envoyer la réponse",
		translateFailed: "Traduction indisponible pour le moment",
		noMessagesToAnalyze: "Aucun message texte à analyser pour le moment.",
		aiSuggestFailed: "Impossible de suggérer une réponse IA pour le moment",
		prepareImageFailed: "Impossible de préparer l'image",
		customOrderFallback: "Commande personnalisée",
		invoiceSentSuccess: "Bon de confirmation / facture envoyé au client",
		headerTitle: "💬 Messages clients",
		chatsCountSuffix: "conversation(s)",
		emptyTitle: "Aucun nouveau message pour le moment",
		emptyDesc: "Lorsqu'un client clique sur « Contacter le vendeur », sa discussion s'affiche ici instantanément.",
		invoicePreview: "🧾 Bon de confirmation / Facture",
		photoPreview: "📷 Photo",
		selectThreadHint: "Sélectionnez une discussion dans la liste pour répondre",
		backToListAria: "Retour à la liste",
		onlineInMall: "En ligne dans la messagerie",
		closeInvoiceBtn: "Fermer la facture",
		createInvoiceBtn: "Créer facture / bon",
		topicProductLabel: "Produit concerné :",
		youSeller: "Vous (Vendeur)",
		customerPhotoAlt: "Photo du client",
		translatedLabel: "Traduit",
		translateBtn: "Traduire",
		readReceiptAria: "Lu",
		invoiceBuilderTitle: "Créer un bon de confirmation / facture",
		closeAria: "Fermer",
		invProductLabel: "Produit / Désignation",
		invProductPlaceholder: "Ex : Robe de soirée satin",
		invQtyLabel: "Quantité",
		invUnitPriceLabel: "Prix unitaire (DZD)",
		invShippingLabel: "Frais de livraison (DZD)",
		invNoteLabel: "Note (taille / couleur)",
		invNotePlaceholder: "Optionnel...",
		invTotalPrefix: "Total :",
		invSendBtn: "Envoyer la facture dans le chat",
		aiSuggestionTitle: "Suggestion Gemini (ajoutée au champ de saisie)",
		aiPrepareInvoiceBtn: "Préparer la facture suggérée",
		aiSuggestBtn: "Suggérer une réponse IA",
		readyPhotoAlt: "Image prête à envoyer",
		attachedPhotoHint: "Image jointe — cliquez sur « Envoyer »",
		removePhotoAria: "Retirer l'image",
		invoiceTriggerAria: "Créer une facture ou bon de commande",
		replyPlaceholder: "Écrivez votre réponse au client...",
		sendBtn: "Envoyer",
		previewDialogAria: "Aperçu de l'image",
		closePreviewAria: "Fermer l'aperçu",
		fullPhotoAlt: "Image client en taille réelle"
	},
	en: {
		sellerDefaultName: "Shop Owner",
		sendReplyFailed: "Could not send reply",
		translateFailed: "Could not translate message right now",
		noMessagesToAnalyze: "No text messages to analyze yet.",
		aiSuggestFailed: "Could not suggest a smart reply right now",
		prepareImageFailed: "Could not prepare image",
		customOrderFallback: "Custom Order",
		invoiceSentSuccess: "Order confirmation card / invoice sent to customer",
		headerTitle: "💬 Customer Messages",
		chatsCountSuffix: "chat(s)",
		emptyTitle: "No new messages yet",
		emptyDesc: "When a buyer clicks \"Contact Seller\" from your shop or product page, their chat appears here instantly.",
		invoicePreview: "🧾 Order Confirmation / Invoice",
		photoPreview: "📷 Photo",
		selectThreadHint: "Select a conversation from the list to reply",
		backToListAria: "Back to list",
		onlineInMall: "Online in Mall Chat",
		closeInvoiceBtn: "Close Invoice",
		createInvoiceBtn: "Create Invoice / Order",
		topicProductLabel: "Discussed product:",
		youSeller: "You (Seller)",
		customerPhotoAlt: "Customer photo",
		translatedLabel: "Translated",
		translateBtn: "Translate",
		readReceiptAria: "Read",
		invoiceBuilderTitle: "Create Interactive Order Confirmation / Invoice",
		closeAria: "Close",
		invProductLabel: "Product Name / Item",
		invProductPlaceholder: "e.g. Luxury Satin Evening Dress",
		invQtyLabel: "Quantity",
		invUnitPriceLabel: "Unit Price (DZD)",
		invShippingLabel: "Delivery Fee (DZD)",
		invNoteLabel: "Note (Size / Color)",
		invNotePlaceholder: "Optional...",
		invTotalPrefix: "Total:",
		invSendBtn: "Send Invoice in Chat",
		aiSuggestionTitle: "Gemini Smart Reply Suggestion (placed in composer)",
		aiPrepareInvoiceBtn: "Auto-fill Suggested Invoice",
		aiSuggestBtn: "Smart Reply",
		readyPhotoAlt: "Photo ready to send",
		attachedPhotoHint: "Image attached — press \"Send\" to deliver",
		removePhotoAria: "Remove image",
		invoiceTriggerAria: "Create order confirmation or invoice",
		replyPlaceholder: "Write your reply to customer...",
		sendBtn: "Send",
		previewDialogAria: "Image preview",
		closePreviewAria: "Close preview",
		fullPhotoAlt: "Full-size customer photo"
	},
	tr: {
		sellerDefaultName: "Mağaza Sahibi",
		sendReplyFailed: "Yanıt gönderilemedi",
		translateFailed: "Mesaj şu anda çevrilemedi",
		noMessagesToAnalyze: "Henüz analiz edilecek metin mesajı yok.",
		aiSuggestFailed: "Şu anda akıllı yanıt önerilemedi",
		prepareImageFailed: "Görsel hazırlanamadı",
		customOrderFallback: "Özel Sipariş",
		invoiceSentSuccess: "Sipariş onay kartı / fatura müşteriye gönderildi",
		headerTitle: "💬 Müşteri Mesajları",
		chatsCountSuffix: "sohbet",
		emptyTitle: "Henüz yeni mesaj yok",
		emptyDesc: "Bir müşteri mağaza veya ürün sayfasından «Satıcıyla İletişime Geç» düğmesine tıkladığında sohbeti anında burada görünür.",
		invoicePreview: "🧾 Sipariş Onayı / Fatura",
		photoPreview: "📷 Fotoğraf",
		selectThreadHint: "Görüntülemek ve yanıtlamak için listeden bir sohbet seçin",
		backToListAria: "Listeye dön",
		onlineInMall: "Mağaza sohbetinde çevrimiçi",
		closeInvoiceBtn: "Faturayı Kapat",
		createInvoiceBtn: "Fatura / Sipariş Oluştur",
		topicProductLabel: "Sohbet konusu ürün:",
		youSeller: "Siz (Satıcı)",
		customerPhotoAlt: "Müşteri fotoğrafı",
		translatedLabel: "Çevrildi",
		translateBtn: "Çevir",
		readReceiptAria: "Okundu",
		invoiceBuilderTitle: "Etkileşimli Sipariş Onayı / Fatura Oluştur",
		closeAria: "Kapat",
		invProductLabel: "Ürün Adı / Açıklama",
		invProductPlaceholder: "Örn: Lüks Saten Gece Elbisesi",
		invQtyLabel: "Adet",
		invUnitPriceLabel: "Birim Fiyat (DZD)",
		invShippingLabel: "Teslimat Ücreti (DZD)",
		invNoteLabel: "Not (Beden / Renk)",
		invNotePlaceholder: "İsteğe bağlı...",
		invTotalPrefix: "Toplam:",
		invSendBtn: "Sohbette Faturayı Gönder",
		aiSuggestionTitle: "Gemini Akıllı Yanıt Önerisi (metin kutusuna eklendi)",
		aiPrepareInvoiceBtn: "Önerilen Faturayı Otomatik Doldur",
		aiSuggestBtn: "Akıllı Yanıt Öner",
		readyPhotoAlt: "Gönderilmeye hazır fotoğraf",
		attachedPhotoHint: "Fotoğraf eklendi — göndermek için «Gönder»e basın",
		removePhotoAria: "Fotoğrafı kaldır",
		invoiceTriggerAria: "Sipariş onayı veya fatura oluştur",
		replyPlaceholder: "Müşteriye yanıtınızı yazın...",
		sendBtn: "Gönder",
		previewDialogAria: "Görsel önizleme",
		closePreviewAria: "Önizlemeyi kapat",
		fullPhotoAlt: "Tam boyutlu müşteri fotoğrafı"
	},
	zh: {
		sellerDefaultName: "店主",
		sendReplyFailed: "无法发送回复",
		translateFailed: "暂时无法翻译此消息",
		noMessagesToAnalyze: "暂无可分析的文本消息。",
		aiSuggestFailed: "暂时无法生成智能回复建议",
		prepareImageFailed: "无法处理图片",
		customOrderFallback: "定制订单",
		invoiceSentSuccess: "已向顾客发送订单确认卡 / 发票",
		headerTitle: "💬 顾客消息",
		chatsCountSuffix: "段对话",
		emptyTitle: "暂无新消息",
		emptyDesc: "当顾客在店铺或商品详情页点击「联系卖家」时，对话将立即显示在这里。",
		invoicePreview: "🧾 订单确认卡 / 发票",
		photoPreview: "📷 图片",
		selectThreadHint: "请从左侧列表选择一段对话进行回复",
		backToListAria: "返回列表",
		onlineInMall: "商城在线聊天",
		closeInvoiceBtn: "关闭发票",
		createInvoiceBtn: "创建发票 / 订单",
		topicProductLabel: "咨询商品：",
		youSeller: "您（卖家）",
		customerPhotoAlt: "顾客发送的图片",
		translatedLabel: "已翻译",
		translateBtn: "翻译",
		readReceiptAria: "已读",
		invoiceBuilderTitle: "创建交互式订单确认卡 / 发票",
		closeAria: "关闭",
		invProductLabel: "商品名称 / 明细",
		invProductPlaceholder: "例如：高定缎面晚礼服",
		invQtyLabel: "数量",
		invUnitPriceLabel: "单价 (DZD)",
		invShippingLabel: "配送费 (DZD)",
		invNoteLabel: "备注（尺码 / 颜色）",
		invNotePlaceholder: "可选...",
		invTotalPrefix: "总计：",
		invSendBtn: "在聊天中发送发票",
		aiSuggestionTitle: "Gemini 智能回复建议（已填入输入框）",
		aiPrepareInvoiceBtn: "自动填入建议发票",
		aiSuggestBtn: "智能回复建议",
		readyPhotoAlt: "待发送图片",
		attachedPhotoHint: "已附带图片 — 点击「发送」即可发出",
		removePhotoAria: "移除图片",
		invoiceTriggerAria: "创建订单确认卡或发票",
		replyPlaceholder: "输入给顾客的回复...",
		sendBtn: "发送",
		previewDialogAria: "图片预览",
		closePreviewAria: "关闭预览",
		fullPhotoAlt: "顾客图片原图"
	}
};
function AdminChatInbox({ token, shopId, onUnreadChange }) {
	const { locale, dir, t } = useLanguage();
	const ui = INBOX_COPY[locale];
	const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
	const quickReplies = SELLER_QUICK_REPLIES_I18N[locale];
	const { user, loading: authLoading, configured, signOut } = useCustomerAuth();
	const queryClient = useQueryClient();
	const effectiveShopId = shopId?.trim() || "dar-hadjer-dz";
	const listLocalThreadsFn = useServerFn(listAdminChatThreads);
	const replyLocalThreadFn = useServerFn(replyAdminChatThread);
	const markLocalReadFn = useServerFn(markAdminChatThreadRead);
	const translateFn = useServerFn(translateChatMessageWithGemini);
	const suggestReplyFn = useServerFn(suggestSellerReplyWithGemini);
	const [selectedThreadId, setSelectedThreadId] = (0, import_react.useState)(null);
	const [replyDraft, setReplyDraft] = (0, import_react.useState)("");
	const [pendingImage, setPendingImage] = (0, import_react.useState)(null);
	const [preparingImage, setPreparingImage] = (0, import_react.useState)(false);
	const [zoomImageUrl, setZoomImageUrl] = (0, import_react.useState)(null);
	const [translatedByMsgId, setTranslatedByMsgId] = (0, import_react.useState)({});
	const [translatingMsgId, setTranslatingMsgId] = (0, import_react.useState)(null);
	const [aiSuggestLoading, setAiSuggestLoading] = (0, import_react.useState)(false);
	const [aiSuggestion, setAiSuggestion] = (0, import_react.useState)(null);
	const bottomRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const [invoiceOpen, setInvoiceOpen] = (0, import_react.useState)(false);
	const [invProductName, setInvProductName] = (0, import_react.useState)("");
	const [invQuantity, setInvQuantity] = (0, import_react.useState)("1");
	const [invUnitPrice, setInvUnitPrice] = (0, import_react.useState)("0");
	const [invShipping, setInvShipping] = (0, import_react.useState)("600");
	const [invNote, setInvNote] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [forgotMode, setForgotMode] = (0, import_react.useState)(false);
	const [authSubmitting, setAuthSubmitting] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [resetSent, setResetSent] = (0, import_react.useState)(false);
	const ownerCheckQuery = useQuery({
		queryKey: [
			"shop-owner-record",
			effectiveShopId,
			user?.id ?? "guest"
		],
		enabled: configured && Boolean(user?.id),
		queryFn: () => getOwnedShopRecord(user.id, effectiveShopId),
		staleTime: 6e4
	});
	const isAuthorizedOwner = configured ? Boolean(ownerCheckQuery.data) : true;
	const sellerDisplayName = configured ? ownerCheckQuery.data?.shop_name?.trim() || ui.sellerDefaultName : ui.sellerDefaultName;
	const queryKey = (0, import_react.useMemo)(() => [
		"admin-chat-threads",
		configured ? "sb" : "local",
		effectiveShopId,
		user?.id ?? "local"
	], [
		configured,
		effectiveShopId,
		user?.id
	]);
	const inboxQuery = useQuery({
		queryKey,
		enabled: configured ? Boolean(user?.id) && isAuthorizedOwner : true,
		queryFn: () => configured ? listMerchantChatThreads(effectiveShopId) : listLocalThreadsFn({ data: { token } }),
		refetchInterval: isAuthorizedOwner ? 8e3 : false
	});
	(0, import_react.useEffect)(() => {
		if (!isAuthorizedOwner) return;
		if (configured) return subscribeChatRealtime({
			channelKey: `shop-${effectiveShopId}`,
			shopId: effectiveShopId,
			onChange: () => {
				queryClient.invalidateQueries({ queryKey });
			}
		});
		return subscribeChatUpdated(() => {
			queryClient.invalidateQueries({ queryKey });
		});
	}, [
		configured,
		isAuthorizedOwner,
		effectiveShopId,
		queryClient,
		queryKey
	]);
	const threads = (0, import_react.useMemo)(() => inboxQuery.data?.threads ?? [], [inboxQuery.data?.threads]);
	const totalUnread = inboxQuery.data?.totalUnread ?? 0;
	(0, import_react.useEffect)(() => {
		onUnreadChange?.(totalUnread);
	}, [totalUnread, onUnreadChange]);
	const activeThread = (0, import_react.useMemo)(() => {
		if (!selectedThreadId) return null;
		return threads.find((thread) => thread.id === selectedThreadId) ?? null;
	}, [threads, selectedThreadId]);
	const markReadMutation = useMutation({
		mutationFn: (threadId) => configured ? markMerchantThreadRead(threadId) : markLocalReadFn({ data: {
			token,
			threadId
		} }),
		onSuccess: (_res, threadId) => {
			queryClient.setQueryData(queryKey, (current) => {
				if (!current) return current;
				const nextThreads = current.threads.map((item) => item.id === threadId ? {
					...item,
					unreadBySeller: 0
				} : item);
				return {
					threads: nextThreads,
					totalUnread: nextThreads.reduce((sum, item) => sum + item.unreadBySeller, 0)
				};
			});
			if (!configured) notifyChatUpdated(effectiveShopId);
		}
	});
	const replyMutation = useMutation({
		mutationFn: async ({ threadId, text, imageDataUrl }) => {
			const clientMessageId = `smsg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
			if (configured) {
				if (!user) throw new Error(t("inboxMerchantSignInTitle"));
				return sendMerchantSupabaseReply({
					threadId,
					sellerUserId: user.id,
					sellerName: sellerDisplayName,
					text,
					imageDataUrl,
					clientMessageId
				});
			}
			const updated = await replyLocalThreadFn({ data: {
				token,
				threadId,
				text,
				...imageDataUrl ? { imageUrl: imageDataUrl } : {},
				clientMessageId
			} });
			notifyChatUpdated(effectiveShopId);
			const latestMsg = updated.messages[updated.messages.length - 1];
			if (!latestMsg) throw new Error(ui.sendReplyFailed);
			return latestMsg;
		},
		onSuccess: (createdMsg, variables) => {
			setReplyDraft("");
			setPendingImage(null);
			setInvoiceOpen(false);
			queryClient.setQueryData(queryKey, (current) => {
				if (!current) return current;
				const nextThreads = current.threads.map((item) => item.id === variables.threadId ? {
					...item,
					messages: [...item.messages, createdMsg],
					unreadBySeller: 0,
					updatedAt: createdMsg.createdAt
				} : item).sort((a, b) => b.updatedAt > a.updatedAt ? 1 : -1);
				return {
					threads: nextThreads,
					totalUnread: nextThreads.reduce((sum, item) => sum + item.unreadBySeller, 0)
				};
			});
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : ui.sendReplyFailed);
		}
	});
	const handleOpenThread = (thread) => {
		setSelectedThreadId(thread.id);
		setInvoiceOpen(false);
		setAiSuggestion(null);
		setInvProductName(thread.product?.name ?? "");
		setInvUnitPrice(String(thread.product?.unitPrice ?? 0));
		setInvQuantity("1");
		setInvShipping("600");
		setInvNote("");
		if (thread.unreadBySeller > 0) markReadMutation.mutate(thread.id);
	};
	const handleTranslateCustomerMsg = async (msgId, text) => {
		if (!text.trim() || translatingMsgId) return;
		setTranslatingMsgId(msgId);
		try {
			const res = await translateFn({ data: {
				text,
				targetLocale: locale
			} });
			setTranslatedByMsgId((prev) => ({
				...prev,
				[msgId]: res.translatedText
			}));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : ui.translateFailed);
		} finally {
			setTranslatingMsgId(null);
		}
	};
	const handleSuggestSellerReply = async () => {
		if (!activeThread || aiSuggestLoading) return;
		const recentMsgs = activeThread.messages.filter((m) => m.text.trim().length > 0 && !parseInvoiceMessage(m.text)).slice(-15).map((m) => ({
			role: m.senderRole,
			text: m.text.slice(0, 1e3)
		}));
		if (recentMsgs.length === 0) {
			toast.info(ui.noMessagesToAnalyze);
			return;
		}
		setAiSuggestLoading(true);
		setAiSuggestion(null);
		try {
			const res = await suggestReplyFn({ data: {
				token,
				shopName: sellerDisplayName,
				...activeThread.product?.code ? { productCode: activeThread.product.code } : {},
				...activeThread.product?.name ? { productName: activeThread.product.name } : {},
				...typeof activeThread.product?.unitPrice === "number" ? { productPrice: activeThread.product.unitPrice } : {},
				messages: recentMsgs,
				locale
			} });
			setAiSuggestion(res);
			if (res.suggestedReply) setReplyDraft(res.suggestedReply);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : ui.aiSuggestFailed);
		} finally {
			setAiSuggestLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!activeThread) return;
		bottomRef.current?.scrollIntoView?.({
			behavior: "smooth",
			block: "end"
		});
	}, [activeThread, activeThread?.messages.length]);
	const handleFileSelected = async (file) => {
		if (!file) return;
		const validationError = validateChatImageFile(file, locale);
		if (validationError) {
			toast.error(validationError);
			return;
		}
		setPreparingImage(true);
		try {
			const compressed = await compressChatImageFile(file, 960, locale);
			setPendingImage(compressed);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : ui.prepareImageFailed);
		} finally {
			setPreparingImage(false);
		}
	};
	const handleSendReply = (text) => {
		if (!activeThread) return;
		const clean = text.trim();
		const img = pendingImage ?? void 0;
		if (!clean && !img || replyMutation.isPending || preparingImage) return;
		replyMutation.mutate({
			threadId: activeThread.id,
			text: clean,
			imageDataUrl: img
		});
	};
	const handleSubmitReply = (event) => {
		event.preventDefault();
		handleSendReply(replyDraft);
	};
	const handleSendInvoice = (event) => {
		event.preventDefault();
		if (!activeThread) return;
		const qty = Math.max(1, Math.floor(Number(invQuantity) || 1));
		const unit = Math.max(0, Number(invUnitPrice) || 0);
		const shipping = Math.max(0, Number(invShipping) || 0);
		const cleanProductName = invProductName.trim() || activeThread.product?.name || ui.customOrderFallback;
		const encoded = encodeInvoiceMessage({
			orderRef: `HM-${String(Date.now()).slice(-5)}`,
			productName: cleanProductName,
			...activeThread.product?.code ? { productCode: activeThread.product.code } : {},
			quantity: qty,
			unitPrice: unit,
			shippingCost: shipping,
			...invNote.trim() ? { note: invNote.trim() } : {},
			status: "pending",
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		replyMutation.mutate({
			threadId: activeThread.id,
			text: encoded
		});
		toast.success(ui.invoiceSentSuccess);
	};
	const handleMerchantAuth = async (event) => {
		event.preventDefault();
		setAuthError(null);
		setResetSent(false);
		setAuthSubmitting(true);
		try {
			if (forgotMode) {
				await requestPasswordReset(email, locale);
				setResetSent(true);
				toast.success(t("authResetLinkSent"));
			} else {
				await signInCustomer({
					email,
					password,
					locale
				});
				setPassword("");
			}
		} catch (err) {
			setAuthError(err instanceof Error ? err.message : t("authGenericError"));
		} finally {
			setAuthSubmitting(false);
		}
	};
	const handleCopyUserId = async () => {
		if (!user?.id) return;
		try {
			await navigator.clipboard.writeText(user.id);
			toast.success(t("inboxUserIdCopied"));
		} catch {
			toast.error(t("authGenericError"));
		}
	};
	const handleSignOut = async () => {
		try {
			await signOut();
			queryClient.removeQueries({ queryKey: ["admin-chat-threads"] });
			queryClient.removeQueries({ queryKey: ["shop-owner-record"] });
			setSelectedThreadId(null);
			toast.success(t("authSignedOutToast"));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("authGenericError"));
		}
	};
	const invoiceGrandTotal = Math.max(1, Number(invQuantity) || 1) * Math.max(0, Number(invUnitPrice) || 0) + Math.max(0, Number(invShipping) || 0);
	const confirmedRefs = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const msg of activeThread?.messages ?? []) if (msg.senderRole === "customer" && (msg.text.includes("تم تأكيد الطلب رقم #") || msg.text.startsWith("✓") && /#[A-Za-z0-9-]+/.test(msg.text))) {
			const match = /#([A-Za-z0-9-]+)/.exec(msg.text);
			if (match?.[1]) set.add(match[1]);
		}
		return set;
	}, [activeThread?.messages]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-6 overflow-hidden rounded-3xl border border-gold/40 bg-card shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-gold/25 bg-ink px-4 py-3 text-champagne sm:px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5 text-gold" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold sm:text-base",
							children: ui.headerTitle
						}),
						totalUnread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-testid": "inbox-unread-counter",
							className: "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white shadow-sm tabular-nums",
							children: totalUnread
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [isAuthorizedOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-champagne/75 tabular-nums",
						children: [
							threads.length,
							" ",
							ui.chatsCountSuffix
						]
					}), configured && user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleSignOut(),
						className: "inline-flex items-center gap-1 rounded-full border border-gold/40 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-champagne transition hover:border-gold hover:bg-white/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("authSignOutBtn") })]
					})]
				})]
			}),
			configured && (authLoading || user && ownerCheckQuery.isLoading) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid min-h-[360px] place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-7 animate-spin text-gold" })
			}) : configured && !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex min-h-[360px] flex-col items-center justify-center px-4 py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => void handleMerchantAuth(e),
					className: "w-full max-w-sm space-y-3 rounded-2xl border border-gold/30 bg-muted/20 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-ink",
								children: forgotMode ? t("authForgotPasswordTitle") : t("inboxMerchantSignInTitle")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] leading-5 text-muted-foreground",
								children: forgotMode ? t("authForgotPasswordDesc") : t("inboxMerchantSignInDesc")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "email",
							required: true,
							dir: "ltr",
							autoComplete: "email",
							value: email,
							onChange: (e) => setEmail(e.target.value),
							placeholder: t("authEmailPlaceholder"),
							className: "h-10 rounded-xl border-gold/40 bg-background text-base sm:text-xs"
						}),
						!forgotMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							required: true,
							dir: "ltr",
							autoComplete: "current-password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							placeholder: t("authPasswordLabel"),
							className: "h-10 rounded-xl border-gold/40 bg-background text-base sm:text-xs"
						}),
						authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] text-red-700",
							children: authError
						}),
						resetSent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-800",
							children: t("authResetLinkSent")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: authSubmitting,
							className: "h-10 w-full rounded-full border border-gold bg-ink text-xs font-bold text-champagne hover:bg-ink/90",
							children: [authSubmitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "me-2 size-4 animate-spin text-gold" }), forgotMode ? t("authSendResetLinkBtn") : t("authTabSignIn")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setForgotMode((prev) => !prev);
								setAuthError(null);
								setResetSent(false);
							},
							className: "block w-full text-center text-[11px] font-semibold text-gold hover:underline",
							children: forgotMode ? t("authBackToSignIn") : t("authForgotPasswordLink")
						})
					]
				})
			}) : configured && !isAuthorizedOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-[340px] flex-col items-center justify-center px-6 py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 place-items-center rounded-full border border-gold/35 bg-champagne/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "size-6 text-gold" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-4 text-sm font-bold text-ink",
						children: t("inboxNotShopOwnerTitle")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-md text-xs leading-6 text-muted-foreground",
						children: t("inboxNotShopOwnerDesc")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-gold/35 bg-muted/30 px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							dir: "ltr",
							className: "font-mono text-xs text-ink",
							children: user?.id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => void handleCopyUserId(),
							className: "h-7 gap-1 rounded-full text-[11px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3" }), t("inboxCopyUserId")]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-[11px] text-muted-foreground",
						children: ["shop_id: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							dir: "ltr",
							children: effectiveShopId
						})]
					})
				]
			}) : inboxQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid min-h-[360px] place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-7 animate-spin text-gold" })
			}) : threads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-[340px] flex-col items-center justify-center px-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 place-items-center rounded-full border border-gold/35 bg-champagne/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-7 text-gold" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-4 text-sm font-bold text-ink",
						children: ui.emptyTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-sm text-xs leading-6 text-muted-foreground",
						children: ui.emptyDesc
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-h-[500px] md:grid-cols-[320px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("divide-y divide-border overflow-y-auto border-e border-border md:block", activeThread ? "hidden" : "block"),
					children: threads.map((thread) => {
						const lastMsg = thread.messages[thread.messages.length - 1];
						const lastIsInvoice = Boolean(lastMsg?.text && parseInvoiceMessage(lastMsg.text));
						const isActive = activeThread?.id === thread.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleOpenThread(thread),
							className: cn("flex w-full items-start gap-3 p-3.5 text-start transition hover:bg-champagne/15", isActive && "border-s-2 border-s-gold bg-champagne/25"),
							children: [thread.product?.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: thread.product.image,
								alt: thread.product.name,
								className: "size-12 shrink-0 rounded-xl border border-gold/35 object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 shrink-0 place-items-center rounded-xl border border-gold/35 bg-ink text-champagne",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5 text-gold" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs font-extrabold text-ink",
											children: thread.customerName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 text-[10px] text-muted-foreground tabular-nums",
											children: lastMsg ? formatChatTime(lastMsg.createdAt, locale) : ""
										})]
									}),
									thread.product && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 flex items-center gap-1 truncate text-[10px] font-bold text-gold",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-3 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: thread.product.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												dir: "ltr",
												className: "shrink-0 opacity-80",
												children: [
													"(",
													thread.product.code,
													")"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-[11px] text-muted-foreground",
											children: lastIsInvoice ? ui.invoicePreview : lastMsg ? lastMsg.text || (lastMsg.imageUrl ? ui.photoPreview : "") : ""
										}), thread.unreadBySeller > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white tabular-nums",
											children: thread.unreadBySeller
										})]
									})
								]
							})]
						}, thread.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("flex min-h-[500px] flex-col", activeThread ? "flex" : "hidden md:flex"),
					children: !activeThread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col items-center justify-center p-6 text-center text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-8 text-gold/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs font-semibold",
							children: ui.selectThreadHint
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 border-b bg-muted/40 px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": ui.backToListAria,
									onClick: () => setSelectedThreadId(null),
									className: "grid size-8 shrink-0 place-items-center rounded-full border bg-background md:hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackIcon, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-10 shrink-0 place-items-center rounded-full border border-gold/45 bg-ink text-champagne",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5 text-gold" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-extrabold text-ink",
										children: activeThread.customerName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-[10.5px] text-emerald-600 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.onlineInMall })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									"data-testid": "toggle-invoice-builder-btn",
									onClick: () => setInvoiceOpen((prev) => !prev),
									className: "h-8 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: invoiceOpen ? ui.closeInvoiceBtn : ui.createInvoiceBtn })]
								})
							]
						}),
						activeThread.product && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-3 border-b border-gold/30 bg-gradient-to-l from-champagne/30 via-champagne/15 to-background px-4 py-2.5",
							children: [activeThread.product.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: activeThread.product.image,
								alt: activeThread.product.name,
								className: "size-12 shrink-0 rounded-xl border-2 border-gold/50 object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-12 shrink-0 place-items-center rounded-xl border border-gold/40 bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-5 text-gold" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-extrabold text-gold",
										children: ui.topicProductLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-extrabold text-ink",
										children: activeThread.product.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "font-mono font-semibold",
											children: activeThread.product.code
										}), typeof activeThread.product.unitPrice === "number" && activeThread.product.unitPrice > 0 ? ` • ${formatMarketPrice(activeThread.product.unitPrice, "DZD", locale)}` : ""]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col gap-2.5 overflow-y-auto bg-muted/20 p-4",
							children: [activeThread.messages.map((msg) => {
								const isSeller = msg.senderRole === "seller";
								const safeImg = isSafeChatImageSrc(msg.imageUrl) ? msg.imageUrl : void 0;
								const invoice = msg.text ? parseInvoiceMessage(msg.text) : null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("flex flex-col", isSeller ? "items-start" : "items-end"),
									children: [invoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatInvoiceCard, {
										invoice,
										viewerRole: "seller",
										confirmed: confirmedRefs.has(invoice.orderRef)
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: cn("max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 shadow-xs", isSeller ? "rounded-ts-sm bg-ink text-champagne" : "rounded-te-sm border border-gold/35 bg-card text-foreground"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mb-0.5 text-[10px] font-bold text-gold",
												children: isSeller ? ui.youSeller : msg.senderName
											}),
											safeImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setZoomImageUrl(safeImg),
												className: cn("block overflow-hidden rounded-xl", msg.text && "mb-1.5"),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImg,
													alt: ui.customerPhotoAlt,
													className: "max-h-56 w-full rounded-xl object-cover transition hover:opacity-95"
												})
											}),
											msg.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-wrap break-words",
												children: msg.text
											}),
											!isSeller && msg.text && translatedByMsgId[msg.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1.5 border-t border-gold/25 pt-1.5 text-[11px] font-medium text-ink",
												children: translatedByMsgId[msg.id]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatChatTime(msg.createdAt, locale) }),
											!isSeller && msg.text && !invoice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: translatingMsgId === msg.id,
												onClick: () => void handleTranslateCustomerMsg(msg.id, msg.text),
												className: "inline-flex items-center gap-0.5 font-bold text-gold hover:underline disabled:opacity-50",
												children: [translatingMsgId === msg.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "size-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: translatedByMsgId[msg.id] ? ui.translatedLabel : ui.translateBtn })]
											}),
											isSeller && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, {
												"data-testid": "seller-read-receipt",
												"aria-label": ui.readReceiptAria,
												className: "size-3.5 text-sky-500"
											})
										]
									})]
								}, msg.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottomRef })]
						}),
						invoiceOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSendInvoice,
							"data-testid": "chat-invoice-builder",
							className: "space-y-3 border-t-2 border-gold/55 bg-champagne/20 p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-extrabold text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.invoiceBuilderTitle })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setInvoiceOpen(false),
										className: "grid size-6 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20",
										"aria-label": ui.closeAria,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2.5 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1 sm:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "inv-name",
												className: "text-[11px] font-bold",
												children: ui.invProductLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "inv-name",
												required: true,
												value: invProductName,
												onChange: (e) => setInvProductName(e.target.value),
												placeholder: ui.invProductPlaceholder,
												className: "h-9 bg-background text-xs"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "inv-qty",
												className: "text-[11px] font-bold",
												children: ui.invQtyLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "inv-qty",
												type: "number",
												min: 1,
												required: true,
												dir: "ltr",
												value: invQuantity,
												onChange: (e) => setInvQuantity(e.target.value),
												className: "h-9 bg-background text-xs tabular-nums"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "inv-price",
												className: "text-[11px] font-bold",
												children: ui.invUnitPriceLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "inv-price",
												type: "number",
												min: 0,
												required: true,
												dir: "ltr",
												value: invUnitPrice,
												onChange: (e) => setInvUnitPrice(e.target.value),
												className: "h-9 bg-background text-xs tabular-nums"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "inv-ship",
												className: "text-[11px] font-bold",
												children: ui.invShippingLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "inv-ship",
												type: "number",
												min: 0,
												dir: "ltr",
												value: invShipping,
												onChange: (e) => setInvShipping(e.target.value),
												className: "h-9 bg-background text-xs tabular-nums"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "inv-note",
												className: "text-[11px] font-bold",
												children: ui.invNoteLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "inv-note",
												value: invNote,
												onChange: (e) => setInvNote(e.target.value),
												placeholder: ui.invNotePlaceholder,
												className: "h-9 bg-background text-xs"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 border-t border-gold/30 pt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold text-ink",
										children: [
											ui.invTotalPrefix,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-gold tabular-nums",
												children: formatMarketPrice(invoiceGrandTotal, "DZD", locale)
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										disabled: replyMutation.isPending,
										className: "h-9 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.invSendBtn })]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 border-t bg-card p-3",
							children: [
								aiSuggestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "inbox-ai-suggestion-box",
									className: "space-y-2 rounded-2xl border border-gold/45 bg-champagne/20 p-2.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "flex items-center gap-1.5 text-[11px] font-extrabold text-ink",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.aiSuggestionTitle })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setAiSuggestion(null),
												className: "grid size-5 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20",
												"aria-label": ui.closeAria,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
											})]
										}),
										aiSuggestion.quickReplies.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-1.5",
											children: aiSuggestion.quickReplies.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setReplyDraft(opt),
												className: "rounded-full border border-gold/40 bg-background px-2.5 py-0.5 text-[10px] font-bold text-ink hover:bg-gold/20",
												children: opt
											}, opt))
										}),
										aiSuggestion.invoiceSuggestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											onClick: () => {
												const s = aiSuggestion.invoiceSuggestion;
												setInvProductName(s.productName);
												setInvQuantity(String(s.quantity));
												setInvUnitPrice(String(s.unitPrice));
												setInvShipping(String(s.shippingCost));
												setInvNote(s.note);
												setInvoiceOpen(true);
											},
											className: "h-7 rounded-full border border-gold bg-ink px-3 text-[10px] font-extrabold text-champagne hover:bg-ink/90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-3 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.aiPrepareInvoiceBtn })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "scrollbar-none flex items-center gap-1.5 overflow-x-auto pb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: aiSuggestLoading || replyMutation.isPending,
										"data-testid": "inbox-ai-suggest-btn",
										onClick: () => void handleSuggestSellerReply(),
										className: "inline-flex shrink-0 items-center gap-1 rounded-full border border-gold bg-ink px-3 py-1 text-[10px] font-extrabold text-champagne transition hover:bg-ink/90 disabled:opacity-50",
										children: [aiSuggestLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.aiSuggestBtn })]
									}), quickReplies.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: replyMutation.isPending,
										onClick: () => handleSendReply(prompt),
										className: "shrink-0 rounded-full border border-gold/45 bg-champagne/20 px-2.5 py-1 text-[10px] font-bold text-ink transition hover:bg-champagne/45 disabled:opacity-50",
										children: prompt
									}, prompt))]
								}),
								pendingImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 rounded-2xl border border-gold/40 bg-champagne/20 p-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: pendingImage,
											alt: ui.readyPhotoAlt,
											className: "size-12 shrink-0 rounded-xl border border-gold/35 object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "min-w-0 flex-1 text-[11px] font-bold text-ink",
											children: ui.attachedPhotoHint
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": ui.removePhotoAria,
											onClick: () => setPendingImage(null),
											className: "grid size-7 shrink-0 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: fileInputRef,
									type: "file",
									accept: "image/*",
									className: "sr-only",
									"aria-label": t("inboxAttachPhoto"),
									onChange: (e) => {
										handleFileSelected(e.target.files?.[0]);
										e.target.value = "";
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSubmitReply,
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: preparingImage || replyMutation.isPending,
											onClick: () => fileInputRef.current?.click(),
											"aria-label": t("inboxAttachPhoto"),
											title: t("inboxAttachPhoto"),
											className: "grid size-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-champagne/20 text-ink transition hover:bg-champagne/45 disabled:opacity-50",
											children: preparingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4 text-gold" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setInvoiceOpen((prev) => !prev),
											"aria-label": ui.invoiceTriggerAria,
											title: ui.invoiceTriggerAria,
											className: cn("grid size-10 shrink-0 place-items-center rounded-full border transition", invoiceOpen ? "border-gold bg-ink text-gold" : "border-gold/50 bg-champagne/20 text-ink hover:bg-champagne/45"),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4 text-gold" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: replyDraft,
											onChange: (e) => setReplyDraft(e.target.value),
											placeholder: ui.replyPlaceholder,
											"aria-label": ui.replyPlaceholder,
											disabled: replyMutation.isPending,
											className: "h-10 flex-1 rounded-full border-gold/40 bg-background px-4 text-base sm:text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "submit",
											disabled: !replyDraft.trim() && !pendingImage || replyMutation.isPending || preparingImage,
											className: "h-10 rounded-full border border-gold/60 bg-ink px-4 text-xs font-bold text-champagne hover:bg-ink/90",
											children: [replyMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4 text-gold" }), ui.sendBtn]
										})
									]
								})
							]
						})
					] })
				})]
			}),
			zoomImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "dialog",
				"aria-label": ui.previewDialogAria,
				onClick: () => setZoomImageUrl(null),
				className: "fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": ui.closePreviewAria,
					onClick: () => setZoomImageUrl(null),
					className: "absolute start-4 top-4 grid size-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: zoomImageUrl,
					alt: ui.fullPhotoAlt,
					className: "max-h-[90vh] max-w-[92vw] rounded-2xl object-contain",
					onClick: (e) => e.stopPropagation()
				})]
			})
		]
	});
}
//#endregion
//#region src/components/admin-commerce-panels.tsx
function getIntlNumberLocale(locale) {
	switch (locale) {
		case "en": return "en-US";
		case "fr": return "fr-FR";
		case "tr": return "tr-TR";
		case "zh": return "zh-CN";
		default: return "fr-DZ";
	}
}
function fmtDzd$1(val, currency = "DZD", locale = "ar") {
	return `${new Intl.NumberFormat(getIntlNumberLocale(locale), { maximumFractionDigits: 2 }).format(val)} ${currency}`;
}
function SummaryAmount({ val, currency = "DZD" }) {
	const { locale, t } = useLanguage();
	const num = new Intl.NumberFormat(getIntlNumberLocale(locale), { maximumFractionDigits: 2 }).format(val);
	const unit = currency === "DZD" ? t("currencyUnitDzd") : currency;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			dir: "ltr",
			children: num
		}),
		" ",
		unit
	] });
}
function DailySummaryBar({ token, refreshKey = 0 }) {
	const { t } = useLanguage();
	const loadFn = useServerFn(getDailySummary);
	const [summary, setSummary] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadFn({ data: { token } }).then((res) => {
			if (active) setSummary(res);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [token, refreshKey]);
	if (!summary) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t("dailySummaryAria"),
		className: "mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3 lg:grid-cols-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-gold/35 bg-card p-3 sm:rounded-2xl sm:p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-1 text-[10px] text-muted-foreground sm:text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: t("salesToday")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-3.5 shrink-0 text-gold sm:size-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-end text-sm font-extrabold tabular-nums sm:mt-2 sm:text-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryAmount, {
							val: summary.salesToday,
							currency: summary.currency
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[9px] text-muted-foreground sm:mt-1 sm:text-[10px]",
						children: [
							summary.ordersTodayCount,
							" ",
							t("ordersTodaySuffix")
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-success/30 bg-card p-3 sm:rounded-2xl sm:p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-1 text-[10px] text-muted-foreground sm:text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: t("collectedToday")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-3.5 shrink-0 text-success sm:size-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-end text-sm font-extrabold text-success tabular-nums sm:mt-2 sm:text-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryAmount, {
							val: summary.collectedToday,
							currency: summary.currency
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[9px] text-muted-foreground sm:mt-1 sm:text-[10px]",
						children: t("paymentsToday")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-destructive/30 bg-card p-3 sm:rounded-2xl sm:p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-1 text-[10px] text-muted-foreground sm:text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: t("totalDebts")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "size-3.5 shrink-0 text-destructive sm:size-4" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-end text-sm font-extrabold text-destructive tabular-nums sm:mt-2 sm:text-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryAmount, {
							val: summary.totalDebts,
							currency: summary.currency
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[9px] text-muted-foreground sm:mt-1 sm:text-[10px]",
						children: t("onCustomers")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border bg-card p-3 text-foreground sm:rounded-2xl sm:p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] font-semibold text-muted-foreground sm:text-xs",
					children: t("ordersSourceLabel")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1.5 space-y-0.5 text-[10px] tabular-nums sm:mt-2 sm:space-y-1 sm:text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: t("sourceFacebook")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-foreground",
								children: summary.bySource.facebook
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: t("sourceTiktok")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-foreground",
								children: summary.bySource.tiktok
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: t("sourceDirect")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-foreground",
								children: summary.bySource.direct
							})]
						})
					]
				})]
			})
		]
	});
}
function CustomerLedgersPanel({ token, onMutated }) {
	const { locale, t } = useLanguage();
	const loadFn = useServerFn(listCustomerLedgers);
	const payFn = useServerFn(recordCustomerPayment);
	const [customers, setCustomers] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedKey, setSelectedKey] = (0, import_react.useState)(null);
	const [payAmount, setPayAmount] = (0, import_react.useState)("");
	const [payNote, setPayNote] = (0, import_react.useState)("");
	const loadData = async () => {
		setLoading(true);
		try {
			const list = await loadFn({ data: { token } });
			setCustomers(list);
			if (list.length > 0 && !selectedKey) setSelectedKey(list[0].phoneKey);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("loadingCustomers"));
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, [token]);
	const payMutation = useMutation({
		mutationFn: payFn,
		onSuccess: (updated) => {
			setCustomers((prev) => prev.map((c) => c.phoneKey === updated.phoneKey ? updated : c));
			setPayAmount("");
			setPayNote("");
			toast.success(t("recordVersementBtn"));
			onMutated?.();
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("recordVersementBtn"));
		}
	});
	const filtered = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		if (!q) return customers;
		return customers.filter((c) => c.fullName.toLowerCase().includes(q) || c.displayPhone.toLowerCase().includes(q) || c.wilaya.toLowerCase().includes(q));
	}, [customers, search]);
	const activeCustomer = customers.find((c) => c.phoneKey === selectedKey) ?? filtered[0] ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-bold",
				children: t("customersLedgerTitle")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: t("customersLedgerDesc")
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex w-full items-center gap-2 sm:w-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: search,
					onChange: (e) => setSearch(e.target.value),
					placeholder: t("searchNamePhonePlaceholder"),
					className: "h-9 min-w-0 flex-1 rounded-full text-xs sm:w-52 sm:flex-none"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: "rounded-full",
					onClick: () => void loadData(),
					disabled: loading,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-3.5", loading && "animate-spin") }),
						" ",
						t("refreshBtn")
					]
				})]
			})]
		}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground",
			children: t("loadingCustomers")
		}) : customers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center text-xs text-muted-foreground",
			children: t("noCustomersYet")
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[320px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: filtered.map((customer) => {
					const isSelected = activeCustomer?.phoneKey === customer.phoneKey;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedKey(customer.phoneKey),
						className: cn("w-full rounded-2xl border p-3.5 text-start transition-all", isSelected ? "border-gold bg-ink text-champagne" : "border-border bg-card hover:border-gold/45"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-bold",
								children: customer.fullName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: cn("shrink-0 text-xs font-extrabold tabular-nums", customer.currentBalance > 0 ? isSelected ? "text-gold" : "text-destructive" : "text-success"),
								children: fmtDzd$1(customer.currentBalance, customer.currency, locale)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "ltr",
							className: "mt-1 text-end text-[11px] opacity-75 tabular-nums",
							children: customer.displayPhone
						})]
					}, customer.phoneKey);
				})
			}), activeCustomer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 rounded-2xl border border-gold/35 bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 border-b pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold",
							children: activeCustomer.fullName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									children: activeCustomer.displayPhone
								}),
								" · ",
								activeCustomer.wilaya
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-muted-foreground",
								children: t("currentBalanceLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "ltr",
								className: cn("text-xl font-extrabold tabular-nums", activeCustomer.currentBalance > 0 ? "text-destructive" : "text-success"),
								children: fmtDzd$1(activeCustomer.currentBalance, activeCustomer.currency, locale)
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							const amt = Number(payAmount);
							if (!Number.isFinite(amt) || amt <= 0) return;
							payMutation.mutate({ data: {
								token,
								payment: {
									phoneKey: activeCustomer.phoneKey,
									amount: amt,
									note: payNote.trim() || "Versement client"
								}
							} });
						},
						className: "grid gap-2.5 rounded-xl bg-muted/40 p-3.5 sm:grid-cols-[1fr_1.2fr_auto]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 1,
								step: "any",
								required: true,
								dir: "ltr",
								value: payAmount,
								onChange: (e) => setPayAmount(e.target.value),
								placeholder: t("paymentAmountPlaceholder"),
								className: "h-9 text-xs tabular-nums"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: payNote,
								onChange: (e) => setPayNote(e.target.value),
								placeholder: t("noteOptionalPlaceholder"),
								className: "h-9 text-xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								size: "sm",
								disabled: payMutation.isPending,
								className: "h-9 rounded-full border border-gold/55 bg-ink px-5 text-xs text-champagne",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
									" ",
									t("recordVersementBtn")
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "mb-2 text-xs font-bold text-muted-foreground",
						children: [
							t("invoicesPaymentsLog"),
							" (",
							activeCustomer.payments.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-72 space-y-2 overflow-y-auto",
						children: activeCustomer.payments.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-semibold",
								children: [entry.entryType === "invoice" ? t("saleInvoiceLabel") : entry.entryType === "versement" ? t("versementLabel") : t("balanceAdjustmentLabel"), entry.invoiceNumber ? ` — ${entry.invoiceNumber}` : ""]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground",
								children: [
									new Date(entry.createdAt).toLocaleString(getIntlNumberLocale(locale)),
									" ·",
									" ",
									entry.recordedBy,
									" · ",
									entry.note
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-end tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									dir: "ltr",
									className: cn("font-extrabold", entry.entryType === "versement" ? "text-success" : "text-foreground"),
									children: [entry.entryType === "versement" ? "-" : "+", fmtDzd$1(Math.abs(entry.amount), entry.currency, locale)]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									dir: "ltr",
									className: "text-[10px] text-muted-foreground",
									children: [
										t("currentBalanceLabel"),
										":",
										" ",
										fmtDzd$1(entry.balanceAfter, entry.currency, locale)
									]
								})]
							})]
						}, entry.id))
					})] })
				]
			})]
		})]
	});
}
function StaffAccountsPanel({ token }) {
	const { locale, t } = useLanguage();
	const listFn = useServerFn(listStaffAccounts);
	const createFn = useServerFn(createStaffAccount);
	const updateFn = useServerFn(updateStaffAccount);
	const [staff, setStaff] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [username, setUsername] = (0, import_react.useState)("");
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("shop_manager");
	const [password, setPassword] = (0, import_react.useState)("");
	const loadData = async () => {
		setLoading(true);
		try {
			setStaff(await listFn({ data: { token } }));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, [token]);
	const createMutation = useMutation({
		mutationFn: createFn,
		onSuccess: (created) => {
			setStaff((prev) => [...prev, created]);
			setUsername("");
			setDisplayName("");
			setPassword("");
			toast.success(`${created.displayName} — ${localizeStaffRole(created.role, locale)}`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("createAccountBtn"));
		}
	});
	const updateMutation = useMutation({
		mutationFn: updateFn,
		onSuccess: (updated) => {
			setStaff((prev) => prev.map((s) => s.id === updated.id ? updated : s));
			toast.success(`${updated.displayName} — ${updated.isActive ? t("activeBadge") : t("disabledStatus")}`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
		}
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		createMutation.mutate({ data: {
			token,
			staff: {
				username,
				displayName,
				role,
				password
			}
		} });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "flex items-center gap-2 text-lg font-bold",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-5 text-gold" }),
					" ",
					t("staffPanelTitle")
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: t("staffPanelDesc")
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "grid gap-3 rounded-2xl border border-gold/35 bg-card p-5 sm:grid-cols-2 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-[11px]",
						children: t("staffNameLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						required: true,
						value: displayName,
						onChange: (e) => setDisplayName(e.target.value),
						placeholder: t("staffNamePlaceholder"),
						className: "mt-1 h-9 text-xs"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-[11px]",
						children: t("englishUsernameLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						required: true,
						dir: "ltr",
						value: username,
						onChange: (e) => setUsername(e.target.value),
						placeholder: "ahmed_orders",
						className: "mt-1 h-9 text-xs"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-[11px]",
						children: t("rolePermissionLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: role,
						onChange: (e) => setRole(e.target.value),
						className: "mt-1 h-9 w-full rounded-md border border-input bg-background px-2 text-xs",
						children: MANAGED_SHOP_STAFF_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: r,
							children: localizeStaffRole(r, locale)
						}, r))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-[11px]",
						children: t("password8CharsLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						required: true,
						minLength: 8,
						type: "password",
						dir: "ltr",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "••••••••",
						className: "mt-1 h-9 text-xs"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: createMutation.isPending,
							className: "h-9 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
							children: [createMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5 text-gold" }), t("createAccountBtn")]
						})
					})
				]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border bg-card p-6 text-center text-xs text-muted-foreground",
				children: t("loadingGeneric")
			}) : staff.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-dashed p-8 text-center text-xs text-muted-foreground",
				children: t("noStaffYet")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5",
				children: staff.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-bold",
						children: [
							member.displayName,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								dir: "ltr",
								className: "text-xs font-normal text-muted-foreground",
								children: [
									"(@",
									member.username,
									")"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[11px] font-semibold text-gold",
						children: [
							localizeStaffRole(member.role, locale),
							" ·",
							" ",
							member.isActive ? t("activeBadge") : t("disabledStatus")
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: member.role === "shop_owner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[11px] font-bold text-ink",
							children: localizeStaffRole(member.role, locale)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: member.role,
							onChange: (e) => updateMutation.mutate({ data: {
								token,
								update: {
									id: member.id,
									role: e.target.value
								}
							} }),
							className: "h-8 rounded-full border border-input bg-background px-3 text-[11px]",
							children: MANAGED_SHOP_STAFF_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: r,
								children: localizeStaffRole(r, locale)
							}, r))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							disabled: updateMutation.isPending,
							onClick: () => updateMutation.mutate({ data: {
								token,
								update: {
									id: member.id,
									isActive: !member.isActive
								}
							} }),
							className: cn("h-8 rounded-full text-[11px]", member.isActive ? "border-destructive/40 text-destructive" : "border-success/40 text-success"),
							children: [member.isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-3.5" }), member.isActive ? t("disableBtn") : t("enableBtn")]
						})] })
					})]
				}, member.id))
			})
		]
	});
}
function GoogleSheetsSettingsCard({ token }) {
	const { t } = useLanguage();
	const loadFn = useServerFn(getSheetsSettings);
	const saveFn = useServerFn(saveSheetsSettings);
	const testFn = useServerFn(testSheetsWebhook);
	const [webhookUrl, setWebhookUrl] = (0, import_react.useState)("");
	const [configured, setConfigured] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		loadFn({ data: { token } }).then((res) => {
			setWebhookUrl(res.webhookUrl);
			setConfigured(res.configured);
		}).catch(() => {});
	}, [token]);
	const saveMutation = useMutation({
		mutationFn: saveFn,
		onSuccess: (res) => {
			setConfigured(res.configured);
			toast.success(`${t("saveLinkBtn")} — ${t("connectedBadge")}`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("saveLinkBtn"));
		}
	});
	const testMutation = useMutation({
		mutationFn: testFn,
		onSuccess: () => {
			toast.success(`${t("testConnectionBtn")} ✓`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("testConnectionBtn"));
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-4 rounded-2xl border border-gold/35 bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-2 text-base font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, { className: "size-5 text-gold" }),
						" ",
						t("sheetsTitle")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: t("sheetsDesc")
				})] }), configured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-[11px] font-bold text-success",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }),
						" ",
						t("connectedBadge")
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "sheets-webhook-url",
					className: "text-xs",
					children: t("webhookUrlLabel")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "sheets-webhook-url",
					dir: "ltr",
					value: webhookUrl,
					onChange: (e) => setWebhookUrl(e.target.value),
					placeholder: "https://script.google.com/macros/s/XXXX/exec",
					className: "h-10 text-xs"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					size: "sm",
					disabled: saveMutation.isPending,
					onClick: () => saveMutation.mutate({ data: {
						token,
						webhookUrl
					} }),
					className: "rounded-full border border-gold/55 bg-ink px-5 text-xs text-champagne",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
						" ",
						t("saveLinkBtn")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					size: "sm",
					variant: "outline",
					disabled: testMutation.isPending || !webhookUrl.trim(),
					onClick: () => testMutation.mutate({ data: {
						token,
						webhookUrl
					} }),
					className: "rounded-full text-xs",
					children: [testMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "size-3.5" }), t("testConnectionBtn")]
				})]
			})
		]
	});
}
function ShopReferralCard({ token }) {
	const { locale, t } = useLanguage();
	const loadReferralFn = useServerFn(getShopReferralStatus);
	const [status, setStatus] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadReferralFn({ data: { token } }).then((res) => {
			if (active) setStatus(res);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [token]);
	if (!status) return null;
	const slots = [
		0,
		1,
		2
	].map((index) => status.invitedShops[index] ?? null);
	const numLocale = getIntlNumberLocale(locale);
	const copyReferral = () => {
		navigator.clipboard?.writeText(status.referralCode).then(() => toast.success(`${status.referralCode}`), () => toast.info(status.referralCode));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": t("referralCardAria"),
		className: "mt-5 rounded-2xl border border-gold/40 bg-card p-4 shadow-xs sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-3 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-[11px] font-extrabold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("continuousReferralBadge") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-2 text-sm font-extrabold sm:text-base",
					children: t("referralMotivationalHeadline")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-gold/40 bg-ink px-3.5 py-2 text-champagne",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] text-champagne/75",
							children: t("yourReferralCode")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "ltr",
							className: "text-sm font-extrabold tracking-wider text-gold",
							children: status.referralCode
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: copyReferral,
						className: "h-10 rounded-xl text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5 text-gold" }),
							" ",
							t("copyCodeBtn")
						]
					})]
				})]
			}),
			status.alertMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-900 dark:text-amber-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 shrink-0 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localizeReferralAlert(status.activeCount, locale) })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-2 rounded-xl border border-success/35 bg-success/10 px-3.5 py-2.5 text-xs font-bold text-success",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					t("referralCongratsPrefix"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						dir: "ltr",
						children: status.currentMonth
					}),
					":",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						dir: "ltr",
						className: "font-extrabold",
						children: [
							new Intl.NumberFormat(numLocale).format(status.finalMonthlyFeeDzd),
							" ",
							t("currencyUnitDzd")
						]
					}),
					" ",
					t("insteadOf"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						dir: "ltr",
						className: "line-through opacity-70",
						children: [
							new Intl.NumberFormat(numLocale).format(status.baseMonthlyFeeDzd),
							" ",
							t("currencyUnitDzd")
						]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-2.5 sm:grid-cols-3",
				children: slots.map((slot, index) => {
					const qualified = slot?.isQualified ?? false;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("flex items-center justify-between gap-2 rounded-xl border p-3 text-xs", qualified ? "border-success/40 bg-success/10 text-foreground" : "border-border bg-muted/50 text-muted-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-bold",
								children: slot ? slot.name : `${t("invitedShopSlotPrefix")}${index + 1}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-[10px]",
								children: slot ? qualified ? t("referralSlotQualified") : !slot.isActive ? t("referralSlotSuspended") : t("referralSlotUnpaid") : t("referralSlotEmpty")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold", qualified ? "bg-success text-white" : "bg-muted-foreground/20 text-muted-foreground"),
							children: qualified ? t("activeBadge") : t("inactiveBadge")
						})]
					}, slot ? slot.shopId : `empty-${index}`);
				})
			})
		]
	});
}
//#endregion
//#region src/lib/ai-advisor.functions.ts
var generateBusinessInsightsWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("a777b2cf6c2f7a0778385749adda979c3f81109c81723cfa1fb9f7f1834d4c53"));
var draftAbandonedCartMessageWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("4cc8cb42860451ad42fffa4aa2e6c57451633568d123f7301d54d8c1e2aebc31"));
var analyzeMarketTrendsWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("1ec783485073aabd486f28d56c9b1a0588d182962866a7ce89e27e6c6feb87ac"));
//#endregion
//#region src/lib/csv.ts
function neutralizeFormula(value) {
	if (/^[=+\-@\t\r]/.test(value)) return `'${value}`;
	return value;
}
function escapeCsvCell(value) {
	if (value === null || value === void 0) return "";
	const safe = neutralizeFormula(typeof value === "boolean" ? value ? "نعم" : "لا" : String(value));
	if (/[",\n\r]/.test(safe)) return `"${safe.replace(/"/g, "\"\"")}"`;
	return safe;
}
function buildArabicCsv(headers, rows) {
	return "﻿" + [headers.map(escapeCsvCell).join(","), ...rows.map((row) => row.map(escapeCsvCell).join(","))].join("\r\n");
}
function downloadCsvFile(filename, csvContent) {
	if (typeof window === "undefined") return;
	const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
//#endregion
//#region src/components/admin-operations-panel.tsx
var OPS_COPY = {
	ar: {
		insightsReady: "تم تجهيز تقرير المستشار الذكي بنجاح",
		insightsError: "تعذر تحليل تقارير المتجر حالياً",
		trendsReady: "تم تحديث رادار اتجاهات السوق من بحث جوجل الحي",
		trendsError: "تعذر جلب اتجاهات السوق حالياً",
		cartDraftReady: "تمت صياغة رسالة الاسترجاع عبر واتساب",
		cartDraftError: "تعذر صياغة رسالة الاسترجاع حالياً",
		copiedMsg: "تم نسخ الرسالة بنجاح",
		copyManuallyMsg: "يرجى نسخ الرسالة يدوياً",
		smartRecoverBtn: "صياغة رسالة استرجاع ذكية",
		copyMsgBtn: "نسخ الرسالة",
		sendWaBtn: "إرسال عبر واتساب",
		advisorTitle: "مستشار المبيعات والتسعير الذكي بـ Gemini",
		advisorDesc: "يحلل مؤشرات الأرباح والمخزون والسلات المتروكة لتقديم توصيات عملية لإعادة التزويد وزيادة المبيعات.",
		advisorUpdateBtn: "تحديث التحليل الذكي",
		advisorAnalyzeBtn: "تحليل الأداء والمخزون",
		executiveSummaryLabel: "الملخص التنفيذي",
		restockAlertsLabel: "تنبيهات إعادة التزويد",
		highPriority: "أولوية عالية",
		followUpPriority: "متابعة",
		pricingTipsLabel: "توصيات التسعير والباقات",
		actionChecklistLabel: "خطة عمل فورية اليوم",
		trendsTitle: "رادار اتجاهات السوق والأسعار (بحث جوجل الحي)",
		trendsDesc: "يقارن صيحات الموسم وأسعار السوق الفعلية عبر الويب مباشرة لمساعدتك على التسعير الذكي وتوسيع تشكيلتك.",
		trendsPlaceholder: "مثال: قفاطين سهرة جزائرية 2026 أو ملابس أطفال شتوية...",
		trendsSearchingBtn: "جارٍ البحث...",
		trendsRunBtn: "رصد السوق والأسعار",
		trendsResultFor: "نتيجة الرصد لـ:",
		trendsSourcesLabel: "المصادر من بحث جوجل:"
	},
	fr: {
		insightsReady: "Rapport du conseiller IA généré avec succès",
		insightsError: "Impossible d'analyser les rapports pour le moment",
		trendsReady: "Radar des tendances mis à jour via Google Search",
		trendsError: "Impossible de récupérer les tendances du marché",
		cartDraftReady: "Message de relance WhatsApp rédigé",
		cartDraftError: "Impossible de rédiger le message de relance",
		copiedMsg: "Message copié avec succès",
		copyManuallyMsg: "Veuillez copier le message manuellement",
		smartRecoverBtn: "Rédiger un message de relance IA",
		copyMsgBtn: "Copier le message",
		sendWaBtn: "Envoyer sur WhatsApp",
		advisorTitle: "Conseiller ventes & tarifs IA Gemini",
		advisorDesc: "Analyse vos marges, stocks et paniers abandonnés pour recommander réassorts et offres à fort impact.",
		advisorUpdateBtn: "Actualiser l'analyse IA",
		advisorAnalyzeBtn: "Analyser performances & stock",
		executiveSummaryLabel: "Synthèse exécutive",
		restockAlertsLabel: "Alertes de réapprovisionnement",
		highPriority: "Haute priorité",
		followUpPriority: "À suivre",
		pricingTipsLabel: "Conseils tarifs & lots",
		actionChecklistLabel: "Plan d'action immédiat du jour",
		trendsTitle: "Radar tendances marché & prix (Google Search)",
		trendsDesc: "Compare les tendances de saison et les prix réels du marché en ligne pour affiner votre offre.",
		trendsPlaceholder: "Ex : caftans de soirée 2026 ou vêtements enfants hiver...",
		trendsSearchingBtn: "Recherche...",
		trendsRunBtn: "Analyser marché & prix",
		trendsResultFor: "Résultats pour :",
		trendsSourcesLabel: "Sources Google Search :"
	},
	en: {
		insightsReady: "AI Advisor report ready",
		insightsError: "Could not analyze store reports right now",
		trendsReady: "Market trends radar updated via live Google Search",
		trendsError: "Could not fetch market trends right now",
		cartDraftReady: "WhatsApp cart recovery message drafted",
		cartDraftError: "Could not draft recovery message right now",
		copiedMsg: "Message copied successfully",
		copyManuallyMsg: "Please copy the message manually",
		smartRecoverBtn: "Draft Smart Recovery Message",
		copyMsgBtn: "Copy Message",
		sendWaBtn: "Send via WhatsApp",
		advisorTitle: "Gemini AI Sales & Pricing Advisor",
		advisorDesc: "Analyzes margins, stock levels, and abandoned carts to deliver actionable restock and growth advice.",
		advisorUpdateBtn: "Refresh AI Analysis",
		advisorAnalyzeBtn: "Analyze Performance & Stock",
		executiveSummaryLabel: "Executive Summary",
		restockAlertsLabel: "Restock Alerts",
		highPriority: "High Priority",
		followUpPriority: "Monitor",
		pricingTipsLabel: "Pricing & Bundle Tips",
		actionChecklistLabel: "Today's Action Checklist",
		trendsTitle: "Market Trends & Pricing Radar (Live Google Search)",
		trendsDesc: "Benchmarks seasonal fashion trends and live online market pricing to guide smart pricing and assortment.",
		trendsPlaceholder: "e.g. evening caftans 2026 or winter kids clothing...",
		trendsSearchingBtn: "Searching...",
		trendsRunBtn: "Scan Market & Prices",
		trendsResultFor: "Scan results for:",
		trendsSourcesLabel: "Sources from Google Search:"
	},
	tr: {
		insightsReady: "Akıllı danışman raporu başarıyla hazırlandı",
		insightsError: "Mağaza raporları şu anda analiz edilemiyor",
		trendsReady: "Pazar trendleri radarı canlı Google Arama ile güncellendi",
		trendsError: "Pazar trendleri şu anda getirilemiyor",
		cartDraftReady: "WhatsApp sepet kurtarma mesajı hazırlandı",
		cartDraftError: "Kurtarma mesajı şu anda oluşturulamadı",
		copiedMsg: "Mesaj başarıyla kopyalandı",
		copyManuallyMsg: "Lütfen mesajı elle kopyalayın",
		smartRecoverBtn: "Akıllı Kurtarma Mesajı Oluştur",
		copyMsgBtn: "Mesajı Kopyala",
		sendWaBtn: "WhatsApp ile Gönder",
		advisorTitle: "Gemini Akıllı Satış ve Fiyatlandırma Danışmanı",
		advisorDesc: "Stok yenileme ve satış artışı için kâr marjlarını, stoku ve terk edilen sepetleri analiz eder.",
		advisorUpdateBtn: "Akıllı Analizi Güncelle",
		advisorAnalyzeBtn: "Performans ve Stok Analizi",
		executiveSummaryLabel: "Yönetici Özeti",
		restockAlertsLabel: "Stok Yenileme Uyarıları",
		highPriority: "Yüksek Öncelik",
		followUpPriority: "Takip",
		pricingTipsLabel: "Fiyatlandırma ve Paket Önerileri",
		actionChecklistLabel: "Bugün İçin Hemen Aksiyon Planı",
		trendsTitle: "Pazar Trendleri ve Fiyat Radarı (Canlı Google Arama)",
		trendsDesc: "Akıllı fiyatlandırma ve ürün çeşitliliği için sezon trendlerini ve güncel web fiyatlarını karşılaştırır.",
		trendsPlaceholder: "Örn: 2026 abiye kaftanlar veya kışlık çocuk giyim...",
		trendsSearchingBtn: "Aranıyor...",
		trendsRunBtn: "Pazarı ve Fiyatları Tara",
		trendsResultFor: "Tarama sonucu:",
		trendsSourcesLabel: "Google Arama kaynakları:"
	},
	zh: {
		insightsReady: "智能经营顾问报告已生成",
		insightsError: "暂时无法分析店铺报表",
		trendsReady: "已通过 Google 实时搜索更新市场趋势雷达",
		trendsError: "暂时无法获取市场趋势",
		cartDraftReady: "已生成 WhatsApp 召回消息",
		cartDraftError: "暂时无法生成召回消息",
		copiedMsg: "消息已成功复制",
		copyManuallyMsg: "请手动复制消息",
		smartRecoverBtn: "AI 生成弃单召回消息",
		copyMsgBtn: "复制消息",
		sendWaBtn: "通过 WhatsApp 发送",
		advisorTitle: "Gemini 智能销售与定价顾问",
		advisorDesc: "分析利润、库存和弃单数据，提供实用的补货与促销增收建议。",
		advisorUpdateBtn: "刷新智能分析",
		advisorAnalyzeBtn: "分析业绩与库存",
		executiveSummaryLabel: "核心摘要",
		restockAlertsLabel: "补货提醒",
		highPriority: "高优先级",
		followUpPriority: "关注",
		pricingTipsLabel: "定价与组合建议",
		actionChecklistLabel: "今日立即行动清单",
		trendsTitle: "市场趋势与价格雷达（Google 实时搜索）",
		trendsDesc: "直接对比当季流行趋势与在线实际市场价，辅助科学定价与选品。",
		trendsPlaceholder: "例如：2026 晚礼服长袍或冬季童装...",
		trendsSearchingBtn: "正在搜索...",
		trendsRunBtn: "扫描市场与价格",
		trendsResultFor: "洞察结果：",
		trendsSourcesLabel: "Google 搜索来源："
	}
};
function AdminOperationsPanel({ mode, token, canViewProfitAndCost = false }) {
	const { locale, t } = useLanguage();
	const copy = OPS_COPY[locale] ?? OPS_COPY.ar;
	const numLocale = locale === "fr" ? "fr-DZ" : locale === "en" ? "en-US" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "ar-DZ";
	const { refreshConfig } = useShippingConfig();
	const loadFn = useServerFn(getAdminOperationsData);
	const saveInvFn = useServerFn(saveAdminInventoryItem);
	const blockFn = useServerFn(blockAdminPhone);
	const unblockFn = useServerFn(unblockAdminPhone);
	const deleteCartFn = useServerFn(removeAdminAbandonedCart);
	const savePixelsFn = useServerFn(saveAdminPixels);
	const insightsFn = useServerFn(generateBusinessInsightsWithGemini);
	const marketTrendsFn = useServerFn(analyzeMarketTrendsWithGemini);
	const recoverCartFn = useServerFn(draftAbandonedCartMessageWithGemini);
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [invDrafts, setInvDrafts] = (0, import_react.useState)({});
	const [savingCode, setSavingCode] = (0, import_react.useState)(null);
	const [manualBlockPhone, setManualBlockPhone] = (0, import_react.useState)("");
	const [manualBlockReason, setManualBlockReason] = (0, import_react.useState)("");
	const [metaPixelId, setMetaPixelId] = (0, import_react.useState)("");
	const [tiktokPixelId, setTiktokPixelId] = (0, import_react.useState)("");
	const [searchInv, setSearchInv] = (0, import_react.useState)("");
	const [insightsLoading, setInsightsLoading] = (0, import_react.useState)(false);
	const [insights, setInsights] = (0, import_react.useState)(null);
	const [trendTopic, setTrendTopic] = (0, import_react.useState)("");
	const [trendsLoading, setTrendsLoading] = (0, import_react.useState)(false);
	const [trends, setTrends] = (0, import_react.useState)(null);
	const [recoveringCartId, setRecoveringCartId] = (0, import_react.useState)(null);
	const [cartDrafts, setCartDrafts] = (0, import_react.useState)({});
	const fmtDzdPrice = (val) => formatMarketPrice(val, "DZD", locale);
	const handleGenerateInsights = async () => {
		if (insightsLoading) return;
		setInsightsLoading(true);
		try {
			const res = await insightsFn({ data: {
				token,
				locale
			} });
			setInsights(res);
			toast.success(copy.insightsReady);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.insightsError);
		} finally {
			setInsightsLoading(false);
		}
	};
	const handleAnalyzeMarketTrends = async () => {
		if (trendsLoading) return;
		setTrendsLoading(true);
		try {
			const res = await marketTrendsFn({ data: {
				token,
				...trendTopic.trim() ? { topic: trendTopic.trim() } : {},
				locale
			} });
			setTrends(res);
			toast.success(copy.trendsReady);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.trendsError);
		} finally {
			setTrendsLoading(false);
		}
	};
	const handleDraftCartRecovery = async (cartId) => {
		if (recoveringCartId) return;
		setRecoveringCartId(cartId);
		try {
			const res = await recoverCartFn({ data: {
				token,
				cartId,
				locale
			} });
			setCartDrafts((prev) => ({
				...prev,
				[cartId]: res.message
			}));
			toast.success(copy.cartDraftReady);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.cartDraftError);
		} finally {
			setRecoveringCartId(null);
		}
	};
	const handleCopyMessage = async (text) => {
		try {
			await navigator.clipboard?.writeText(text);
			toast.success(copy.copiedMsg);
		} catch {
			toast.info(copy.copyManuallyMsg);
		}
	};
	const buildSafeWaUrl = (phone, text) => {
		return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
	};
	const loadData = async () => {
		setLoading(true);
		try {
			const res = await loadFn({ data: { token } });
			setData(res);
			setMetaPixelId(res.pixels.metaPixelId);
			setTiktokPixelId(res.pixels.tiktokPixelId);
			const drafts = {};
			for (const row of res.report.inventoryRows) drafts[row.code] = {
				stockQty: row.stockQty,
				purchaseCostDzd: row.purchaseCostDzd
			};
			setInvDrafts(drafts);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, [token, mode]);
	const invMutation = useMutation({
		mutationFn: saveInvFn,
		onSuccess: async (saved) => {
			await refreshConfig();
			await loadData();
			toast.success(`${saved.code} ✓`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : t("saveBtn")),
		onSettled: () => setSavingCode(null)
	});
	const blockMutation = useMutation({
		mutationFn: blockFn,
		onSuccess: async () => {
			setManualBlockPhone("");
			setManualBlockReason("");
			await loadData();
			toast.success(`${t("blockPhoneBtn")} ✓`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : t("blockPhoneBtn"))
	});
	const unblockMutation = useMutation({
		mutationFn: unblockFn,
		onSuccess: async () => {
			await loadData();
			toast.success(`${t("unblockBtn")} ✓`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : t("unblockBtn"))
	});
	const deleteCartMutation = useMutation({
		mutationFn: deleteCartFn,
		onSuccess: async () => {
			await loadData();
			toast.success(`${t("removeItem")} ✓`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : t("loadingGeneric"))
	});
	const pixelsMutation = useMutation({
		mutationFn: savePixelsFn,
		onSuccess: async () => {
			await refreshConfig();
			await loadData();
			toast.success(`${t("saveSettingsBtn")} ✓`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : t("saveSettingsBtn"))
	});
	const exportOrdersCsv = () => {
		if (!data) return;
		const csv = buildArabicCsv([
			t("orderNumberLabel"),
			t("trackingNumberLabel"),
			t("fullNameOrShop"),
			t("phoneNumber"),
			t("shippingCountry"),
			t("wilaya"),
			t("currencyCol"),
			t("grandTotalLabel"),
			t("carrierLabel"),
			t("statusLabel"),
			t("duplicate24hBadge"),
			t("dateLabel")
		], data.orders.map((o) => [
			o.order_number,
			o.tracking_number,
			o.shop_name,
			o.phone,
			o.country,
			o.wilaya,
			o.currency,
			o.grand_total,
			o.carrier,
			localizeShipmentStatus(o.shipment_status, locale),
			o.duplicate_warning ? "1" : "0",
			o.created_at
		]));
		downloadCsvFile(`orders-hadjer-mall-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`, csv);
		toast.success(`${t("exportOrdersCsvBtn")} ✓`);
	};
	const exportProfitCsv = () => {
		if (!data || !canViewProfitAndCost || !data.canViewProfitAndCost) return;
		const csv = buildArabicCsv([
			t("productCodeField"),
			t("productNameField"),
			t("categoryCol"),
			t("statusLabel"),
			t("stockQtyCol"),
			t("purchaseCostLabel"),
			t("salePriceLabel"),
			t("profitCol")
		], data.report.inventoryRows.map((r) => [
			r.code,
			localizeProductName({
				code: r.code,
				name: r.name
			}, locale),
			localizeCategory(r.category, locale),
			r.stockQty <= 0 || r.status === "out_of_stock" ? t("statusOutOfStock") : t("statusAvailable"),
			r.stockQty,
			r.purchaseCostDzd ?? 0,
			r.unitPriceDzd,
			r.marginPerPieceDzd ?? 0
		]));
		downloadCsvFile(`inventory-profit-hadjer-mall-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`, csv);
		toast.success(`${t("exportInventoryCsvBtn")} ✓`);
	};
	if (loading && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-7 rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground",
		children: t("loadingGeneric")
	});
	if (!data) return null;
	if (mode === "pixels") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-7 space-y-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-gold/40 bg-card p-5 shadow-sm sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-5 text-gold" }),
						" ",
						t("pixelsTitle")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs leading-6 text-muted-foreground",
					children: t("pixelsDesc")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "meta-pixel-id",
						children: t("metaPixelIdLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "meta-pixel-id",
						dir: "ltr",
						value: metaPixelId,
						onChange: (e) => setMetaPixelId(e.target.value),
						placeholder: "123456789012345",
						className: "mt-1.5 h-10 text-start text-xs"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "tiktok-pixel-id",
						children: t("tiktokPixelIdLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "tiktok-pixel-id",
						dir: "ltr",
						value: tiktokPixelId,
						onChange: (e) => setTiktokPixelId(e.target.value.toUpperCase()),
						placeholder: "C8A1B2C3D4E5F6G7",
						className: "mt-1.5 h-10 text-start text-xs"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-1.5 text-[11px] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-gold" }),
							" ",
							t("pixelsSecurityNote")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						disabled: pixelsMutation.isPending,
						onClick: () => pixelsMutation.mutate({ data: {
							token,
							pixels: {
								metaPixelId,
								tiktokPixelId
							}
						} }),
						className: "rounded-full border border-gold/55 bg-ink px-5 text-champagne hover:bg-ink/90",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
							" ",
							t("saveSettingsBtn")
						]
					})]
				})
			]
		})
	});
	if (mode === "security") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-2xl border border-gold/35 bg-card p-5 shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 text-lg font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "size-5 text-gold" }),
							" ",
							t("blockedPhonesTitle"),
							" (",
							data.blockedPhones.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("blockedPhonesDesc")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "rounded-full",
						onClick: () => void loadData(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3.5" }),
							" ",
							t("refreshBtn")
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							dir: "ltr",
							value: manualBlockPhone,
							onChange: (e) => setManualBlockPhone(e.target.value),
							placeholder: "+213555000000",
							className: "h-10 text-start text-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: manualBlockReason,
							onChange: (e) => setManualBlockReason(e.target.value),
							placeholder: t("blockReasonPlaceholder"),
							className: "h-10 text-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							disabled: blockMutation.isPending || manualBlockPhone.trim().length < 6,
							onClick: () => blockMutation.mutate({ data: {
								token,
								entry: {
									phone: manualBlockPhone,
									country: manualBlockPhone.startsWith("+33") ? "FR" : manualBlockPhone.startsWith("+90") ? "TR" : manualBlockPhone.startsWith("+216") ? "TN" : "DZ",
									reason: manualBlockReason || t("blockedPhonesTitle")
								}
							} }),
							className: "h-10 rounded-full border border-destructive/40 bg-destructive px-5 text-xs text-destructive-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "size-3.5" }),
								" ",
								t("blockPhoneBtn")
							]
						})
					]
				}),
				data.blockedPhones.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 rounded-xl border border-dashed p-5 text-center text-xs text-muted-foreground",
					children: t("noBlockedPhones")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2.5",
					children: data.blockedPhones.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "ltr",
							className: "text-start font-bold",
							children: entry.displayPhone
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: entry.reason
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: unblockMutation.isPending,
							onClick: () => unblockMutation.mutate({ data: {
								token,
								phoneKey: entry.phoneKey
							} }),
							className: "rounded-full text-[11px]",
							children: t("unblockBtn")
						})]
					}, entry.phoneKey))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-2xl border border-gold/35 bg-card p-5 shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-5 text-gold" }),
						" ",
						t("abandonedCartsTitle"),
						" (",
						data.abandonedCarts.length,
						")"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t("abandonedCartsDesc")
				}),
				data.abandonedCarts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 rounded-xl border border-dashed p-5 text-center text-xs text-muted-foreground",
					children: t("noAbandonedCarts")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-3",
					children: data.abandonedCarts.map((cart) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-gold/25 bg-muted/25 p-4 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-bold",
									children: [
										cart.shopName,
										" — ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											children: cart.phone
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: [
										cart.country,
										" ",
										cart.wilaya ? `• ${cart.wilaya}` : "",
										" •",
										" ",
										t("estimatedValueLabel"),
										": ",
										cart.estimatedTotal,
										" ",
										cart.currency
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon-sm",
									onClick: () => deleteCartMutation.mutate({ data: {
										token,
										id: cart.id
									} }),
									"aria-label": t("removeItem"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[11px] text-foreground",
								children: cart.items.map((item) => `${localizeProductName({
									code: item.code,
									name: item.name
								}, locale)} (${item.total_pieces} ${t("pieceUnitWord")})`).join(" · ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap items-center gap-2 border-t border-gold/20 pt-2.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									disabled: recoveringCartId === cart.id,
									"data-testid": `cart-ai-recover-${cart.id}`,
									onClick: () => void handleDraftCartRecovery(cart.id),
									className: "h-8 gap-1.5 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90 disabled:opacity-50",
									children: [recoveringCartId === cart.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.smartRecoverBtn })]
								})
							}),
							cartDrafts[cart.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 space-y-2 rounded-xl border border-gold/35 bg-background p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									value: cartDrafts[cart.id],
									onChange: (e) => setCartDrafts((prev) => ({
										...prev,
										[cart.id]: e.target.value
									})),
									className: "w-full resize-none rounded-lg border border-border bg-card p-2 text-[11px] leading-5 text-foreground focus:border-gold focus:outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										onClick: () => void handleCopyMessage(cartDrafts[cart.id] ?? ""),
										className: "h-7 gap-1 rounded-full border-gold/45 px-3 text-[10px] font-bold",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3 text-gold" }),
											" ",
											copy.copyMsgBtn
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: buildSafeWaUrl(cart.phone, cartDrafts[cart.id] ?? ""),
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex h-7 items-center gap-1 rounded-full bg-[#1f8a4c] px-3 text-[10px] font-bold text-white hover:opacity-90",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-3" }),
											" ",
											copy.sendWaBtn
										]
									})]
								})]
							})
						]
					}, cart.id))
				})
			]
		})]
	});
	const showProfit = Boolean(canViewProfitAndCost && data.canViewProfitAndCost);
	const filteredInventory = data.report.inventoryRows.filter((row) => {
		const q = searchInv.trim().toLowerCase();
		if (!q) return true;
		return row.code.toLowerCase().includes(q) || row.name.toLowerCase().includes(q);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-5 text-gold" }),
						" ",
						t("reportsTitle")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t("reportsDesc")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "rounded-full",
						onClick: exportOrdersCsv,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5 text-gold" }),
							" ",
							t("exportOrdersCsvBtn")
						]
					}), showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: exportProfitCsv,
						className: "rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5 text-gold" }),
							" ",
							t("exportInventoryCsvBtn")
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("grid grid-cols-2 gap-3", showProfit ? "lg:grid-cols-4" : "lg:grid-cols-3"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/30 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: t("activeOrdersKpi")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-2xl font-bold tabular-nums",
							children: data.report.summary.activeOrdersCount
						})]
					}),
					showProfit && data.report.summary.totalProfitDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/30 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: t("netProfitKpi")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xl font-bold text-success tabular-nums",
							children: fmtDzdPrice(data.report.summary.totalProfitDzd)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/30 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: t("outOfStockKpi")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-2xl font-bold tabular-nums",
							children: data.report.summary.outOfStockProductsCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/30 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: t("abandonedBlockedKpi")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-2xl font-bold tabular-nums",
							children: [
								data.report.summary.abandonedCartsCount,
								" / ",
								data.report.summary.blockedPhonesCount
							]
						})]
					})
				]
			}),
			showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-gold/45 bg-gradient-to-l from-champagne/25 via-champagne/10 to-card p-4 shadow-sm sm:p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-2 text-sm font-extrabold text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.advisorTitle })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: copy.advisorDesc
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "sm",
						disabled: insightsLoading,
						"data-testid": "advisor-generate-btn",
						onClick: () => void handleGenerateInsights(),
						className: "h-9 gap-1.5 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90 disabled:opacity-50",
						children: [insightsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: insights ? copy.advisorUpdateBtn : copy.advisorAnalyzeBtn })]
					})]
				}), insights && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "advisor-insights-box",
					className: "mt-4 space-y-3.5",
					children: [insights.executiveSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-gold/35 bg-background/90 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-extrabold text-gold",
							children: copy.executiveSummaryLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-6 text-foreground",
							children: insights.executiveSummary
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: [insights.restockAlerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-gold/30 bg-background/90 p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-extrabold text-ink",
								children: copy.restockAlertsLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: insights.restockAlerts.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-lg border border-gold/25 bg-card p-2.5 text-[11px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate font-bold text-ink",
												children: localizeProductName({
													code: alert.code,
													name: alert.name
												}, locale)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("shrink-0 rounded-full px-2 py-0.5 text-[9px] font-extrabold", alert.priority === "high" ? "bg-destructive/15 text-destructive" : "bg-champagne/40 text-ink"),
												children: alert.priority === "high" ? copy.highPriority : copy.followUpPriority
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "ltr",
											className: "mt-0.5 text-start font-mono text-[10px] text-gold",
											children: alert.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[10px] leading-4 text-muted-foreground",
											children: alert.reason
										})
									]
								}, alert.code))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [insights.pricingAndBundleTips.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 rounded-xl border border-gold/30 bg-background/90 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold text-ink",
									children: copy.pricingTipsLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1.5 text-[11px] leading-5 text-foreground",
									children: insights.pricingAndBundleTips.map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gold",
											children: "✦"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tip })]
									}, tip))
								})]
							}), insights.actionChecklist.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 rounded-xl border border-gold/30 bg-ink p-3.5 text-champagne",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold text-gold",
									children: copy.actionChecklistLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1.5 text-[11px] leading-5",
									children: insights.actionChecklist.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gold",
											children: "✓"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
									}, step))
								})]
							})]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-gold/45 bg-card p-4 shadow-sm sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-2 text-sm font-extrabold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.trendsTitle })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: copy.trendsDesc
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-col gap-2 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: trendTopic,
							onChange: (event) => setTrendTopic(event.target.value),
							placeholder: copy.trendsPlaceholder,
							className: "h-9 flex-1 text-xs",
							"data-testid": "market-trends-input"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							disabled: trendsLoading,
							"data-testid": "market-trends-btn",
							onClick: () => void handleAnalyzeMarketTrends(),
							className: "h-9 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90",
							children: [trendsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: trendsLoading ? copy.trendsSearchingBtn : copy.trendsRunBtn })]
						})]
					}),
					trends && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "market-trends-result",
						className: "mt-4 space-y-3 rounded-xl border border-gold/30 bg-champagne/10 p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] font-extrabold text-gold",
								children: [
									copy.trendsResultFor,
									" ",
									trends.query
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "whitespace-pre-line text-xs leading-6 text-foreground",
								children: trends.report
							}),
							trends.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-gold/25 pt-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1.5 text-[10px] font-extrabold text-ink",
									children: copy.trendsSourcesLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: trends.sources.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: src.url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex max-w-full items-center gap-1 rounded-full border border-gold/40 bg-background px-2.5 py-1 text-[10px] font-semibold text-ink hover:border-gold hover:bg-champagne/30",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "max-w-[200px] truncate",
											children: src.title
										})]
									}, src.url))
								})]
							})
						]
					})
				]
			}),
			Object.keys(data.report.summary.revenueByCurrency).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-gold/35 bg-ink p-4 text-champagne",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold text-gold",
					children: t("salesByCurrencyTitle")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-3",
					children: Object.entries(data.report.summary.revenueByCurrency).map(([currency, amount]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-gold/30 bg-black/50 px-4 py-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-champagne/75",
							children: [currency, ": "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-gold tabular-nums",
							children: amount.toLocaleString(numLocale)
						})]
					}, currency))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "overflow-hidden rounded-2xl border bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b px-4 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold",
						children: t("salesByCategoryTitle")
					})
				}), data.report.salesByCategoryAndCurrency.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-6 text-center text-xs text-muted-foreground",
					children: t("noSalesYet")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y sm:hidden",
					children: data.report.salesByCategoryAndCurrency.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 p-3.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: localizeCategory(row.category, locale)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold",
								children: row.currency
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("ordersCol"),
									":",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: row.ordersCount
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("piecesShortCol"),
									":",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: row.unitsSold
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("salesCol"),
									":",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: row.salesAmount.toLocaleString(numLocale)
									})
								] }),
								showProfit && row.estimatedProfitDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("profitCol"),
									":",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-success",
										children: fmtDzdPrice(row.estimatedProfitDzd)
									})
								] })
							]
						})]
					}, `${row.category}-${row.currency}-m`))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden overflow-x-auto sm:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-start text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted/60 text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("categoryCol")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("currencyCol")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("ordersCol")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("unitsCol")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("salesCol")
								}),
								showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("estCostCol")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-2.5 text-start",
									children: t("netProfitCol")
								})] })
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y",
							children: data.report.salesByCategoryAndCurrency.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5 font-semibold",
									children: localizeCategory(row.category, locale)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5",
									children: row.currency
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5 tabular-nums",
									children: row.ordersCount
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5 tabular-nums",
									children: row.unitsSold
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5 tabular-nums",
									children: row.salesAmount.toLocaleString(numLocale)
								}),
								showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5 tabular-nums",
									children: row.estimatedCostDzd !== null ? fmtDzdPrice(row.estimatedCostDzd) : "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-2.5 font-bold text-success tabular-nums",
									children: row.estimatedProfitDzd !== null ? fmtDzdPrice(row.estimatedProfitDzd) : "—"
								})] })
							] }, `${row.category}-${row.currency}`))
						})]
					})
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "overflow-hidden rounded-2xl border bg-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b px-4 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold",
							children: t("stockByCategoryTitle")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y sm:hidden",
						children: data.report.stockByCategory.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 p-3.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: localizeCategory(row.category, locale)
								}), showProfit && row.inventoryCostValueDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-gold tabular-nums",
									children: fmtDzdPrice(row.inventoryCostValueDzd)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-1.5 text-[11px] text-muted-foreground tabular-nums",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										t("modelsCol"),
										": ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: row.productsCount
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										t("piecesShortCol"),
										":",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: row.totalUnits
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										t("outOfStockCol"),
										":",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-destructive",
											children: row.outOfStockCount
										})
									] })
								]
							})]
						}, `${row.category}-m`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden overflow-x-auto sm:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-start text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-muted/60 text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2.5 text-start",
										children: t("categoryCol")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2.5 text-start",
										children: t("modelsCol")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2.5 text-start",
										children: t("totalUnitsCol")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2.5 text-start",
										children: t("outOfStockCol")
									}),
									showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2.5 text-start",
										children: t("costValueCol")
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y",
								children: data.report.stockByCategory.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2.5 font-semibold",
										children: localizeCategory(row.category, locale)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2.5 tabular-nums",
										children: row.productsCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2.5 tabular-nums",
										children: row.totalUnits
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2.5 tabular-nums",
										children: row.outOfStockCount
									}),
									showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2.5 tabular-nums",
										children: row.inventoryCostValueDzd !== null ? fmtDzdPrice(row.inventoryCostValueDzd) : "—"
									})
								] }, row.category))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 rounded-2xl border bg-card p-4 sm:p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold",
						children: t("inventoryMgmtTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: t("inventoryNote")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: searchInv,
						onChange: (e) => setSearchInv(e.target.value),
						placeholder: t("searchCodeNamePlaceholder"),
						className: "h-9 w-full rounded-full text-xs sm:w-60"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: filteredInventory.slice(0, 30).map((row) => {
						const draft = invDrafts[row.code] ?? {
							stockQty: row.stockQty,
							purchaseCostDzd: row.purchaseCostDzd
						};
						const out = draft.stockQty <= 0;
						const costValue = draft.purchaseCostDzd ?? 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between", out ? "border-destructive/30 bg-destructive/5" : "border-border bg-muted/15"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 sm:w-56",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "ltr",
										className: "text-[10px] font-bold text-gold",
										children: row.code
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-semibold",
										children: localizeProductName({
											code: row.code,
											name: row.name
										}, locale)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-muted-foreground",
										children: [
											t("salePriceLabel"),
											": ",
											fmtDzdPrice(row.unitPriceDzd),
											showProfit && draft.purchaseCostDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												" ",
												"• ",
												t("marginLabel"),
												":",
												" ",
												fmtDzdPrice(row.unitPriceDzd - draft.purchaseCostDzd)
											] })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-[10px]",
										children: t("stockQtyCol")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										value: draft.stockQty,
										onChange: (e) => setInvDrafts((prev) => ({
											...prev,
											[row.code]: {
												...draft,
												stockQty: Math.max(0, Math.round(Number(e.target.value) || 0))
											}
										})),
										className: "mt-0.5 h-8 w-24 text-xs"
									})] }),
									showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-[10px]",
										children: t("purchaseCostLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										value: costValue,
										onChange: (e) => setInvDrafts((prev) => ({
											...prev,
											[row.code]: {
												...draft,
												purchaseCostDzd: Math.max(0, Math.round(Number(e.target.value) || 0))
											}
										})),
										className: "mt-0.5 h-8 w-28 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										disabled: savingCode === row.code,
										onClick: () => {
											setSavingCode(row.code);
											invMutation.mutate({ data: {
												token,
												item: {
													code: row.code,
													stockQty: draft.stockQty,
													purchaseCostDzd: showProfit ? costValue : 0
												}
											} });
										},
										className: "h-8 rounded-full border border-gold/55 bg-ink px-4 text-xs text-champagne",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3 text-gold" }),
											" ",
											t("saveBtn")
										]
									})
								]
							})]
						}, row.code);
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/lib/bon-de-vente-pdf.ts
var DEFAULT_BON_STORE_META = {
	name: "Hadjer Global Mall",
	wilaya: "Alger - 69 Wilayas",
	phone: ADMIN_WHATSAPP_DISPLAY
};
var ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
function hasArabic(value) {
	return ARABIC_RE.test(value);
}
function sanitizePdfText(value) {
	return value.replace(/[^\x20-\x7E\u00C0-\u024F]/g, " ").replace(/\s+/g, " ").trim() || "-";
}
function formatMoney(amount, currency) {
	return `${new Intl.NumberFormat("fr-DZ", {
		minimumFractionDigits: currency === "DZD" ? 0 : 2,
		maximumFractionDigits: 2
	}).format(amount).replace(/[\u00A0\u202F]/g, " ")} ${currency}`;
}
async function waitForFontsReady() {
	if (typeof document === "undefined" || !("fonts" in document)) return;
	try {
		await Promise.race([document.fonts.ready, new Promise((resolve) => {
			window.setTimeout(resolve, 1200);
		})]);
	} catch {}
}
function wrapTextLines$1(ctx, text, maxWidth, maxLines = 3) {
	const clean = text.replace(/\s+/g, " ").trim() || "-";
	if (ctx.measureText(clean).width <= maxWidth) return [clean];
	const words = clean.split(" ");
	const lines = [];
	let current = "";
	for (const word of words) {
		const candidate = current ? `${current} ${word}` : word;
		if (ctx.measureText(candidate).width <= maxWidth) current = candidate;
		else if (current) {
			lines.push(current);
			if (lines.length >= maxLines - 1) {
				current = word;
				break;
			}
			current = word;
		} else {
			lines.push(word);
			current = "";
		}
	}
	if (current) lines.push(current);
	return lines.slice(0, maxLines);
}
/**
* Renders the 80mm Bon de Vente onto a high-DPI HTML5 Canvas so the browser's
* native text shaper (HarfBuzz/CoreText/DirectWrite) renders Arabic letters
* properly connected, shaped, and ordered right-to-left alongside French labels.
*/
async function renderBonCanvasToPdf(invoice, storeMeta) {
	if (typeof document === "undefined") return null;
	await waitForFontsReady();
	const widthPx = 302;
	const scale = 3;
	const padX = 14;
	const contentW = 274;
	const centerX = widthPx / 2;
	const rightX = 288;
	const fontFamily = "\"Tajawal\", \"Noto Sans Arabic\", \"Segoe UI\", Tahoma, Arial, sans-serif";
	const monoFamily = "\"Tajawal\", \"Noto Sans Arabic\", ui-monospace, \"Courier New\", monospace";
	const mctx = document.createElement("canvas").getContext("2d");
	if (!mctx) return null;
	const setFont = (ctx, weight, size, family = fontFamily) => {
		ctx.font = `${weight} ${size}px ${family}`;
	};
	setFont(mctx, "800", 16);
	const storeNameLines = wrapTextLines$1(mctx, storeMeta.name, contentW, 2);
	setFont(mctx, "400", 11);
	const storeWilayaLines = wrapTextLines$1(mctx, storeMeta.wilaya, contentW, 2);
	setFont(mctx, "600", 11);
	const clientLines = wrapTextLines$1(mctx, invoice.customerName, 216, 2);
	setFont(mctx, "400", 10.5);
	const prodColW = 128;
	const itemRowData = invoice.items.map((item) => {
		const label = item.name === "Livraison" ? "Livraison" : item.name;
		const lines = wrapTextLines$1(mctx, label, prodColW, 3);
		return {
			item,
			lines,
			height: Math.max(20, lines.length * 14 + 8)
		};
	});
	const itemsTotalHeight = itemRowData.reduce((sum, r) => sum + r.height, 0);
	const totalHeightPx = 18 + storeNameLines.length * 20 + storeWilayaLines.length * 15 + 18 + 16 + 22 + 48 + clientLines.length * 16 + 16 + 16 + 22 + itemsTotalHeight + 16 + 57 + 8 + 24 + 16 + 36 + 18;
	const canvas = document.createElement("canvas");
	canvas.width = widthPx * scale;
	canvas.height = Math.ceil(totalHeightPx) * scale;
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	ctx.scale(scale, scale);
	ctx.fillStyle = "#ffffff";
	ctx.fillRect(0, 0, widthPx, Math.ceil(totalHeightPx));
	ctx.fillStyle = "#000000";
	ctx.textBaseline = "top";
	const drawDashedLine = (yPos) => {
		ctx.save();
		ctx.strokeStyle = "#000000";
		ctx.lineWidth = 1;
		ctx.setLineDash([3, 3]);
		ctx.beginPath();
		ctx.moveTo(padX, yPos);
		ctx.lineTo(rightX, yPos);
		ctx.stroke();
		ctx.restore();
	};
	const drawSolidLine = (yPos, width = 1) => {
		ctx.save();
		ctx.strokeStyle = "#000000";
		ctx.lineWidth = width;
		ctx.setLineDash([]);
		ctx.beginPath();
		ctx.moveTo(padX, yPos);
		ctx.lineTo(rightX, yPos);
		ctx.stroke();
		ctx.restore();
	};
	const drawText = (text, x, yPos, align, direction) => {
		ctx.save();
		ctx.textAlign = align;
		ctx.direction = direction ?? (hasArabic(text) ? "rtl" : "ltr");
		ctx.fillText(text, x, yPos);
		ctx.restore();
	};
	let y = 16;
	setFont(ctx, "800", 16);
	for (const line of storeNameLines) {
		drawText(line, centerX, y, "center");
		y += 20;
	}
	setFont(ctx, "400", 11);
	for (const line of storeWilayaLines) {
		drawText(line, centerX, y, "center");
		y += 15;
	}
	setFont(ctx, "600", 10.5, monoFamily);
	drawText(`Tél: ${storeMeta.phone}`, centerX, y, "center", "ltr");
	y += 18;
	drawDashedLine(y + 4);
	y += 14;
	setFont(ctx, "800", 13);
	drawText("BON DE VENTE", centerX, y, "center", "ltr");
	y += 22;
	setFont(ctx, "400", 10.5, monoFamily);
	drawText("Facture N°:", padX, y, "left", "ltr");
	setFont(ctx, "700", 10.5, monoFamily);
	drawText(invoice.factureNumber, rightX, y, "right", "ltr");
	y += 16;
	setFont(ctx, "400", 10.5, monoFamily);
	drawText("Cmd:", padX, y, "left", "ltr");
	drawText(invoice.orderNumber, rightX, y, "right", "ltr");
	y += 16;
	const createdLabel = new Date(invoice.createdAt).toLocaleString("fr-FR");
	drawText("Date:", padX, y, "left", "ltr");
	drawText(createdLabel, rightX, y, "right", "ltr");
	y += 16;
	drawText("Client:", padX, y, "left", "ltr");
	setFont(ctx, "600", 11);
	for (const line of clientLines) {
		drawText(line, rightX, y, "right", hasArabic(line) ? "rtl" : "ltr");
		y += 16;
	}
	setFont(ctx, "400", 10.5, monoFamily);
	drawText("Tél:", padX, y, "left", "ltr");
	drawText(invoice.customerPhone, rightX, y, "right", "ltr");
	y += 16;
	drawDashedLine(y + 4);
	y += 14;
	const qtyX = 176;
	const priceX = 232;
	setFont(ctx, "700", 10.5);
	drawText("Produit", padX, y, "left", "ltr");
	drawText("Qté", qtyX, y, "right", "ltr");
	drawText("PrixU", priceX, y, "right", "ltr");
	drawText("Total", rightX, y, "right", "ltr");
	y += 17;
	drawSolidLine(y, 1);
	y += 6;
	for (const row of itemRowData) {
		setFont(ctx, "400", 10.5);
		let lineY = y;
		for (const line of row.lines) {
			if (hasArabic(line)) drawText(line, 142, lineY, "right", "rtl");
			else drawText(line, padX, lineY, "left", "ltr");
			lineY += 14;
		}
		setFont(ctx, "400", 10.5, monoFamily);
		drawText(String(row.item.qty), qtyX, y, "right", "ltr");
		drawText(String(row.item.priceU), priceX, y, "right", "ltr");
		setFont(ctx, "700", 10.5, monoFamily);
		drawText(String(row.item.total), rightX, y, "right", "ltr");
		y += row.height;
		ctx.save();
		ctx.strokeStyle = "#d4d4d4";
		ctx.lineWidth = .7;
		ctx.setLineDash([1.5, 2]);
		ctx.beginPath();
		ctx.moveTo(padX, y - 4);
		ctx.lineTo(rightX, y - 4);
		ctx.stroke();
		ctx.restore();
	}
	y += 4;
	drawDashedLine(y + 2);
	y += 12;
	const drawTotalRow = (label, val, bold = false, size = 11) => {
		setFont(ctx, bold ? "800" : "400", size, monoFamily);
		drawText(label, padX, y, "left", "ltr");
		drawText(val, rightX, y, "right", "ltr");
		y += bold ? 21 : 18;
	};
	drawTotalRow("Ancien Solde:", formatMoney(invoice.ancienSolde, invoice.currency));
	drawTotalRow("Total:", formatMoney(invoice.totalAmount, invoice.currency), true, 12);
	drawTotalRow("Versement:", formatMoney(invoice.versement, invoice.currency));
	drawSolidLine(y + 1, 1.2);
	y += 8;
	drawTotalRow("Nouveau Solde:", formatMoney(invoice.nouveauSolde, invoice.currency), true, 12.5);
	y += 2;
	drawDashedLine(y + 2);
	y += 12;
	setFont(ctx, "600", 11);
	drawText("Merci pour votre confiance !", centerX, y, "center", "ltr");
	y += 17;
	setFont(ctx, "400", 9.5, monoFamily);
	ctx.fillStyle = "#525252";
	drawText(`Imprimé le: ${(/* @__PURE__ */ new Date()).toLocaleString("fr-FR")}`, centerX, y, "center", "ltr");
	const heightMm = Math.max(95, Number((totalHeightPx / widthPx * 80).toFixed(2)));
	const doc = new E({
		orientation: "portrait",
		unit: "mm",
		format: [80, heightMm]
	});
	const dataUrl = canvas.toDataURL("image/png");
	doc.addImage(dataUrl, "PNG", 0, 0, 80, heightMm, void 0, "FAST");
	return doc;
}
function buildBonDeVentePdf(invoice, storeMeta = DEFAULT_BON_STORE_META) {
	const baseHeight = 132 + invoice.items.length * 11;
	const doc = new E({
		orientation: "portrait",
		unit: "mm",
		format: [80, Math.max(145, baseHeight)]
	});
	const left = 4;
	const right = 76;
	const center = 40;
	let y = 7;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text(sanitizePdfText(storeMeta.name), center, y, { align: "center" });
	y += 4.5;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8);
	doc.text(sanitizePdfText(storeMeta.wilaya), center, y, { align: "center" });
	y += 3.8;
	doc.text(`Tel: ${sanitizePdfText(storeMeta.phone)}`, center, y, { align: "center" });
	y += 4;
	doc.setLineDashPattern([1, 1], 0);
	doc.line(left, y, right, y);
	y += 4.8;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(10);
	doc.text("BON DE VENTE", center, y, { align: "center" });
	y += 4.5;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(7.5);
	doc.text(`Facture N°: ${invoice.factureNumber}`, left, y);
	doc.text(`Cmd: ${invoice.orderNumber}`, right, y, { align: "right" });
	y += 3.8;
	const createdLabel = new Date(invoice.createdAt).toLocaleString("fr-FR");
	doc.text(`Date: ${createdLabel}`, left, y);
	y += 3.8;
	doc.text(`Client: ${sanitizePdfText(invoice.customerName)}`, left, y);
	y += 3.8;
	doc.text(`Tel: ${sanitizePdfText(invoice.customerPhone)}`, left, y);
	y += 4;
	doc.line(left, y, right, y);
	y += 4.2;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(7.5);
	doc.text("Produit", left, y);
	doc.text("Qté", 41, y, { align: "right" });
	doc.text("PrixU", 57, y, { align: "right" });
	doc.text("Total", right, y, { align: "right" });
	y += 2;
	doc.setLineDashPattern([], 0);
	doc.line(left, y, right, y);
	y += 4;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(7.2);
	for (const item of invoice.items) {
		const label = sanitizePdfText(item.name === "Livraison" ? "Livraison" : `${item.code} ${item.name}`).slice(0, 20);
		doc.text(label, left, y);
		doc.text(String(item.qty), 41, y, { align: "right" });
		doc.text(String(item.priceU), 57, y, { align: "right" });
		doc.text(String(item.total), right, y, { align: "right" });
		y += 5;
	}
	y += 1;
	doc.setLineDashPattern([1, 1], 0);
	doc.line(left, y, right, y);
	y += 4.8;
	const drawTotalRow = (label, val, bold = false) => {
		doc.setFont("helvetica", bold ? "bold" : "normal");
		doc.setFontSize(bold ? 9 : 8);
		doc.text(label, left, y);
		doc.text(val, right, y, { align: "right" });
		y += bold ? 5.5 : 4.5;
	};
	drawTotalRow("Ancien Solde:", formatMoney(invoice.ancienSolde, invoice.currency));
	drawTotalRow("Total:", formatMoney(invoice.totalAmount, invoice.currency), true);
	drawTotalRow("Versement:", formatMoney(invoice.versement, invoice.currency));
	doc.setLineDashPattern([], 0);
	doc.line(left, y - 2, right, y - 2);
	y += 1.5;
	drawTotalRow("Nouveau Solde:", formatMoney(invoice.nouveauSolde, invoice.currency), true);
	y += 3;
	doc.setLineDashPattern([1, 1], 0);
	doc.line(left, y, right, y);
	y += 5;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(7.5);
	doc.text("Merci pour votre confiance !", center, y, { align: "center" });
	y += 3.8;
	doc.setFontSize(6.5);
	doc.text(`Imprimé le: ${(/* @__PURE__ */ new Date()).toLocaleString("fr-FR")}`, center, y, { align: "center" });
	return doc;
}
async function buildBonDeVentePdfAsync(invoice, storeMeta = DEFAULT_BON_STORE_META) {
	const rendered = await renderBonCanvasToPdf(invoice, storeMeta);
	if (rendered) return rendered;
	return buildBonDeVentePdf(invoice, storeMeta);
}
function buildBonDeVenteWhatsappUrl(invoice, storeMeta = DEFAULT_BON_STORE_META) {
	const digits = invoice.customerPhone.replace(/\D/g, "");
	const intlDigits = digits.startsWith("0") ? `213${digits.slice(1)}` : digits;
	const shopDigits = storeMeta.phone.replace(/\D/g, "");
	const fallbackWa = shopDigits.length >= 8 ? shopDigits : ADMIN_WHATSAPP_NUMBER;
	const text = encodeURIComponent(`Bonjour ${invoice.customerName},\n${storeMeta.name}\nVoici votre Bon de Vente N° ${invoice.factureNumber}\nAncien Solde: ${formatMoney(invoice.ancienSolde, invoice.currency)}\nTotal: ${formatMoney(invoice.totalAmount, invoice.currency)}\nVersement: ${formatMoney(invoice.versement, invoice.currency)}\nNouveau Solde: ${formatMoney(invoice.nouveauSolde, invoice.currency)}\nMerci pour votre confiance !`);
	return `https://wa.me/${intlDigits.length >= 8 ? intlDigits : fallbackWa}?text=${text}`;
}
async function shareOrDownloadBonPdf(invoice, storeMeta = DEFAULT_BON_STORE_META) {
	const doc = await buildBonDeVentePdfAsync(invoice, storeMeta);
	const fileName = `Bon-de-Vente-${invoice.factureNumber}.pdf`;
	const whatsappUrl = buildBonDeVenteWhatsappUrl(invoice, storeMeta);
	const blob = doc.output("blob");
	const file = new File([blob], fileName, { type: "application/pdf" });
	if (typeof navigator !== "undefined" && navigator.canShare && navigator.canShare({ files: [file] })) try {
		await navigator.share({
			title: `Bon de Vente ${invoice.factureNumber}`,
			text: `${storeMeta.name} — Facture N° ${invoice.factureNumber} — Total: ${formatMoney(invoice.totalAmount, invoice.currency)} | Nouveau Solde: ${formatMoney(invoice.nouveauSolde, invoice.currency)}`,
			files: [file]
		});
		return {
			status: "shared",
			whatsappUrl
		};
	} catch {}
	doc.save(fileName);
	return {
		status: "downloaded",
		whatsappUrl
	};
}
//#endregion
//#region src/components/bon-de-vente-dialog.tsx
function fmtAmount(amount, currency) {
	return `${new Intl.NumberFormat("fr-DZ", {
		minimumFractionDigits: currency === "DZD" ? 0 : 2,
		maximumFractionDigits: 2
	}).format(amount)} ${currency}`;
}
function BonDeVenteDialog({ open, orderNumber, token, onOpenChange, onUpdated }) {
	const { dir, t } = useLanguage();
	const loadFn = useServerFn(getOrderInvoice);
	const saveVersementFn = useServerFn(updateInvoiceVersement);
	const [invoice, setInvoice] = (0, import_react.useState)(null);
	const [shopMeta, setShopMeta] = (0, import_react.useState)(DEFAULT_BON_STORE_META);
	const [canEditVersement, setCanEditVersement] = (0, import_react.useState)(false);
	const [versementDraft, setVersementDraft] = (0, import_react.useState)("");
	const [noteDraft, setNoteDraft] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [pdfBusy, setPdfBusy] = (0, import_react.useState)(false);
	const [waReadyUrl, setWaReadyUrl] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open || !orderNumber) {
			setInvoice(null);
			setShopMeta(DEFAULT_BON_STORE_META);
			setError("");
			setWaReadyUrl("");
			return;
		}
		let active = true;
		setLoading(true);
		setError("");
		loadFn({ data: {
			token,
			orderNumber
		} }).then((res) => {
			if (!active) return;
			const resolvedMeta = res.shopMeta ?? DEFAULT_BON_STORE_META;
			setInvoice(res.invoice);
			setShopMeta(resolvedMeta);
			setCanEditVersement(res.canEditVersement);
			setVersementDraft(String(res.invoice.versement));
			setWaReadyUrl(buildBonDeVenteWhatsappUrl(res.invoice, resolvedMeta));
		}).catch((err) => {
			if (!active) return;
			setError(err instanceof Error ? err.message : t("preparingInvoiceLabel"));
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [
		open,
		orderNumber,
		token
	]);
	const versementMutation = useMutation({
		mutationFn: saveVersementFn,
		onSuccess: (updated) => {
			setInvoice(updated);
			setVersementDraft(String(updated.versement));
			setNoteDraft("");
			setWaReadyUrl(buildBonDeVenteWhatsappUrl(updated, shopMeta));
			toast.success(`${t("recordCustomerVersementLabel")} ✓`);
			onUpdated?.();
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("saveBtn"));
		}
	});
	const handlePrint = () => {
		if (typeof window === "undefined") return;
		document.body.setAttribute("data-print-mode", "thermal-80mm");
		window.print();
		window.setTimeout(() => {
			document.body.removeAttribute("data-print-mode");
		}, 300);
	};
	const handleSharePdf = async () => {
		if (!invoice) return;
		setPdfBusy(true);
		try {
			const result = await shareOrDownloadBonPdf(invoice, shopMeta);
			setWaReadyUrl(result.whatsappUrl);
			toast.success(`${t("pdfShareBtn")} ✓`);
		} catch {
			toast.error(t("pdfShareBtn"));
		} finally {
			setPdfBusy(false);
		}
	};
	const printTimestamp = (/* @__PURE__ */ new Date()).toLocaleString("fr-FR");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-6",
			dir,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "no-print text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-lg font-bold",
					children: t("bonDialogTitle")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs",
					children: t("bonDialogDesc")
				})]
			}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-center gap-2 py-12 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }),
					" ",
					t("preparingInvoiceLabel")
				]
			}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-xl bg-destructive/10 p-3 text-xs text-destructive",
				children: error
			}) : invoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "thermal-bon-de-vente",
						dir: "ltr",
						className: "mx-auto w-full max-w-[302px] rounded-xl border border-dashed border-neutral-400 bg-white p-4 font-mono text-[11px] leading-5 text-black shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "auto",
										className: "text-sm font-bold tracking-wide",
										children: shopMeta.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "auto",
										className: "text-[10px]",
										children: shopMeta.wilaya
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										dir: "ltr",
										className: "text-[10px] tabular-nums",
										children: ["Tél: ", shopMeta.phone]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-2.5 border-t border-dashed border-black" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center text-xs font-bold",
								children: "BON DE VENTE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 space-y-0.5 text-[10px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Facture N°:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold tabular-nums",
											children: invoice.factureNumber
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Date:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: new Date(invoice.createdAt).toLocaleString("fr-FR")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Client:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate font-semibold",
											children: invoice.customerName
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tél:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: invoice.customerPhone
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-2.5 border-t border-dashed border-black" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-[10px] tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-black font-bold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 text-left",
											children: "Produit"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 text-right",
											children: "Qté"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 text-right",
											children: "PrixU"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 text-right",
											children: "Total"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: invoice.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-dotted border-neutral-300",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1 pr-1 text-left",
											children: item.name === "Livraison" ? "Livraison" : item.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1 text-right",
											children: item.qty
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1 text-right",
											children: item.priceU
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1 text-right font-semibold",
											children: item.total
										})
									]
								}, `${item.code}-${idx}`)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-2.5 border-t border-dashed border-black" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 text-[11px] tabular-nums",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ancien Solde:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtAmount(invoice.ancienSolde, invoice.currency) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtAmount(invoice.totalAmount, invoice.currency) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Versement:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtAmount(invoice.versement, invoice.currency) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-t border-black pt-1 text-xs font-extrabold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nouveau Solde:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtAmount(invoice.nouveauSolde, invoice.currency) })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-2.5 border-t border-dashed border-black" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center text-[10px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: "Merci pour votre confiance !"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[9px] text-neutral-600 tabular-nums",
									children: ["Imprimé le: ", printTimestamp]
								})]
							})
						]
					}),
					canEditVersement && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print space-y-2.5 rounded-2xl border border-gold/35 bg-muted/40 p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-xs font-bold",
								children: t("recordCustomerVersementLabel")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[1fr_auto] gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									step: "any",
									dir: "ltr",
									value: versementDraft,
									onChange: (e) => setVersementDraft(e.target.value),
									placeholder: "0",
									className: "h-9 text-xs tabular-nums"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									disabled: versementMutation.isPending,
									onClick: () => versementMutation.mutate({ data: {
										token,
										payload: {
											orderNumber: invoice.orderNumber,
											versement: Math.max(0, Number(versementDraft) || 0),
											note: noteDraft.trim()
										}
									} }),
									className: "h-9 rounded-full border border-gold/55 bg-ink px-4 text-xs text-champagne",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
										" ",
										t("saveBtn")
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: noteDraft,
								onChange: (e) => setNoteDraft(e.target.value),
								placeholder: t("paymentNotePlaceholder"),
								className: "h-8 text-[11px]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "ltr",
								className: "text-[10px] text-muted-foreground",
								children: "Nouveau Solde = Ancien Solde + Total - Versement"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							onClick: handlePrint,
							className: "h-10 rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4 text-gold" }),
								" ",
								t("print80mmBtn")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: pdfBusy,
							onClick: () => void handleSharePdf(),
							className: "h-10 rounded-full bg-gold text-xs font-bold text-ink hover:bg-champagne",
							children: pdfBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }),
								" ",
								t("pdfShareBtn")
							] })
						})]
					}),
					waReadyUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "no-print h-10 w-full rounded-full border-success/50 text-xs font-bold text-success hover:bg-success/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: waReadyUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }),
								" ",
								t("openCustomerWhatsappBtn")
							]
						})
					})
				]
			}) : null]
		})
	});
}
//#endregion
//#region src/components/bordereau-dialog.tsx
var import_browser = /* @__PURE__ */ __toESM(require_browser(), 1);
function BordereauDialog({ open, orders, onOpenChange }) {
	const { dir, t } = useLanguage();
	const [qrMap, setQrMap] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (!open || orders.length === 0) return;
		let cancelled = false;
		const origin = typeof window !== "undefined" ? window.location.origin : "https://hadjer-mall.global";
		Promise.all(orders.map(async (order) => {
			const trackingUrl = `${origin}/?track=${encodeURIComponent(order.tracking_number)}`;
			const dataUrl = await import_browser.toDataURL(trackingUrl, {
				width: 140,
				margin: 1,
				errorCorrectionLevel: "M"
			});
			return [order.order_number, dataUrl];
		})).then((entries) => {
			if (!cancelled) setQrMap(Object.fromEntries(entries));
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [open, orders]);
	const handlePrint = () => {
		if (typeof window === "undefined") return;
		document.body.setAttribute("data-print-mode", "bordereau");
		window.print();
		window.setTimeout(() => {
			document.body.removeAttribute("data-print-mode");
		}, 300);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:max-w-2xl sm:p-6",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "no-print text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "text-lg font-bold",
						children: [
							t("bordereauDialogTitle"),
							" — ",
							orders.length,
							" ",
							orders.length === 1 ? t("labelSingular") : t("labelPlural")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs",
						children: t("bordereauDialogDesc")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-print flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						onClick: handlePrint,
						className: "h-10 rounded-full border border-gold/55 bg-ink px-6 text-xs font-bold text-champagne",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4 text-gold" }), orders.length > 1 ? `${t("printAllPrefix")} (${orders.length})` : t("printLabelBtn")]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "bordereau-print-sheet",
					className: "space-y-4",
					children: orders.map((order) => {
						const isCod = order.payment_mode === "cod_domestic";
						const addressParts = [
							order.country,
							order.wilaya,
							order.commune,
							order.city,
							order.district,
							order.postal_code
						].filter(Boolean);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "bordereau-label mx-auto w-full max-w-[420px] rounded-xl border-2 border-black bg-white p-4 text-black",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3 border-b-2 border-black pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-base font-extrabold tracking-wide",
											children: order.sender_name || "HADJER MALL GLOBAL"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-semibold",
											children: [order.sender_name || t("mallBrandName"), order.sender_city ? ` — ${order.sender_city}` : ""]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "ltr",
											className: "text-start text-[11px] font-medium tabular-nums",
											children: order.sender_phone || "+213 656 95 05 34"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[10px] font-semibold",
											children: order.carrier
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "shrink-0 text-center",
										children: [qrMap[order.order_number] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: qrMap[order.order_number],
											alt: `QR ${order.tracking_number}`,
											className: "size-20 border border-neutral-300 bg-white p-0.5"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid size-20 place-items-center border border-dashed border-neutral-400 text-[9px]",
											children: "QR"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "ltr",
											className: "mt-1 text-[9px] font-bold tracking-wider tabular-nums",
											children: order.tracking_number
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2 border-b border-black py-3 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-neutral-600",
												children: [t("orderNumberLabel"), ":"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												dir: "ltr",
												className: "font-extrabold tabular-nums",
												children: order.order_number
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-neutral-600",
												children: [t("customerNameField"), ":"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: order.shop_name
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-neutral-600",
												children: [t("customerPhoneField"), ":"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												dir: "ltr",
												className: "font-extrabold tabular-nums",
												children: order.phone
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-neutral-600",
											children: [t("address"), ":"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 font-bold leading-5",
											children: addressParts.join(" — ")
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-center justify-between rounded-lg border-2 border-black bg-neutral-100 px-3 py-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-bold uppercase",
										children: isCod ? t("domesticCodBadge") : t("intlManualBadge")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-neutral-700",
										children: [
											t("weightLabel"),
											": ",
											order.total_weight_kg,
											" ",
											t("kgUnit")
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "text-lg font-extrabold tabular-nums",
										children: isCod ? `${order.grand_total.toLocaleString("fr-DZ")} ${order.currency}` : "PRÉPAYÉ / MANUEL"
									})]
								})
							]
						}, order.order_number);
					})
				})
			]
		})
	});
}
//#endregion
//#region src/components/admin-orders-workbench.tsx
function AdminOrdersWorkbench({ token, canPrintBatch = true, refreshKey = 0, onOrderMutated }) {
	const { locale, t } = useLanguage();
	const loadFn = useServerFn(listEnrichedOrders);
	const statusFn = useServerFn(updateOrderStatusAuthorized);
	const resyncFn = useServerFn(resyncOrderToSheets);
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [bonOrder, setBonOrder] = (0, import_react.useState)(null);
	const [invoiceOrder, setInvoiceOrder] = (0, import_react.useState)(null);
	const [bordereauOrders, setBordereauOrders] = (0, import_react.useState)([]);
	const [bordereauOpen, setBordereauOpen] = (0, import_react.useState)(false);
	const loadData = async () => {
		setLoading(true);
		try {
			setOrders(await loadFn({ data: { token } }));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("loadingOrders"));
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, [token, refreshKey]);
	const statusMutation = useMutation({
		mutationFn: statusFn,
		onSuccess: (updated) => {
			setOrders((prev) => prev.map((o) => o.order_number === updated.order_number ? {
				...o,
				shipment_status: updated.shipment_status,
				stock_deducted: updated.stock_deducted
			} : o));
			toast.success(`${updated.order_number} → ${localizeShipmentStatus(updated.shipment_status, locale)}`);
			onOrderMutated?.();
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("loadingOrders"));
		}
	});
	const resyncMutation = useMutation({
		mutationFn: async (orderNumber) => resyncFn({ data: {
			token,
			orderNumber
		} }),
		onSuccess: (_res, orderNumber) => {
			setOrders((prev) => prev.map((o) => o.order_number === orderNumber ? {
				...o,
				sheets_sync_status: "synced"
			} : o));
			toast.success(t("syncedSheets"));
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("resyncSheets"));
		}
	});
	const toggleSelect = (orderNumber) => {
		setSelected((prev) => prev.includes(orderNumber) ? prev.filter((id) => id !== orderNumber) : [...prev, orderNumber]);
	};
	const openBatchBordereau = () => {
		const target = orders.filter((o) => selected.includes(o.order_number));
		if (target.length === 0) return;
		setBordereauOrders(target);
		setBordereauOpen(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-bold",
					children: t("ordersWorkbenchTitle")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t("ordersWorkbenchDesc")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [canPrintBatch && selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "sm",
						onClick: openBatchBordereau,
						className: "rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-3.5 text-gold" }),
							t("printBatchBordereau"),
							" (",
							selected.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "rounded-full",
						onClick: () => void loadData(),
						disabled: loading,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-3.5", loading && "animate-spin") }),
							" ",
							t("refreshBtn")
						]
					})]
				})]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground",
				children: t("loadingOrders")
			}) : orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "mx-auto size-8 text-gold" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm font-semibold",
						children: t("noOrdersYet")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: t("noOrdersSub")
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: orders.map((order) => {
					const checked = selected.includes(order.order_number);
					const src = order.source ?? "direct";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: cn("rounded-2xl border bg-card p-4 transition-colors", checked ? "border-gold bg-champagne/10" : "border-border"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-3 border-b pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										"aria-label": `${t("selectOrderAriaPrefix")} ${order.order_number}`,
										checked,
										onChange: () => toggleSelect(order.order_number),
										className: "mt-1 size-4 accent-amber-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "font-extrabold text-foreground tabular-nums",
													children: order.order_number
												}),
												order.facture_number && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "text-gold tabular-nums",
													children: order.facture_number
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted-foreground",
													children: [
														t("sourcePrefix"),
														" ",
														localizeOrderSource(src, locale)
													]
												}),
												order.is_direct_pos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-ink",
													children: t("directPosBadge")
												}),
												order.duplicate_warning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-destructive",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3" }),
														" ",
														t("duplicate24hBadge")
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm font-bold",
											children: [
												order.shop_name,
												" —",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "tabular-nums",
													children: order.phone
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												order.country,
												" · ",
												order.wilaya,
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													dir: "ltr",
													className: "font-bold text-foreground tabular-nums",
													children: [
														order.grand_total.toLocaleString("fr-DZ"),
														" ",
														order.currency
													]
												})
											]
										})
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-gold",
									children: localizeShipmentStatus(order.shipment_status, locale)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap items-center gap-1.5",
								children: CORE_ORDER_STATUSES.map((status) => {
									const active = order.shipment_status === status;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: statusMutation.isPending,
										onClick: () => statusMutation.mutate({ data: {
											token,
											order_number: order.order_number,
											shipment_status: status
										} }),
										className: cn("rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors", active ? "border-gold bg-ink text-champagne" : "border-border bg-muted/40 text-foreground hover:border-gold/55"),
										children: status === "returned" ? t("returnedShortBtn") : localizeShipmentStatus(status, locale)
									}, status);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											onClick: () => setInvoiceOrder(order),
											"data-testid": `admin-invoice-btn-${order.order_number}`,
											className: "h-9 rounded-full border border-gold bg-champagne/30 px-4 text-xs font-bold text-ink hover:bg-champagne/60",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-3.5 text-gold" }),
												" ",
												INVOICE_COPY[locale].triggerBtn
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											onClick: () => setBonOrder(order.order_number),
											className: "h-9 rounded-full border border-gold/55 bg-ink px-4 text-xs font-bold text-champagne",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-3.5 text-gold" }),
												" ",
												t("receipt80mmBtn")
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											onClick: () => {
												setBordereauOrders([order]);
												setBordereauOpen(true);
											},
											className: "h-9 rounded-full border-gold/50 px-4 text-xs font-bold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "size-3.5 text-gold" }),
												" ",
												t("bordereauLabelBtn")
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: "ghost",
									disabled: resyncMutation.isPending,
									onClick: () => resyncMutation.mutate(order.order_number),
									className: "h-8 rounded-full text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, { className: "size-3.5 text-gold" }), order.sheets_sync_status === "synced" ? t("syncedSheets") : order.sheets_sync_status === "failed" ? t("resyncSheets") : t("sendToSheets")]
								})]
							})
						]
					}, order.order_number);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BonDeVenteDialog, {
				open: Boolean(bonOrder),
				orderNumber: bonOrder,
				token,
				onOpenChange: (open) => !open && setBonOrder(null),
				onUpdated: () => {
					loadData();
					onOrderMutated?.();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BordereauDialog, {
				open: bordereauOpen,
				orders: bordereauOrders,
				onOpenChange: setBordereauOpen
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableInvoiceDialog, {
				open: Boolean(invoiceOrder),
				invoice: invoiceOrder ? buildOfficialInvoiceFromTracking(invoiceOrder, locale) : null,
				onOpenChange: (open) => !open && setInvoiceOrder(null)
			})
		]
	});
}
//#endregion
//#region src/components/barcode-label-dialog.tsx
var LABEL_COPY = {
	ar: {
		title: "ملصق الكود بار / QR للطباعة",
		desc: "اطبع هذا الملصق أو حمّله كصورة وألصقه على السلعة لمسحه فوراً عبر الكاسة السريعة (POS).",
		footer: "هاجر مول العالمي · جاهز للمسح بالكاسة السريعة POS",
		printBtn: "🖨️ طباعة",
		downloadBtn: "📥 تحميل كصورة",
		downloadedToast: (code) => `تم تحميل ملصق الكود للموديل ${code}`,
		downloadError: "تعذر تحميل صورة الملصق"
	},
	fr: {
		title: "Étiquette Code-barres / QR à imprimer",
		desc: "Imprimez cette étiquette ou téléchargez-la en image et collez-la sur l'article pour la scanner en caisse POS.",
		footer: "Hadjer Global Mall · Prêt pour scan caisse POS",
		printBtn: "🖨️ Imprimer",
		downloadBtn: "📥 Télécharger l'image",
		downloadedToast: (code) => `Étiquette du modèle ${code} téléchargée`,
		downloadError: "Impossible de télécharger l'image de l'étiquette"
	},
	en: {
		title: "Printable Barcode / QR Label",
		desc: "Print this label or download it as an image and attach it to the item for instant scanning in Quick POS.",
		footer: "Hadjer Global Mall · Ready for Quick POS scan",
		printBtn: "🖨️ Print",
		downloadBtn: "📥 Download Image",
		downloadedToast: (code) => `Downloaded label for model ${code}`,
		downloadError: "Could not download label image"
	},
	tr: {
		title: "Yazdırılabilir Barkod / QR Etiketi",
		desc: "Bu etiketi yazdırın veya görsel olarak indirip Hızlı POS kasasında anında okutmak için ürüne yapıştırın.",
		footer: "Hadjer Global Mall · Hızlı POS taramasına hazır",
		printBtn: "🖨️ Yazdır",
		downloadBtn: "📥 Görsel İndir",
		downloadedToast: (code) => `${code} modeli için etiket indirildi`,
		downloadError: "Etiket görseli indirilemedi"
	},
	zh: {
		title: "可打印条形码 / 二维码标签",
		desc: "打印此标签或保存为图片贴在商品上，即可在快捷 POS 收银台立即扫码。",
		footer: "Hadjer Global Mall · 支持快捷 POS 扫码",
		printBtn: "🖨️ 打印",
		downloadBtn: "📥 下载图片",
		downloadedToast: (code) => `已下载型号 ${code} 的标签`,
		downloadError: "无法下载标签图片"
	}
};
function Code128BarcodeSvg({ code, height = 54, className = "h-14 w-full" }) {
	const { bars, totalWidth } = (0, import_react.useMemo)(() => getCode128Bars(code), [code]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		role: "img",
		"aria-label": `barcode ${code}`,
		viewBox: `0 0 ${Math.max(totalWidth, 1)} ${height}`,
		preserveAspectRatio: "none",
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: 0,
			y: 0,
			width: totalWidth,
			height,
			fill: "#ffffff"
		}), bars.map((bar, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: bar.x,
			y: 0,
			width: bar.w,
			height,
			fill: "#14110e"
		}, index))]
	});
}
function BarcodeLabelDialog({ open, product, shopName, onOpenChange }) {
	const { locale, dir, t } = useLanguage();
	const copy = LABEL_COPY[locale] ?? LABEL_COPY.ar;
	const [qrDataUrl, setQrDataUrl] = (0, import_react.useState)("");
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const resolvedShopName = shopName?.trim() || t("mallName");
	const effectivePrice = product ? product.sale_mode === "wholesale" ? product.wholesale_price ?? product.unit_price : product.retail_price ?? product.unit_price : 0;
	const priceText = formatMarketPrice(effectivePrice, "DZD", locale);
	const displayProductName = product ? localizeProductName(product, locale) : "";
	(0, import_react.useEffect)(() => {
		if (!open || !product) {
			setQrDataUrl("");
			return;
		}
		let active = true;
		buildQrDataUrl(product.code, {
			width: 240,
			margin: 1
		}).then((url) => {
			if (active) setQrDataUrl(url);
		}).catch(() => {
			if (active) setQrDataUrl("");
		});
		return () => {
			active = false;
		};
	}, [open, product]);
	const handlePrint = () => {
		window.print();
	};
	const handleDownload = async () => {
		if (!product) return;
		setDownloading(true);
		try {
			const pngUrl = await renderBarcodeLabelPng({
				shopName: resolvedShopName,
				productName: displayProductName,
				priceText,
				code: product.code,
				locale,
				...qrDataUrl ? { qrDataUrl } : {}
			});
			const link = document.createElement("a");
			link.href = pngUrl;
			link.download = `label-${product.code.toLowerCase()}.png`;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			toast.success(copy.downloadedToast(product.code));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.downloadError);
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir,
			className: "w-[95vw] max-w-md mx-auto overflow-x-hidden rounded-3xl border-gold/50 bg-background p-4 sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "no-print text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 text-lg font-extrabold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "size-5 text-gold" }), copy.title]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs text-muted-foreground",
					children: copy.desc
				})]
			}), product && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "barcode-label-card",
					className: "mx-auto max-w-sm rounded-2xl border-2 border-gold bg-white p-3.5 text-ink shadow-md print:border print:shadow-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-ink px-3 py-2 text-center text-sm font-extrabold text-champagne",
							children: resolvedShopName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "truncate text-base font-extrabold text-ink",
								children: displayProductName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 inline-flex items-center rounded-full border border-gold bg-champagne/30 px-4 py-1 text-base font-black text-ink tabular-nums",
								children: priceText
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3.5 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-gold/30 bg-white p-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code128BarcodeSvg, {
									code: product.code,
									className: "h-14 w-full"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "ltr",
									className: "mt-1.5 font-mono text-sm font-extrabold tracking-widest text-ink",
									children: product.code
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-24 shrink-0 place-items-center overflow-hidden rounded-lg border border-gold/30 bg-white p-1",
								children: qrDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: qrDataUrl,
									alt: `QR ${product.code}`,
									className: "size-full object-contain"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-10 text-ink/40" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2.5 text-center text-[10px] font-bold text-ink/60",
							children: copy.footer
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "no-print grid grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						onClick: handlePrint,
						className: "h-11 rounded-full bg-ink text-xs font-extrabold text-champagne hover:bg-ink/90",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4 text-gold" }),
							" ",
							copy.printBtn
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						disabled: downloading,
						onClick: () => void handleDownload(),
						className: "h-11 rounded-full border-gold text-xs font-extrabold text-ink hover:bg-champagne/30",
						children: [
							downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4 text-gold" }),
							" ",
							copy.downloadBtn
						]
					})]
				})]
			})]
		})
	});
}
//#endregion
//#region src/components/camera-capture-dialog.tsx
var CAMERA_COPY = {
	ar: {
		title: "التقاط صورة حية للمنتج",
		desc: "تُضغط الصورة تلقائياً بصيغة خفيفة عالية الجودة قبل الرفع لتسريع تصفح المتجر.",
		unsupported: "المتصفح الحالي لا يدعم البث المباشر للكاميرا — استخدم خيار كاميرا الهاتف أدناه.",
		denied: "تعذر الوصول إلى الكاميرا. اسمح بالصلاحية أو استخدم زر كاميرا الجهاز.",
		notReady: "الكاميرا ليست جاهزة بعد، انتظر لحظة وحاول مجدداً.",
		processErr: "تعذر معالجة الصورة",
		captureErr: "تعذر التقاط الصورة",
		openPhoneCam: "فتح كاميرا الهاتف مباشرة",
		switchCam: "تبديل الكاميرا",
		captureBtn: "التقاط وضغط",
		closeAria: "إغلاق الكاميرا"
	},
	fr: {
		title: "Prendre une photo en direct",
		desc: "L'image est compressée automatiquement en haute qualité avant l'envoi.",
		unsupported: "La caméra en direct n'est pas supportée ici — utilisez l'option appareil photo ci-dessous.",
		denied: "Accès caméra refusé. Autorisez l'accès ou utilisez l'appareil photo du téléphone.",
		notReady: "Caméra en cours d'initialisation, veuillez patienter.",
		processErr: "Erreur de traitement",
		captureErr: "Échec de la capture",
		openPhoneCam: "Ouvrir la caméra du téléphone",
		switchCam: "Changer caméra",
		captureBtn: "Capturer",
		closeAria: "Fermer la caméra"
	},
	en: {
		title: "Capture Live Product Photo",
		desc: "Photos are automatically compressed in high quality before upload for fast loading.",
		unsupported: "Live camera stream is unsupported here — use your phone camera option below.",
		denied: "Camera access denied. Grant permission or use your device camera picker.",
		notReady: "Camera isn't ready yet, wait a moment and try again.",
		processErr: "Unable to process photo",
		captureErr: "Unable to capture photo",
		openPhoneCam: "Open device camera",
		switchCam: "Flip camera",
		captureBtn: "Capture photo",
		closeAria: "Close camera"
	},
	tr: {
		title: "Canlı Ürün Fotoğrafı Çek",
		desc: "Görseller hızlı yükleme için yüklemeden önce yüksek kalitede otomatik sıkıştırılır.",
		unsupported: "Burada canlı kamera akışı desteklenmiyor — aşağıdaki cihaz kamerası seçeneğini kullanın.",
		denied: "Kamera izni reddedildi. İzin verin veya cihaz kamerasını kullanın.",
		notReady: "Kamera henüz hazır değil, bir saniye bekleyip tekrar deneyin.",
		processErr: "Fotoğraf işlenemedi",
		captureErr: "Fotoğraf çekilemedi",
		openPhoneCam: "Telefon kamerasını aç",
		switchCam: "Kamerayı değiştir",
		captureBtn: "Fotoğraf çek",
		closeAria: "Kamerayı kapat"
	},
	zh: {
		title: "现场拍摄商品照片",
		desc: "上传前会自动以高清轻量格式压缩照片，以加快浏览速度。",
		unsupported: "当前环境不支持实时相机流，请使用下方的手机相机选项。",
		denied: "无法访问相机。请授予权限或使用设备相机选择照片。",
		notReady: "相机尚未就绪，请稍候再试。",
		processErr: "无法处理图片",
		captureErr: "无法拍摄照片",
		openPhoneCam: "打开手机相机",
		switchCam: "切换镜头",
		captureBtn: "拍照并压缩",
		closeAria: "关闭相机"
	}
};
function CameraCaptureDialog({ open, onOpenChange, onCapture, onFallbackToFileInput }) {
	const { dir, locale } = useLanguage();
	const copy = CAMERA_COPY[locale];
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const [facingMode, setFacingMode] = (0, import_react.useState)("environment");
	const [starting, setStarting] = (0, import_react.useState)(false);
	const [capturing, setCapturing] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const stopStream = (0, import_react.useCallback)(() => {
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((track) => track.stop());
			streamRef.current = null;
		}
		if (videoRef.current) videoRef.current.srcObject = null;
	}, []);
	const startCamera = (0, import_react.useCallback)(async (mode) => {
		stopStream();
		setError("");
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setError(copy.unsupported);
			return;
		}
		setStarting(true);
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: {
					facingMode: { ideal: mode },
					width: { ideal: 1280 },
					height: { ideal: 1280 }
				},
				audio: false
			});
			streamRef.current = stream;
			if (videoRef.current) {
				videoRef.current.srcObject = stream;
				await videoRef.current.play().catch(() => {});
			}
		} catch {
			setError(copy.denied);
		} finally {
			setStarting(false);
		}
	}, [
		stopStream,
		copy.denied,
		copy.unsupported
	]);
	(0, import_react.useEffect)(() => {
		if (open) startCamera(facingMode);
		else {
			stopStream();
			setError("");
		}
		return () => stopStream();
	}, [
		open,
		facingMode,
		startCamera,
		stopStream
	]);
	const handleCapture = async () => {
		const video = videoRef.current;
		if (!video || !video.videoWidth || !video.videoHeight) {
			setError(copy.notReady);
			return;
		}
		setCapturing(true);
		setError("");
		try {
			const maxDim = 1280;
			const largest = Math.max(video.videoWidth, video.videoHeight);
			const scale = largest > maxDim ? maxDim / largest : 1;
			const canvas = document.createElement("canvas");
			canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
			canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
			const ctx = canvas.getContext("2d");
			if (!ctx) throw new Error(copy.processErr);
			ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
			const file = await canvasToCompressedFile(canvas, "hadjer-camera", .82);
			const info = `${formatBytesCompact(file.size)}`;
			stopStream();
			onCapture(file, info);
			onOpenChange(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : copy.captureErr);
		} finally {
			setCapturing(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "w-[95vw] max-w-md mx-auto overflow-x-hidden rounded-3xl border border-gold/50 bg-ink p-5 text-champagne",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "flex items-center gap-2 text-lg text-gold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-5" }),
							" ",
							copy.title
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs text-champagne/80",
						children: copy.desc
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/35 bg-black",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: videoRef,
							autoPlay: true,
							playsInline: true,
							muted: true,
							className: "size-full object-cover"
						}),
						starting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 grid place-items-center bg-black/70",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-8 animate-spin text-gold" })
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 p-4 text-center text-xs text-champagne",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "leading-6",
								children: error
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "sm",
								onClick: () => {
									onOpenChange(false);
									onFallbackToFileInput();
								},
								className: "rounded-full bg-gold text-ink hover:bg-champagne",
								children: copy.openPhoneCam
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-between gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							onClick: () => setFacingMode((m) => m === "environment" ? "user" : "environment"),
							className: "rounded-full border-gold/45 bg-transparent text-champagne hover:bg-white/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3.5 text-gold" }),
								" ",
								copy.switchCam
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: starting || capturing || Boolean(error),
							onClick: () => void handleCapture(),
							className: "h-10 rounded-full bg-gold px-6 font-bold text-ink hover:bg-champagne",
							children: capturing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4" }),
								" ",
								copy.captureBtn
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon-sm",
							"aria-label": copy.closeAria,
							onClick: () => onOpenChange(false),
							className: "rounded-full text-champagne hover:bg-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})
					]
				})
			]
		})
	});
}
//#endregion
//#region src/lib/ai-marketing.functions.ts
var generateMarketingCampaignWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("3b4af4d992d66af61f4593b8809451fd538468a321d6d08d73003665f2d0225b"));
var suggestPhotoStudioPresetWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("1a43ab4e89dd1701d034ddcba15165ae413f272f136ffb14f8ed2f736943fbb9"));
//#endregion
//#region src/components/product-photo-studio-dialog.tsx
var STUDIO_COPY = {
	ar: {
		externalCorsError: "تعذر تعديل هذه الصورة الخارجية مباشرة بسبب حماية المصدر. اختر صورة من جهازك لإكمال التحسين.",
		loginRequiredAi: "يرجى تسجيل الدخول إلى لوحة التاجر لاستخدام التحليل الذكي.",
		canvasReadError: "تعذر قراءة الصورة للتحليل",
		aiAppliedToast: "تم تطبيق أفضل إضاءة وخلفية مقترحة بواسطة Gemini",
		aiError: "تعذر تحليل إضاءة الصورة حالياً",
		savedInfoPrefix: "استوديو:",
		exportError: "تعذر تصدير الصورة الحالية. يرجى اختيار الصورة مباشرة من جهازك ثم إعادة المحاولة.",
		title: "استوديو الخلفيات الذكي لتصوير السلعة",
		descWithName: (name) => `اختر خلفية احترافية لمنتج «${name}» واضبط الإضاءة والظل لحفظها كصورة رئيسية.`,
		descDefault: "اختر خلفية احترافية واضبط الإضاءة والظل لحفظها كصورة رئيسية للموديل.",
		emptyStateHint: "اختر صورة من جهازك أو من صور الموديل لتبدأ التحسين",
		chooseDevicePhotoBtn: "اختيار صورة من الجهاز",
		uploadOtherPhotoBtn: "رفع صورة أخرى من الجهاز",
		resetBtn: "إعادة الضبط",
		aiDirectorTitle: "مخرج تصوير ذكي بـ Gemini",
		aiDirectorDesc: "يحلل ألوان المنتج ويختار الخلفية والإضاءة الأنسب تلقائياً.",
		autoAdjustBtn: "ضبط تلقائي",
		chooseBgLabel: "اختر الخلفية الاحترافية",
		brightnessLabel: "الإضاءة",
		shadowLabel: "الظل حول المنتج",
		contrastLabel: "تباين الصورة",
		scaleLabel: "حجم المنتج داخل الإطار",
		goldFrameBtn: "إطار ذهبي أنيق",
		blendWhiteBtn: "دمج الخلفية البيضاء تلقائياً",
		corsBanner: "الصورة الحالية من رابط خارجي محمي؛ اضغط «رفع صورة أخرى من الجهاز» لحفظ النسخة المحسّنة.",
		savingBtn: "جاري الحفظ...",
		savePrimaryBtn: "حفظ كصورة رئيسية للموديل",
		cancelBtn: "إلغاء"
	},
	fr: {
		externalCorsError: "Impossible d'éditer cette image externe en raison des restrictions CORS. Choisissez une photo depuis votre appareil.",
		loginRequiredAi: "Veuillez vous connecter au tableau marchand pour utiliser l'IA.",
		canvasReadError: "Impossible de lire l'image pour l'analyse",
		aiAppliedToast: "Éclairage et arrière-plan optimaux appliqués par Gemini",
		aiError: "Impossible d'analyser l'éclairage de l'image pour le moment",
		savedInfoPrefix: "Studio :",
		exportError: "Impossible d'exporter cette image. Veuillez sélectionner la photo depuis votre appareil et réessayer.",
		title: "Studio Photo & Arrière-plans IA",
		descWithName: (name) => `Choisissez un décor professionnel pour « ${name} » et ajustez lumière et ombre pour l'enregistrer en photo principale.`,
		descDefault: "Choisissez un décor professionnel et ajustez lumière et ombre pour l'enregistrer en photo principale.",
		emptyStateHint: "Choisissez une photo de votre appareil ou du modèle pour commencer",
		chooseDevicePhotoBtn: "Choisir depuis l'appareil",
		uploadOtherPhotoBtn: "Importer une autre photo",
		resetBtn: "Réinitialiser",
		aiDirectorTitle: "Directeur photo IA Gemini",
		aiDirectorDesc: "Analyse les couleurs du produit et choisit le meilleur décor automatiquement.",
		autoAdjustBtn: "Réglage auto",
		chooseBgLabel: "Choisir un arrière-plan pro",
		brightnessLabel: "Luminosité",
		shadowLabel: "Ombre portée",
		contrastLabel: "Contraste",
		scaleLabel: "Taille du produit",
		goldFrameBtn: "Cadre doré élégant",
		blendWhiteBtn: "Fusionner le fond blanc auto",
		corsBanner: "L'image actuelle provient d'un lien externe protégé ; cliquez sur « Importer une autre photo » pour enregistrer.",
		savingBtn: "Enregistrement...",
		savePrimaryBtn: "Enregistrer comme photo principale",
		cancelBtn: "Annuler"
	},
	en: {
		externalCorsError: "Could not edit this external image due to source CORS protection. Choose a photo from your device instead.",
		loginRequiredAi: "Please sign in to the merchant panel to use AI suggestions.",
		canvasReadError: "Could not read image for analysis",
		aiAppliedToast: "Applied Gemini's recommended studio lighting & backdrop",
		aiError: "Could not analyze image lighting right now",
		savedInfoPrefix: "Studio:",
		exportError: "Could not export the current image. Please select the photo directly from your device and retry.",
		title: "AI Product Photo Studio",
		descWithName: (name) => `Pick a luxury backdrop for «${name}» and tune lighting and shadow to save as the primary photo.`,
		descDefault: "Pick a luxury backdrop and tune lighting and shadow to save as the model's primary photo.",
		emptyStateHint: "Choose a photo from your device or the model gallery to start enhancing",
		chooseDevicePhotoBtn: "Choose Photo from Device",
		uploadOtherPhotoBtn: "Upload Another Photo",
		resetBtn: "Reset",
		aiDirectorTitle: "Gemini AI Art Director",
		aiDirectorDesc: "Analyzes product colors and automatically picks the ideal backdrop & light.",
		autoAdjustBtn: "Auto Adjust",
		chooseBgLabel: "Choose Pro Backdrop",
		brightnessLabel: "Brightness",
		shadowLabel: "Drop Shadow",
		contrastLabel: "Contrast",
		scaleLabel: "Product Scale",
		goldFrameBtn: "Elegant Gold Frame",
		blendWhiteBtn: "Auto-blend White Background",
		corsBanner: "The current photo is from a protected external link; click «Upload Another Photo» to save the enhanced version.",
		savingBtn: "Saving...",
		savePrimaryBtn: "Save as Primary Model Photo",
		cancelBtn: "Cancel"
	},
	tr: {
		externalCorsError: "Kaynak koruması nedeniyle bu harici görsel doğrudan düzenlenemedi. Cihazınızdan bir fotoğraf seçin.",
		loginRequiredAi: "Yapay zekâ analizini kullanmak için satıcı paneline giriş yapın.",
		canvasReadError: "Analiz için görsel okunamadı",
		aiAppliedToast: "Gemini tarafından önerilen en iyi ışık ve arka plan uygulandı",
		aiError: "Görsel ışığı şu anda analiz edilemiyor",
		savedInfoPrefix: "Stüdyo:",
		exportError: "Mevcut görsel dışa aktarılamadı. Lütfen fotoğrafı doğrudan cihazınızdan seçip tekrar deneyin.",
		title: "Akıllı Ürün Fotoğraf Stüdyosu",
		descWithName: (name) => `«${name}» için profesyonel bir arka plan seçin, ışık ve gölgeyi ayarlayıp ana görsel olarak kaydedin.`,
		descDefault: "Profesyonel bir arka plan seçip ışık ve gölgeyi ayarlayarak modelin ana görseli olarak kaydedin.",
		emptyStateHint: "İyileştirmeye başlamak için cihazınızdan veya model galerisinden fotoğraf seçin",
		chooseDevicePhotoBtn: "Cihazdan Fotoğraf Seç",
		uploadOtherPhotoBtn: "Cihazdan Başka Fotoğraf Yükle",
		resetBtn: "Sıfırla",
		aiDirectorTitle: "Gemini Akıllı Stüdyo Yönetmeni",
		aiDirectorDesc: "Ürün renklerini analiz edip en uygun arka plan ve ışığı otomatik seçer.",
		autoAdjustBtn: "Otomatik Ayar",
		chooseBgLabel: "Profesyonel Arka Plan Seç",
		brightnessLabel: "Parlaklık",
		shadowLabel: "Ürün Gölgesi",
		contrastLabel: "Kontrast",
		scaleLabel: "Çerçeve İçi Ürün Boyutu",
		goldFrameBtn: "Şık Altın Çerçeve",
		blendWhiteBtn: "Beyaz Arka Planı Otomatik Karıştır",
		corsBanner: "Mevcut görsel korumalı harici bağlantıdan geliyor; kaydetmek için «Cihazdan Başka Fotoğraf Yükle»ye tıklayın.",
		savingBtn: "Kaydediliyor...",
		savePrimaryBtn: "Modelin Ana Görseli Olarak Kaydet",
		cancelBtn: "İptal"
	},
	zh: {
		externalCorsError: "由于外部来源保护限制，无法直接编辑此图片。请从您的设备选择照片继续优化。",
		loginRequiredAi: "请先登录商家面板以使用智能分析。",
		canvasReadError: "无法读取图片进行分析",
		aiAppliedToast: "已应用 Gemini 推荐的最佳布光与背景",
		aiError: "暂时无法分析图片光线",
		savedInfoPrefix: "影棚：",
		exportError: "无法导出当前图片，请直接从设备选择照片后重试。",
		title: "智能商品摄影背景影棚",
		descWithName: (name) => `为商品 «${name}» 选择专业背景并调节光线与阴影，保存为主图。`,
		descDefault: "选择专业背景并调节光线与阴影，将其保存为型号主图。",
		emptyStateHint: "从设备或型号图片中选择一张照片开始美化",
		chooseDevicePhotoBtn: "从设备选择照片",
		uploadOtherPhotoBtn: "从设备上传其他照片",
		resetBtn: "重置",
		aiDirectorTitle: "Gemini 智能摄影指导",
		aiDirectorDesc: "分析商品色彩并自动匹配最合适的背景与灯光。",
		autoAdjustBtn: "自动调节",
		chooseBgLabel: "选择专业背景",
		brightnessLabel: "亮度",
		shadowLabel: "商品阴影",
		contrastLabel: "对比度",
		scaleLabel: "画框内商品大小",
		goldFrameBtn: "典雅金色边框",
		blendWhiteBtn: "自动融合白色背景",
		corsBanner: "当前图片来自受保护的外部链接；请点击「从设备上传其他照片」以保存优化版。",
		savingBtn: "正在保存...",
		savePrimaryBtn: "保存为型号主图",
		cancelBtn: "取消"
	}
};
var PRESET_I18N = {
	ar: {
		marble: {
			label: "خلفية رخامية فخمة",
			subtitle: "رخام عاجي بعروق ذهبية"
		},
		beige: {
			label: "خلفية استوديو بيج ناعم",
			subtitle: "إضاءة استوديو دافئة ناعمة"
		},
		boutique: {
			label: "خلفية ديكور بوتيك عصري",
			subtitle: "قوس معماري ومنصة حجرية"
		},
		royal_gold: {
			label: "خلفية ذهبية ملكية",
			subtitle: "أسود فحمي مع توهج ذهبي"
		}
	},
	fr: {
		marble: {
			label: "Marbre de luxe",
			subtitle: "Marbre ivoire veiné or"
		},
		beige: {
			label: "Studio beige doux",
			subtitle: "Lumière studio chaude et douce"
		},
		boutique: {
			label: "Décor boutique moderne",
			subtitle: "Arche architecturale et socle pierre"
		},
		royal_gold: {
			label: "Or royal",
			subtitle: "Noir charbon & halo doré"
		}
	},
	en: {
		marble: {
			label: "Luxury Marble",
			subtitle: "Ivory marble with gold veins"
		},
		beige: {
			label: "Soft Beige Studio",
			subtitle: "Warm diffused studio lighting"
		},
		boutique: {
			label: "Modern Boutique",
			subtitle: "Architectural arch & stone plinth"
		},
		royal_gold: {
			label: "Royal Gold",
			subtitle: "Charcoal black with golden glow"
		}
	},
	tr: {
		marble: {
			label: "Lüks Mermer Fon",
			subtitle: "Altın damarlı fildişi mermer"
		},
		beige: {
			label: "Yumuşak Bej Stüdyo",
			subtitle: "Sıcak ve yumuşak stüdyo ışığı"
		},
		boutique: {
			label: "Modern Butik Dekoru",
			subtitle: "Mimari kemer ve taş kaide"
		},
		royal_gold: {
			label: "Kraliyet Altını Fon",
			subtitle: "Kömür siyahı ve altın ışıltı"
		}
	},
	zh: {
		marble: {
			label: "奢华大理石背景",
			subtitle: "象牙白大理石金纹"
		},
		beige: {
			label: "柔光米白影棚",
			subtitle: "温暖柔和影棚布光"
		},
		boutique: {
			label: "现代精品店布景",
			subtitle: "建筑拱门与石材底座"
		},
		royal_gold: {
			label: "皇家黑金背景",
			subtitle: "曜石黑配金色光晕"
		}
	}
};
var STUDIO_PRESETS = [
	{
		id: "marble",
		label: "خلفية رخامية فخمة",
		subtitle: "رخام عاجي بعروق ذهبية",
		swatch: "linear-gradient(135deg, #f8f6f2 0%, #e7dfd3 48%, #c6a15b 52%, #f4f1eb 100%)",
		isDark: false,
		supportsMultiply: true
	},
	{
		id: "beige",
		label: "خلفية استوديو بيج ناعم",
		subtitle: "إضاءة استوديو دافئة ناعمة",
		swatch: "linear-gradient(160deg, #f4ece0 0%, #e2d1b9 55%, #cdb696 100%)",
		isDark: false,
		supportsMultiply: true
	},
	{
		id: "boutique",
		label: "خلفية ديكور بوتيك عصري",
		subtitle: "قوس معماري ومنصة حجرية",
		swatch: "linear-gradient(160deg, #eee8de 0%, #d8cdbc 50%, #9f8a6b 100%)",
		isDark: false,
		supportsMultiply: true
	},
	{
		id: "royal_gold",
		label: "خلفية ذهبية ملكية",
		subtitle: "أسود فحمي مع توهج ذهبي",
		swatch: "linear-gradient(145deg, #12100d 0%, #2c2419 48%, #c6a15b 100%)",
		isDark: true,
		supportsMultiply: false
	}
];
var CANVAS_SIZE = 1080;
function drawRoundedRect$1(ctx, x, y, width, height, radius) {
	const r = Math.min(radius, width / 2, height / 2);
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + width - r, y);
	ctx.quadraticCurveTo(x + width, y, x + width, y + r);
	ctx.lineTo(x + width, y + height - r);
	ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
	ctx.lineTo(x + r, y + height);
	ctx.quadraticCurveTo(x, y + height, x, y + height - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}
function drawMarbleBackground(ctx, size) {
	const baseGrad = ctx.createLinearGradient(0, 0, size, size);
	baseGrad.addColorStop(0, "#FAF8F4");
	baseGrad.addColorStop(.5, "#EFEAE1");
	baseGrad.addColorStop(1, "#E5DDD0");
	ctx.fillStyle = baseGrad;
	ctx.fillRect(0, 0, size, size);
	const glow = ctx.createRadialGradient(size * .52, size * .34, size * .08, size * .5, size * .45, size * .72);
	glow.addColorStop(0, "rgba(255, 255, 255, 0.92)");
	glow.addColorStop(.65, "rgba(255, 250, 240, 0.25)");
	glow.addColorStop(1, "rgba(182, 166, 140, 0.22)");
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, size, size);
	const drawVein = (points, color, width, blur = 0) => {
		ctx.save();
		ctx.strokeStyle = color;
		ctx.lineWidth = width;
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		if (blur > 0) ctx.filter = `blur(${blur}px)`;
		ctx.beginPath();
		points.forEach(([px, py], i) => {
			if (i === 0) ctx.moveTo(px * size, py * size);
			else {
				const prev = points[i - 1];
				const cx = (prev[0] + px) / 2 * size;
				const cy = (prev[1] + py) / 2 * size;
				ctx.quadraticCurveTo(prev[0] * size, prev[1] * size, cx, cy);
			}
		});
		const last = points[points.length - 1];
		ctx.lineTo(last[0] * size, last[1] * size);
		ctx.stroke();
		ctx.restore();
	};
	drawVein([
		[-.05, .2],
		[.2, .14],
		[.42, .3],
		[.72, .19],
		[1.06, .08]
	], "rgba(155, 144, 128, 0.22)", 14, 6);
	drawVein([
		[.02, .72],
		[.26, .54],
		[.54, .62],
		[.82, .42],
		[1.05, .5]
	], "rgba(148, 138, 124, 0.26)", 10, 4);
	drawVein([
		[-.02, .32],
		[.18, .24],
		[.36, .38],
		[.6, .26],
		[.88, .12]
	], "rgba(198, 161, 91, 0.42)", 3.5);
	drawVein([
		[.1, .92],
		[.35, .78],
		[.62, .85],
		[.95, .66]
	], "rgba(198, 161, 91, 0.34)", 3);
	const horizonY = size * .76;
	const floorGrad = ctx.createLinearGradient(0, horizonY, 0, size);
	floorGrad.addColorStop(0, "rgba(255, 253, 248, 0.88)");
	floorGrad.addColorStop(.25, "rgba(232, 224, 211, 0.72)");
	floorGrad.addColorStop(1, "rgba(209, 198, 181, 0.86)");
	ctx.fillStyle = floorGrad;
	ctx.fillRect(0, horizonY, size, size - horizonY);
	ctx.fillStyle = "rgba(198, 161, 91, 0.45)";
	ctx.fillRect(0, horizonY, size, 2.5);
}
function drawBeigeStudioBackground(ctx, size) {
	const wallGrad = ctx.createLinearGradient(0, 0, 0, size);
	wallGrad.addColorStop(0, "#F5EFE5");
	wallGrad.addColorStop(.68, "#E7DAC6");
	wallGrad.addColorStop(.77, "#D9C7AC");
	wallGrad.addColorStop(1, "#CBB597");
	ctx.fillStyle = wallGrad;
	ctx.fillRect(0, 0, size, size);
	ctx.save();
	const archW = size * .74;
	const archH = size * .76;
	const archX = (size - archW) / 2;
	const archY = size * .08;
	ctx.beginPath();
	ctx.arc(size / 2, archY + archW / 2, archW / 2, Math.PI, 0, false);
	ctx.lineTo(archX + archW, archY + archH);
	ctx.lineTo(archX, archY + archH);
	ctx.closePath();
	const archGrad = ctx.createLinearGradient(0, archY, 0, archY + archH);
	archGrad.addColorStop(0, "rgba(255, 251, 244, 0.72)");
	archGrad.addColorStop(.65, "rgba(241, 230, 213, 0.42)");
	archGrad.addColorStop(1, "rgba(210, 191, 164, 0.25)");
	ctx.fillStyle = archGrad;
	ctx.fill();
	ctx.strokeStyle = "rgba(198, 161, 91, 0.28)";
	ctx.lineWidth = 2;
	ctx.stroke();
	ctx.restore();
	ctx.save();
	const sun = ctx.createLinearGradient(size * .85, 0, size * .25, size * .9);
	sun.addColorStop(0, "rgba(255, 248, 232, 0.45)");
	sun.addColorStop(.5, "rgba(255, 246, 226, 0.14)");
	sun.addColorStop(1, "rgba(255, 246, 226, 0)");
	ctx.fillStyle = sun;
	ctx.beginPath();
	ctx.moveTo(size * .65, 0);
	ctx.lineTo(size, 0);
	ctx.lineTo(size * .72, size);
	ctx.lineTo(size * .15, size);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
	const plinthY = size * .8;
	const plinthGrad = ctx.createRadialGradient(size * .5, plinthY + 12, size * .08, size * .5, plinthY + 25, size * .42);
	plinthGrad.addColorStop(0, "rgba(250, 244, 234, 0.95)");
	plinthGrad.addColorStop(1, "rgba(205, 185, 155, 0.55)");
	ctx.fillStyle = plinthGrad;
	ctx.beginPath();
	ctx.ellipse(size * .5, plinthY + 28, size * .36, size * .075, 0, 0, Math.PI * 2);
	ctx.fill();
}
function drawBoutiqueBackground(ctx, size) {
	const wallGrad = ctx.createLinearGradient(0, 0, size, size);
	wallGrad.addColorStop(0, "#EDE6DB");
	wallGrad.addColorStop(.55, "#DDD2C2");
	wallGrad.addColorStop(1, "#C9BAA4");
	ctx.fillStyle = wallGrad;
	ctx.fillRect(0, 0, size, size);
	ctx.save();
	ctx.strokeStyle = "rgba(120, 102, 78, 0.12)";
	ctx.lineWidth = 2;
	for (let x = 28; x < size * .2; x += 28) {
		ctx.beginPath();
		ctx.moveTo(x, 0);
		ctx.lineTo(x, size * .78);
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(size - x, 0);
		ctx.lineTo(size - x, size * .78);
		ctx.stroke();
	}
	ctx.restore();
	const lampGlow = ctx.createRadialGradient(size * .5, size * .06, 20, size * .5, size * .26, size * .62);
	lampGlow.addColorStop(0, "rgba(255, 244, 214, 0.8)");
	lampGlow.addColorStop(.5, "rgba(255, 241, 206, 0.22)");
	lampGlow.addColorStop(1, "rgba(255, 241, 206, 0)");
	ctx.fillStyle = lampGlow;
	ctx.fillRect(0, 0, size, size);
	const alcoveW = size * .66;
	const alcoveX = (size - alcoveW) / 2;
	const alcoveY = size * .1;
	ctx.save();
	ctx.beginPath();
	ctx.arc(size / 2, alcoveY + alcoveW / 2, alcoveW / 2, Math.PI, 0, false);
	ctx.lineTo(alcoveX + alcoveW, size * .8);
	ctx.lineTo(alcoveX, size * .8);
	ctx.closePath();
	const alcoveGrad = ctx.createLinearGradient(0, alcoveY, 0, size * .8);
	alcoveGrad.addColorStop(0, "#F9F4EB");
	alcoveGrad.addColorStop(.65, "#EFE7DA");
	alcoveGrad.addColorStop(1, "#DED2BF");
	ctx.fillStyle = alcoveGrad;
	ctx.fill();
	ctx.strokeStyle = "#C6A15B";
	ctx.lineWidth = 3;
	ctx.globalAlpha = .55;
	ctx.stroke();
	ctx.restore();
	const floorGrad = ctx.createLinearGradient(0, size * .78, 0, size);
	floorGrad.addColorStop(0, "#D3C5B0");
	floorGrad.addColorStop(1, "#A8957B");
	ctx.fillStyle = floorGrad;
	ctx.fillRect(0, size * .78, size, size * .22);
	const pedX = size * .14;
	const pedY = size * .81;
	const pedW = size * .72;
	const pedH = size * .19;
	const pedGrad = ctx.createLinearGradient(pedX, pedY, pedX + pedW, pedY + pedH);
	pedGrad.addColorStop(0, "#F6F0E6");
	pedGrad.addColorStop(.5, "#E8DEC9");
	pedGrad.addColorStop(1, "#CEBEA5");
	drawRoundedRect$1(ctx, pedX, pedY, pedW, pedH, 16);
	ctx.fillStyle = pedGrad;
	ctx.fill();
	ctx.strokeStyle = "rgba(198, 161, 91, 0.5)";
	ctx.lineWidth = 2.5;
	ctx.stroke();
}
function drawRoyalGoldBackground(ctx, size) {
	const bg = ctx.createRadialGradient(size * .5, size * .34, size * .06, size * .5, size * .5, size * .8);
	bg.addColorStop(0, "#3D311E");
	bg.addColorStop(.42, "#201A12");
	bg.addColorStop(.85, "#110E0B");
	bg.addColorStop(1, "#0B0907");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, size, size);
	const halo = ctx.createRadialGradient(size * .5, size * .44, size * .05, size * .5, size * .44, size * .48);
	halo.addColorStop(0, "rgba(217, 180, 106, 0.38)");
	halo.addColorStop(.55, "rgba(198, 161, 91, 0.12)");
	halo.addColorStop(1, "rgba(198, 161, 91, 0)");
	ctx.fillStyle = halo;
	ctx.fillRect(0, 0, size, size);
	ctx.save();
	const rayGrad = ctx.createLinearGradient(0, 0, size, size);
	rayGrad.addColorStop(0, "rgba(223, 195, 135, 0.12)");
	rayGrad.addColorStop(.5, "rgba(223, 195, 135, 0)");
	ctx.fillStyle = rayGrad;
	ctx.beginPath();
	ctx.moveTo(size * .1, 0);
	ctx.lineTo(size * .38, 0);
	ctx.lineTo(size * .85, size);
	ctx.lineTo(size * .5, size);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
	const shelfY = size * .78;
	const floorGrad = ctx.createLinearGradient(0, shelfY, 0, size);
	floorGrad.addColorStop(0, "#241D13");
	floorGrad.addColorStop(.25, "#15110B");
	floorGrad.addColorStop(1, "#0B0907");
	ctx.fillStyle = floorGrad;
	ctx.fillRect(0, shelfY, size, size - shelfY);
	const goldLine = ctx.createLinearGradient(size * .08, 0, size * .92, 0);
	goldLine.addColorStop(0, "rgba(198, 161, 91, 0)");
	goldLine.addColorStop(.5, "rgba(223, 195, 135, 0.85)");
	goldLine.addColorStop(1, "rgba(198, 161, 91, 0)");
	ctx.fillStyle = goldLine;
	ctx.fillRect(0, shelfY, size, 3);
	const specks = [
		[
			.14,
			.18,
			2.2
		],
		[
			.24,
			.3,
			1.5
		],
		[
			.82,
			.2,
			2.6
		],
		[
			.76,
			.36,
			1.8
		],
		[
			.18,
			.58,
			1.6
		],
		[
			.88,
			.56,
			2
		],
		[
			.32,
			.14,
			1.4
		],
		[
			.68,
			.12,
			1.9
		],
		[
			.12,
			.74,
			1.4
		],
		[
			.86,
			.72,
			1.6
		]
	];
	ctx.save();
	for (const [sx, sy, sr] of specks) {
		ctx.fillStyle = "rgba(232, 207, 152, 0.55)";
		ctx.beginPath();
		ctx.arc(sx * size, sy * size, sr, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
	ctx.save();
	drawRoundedRect$1(ctx, 28, 28, size - 56, size - 56, 24);
	ctx.strokeStyle = "rgba(217, 180, 106, 0.42)";
	ctx.lineWidth = 2;
	ctx.stroke();
	ctx.restore();
}
function drawStudioBackground(ctx, preset, size) {
	switch (preset) {
		case "marble":
			drawMarbleBackground(ctx, size);
			break;
		case "beige":
			drawBeigeStudioBackground(ctx, size);
			break;
		case "boutique":
			drawBoutiqueBackground(ctx, size);
			break;
		case "royal_gold": drawRoyalGoldBackground(ctx, size);
	}
}
function ProductPhotoStudioDialog({ open, onOpenChange, imageSrc, availableImages = [], productName, token, onSave }) {
	const { locale, dir } = useLanguage();
	const copy = STUDIO_COPY[locale] ?? STUDIO_COPY.ar;
	const presetLabels = PRESET_I18N[locale] ?? PRESET_I18N.ar;
	const suggestStudioFn = useServerFn(suggestPhotoStudioPresetWithGemini);
	const canvasRef = (0, import_react.useRef)(null);
	const localFileInputRef = (0, import_react.useRef)(null);
	const [preset, setPreset] = (0, import_react.useState)("marble");
	const [brightness, setBrightness] = (0, import_react.useState)(105);
	const [contrast, setContrast] = (0, import_react.useState)(106);
	const [shadowIntensity, setShadowIntensity] = (0, import_react.useState)(55);
	const [scalePct, setScalePct] = (0, import_react.useState)(76);
	const [blendWhiteBg, setBlendWhiteBg] = (0, import_react.useState)(false);
	const [goldFrame, setGoldFrame] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [selectedSrc, setSelectedSrc] = (0, import_react.useState)(imageSrc);
	const [localObjectUrl, setLocalObjectUrl] = (0, import_react.useState)(null);
	const [loadedImage, setLoadedImage] = (0, import_react.useState)(null);
	const [loadingImage, setLoadingImage] = (0, import_react.useState)(false);
	const [corsBlocked, setCorsBlocked] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)("");
	const [aiSuggesting, setAiSuggesting] = (0, import_react.useState)(false);
	const [aiTip, setAiTip] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setSelectedSrc(imageSrc || availableImages[0] || "");
		setLocalObjectUrl(null);
		setCorsBlocked(false);
		setLoadError("");
		setSaving(false);
		setAiTip(null);
	}, [
		open,
		imageSrc,
		availableImages
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
		};
	}, [localObjectUrl]);
	const activeSrc = localObjectUrl ?? selectedSrc;
	const activePreset = (0, import_react.useMemo)(() => STUDIO_PRESETS.find((item) => item.id === preset) ?? STUDIO_PRESETS[0], [preset]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (!activeSrc) {
			setLoadedImage(null);
			setLoadingImage(false);
			return;
		}
		let cancelled = false;
		setLoadingImage(true);
		setCorsBlocked(false);
		setLoadError("");
		const img = new Image();
		const isLocal = activeSrc.startsWith("blob:") || activeSrc.startsWith("data:") || activeSrc.startsWith("/");
		if (!isLocal) img.crossOrigin = "anonymous";
		img.onload = () => {
			if (cancelled) return;
			setLoadedImage(img);
			setLoadingImage(false);
		};
		img.onerror = () => {
			if (cancelled) return;
			if (!isLocal) setCorsBlocked(true);
			setLoadedImage(null);
			setLoadingImage(false);
			setLoadError(copy.externalCorsError);
		};
		img.src = activeSrc;
		return () => {
			cancelled = true;
		};
	}, [open, activeSrc]);
	const renderStudio = (0, import_react.useCallback)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		canvas.width = CANVAS_SIZE;
		canvas.height = CANVAS_SIZE;
		drawStudioBackground(ctx, preset, CANVAS_SIZE);
		if (!loadedImage) return;
		const iw = loadedImage.naturalWidth || loadedImage.width || 1;
		const ih = loadedImage.naturalHeight || loadedImage.height || 1;
		const maxBox = CANVAS_SIZE * (scalePct / 100);
		const ratio = Math.min(maxBox / iw, maxBox / ih);
		const drawW = Math.round(iw * ratio);
		const drawH = Math.round(ih * ratio);
		const drawX = Math.round((CANVAS_SIZE - drawW) / 2);
		const drawY = Math.round((CANVAS_SIZE - drawH) / 2 - CANVAS_SIZE * .03);
		const cornerRadius = activePreset.supportsMultiply && blendWhiteBg ? 12 : 28;
		const shadowAlpha = Math.max(0, Math.min(1, shadowIntensity / 100));
		if (shadowAlpha > .01) {
			ctx.save();
			const groundY = Math.min(CANVAS_SIZE * .87, drawY + drawH + 18);
			const groundGrad = ctx.createRadialGradient(CANVAS_SIZE / 2, groundY, drawW * .06, CANVAS_SIZE / 2, groundY, drawW * .56);
			groundGrad.addColorStop(0, `rgba(18, 14, 10, ${shadowAlpha * .5})`);
			groundGrad.addColorStop(.6, `rgba(18, 14, 10, ${shadowAlpha * .2})`);
			groundGrad.addColorStop(1, "rgba(18, 14, 10, 0)");
			ctx.fillStyle = groundGrad;
			ctx.beginPath();
			ctx.ellipse(CANVAS_SIZE / 2, groundY, drawW * .56, Math.max(18, drawH * .065), 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}
		if (shadowAlpha > .01 && !(activePreset.supportsMultiply && blendWhiteBg)) {
			ctx.save();
			ctx.shadowColor = activePreset.isDark ? `rgba(0, 0, 0, ${.3 + shadowAlpha * .5})` : `rgba(38, 28, 16, ${shadowAlpha * .36})`;
			ctx.shadowBlur = 18 + shadowAlpha * 52;
			ctx.shadowOffsetX = 0;
			ctx.shadowOffsetY = 12 + shadowAlpha * 20;
			drawRoundedRect$1(ctx, drawX, drawY, drawW, drawH, cornerRadius);
			ctx.fillStyle = activePreset.isDark ? "#1a150e" : "#ffffff";
			ctx.fill();
			ctx.restore();
		}
		ctx.save();
		drawRoundedRect$1(ctx, drawX, drawY, drawW, drawH, cornerRadius);
		ctx.clip();
		if (activePreset.supportsMultiply && blendWhiteBg) ctx.globalCompositeOperation = "multiply";
		ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(104%)`;
		ctx.drawImage(loadedImage, drawX, drawY, drawW, drawH);
		ctx.restore();
		if (goldFrame && !(activePreset.supportsMultiply && blendWhiteBg)) {
			ctx.save();
			drawRoundedRect$1(ctx, drawX, drawY, drawW, drawH, cornerRadius);
			ctx.strokeStyle = activePreset.isDark ? "rgba(223, 195, 135, 0.72)" : "rgba(198, 161, 91, 0.55)";
			ctx.lineWidth = activePreset.isDark ? 4 : 3;
			ctx.stroke();
			ctx.restore();
		}
	}, [
		preset,
		loadedImage,
		scalePct,
		shadowIntensity,
		brightness,
		contrast,
		blendWhiteBg,
		goldFrame,
		activePreset
	]);
	(0, import_react.useEffect)(() => {
		if (open) renderStudio();
	}, [open, renderStudio]);
	const handleLocalFile = (file) => {
		if (!file) return;
		if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
		const nextUrl = URL.createObjectURL(file);
		setLocalObjectUrl(nextUrl);
		setLoadError("");
		setCorsBlocked(false);
	};
	const handleReset = () => {
		setBrightness(105);
		setContrast(106);
		setShadowIntensity(55);
		setScalePct(76);
		setBlendWhiteBg(false);
		setGoldFrame(true);
		setAiTip(null);
	};
	const handleAiSuggestPreset = async () => {
		if (!loadedImage || aiSuggesting) return;
		if (!token) {
			toast.error(copy.loginRequiredAi);
			return;
		}
		setAiSuggesting(true);
		setAiTip(null);
		try {
			const iw = loadedImage.naturalWidth || loadedImage.width || 1;
			const ih = loadedImage.naturalHeight || loadedImage.height || 1;
			const ratio = Math.min(1, 512 / Math.max(iw, ih));
			const tmp = document.createElement("canvas");
			tmp.width = Math.max(1, Math.round(iw * ratio));
			tmp.height = Math.max(1, Math.round(ih * ratio));
			const tCtx = tmp.getContext("2d");
			if (!tCtx) throw new Error(copy.canvasReadError);
			tCtx.drawImage(loadedImage, 0, 0, tmp.width, tmp.height);
			const imageDataUrl = tmp.toDataURL("image/jpeg", .8);
			const advice = await suggestStudioFn({ data: {
				token,
				imageDataUrl,
				locale,
				...productName ? { productName } : {}
			} });
			setPreset(advice.preset);
			setBrightness(advice.brightness);
			setContrast(advice.contrast);
			setShadowIntensity(advice.shadowIntensity);
			setGoldFrame(advice.goldFrame);
			setBlendWhiteBg(advice.blendWhiteBg);
			setAiTip(advice.tip);
			toast.success(copy.aiAppliedToast);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.aiError);
		} finally {
			setAiSuggesting(false);
		}
	};
	const handleSave = async () => {
		const canvas = canvasRef.current;
		if (!canvas || !loadedImage) return;
		setSaving(true);
		setLoadError("");
		try {
			const file = await canvasToCompressedFile(canvas, "studio-product", .88);
			const label = presetLabels[activePreset.id].label;
			onSave(file, `${copy.savedInfoPrefix} ${label} • ${formatBytesCompact(file.size)}`);
			onOpenChange(false);
		} catch {
			setLoadError(copy.exportError);
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir,
			className: "max-h-[92dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden border-gold/45 bg-background p-4 sm:max-w-3xl sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 text-lg font-bold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5 text-gold" }), copy.title]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs text-muted-foreground",
					children: productName ? copy.descWithName(productName) : copy.descDefault
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 grid gap-5 md:grid-cols-[1fr_1.05fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative overflow-hidden rounded-2xl border border-gold/40 bg-ink/5 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
									ref: canvasRef,
									width: CANVAS_SIZE,
									height: CANVAS_SIZE,
									className: "aspect-square w-full object-contain"
								}),
								loadingImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 grid place-items-center bg-background/60 backdrop-blur-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-7 animate-spin text-gold" })
								}),
								!loadingImage && !loadedImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/55 p-4 text-center text-champagne",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "max-w-xs text-xs font-medium",
										children: loadError || copy.emptyStateHint
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										onClick: () => localFileInputRef.current?.click(),
										className: "rounded-full border border-gold/60 bg-gold text-ink hover:bg-gold/90",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4" }),
											" ",
											copy.chooseDevicePhotoBtn
										]
									})]
								})
							]
						}),
						availableImages.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 overflow-x-auto pb-1",
							children: availableImages.map((src, idx) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (localObjectUrl) {
											URL.revokeObjectURL(localObjectUrl);
											setLocalObjectUrl(null);
										}
										setSelectedSrc(src);
									},
									className: cn("relative size-14 shrink-0 overflow-hidden rounded-lg border-2 transition", !localObjectUrl && src === selectedSrc ? "border-gold ring-2 ring-gold/30" : "border-border opacity-75"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src,
										alt: "",
										className: "size-full object-cover"
									})
								}, `${src}-${idx}`);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									size: "sm",
									onClick: () => localFileInputRef.current?.click(),
									className: "rounded-full border-gold/45 text-xs hover:bg-champagne/25",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-3.5 text-gold" }),
										" ",
										copy.uploadOtherPhotoBtn
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "ghost",
									size: "sm",
									onClick: handleReset,
									className: "rounded-full text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }),
										" ",
										copy.resetBtn
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: localFileInputRef,
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									className: "sr-only",
									onChange: (e) => {
										handleLocalFile(e.target.files?.[0]);
										e.target.value = "";
									}
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						token && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-2xl border border-gold/45 bg-gradient-to-l from-champagne/25 via-champagne/10 to-card p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-extrabold text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.aiDirectorTitle })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[10px] text-muted-foreground",
										children: copy.aiDirectorDesc
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									disabled: !loadedImage || loadingImage || aiSuggesting,
									"data-testid": "studio-ai-suggest-btn",
									onClick: () => void handleAiSuggestPreset(),
									className: "h-8 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90 disabled:opacity-50",
									children: [aiSuggesting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.autoAdjustBtn })]
								})]
							}), aiTip && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-testid": "studio-ai-tip",
								className: "rounded-xl border border-gold/30 bg-background/90 px-2.5 py-1.5 text-[11px] font-medium text-ink",
								children: aiTip
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-ink",
								children: copy.chooseBgLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: STUDIO_PRESETS.map((item) => {
									const active = item.id === preset;
									const localized = presetLabels[item.id];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => setPreset(item.id),
										className: cn("flex items-center gap-2.5 rounded-xl border p-2.5 text-start transition", active ? "border-gold bg-ink text-champagne shadow-sm" : "border-border bg-card hover:border-gold/55"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "size-9 shrink-0 rounded-lg border border-gold/40 shadow-inner",
												style: { background: item.swatch }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block truncate text-[11px] font-bold",
													children: localized.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("block truncate text-[10px]", active ? "text-champagne/75" : "text-muted-foreground"),
													children: localized.subtitle
												})]
											}),
											active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 shrink-0 text-gold" })
										]
									}, item.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-2xl border border-gold/30 bg-card p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-between text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-3.5 text-gold" }),
												" ",
												copy.brightnessLabel
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-gold tabular-nums",
											children: [brightness, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 70,
										max: 140,
										value: brightness,
										onChange: (e) => setBrightness(Number(e.target.value)),
										className: "h-2 w-full cursor-pointer accent-[#c6a15b]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-between text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-3.5 text-gold" }),
												" ",
												copy.shadowLabel
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-gold tabular-nums",
											children: [shadowIntensity, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 100,
										value: shadowIntensity,
										onChange: (e) => setShadowIntensity(Number(e.target.value)),
										className: "h-2 w-full cursor-pointer accent-[#c6a15b]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-between text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.contrastLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-gold tabular-nums",
											children: [contrast, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 85,
										max: 130,
										value: contrast,
										onChange: (e) => setContrast(Number(e.target.value)),
										className: "h-2 w-full cursor-pointer accent-[#c6a15b]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-between text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.scaleLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-gold tabular-nums",
											children: [scalePct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 55,
										max: 94,
										value: scalePct,
										onChange: (e) => setScalePct(Number(e.target.value)),
										className: "h-2 w-full cursor-pointer accent-[#c6a15b]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": goldFrame,
										onClick: () => setGoldFrame((prev) => !prev),
										className: cn("rounded-full border px-3 py-1.5 text-[11px] font-semibold transition", goldFrame ? "border-gold bg-champagne/35 text-ink" : "border-border text-muted-foreground"),
										children: copy.goldFrameBtn
									}), activePreset.supportsMultiply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": blendWhiteBg,
										onClick: () => setBlendWhiteBg((prev) => !prev),
										className: cn("rounded-full border px-3 py-1.5 text-[11px] font-semibold transition", blendWhiteBg ? "border-gold bg-champagne/35 text-ink" : "border-border text-muted-foreground"),
										children: copy.blendWhiteBtn
									})]
								})
							]
						}),
						corsBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200",
							children: copy.corsBanner
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								disabled: saving || !loadedImage || loadingImage,
								onClick: () => void handleSave(),
								className: "flex-1 rounded-full border border-gold/60 bg-ink text-xs font-bold text-champagne hover:bg-ink/90",
								children: saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }),
									" ",
									copy.savingBtn
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-gold" }),
									" ",
									copy.savePrimaryBtn
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								onClick: () => onOpenChange(false),
								className: "rounded-full text-xs",
								children: copy.cancelBtn
							})]
						})
					]
				})]
			})]
		})
	});
}
//#endregion
//#region src/components/ui/textarea.tsx
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
//#endregion
//#region src/components/admin-product-form.tsx
var FORM_COPY = {
	ar: {
		smartFillToast: "تمت التعبئة الذكية بـ Gemini ✓ — يمكنك مراجعة الحقول والأسعار قبل الحفظ",
		readPhotoError: "تعذر قراءة الصورة",
		analyzePhotoError: "تعذر تحليل صورة المنتج بـ Gemini حالياً.",
		voiceFillToast: "تمت تعبئة المنتج من تسجيلك الصوتي بـ Gemini ✓",
		voiceFillError: "تعذر تحويل التسجيل الصوتي إلى بيانات منتج.",
		auditReadyToast: (s) => `فحص الجودة: ممتاز (${s}/100) — جاهز للنشر ✓`,
		auditReviewToast: (s) => `فحص الجودة: ${s}/100 — يُنصح بمراجعة الملاحظات قبل النشر`,
		auditError: "تعذر إتمام فحص الجودة حالياً.",
		enterNameFirst: "يرجى إدخال اسم المنتج أولاً ليتمكن الذكاء الاصطناعي من كتابة الوصف.",
		descGenToast: "تمت كتابة الوصف التسويقي باللغات الثلاث (العربية، الفرنسية، الإنجليزية) ✓",
		descGenError: "تعذر كتابة الوصف بالذكاء الاصطناعي حالياً.",
		smartTitle: "تعبئة ذكية بـ Gemini من صورة واحدة",
		smartDesc: "ارفع صورة واحدة فقط ليمتلئ الاسم بـ 3 لغات والفئة والألوان والخامة والوزن التقريبي تلقائياً.",
		analyzingPhoto: "جارٍ تحليل الصورة...",
		smartPhotoBtn: "اختر صورة للتعبئة الذكية",
		convertingVoice: "جارٍ تحويل الصوت...",
		stopVoicePrefix: "إيقاف",
		secUnit: "ث",
		voiceBtn: "أضف بالصوت 🎙️",
		barcodeLabelSuffix: "الباركود",
		autoGenerateBtn: "توليد تلقائي",
		barcodeHint: "يُولّد تلقائياً — يمكنك تعديله لوضع باركود المصنع إذا وُجد.",
		multilingualTitle: "الأسماء بلغات أخرى (اختياري) — إن تُركت فارغة يظهر الاسم الأصلي",
		nameFrLabel: "اسم المنتج بالفرنسية (اختياري)",
		nameEnLabel: "اسم المنتج بالإنجليزية (اختياري)",
		descSectionLabel: "وصف المنتج التسويقي",
		writingDesc: "جارٍ الكتابة...",
		writeWithAiBtn: "اكتب الوصف بالذكاء الاصطناعي ✨",
		descPlaceholder: "اكتب وصفاً جذاباً للمنتج أو اضغط الزر أعلاه ليكتبه Gemini باللغات الثلاث...",
		descFrLabel: "الوصف بالفرنسية (اختياري)",
		descEnLabel: "الوصف بالإنجليزية (اختياري)",
		qrPreviewTitle: "معاينة الباركود و QR الجاهز للكاسة السريعة",
		purchaseCostLabel: "سعر الشراء / التكلفة (دج)",
		purchaseCostPlaceholder: "مثال: 1500",
		netProfitLabel: "صافي الربح للقطعة:",
		currencyDzd: "دج",
		primaryPhotoBadge: "رئيسية",
		studioEnhanceBtn: "✨ تحسين خلفية الصورة",
		auditTitle: "فحص جودة الصورة والمنتج قبل النشر",
		auditDesc: "يكشف ضعف الإضاءة أو تشتت الخلفية أو عدم تناسق السعر أو البيانات الناقصة قبل ظهور المنتج للزبائن.",
		auditingBtn: "جارٍ الفحص...",
		auditBtn: "افحص الجودة قبل النشر",
		auditReadyBadge: "✅ جاهز للنشر",
		auditReviewBadge: "⚠️ يُنصح بمراجعة الملاحظات",
		auditFixesHeading: "تحسينات مقترحة:"
	},
	fr: {
		smartFillToast: "Remplissage Gemini terminé ✓ — vérifiez les champs et prix avant d'enregistrer",
		readPhotoError: "Impossible de lire l'image",
		analyzePhotoError: "Impossible d'analyser l'image avec Gemini pour le moment.",
		voiceFillToast: "Produit rempli depuis votre note vocale via Gemini ✓",
		voiceFillError: "Impossible de convertir l'enregistrement vocal en fiche produit.",
		auditReadyToast: (s) => `Audit qualité : Excellent (${s}/100) — prêt à publier ✓`,
		auditReviewToast: (s) => `Audit qualité : ${s}/100 — vérifiez les remarques avant publication`,
		auditError: "Impossible d'effectuer l'audit qualité pour le moment.",
		enterNameFirst: "Veuillez d'abord saisir le nom du produit.",
		descGenToast: "Description marketing générée en 3 langues ✓",
		descGenError: "Impossible de générer la description pour le moment.",
		smartTitle: "Remplissage intelligent par Gemini (1 photo)",
		smartDesc: "Téléversez une photo et Gemini remplit le nom (AR/FR/EN), la catégorie, les couleurs, la matière et le poids.",
		analyzingPhoto: "Analyse de l'image...",
		smartPhotoBtn: "Analyser une photo",
		convertingVoice: "Conversion audio...",
		stopVoicePrefix: "Stop",
		secUnit: "s",
		voiceBtn: "Dicter le produit 🎙️",
		barcodeLabelSuffix: "Code-barres",
		autoGenerateBtn: "Générer",
		barcodeHint: "Généré automatiquement — modifiable pour saisir le code-barres d'usine.",
		multilingualTitle: "Noms multilingues optionnels (Français & Anglais) — s'ils sont vides, le nom original s'affiche",
		nameFrLabel: "Nom en français (optionnel)",
		nameEnLabel: "Nom en anglais (optionnel)",
		descSectionLabel: "Description du produit (AR / FR / EN)",
		writingDesc: "Rédaction...",
		writeWithAiBtn: "Écrire la description avec l'IA ✨",
		descPlaceholder: "Description principale (ou cliquez ci-dessus pour générer avec Gemini)...",
		descFrLabel: "Description en français (optionnel)",
		descEnLabel: "Description en anglais (optionnel)",
		qrPreviewTitle: "Aperçu Code-barres & QR prêt pour la caisse rapide",
		purchaseCostLabel: "Prix d'achat / Coût (DZD)",
		purchaseCostPlaceholder: "Ex : 1500",
		netProfitLabel: "Marge nette / pièce :",
		currencyDzd: "DZD",
		primaryPhotoBadge: "Principale",
		studioEnhanceBtn: "✨ Améliorer le fond photo",
		auditTitle: "Contrôle qualité photo & fiche avant publication",
		auditDesc: "Détecte faible luminosité, arrière-plan chargé, incohérence de prix ou champs manquants avant publication.",
		auditingBtn: "Analyse...",
		auditBtn: "Vérifier la qualité",
		auditReadyBadge: "✅ Prêt à publier",
		auditReviewBadge: "⚠️ Remarques à vérifier",
		auditFixesHeading: "Améliorations suggérées :"
	},
	en: {
		smartFillToast: "Gemini Smart Fill done ✓ — review fields & prices before saving",
		readPhotoError: "Could not read image",
		analyzePhotoError: "Could not analyze product image with Gemini right now.",
		voiceFillToast: "Product filled from your voice note via Gemini ✓",
		voiceFillError: "Could not convert voice recording into product details.",
		auditReadyToast: (s) => `Quality audit: Great (${s}/100) — ready to publish ✓`,
		auditReviewToast: (s) => `Quality audit: ${s}/100 — review suggestions before publishing`,
		auditError: "Could not complete quality audit right now.",
		enterNameFirst: "Please enter the product name first.",
		descGenToast: "Marketing description generated in 3 languages ✓",
		descGenError: "Could not generate description right now.",
		smartTitle: "One-Photo Smart Listing with Gemini",
		smartDesc: "Upload one photo to auto-fill names (AR/FR/EN), category, colors, fabric, and shipping weight.",
		analyzingPhoto: "Analyzing image...",
		smartPhotoBtn: "Smart Fill from Photo",
		convertingVoice: "Processing voice...",
		stopVoicePrefix: "Stop",
		secUnit: "s",
		voiceBtn: "Voice Fill 🎙️",
		barcodeLabelSuffix: "Barcode",
		autoGenerateBtn: "Auto-generate",
		barcodeHint: "Auto-generated — edit anytime to match a factory barcode.",
		multilingualTitle: "Optional multilingual names (French & English) — if left blank, original name displays",
		nameFrLabel: "Product name in French (optional)",
		nameEnLabel: "Product name in English (optional)",
		descSectionLabel: "Product Description (AR / FR / EN)",
		writingDesc: "Writing...",
		writeWithAiBtn: "Write description with AI ✨",
		descPlaceholder: "Primary product description (or click above to write with Gemini)...",
		descFrLabel: "French description (optional)",
		descEnLabel: "English description (optional)",
		qrPreviewTitle: "Barcode & QR Preview ready for Quick POS",
		purchaseCostLabel: "Purchase Cost (DZD)",
		purchaseCostPlaceholder: "e.g. 1500",
		netProfitLabel: "Net profit per piece:",
		currencyDzd: "DZD",
		primaryPhotoBadge: "Primary",
		studioEnhanceBtn: "✨ Enhance Photo Background",
		auditTitle: "Pre-Publish Photo & Listing Quality Audit",
		auditDesc: "Detects dim lighting, cluttered background, pricing mismatch, or missing details before publishing.",
		auditingBtn: "Auditing...",
		auditBtn: "Audit Quality Now",
		auditReadyBadge: "✅ Ready to Publish",
		auditReviewBadge: "⚠️ Review Recommended",
		auditFixesHeading: "Suggested fixes:"
	},
	tr: {
		smartFillToast: "Gemini akıllı doldurma tamamlandı ✓ — kaydetmeden önce alanları kontrol edin",
		readPhotoError: "Görsel okunamadı",
		analyzePhotoError: "Ürün görseli şu anda Gemini ile analiz edilemedi.",
		voiceFillToast: "Ürün bilgileriniz ses kaydınızdan Gemini ile dolduruldu ✓",
		voiceFillError: "Ses kaydı ürün bilgilerine dönüştürülemedi.",
		auditReadyToast: (s) => `Kalite denetimi: Mükemmel (${s}/100) — yayına hazır ✓`,
		auditReviewToast: (s) => `Kalite denetimi: ${s}/100 — yayınlamadan önce notları inceleyin`,
		auditError: "Kalite denetimi şu anda tamamlanamadı.",
		enterNameFirst: "Yapay zekanın açıklama yazabilmesi için lütfen önce ürün adını girin.",
		descGenToast: "Pazarlama açıklaması 3 dilde oluşturuldu ✓",
		descGenError: "Açıklama şu anda oluşturulamadı.",
		smartTitle: "Tek Fotoğrafla Gemini Akıllı Listeleme",
		smartDesc: "Sadece bir fotoğraf yükleyin; ad (AR/FR/EN), kategori, renkler, kumaş ve tahmini ağırlık otomatik dolsun.",
		analyzingPhoto: "Görsel analiz ediliyor...",
		smartPhotoBtn: "Fotoğrafla Doldur",
		convertingVoice: "Ses işleniyor...",
		stopVoicePrefix: "Durdur",
		secUnit: "sn",
		voiceBtn: "Sesle Ekle 🎙️",
		barcodeLabelSuffix: "Barkod",
		autoGenerateBtn: "Otomatik oluştur",
		barcodeHint: "Otomatik oluşturulur — fabrika barkodu girmek için düzenleyebilirsiniz.",
		multilingualTitle: "İsteğe bağlı çok dilli adlar (Fransızca & İngilizce) — boş bırakılırsa orijinal ad görünür",
		nameFrLabel: "Fransızca ürün adı (isteğe bağlı)",
		nameEnLabel: "İngilizce ürün adı (isteğe bağlı)",
		descSectionLabel: "Ürün Açıklaması (AR / FR / EN)",
		writingDesc: "Yazılıyor...",
		writeWithAiBtn: "Yapay Zeka ile Açıklama Yaz ✨",
		descPlaceholder: "Etkileyici bir açıklama yazın veya yukarıdaki Gemini düğmesine basın...",
		descFrLabel: "Fransızca açıklama (isteğe bağlı)",
		descEnLabel: "İngilizce açıklama (isteğe bağlı)",
		qrPreviewTitle: "Hızlı Kasa için Barkod ve QR Önizlemesi",
		purchaseCostLabel: "Alış Fiyatı / Maliyet (DZD)",
		purchaseCostPlaceholder: "Örn: 1500",
		netProfitLabel: "Parça başı net kâr:",
		currencyDzd: "DZD",
		primaryPhotoBadge: "Ana görsel",
		studioEnhanceBtn: "✨ Fotoğraf Arka Planını İyileştir",
		auditTitle: "Yayın Öncesi Fotoğraf ve Ürün Kalite Denetimi",
		auditDesc: "Müşterilere görünmeden önce düşük ışığı, dağınık arka planı, fiyat tutarsızlığını veya eksik bilgileri tespit eder.",
		auditingBtn: "Denetleniyor...",
		auditBtn: "Kaliteyi Kontrol Et",
		auditReadyBadge: "✅ Yayına Hazır",
		auditReviewBadge: "⚠️ İnceleme Önerilir",
		auditFixesHeading: "Önerilen iyileştirmeler:"
	},
	zh: {
		smartFillToast: "Gemini 智能填写完成 ✓ — 保存前可核对各项与价格",
		readPhotoError: "无法读取图片",
		analyzePhotoError: "暂时无法使用 Gemini 分析商品图片。",
		voiceFillToast: "已根据您的语音通过 Gemini 自动填写商品信息 ✓",
		voiceFillError: "无法将语音转换为商品信息。",
		auditReadyToast: (s) => `质量检测：优秀 (${s}/100) — 可立即发布 ✓`,
		auditReviewToast: (s) => `质量检测：${s}/100 — 建议发布前检查优化建议`,
		auditError: "暂时无法完成质量检测。",
		enterNameFirst: "请先输入商品名称，以便 AI 生成描述。",
		descGenToast: "已生成三语（阿/法/英）营销描述 ✓",
		descGenError: "暂时无法使用 AI 生成描述。",
		smartTitle: "Gemini 单图智能建品",
		smartDesc: "只需上传一张图片，即可自动填写三语名称、分类、颜色、面料与预估重量。",
		analyzingPhoto: "正在分析图片...",
		smartPhotoBtn: "选图智能填写",
		convertingVoice: "正在识别语音...",
		stopVoicePrefix: "停止",
		secUnit: "秒",
		voiceBtn: "语音建品 🎙️",
		barcodeLabelSuffix: "条形码",
		autoGenerateBtn: "自动生成",
		barcodeHint: "系统自动生成 — 如需使用工厂原条码可直接修改。",
		multilingualTitle: "可选多语言名称（法语与英语）— 留空则显示原始名称",
		nameFrLabel: "法语商品名称（可选）",
		nameEnLabel: "英语商品名称（可选）",
		descSectionLabel: "商品营销描述",
		writingDesc: "正在生成...",
		writeWithAiBtn: "使用 AI 生成描述 ✨",
		descPlaceholder: "输入吸引人的商品描述，或点击上方按钮由 Gemini 生成...",
		descFrLabel: "法语描述（可选）",
		descEnLabel: "英语描述（可选）",
		qrPreviewTitle: "条形码与二维码预览（支持快速收银）",
		purchaseCostLabel: "采购成本 / 进价 (DZD)",
		purchaseCostPlaceholder: "例如：1500",
		netProfitLabel: "单件净利润：",
		currencyDzd: "DZD",
		primaryPhotoBadge: "主图",
		studioEnhanceBtn: "✨ AI 美化商品背景",
		auditTitle: "发布前图片与商品质量检测",
		auditDesc: "在商品上架展示前，自动检测光线不足、背景杂乱、价格异常或信息缺失。",
		auditingBtn: "正在检测...",
		auditBtn: "发布前质量检测",
		auditReadyBadge: "✅ 可发布",
		auditReviewBadge: "⚠️ 建议复核优化",
		auditFixesHeading: "建议改进项："
	}
};
var colorDefaults = {
	أسود: "#252525",
	أبيض: "#f7f5ef",
	بيج: "#c7b494",
	كريمي: "#eee7d8",
	كحلي: "#202d54",
	عنابي: "#701f35",
	وردي: "#c88f8b",
	زيتي: "#687354",
	رمادي: "#a8a8a6",
	جملي: "#a9794f",
	ذهبي: "#c6a15b",
	زمردي: "#12634f",
	فحمي: "#444644",
	بني: "#8c623d",
	ليلكي: "#a58aad",
	شامبين: "#d5bc8c"
};
var VALID_CATEGORIES = [
	"clothing",
	"cosmetics",
	"kitchenware",
	"home_decor"
];
var LEGACY_CLOTHING_SUBS = [
	"women",
	"kids",
	"pajamas",
	"aprons"
];
function normalizeCategoryAndSub(product) {
	if (VALID_CATEGORIES.includes(product.category)) return {
		category: product.category,
		subcategory: product.subcategory ?? ""
	};
	if (LEGACY_CLOTHING_SUBS.includes(product.category)) return {
		category: "clothing",
		subcategory: product.category
	};
	return {
		category: "clothing",
		subcategory: "women"
	};
}
function makeForm(product, nextCode, nextOrder, existingWeightKg) {
	if (!product) return {
		code: nextCode,
		name: "",
		name_fr: "",
		name_en: "",
		description: "",
		description_fr: "",
		description_en: "",
		category: "clothing",
		subcategory: "women",
		fabric: "",
		colorsText: "",
		series_sizes: "S / M / L / XL / 2XL / 3XL",
		pieces_per_series: "6",
		sale_mode: "wholesale",
		unit_price: "",
		purchase_cost_dzd: "",
		retail_price: "",
		wholesale_price: "",
		status: "new",
		tags: ["new", "series"],
		images: [],
		sort_order: String(nextOrder),
		weight_kg: String(getDefaultProductWeightKg("clothing", "women"))
	};
	const { category, subcategory } = normalizeCategoryAndSub(product);
	const derivedWholesale = product.wholesale_price ?? (product.unit_price > 0 ? product.unit_price * Math.max(1, product.pieces_per_series) : null);
	return {
		code: product.code,
		name: product.name,
		name_fr: product.name_fr ?? "",
		name_en: product.name_en ?? "",
		description: product.description ?? "",
		description_fr: product.description_fr ?? "",
		description_en: product.description_en ?? "",
		category,
		subcategory,
		fabric: product.fabric,
		colorsText: product.colors.map((color, index) => `${color}:${product.color_values[index] ?? "#c7b494"}`).join(", "),
		series_sizes: product.series_sizes,
		pieces_per_series: String(product.pieces_per_series),
		sale_mode: product.sale_mode,
		unit_price: String(product.unit_price),
		purchase_cost_dzd: "",
		retail_price: product.retail_price ? String(product.retail_price) : "",
		wholesale_price: derivedWholesale ? String(derivedWholesale) : "",
		status: product.status,
		tags: product.tags,
		images: product.images,
		sort_order: String(product.sort_order),
		weight_kg: String(existingWeightKg ?? getDefaultProductWeightKg(category, subcategory))
	};
}
function AdminProductForm({ open, product, nextCode, nextOrder, token, canViewProfitAndCost = false, existingCodes = [], onOpenChange, onSaved }) {
	const { dir, locale, t } = useLanguage();
	const ui = FORM_COPY[locale];
	const { getProductMeta, refreshConfig } = useShippingConfig();
	const initialWeight = product ? getProductMeta(product).weightKg : void 0;
	const [form, setForm] = (0, import_react.useState)(() => makeForm(product, nextCode, nextOrder, initialWeight));
	const [imageLink, setImageLink] = (0, import_react.useState)("");
	const [localError, setLocalError] = (0, import_react.useState)("");
	const [cameraOpen, setCameraOpen] = (0, import_react.useState)(false);
	const [studioOpen, setStudioOpen] = (0, import_react.useState)(false);
	const [compressing, setCompressing] = (0, import_react.useState)(false);
	const [compressionNote, setCompressionNote] = (0, import_react.useState)("");
	const [qrPreviewUrl, setQrPreviewUrl] = (0, import_react.useState)("");
	const [aiAnalyzing, setAiAnalyzing] = (0, import_react.useState)(false);
	const [aiVoiceLoading, setAiVoiceLoading] = (0, import_react.useState)(false);
	const [aiDescribing, setAiDescribing] = (0, import_react.useState)(false);
	const [aiAuditing, setAiAuditing] = (0, import_react.useState)(false);
	const [qualityAudit, setQualityAudit] = (0, import_react.useState)(null);
	const [aiListingNote, setAiListingNote] = (0, import_react.useState)("");
	const cameraInputRef = (0, import_react.useRef)(null);
	const smartPhotoInputRef = (0, import_react.useRef)(null);
	const saveAsPrimaryRef = (0, import_react.useRef)(false);
	const lastImageDataUrlRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		const cleaned = form.code.trim().toUpperCase();
		if (!open || cleaned.length < 2) {
			setQrPreviewUrl("");
			return;
		}
		let active = true;
		buildQrDataUrl(cleaned, {
			width: 160,
			margin: 1
		}).then((url) => {
			if (active) setQrPreviewUrl(url);
		}).catch(() => {
			if (active) setQrPreviewUrl("");
		});
		return () => {
			active = false;
		};
	}, [open, form.code]);
	const saveFn = useServerFn(upsertAdminProduct);
	const uploadFn = useServerFn(uploadAdminProductImage);
	const costMapFn = useServerFn(getAdminProductCostMap);
	const analyzeListingFn = useServerFn(analyzeProductImageWithGemini);
	const analyzeVoiceFn = useServerFn(analyzeProductVoiceWithGemini);
	const generateDescriptionFn = useServerFn(generateProductDescriptionWithGemini);
	const auditQualityFn = useServerFn(auditProductQualityWithGemini);
	const save = useMutation({
		mutationFn: saveFn,
		onSuccess: (savedProduct) => {
			refreshConfig();
			onSaved(savedProduct);
		}
	});
	const upload = useMutation({
		mutationFn: uploadFn,
		onSuccess: (result) => {
			const asPrimary = saveAsPrimaryRef.current;
			saveAsPrimaryRef.current = false;
			setForm((current) => ({
				...current,
				images: asPrimary ? [result.url, ...current.images] : [...current.images, result.url]
			}));
		},
		onError: () => {
			saveAsPrimaryRef.current = false;
		}
	});
	(0, import_react.useEffect)(() => {
		if (open) {
			const weightKg = product ? getProductMeta(product).weightKg : void 0;
			setForm(makeForm(product, nextCode, nextOrder, weightKg));
			setImageLink("");
			setLocalError("");
			setCompressionNote("");
			setCameraOpen(false);
			setStudioOpen(false);
			setAiAnalyzing(false);
			setAiVoiceLoading(false);
			setAiDescribing(false);
			setAiAuditing(false);
			setQualityAudit(null);
			setAiListingNote("");
			saveAsPrimaryRef.current = false;
			lastImageDataUrlRef.current = "";
			save.reset();
			upload.reset();
			if (product && canViewProfitAndCost) {
				let active = true;
				costMapFn({ data: { token } }).then((map) => {
					if (!active) return;
					const entry = map[product.code.toUpperCase()];
					if (entry && entry.purchaseCostDzd !== null && Number.isFinite(entry.purchaseCostDzd)) setForm((prev) => ({
						...prev,
						purchase_cost_dzd: String(entry.purchaseCostDzd)
					}));
				}).catch(() => {});
				return () => {
					active = false;
				};
			}
		}
	}, [
		open,
		product,
		nextCode,
		nextOrder
	]);
	const set = (key, value) => {
		setForm((current) => ({
			...current,
			[key]: value
		}));
	};
	const uploadProcessedFile = (file, note, asPrimary = false) => {
		setLocalError("");
		setCompressionNote(note);
		saveAsPrimaryRef.current = asPrimary;
		const data = new FormData();
		data.set("token", token);
		data.set("file", file);
		upload.mutate({ data });
	};
	const handleFileSelected = async (rawFile) => {
		if (!rawFile) return;
		setLocalError("");
		setCompressing(true);
		try {
			const result = await compressImageFile(rawFile, {
				maxDimension: 1280,
				quality: .82
			});
			const reader = new FileReader();
			reader.onload = () => {
				if (typeof reader.result === "string") lastImageDataUrlRef.current = reader.result;
			};
			reader.readAsDataURL(result.file);
			const note = result.wasCompressed ? `${formatBytesCompact(result.originalBytes)} → ${formatBytesCompact(result.compressedBytes)}` : `${formatBytesCompact(result.compressedBytes)}`;
			uploadProcessedFile(result.file, note);
		} catch (err) {
			setLocalError(err instanceof Error ? err.message : t("uploadingLabel"));
		} finally {
			setCompressing(false);
		}
	};
	const applySmartListingData = (result) => {
		setForm((current) => ({
			...current,
			name: result.name || current.name,
			name_fr: result.name_fr || current.name_fr,
			name_en: result.name_en || current.name_en,
			category: result.category,
			subcategory: result.category === "clothing" ? result.subcategory || "women" : "",
			fabric: result.fabric || current.fabric,
			colorsText: result.colors.length > 0 ? result.colors.map((c) => `${c.name}:${c.hex}`).join(", ") : current.colorsText,
			series_sizes: result.series_sizes || current.series_sizes,
			weight_kg: String(result.estimated_weight_kg),
			tags: result.suggested_tags.length > 0 ? result.suggested_tags : current.tags,
			retail_price: !current.retail_price.trim() && result.suggested_retail_price_dzd ? String(result.suggested_retail_price_dzd) : current.retail_price
		}));
		setAiListingNote(result.marketing_note || "");
		toast.success(ui.smartFillToast);
	};
	const handleSmartPhotoFill = async (rawFile) => {
		if (!rawFile) return;
		setLocalError("");
		setAiListingNote("");
		setAiAnalyzing(true);
		try {
			const compressed = await compressImageFile(rawFile, {
				maxDimension: 1080,
				quality: .82
			});
			const dataUrl = await new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error(ui.readPhotoError));
				reader.onerror = () => reject(new Error(ui.readPhotoError));
				reader.readAsDataURL(compressed.file);
			});
			lastImageDataUrlRef.current = dataUrl;
			const note = compressed.wasCompressed ? `${formatBytesCompact(compressed.originalBytes)} → ${formatBytesCompact(compressed.compressedBytes)}` : `${formatBytesCompact(compressed.compressedBytes)}`;
			uploadProcessedFile(compressed.file, note, true);
			const aiResult = await analyzeListingFn({ data: {
				token,
				imageDataUrl: dataUrl,
				...form.name.trim() ? { hint: form.name.trim() } : {}
			} });
			applySmartListingData(aiResult);
		} catch (err) {
			setLocalError(err instanceof Error ? err.message : ui.analyzePhotoError);
		} finally {
			setAiAnalyzing(false);
		}
	};
	const handleVoiceProductFill = async (audioDataUrl) => {
		setLocalError("");
		setAiListingNote("");
		setAiVoiceLoading(true);
		try {
			const res = await analyzeVoiceFn({ data: {
				token,
				audioDataUrl
			} });
			setForm((current) => ({
				...current,
				name: res.name || current.name,
				name_fr: res.name_fr || current.name_fr,
				name_en: res.name_en || current.name_en,
				description: res.description || current.description,
				description_fr: res.description_fr || current.description_fr,
				description_en: res.description_en || current.description_en,
				category: res.category,
				subcategory: res.category === "clothing" ? res.subcategory || "women" : "",
				fabric: res.fabric || current.fabric,
				colorsText: res.colors.length > 0 ? res.colors.map((c) => `${c.name}:${c.hex}`).join(", ") : current.colorsText,
				series_sizes: res.series_sizes || current.series_sizes,
				weight_kg: String(res.estimated_weight_kg),
				tags: res.suggested_tags.length > 0 ? res.suggested_tags : current.tags,
				...res.sale_mode ? { sale_mode: res.sale_mode } : {},
				...res.pieces_per_series ? { pieces_per_series: String(res.pieces_per_series) } : {},
				retail_price: res.retail_price_dzd ? String(res.retail_price_dzd) : !current.retail_price.trim() && res.suggested_retail_price_dzd ? String(res.suggested_retail_price_dzd) : current.retail_price,
				wholesale_price: res.wholesale_price_dzd ? String(res.wholesale_price_dzd) : current.wholesale_price,
				unit_price: !current.unit_price.trim() && (res.retail_price_dzd ?? res.suggested_retail_price_dzd) ? String(res.retail_price_dzd ?? res.suggested_retail_price_dzd) : current.unit_price
			}));
			setAiListingNote(res.transcript ? `🎙️ «${res.transcript}»` : res.marketing_note);
			toast.success(ui.voiceFillToast);
		} catch (err) {
			setLocalError(err instanceof Error ? err.message : ui.voiceFillError);
		} finally {
			setAiVoiceLoading(false);
		}
	};
	const productVoice = useVoiceRecorder({
		maxDurationMs: 25e3,
		locale,
		onRecorded: (dataUrl) => void handleVoiceProductFill(dataUrl),
		onError: (msg) => setLocalError(msg)
	});
	const handleQualityAudit = async () => {
		setLocalError("");
		setAiAuditing(true);
		try {
			const colorsCount = form.colorsText.split(/[,،\n]/).map((p) => p.trim()).filter(Boolean).length;
			const firstImage = form.images[0] ?? "";
			const imageForAudit = firstImage.startsWith("data:image/") ? firstImage : lastImageDataUrlRef.current || void 0;
			const res = await auditQualityFn({ data: {
				token,
				name: form.name.trim(),
				...form.description.trim() ? { description: form.description.trim() } : {},
				category: form.category,
				...form.fabric.trim() ? { fabric: form.fabric.trim() } : {},
				colorsCount,
				...form.series_sizes.trim() ? { seriesSizes: form.series_sizes.trim() } : {},
				saleMode: form.sale_mode,
				unitPrice: Math.max(0, Number(form.unit_price) || 0),
				retailPrice: form.retail_price.trim() ? Number(form.retail_price) : null,
				wholesalePrice: form.wholesale_price.trim() ? Number(form.wholesale_price) : null,
				purchaseCostDzd: canViewProfitAndCost && form.purchase_cost_dzd.trim() ? Number(form.purchase_cost_dzd) : null,
				piecesPerSeries: Math.max(1, Math.round(Number(form.pieces_per_series) || 1)),
				imageCount: form.images.length,
				...imageForAudit ? { imageDataUrl: imageForAudit } : {}
			} });
			setQualityAudit(res);
			toast.success(res.verdict === "ready" ? ui.auditReadyToast(res.score) : ui.auditReviewToast(res.score));
		} catch (err) {
			setLocalError(err instanceof Error ? err.message : ui.auditError);
		} finally {
			setAiAuditing(false);
		}
	};
	const handleGenerateMagicDescription = async () => {
		const productName = form.name.trim();
		if (!productName) {
			setLocalError(ui.enterNameFirst);
			return;
		}
		setLocalError("");
		setAiDescribing(true);
		try {
			const colors = form.colorsText.split(/[,،\n]/).map((part) => part.split(":")[0]?.trim() ?? "").filter(Boolean).slice(0, 8);
			const firstImage = form.images[0] ?? "";
			const result = await generateDescriptionFn({ data: {
				token,
				name: productName,
				category: form.category,
				...form.fabric.trim() ? { fabric: form.fabric.trim() } : {},
				...colors.length > 0 ? { colors } : {},
				...form.series_sizes.trim() ? { seriesSizes: form.series_sizes.trim() } : {},
				saleMode: form.sale_mode,
				...form.description.trim() ? { existingDescription: form.description.trim() } : {},
				...firstImage.startsWith("data:image/") ? { imageDataUrl: firstImage } : {}
			} });
			setForm((current) => ({
				...current,
				description: result.description || current.description,
				description_fr: result.description_fr || current.description_fr,
				description_en: result.description_en || current.description_en
			}));
			toast.success(ui.descGenToast);
		} catch (err) {
			setLocalError(err instanceof Error ? err.message : ui.descGenError);
		} finally {
			setAiDescribing(false);
		}
	};
	const submit = (event) => {
		event.preventDefault();
		setLocalError("");
		const colorParts = form.colorsText.split(/[,،\n]/).map((part) => part.trim()).filter(Boolean);
		const colors = colorParts.map((part) => part.split(":")[0].trim());
		const colorValues = colorParts.map((part) => {
			return part.match(/#[0-9a-fA-F]{6}/)?.[0] ?? colorDefaults[part.trim()] ?? "#c7b494";
		});
		const imageLinks = imageLink.split(/\n/).map((link) => link.trim()).filter(Boolean);
		const pieces = Math.max(1, Math.round(Number(form.pieces_per_series) || 1));
		const unitPriceRaw = Math.max(0, Math.round(Number(form.unit_price) || 0));
		const retailPriceNum = form.retail_price.trim() ? Math.round(Number(form.retail_price)) : form.sale_mode !== "wholesale" && unitPriceRaw > 0 ? unitPriceRaw : null;
		const wholesalePriceNum = form.wholesale_price.trim() ? Math.round(Number(form.wholesale_price)) : form.sale_mode !== "retail" && unitPriceRaw > 0 ? unitPriceRaw * pieces : null;
		const parsedWeight = Number(form.weight_kg);
		const weightKg = Number.isFinite(parsedWeight) && parsedWeight >= .05 ? Math.min(50, Number(parsedWeight.toFixed(2))) : getDefaultProductWeightKg(form.category, form.subcategory);
		const parsedCost = canViewProfitAndCost && form.purchase_cost_dzd.trim() ? Math.max(0, Math.round(Number(form.purchase_cost_dzd) || 0)) : void 0;
		save.mutate({ data: {
			token,
			product: {
				...product ? { id: product.id } : {},
				code: form.code,
				name: form.name,
				name_fr: form.name_fr.trim() ? form.name_fr.trim() : null,
				name_en: form.name_en.trim() ? form.name_en.trim() : null,
				description: form.description.trim() ? form.description.trim() : null,
				description_fr: form.description_fr.trim() ? form.description_fr.trim() : null,
				description_en: form.description_en.trim() ? form.description_en.trim() : null,
				category: form.category,
				subcategory: form.category === "clothing" ? form.subcategory : "",
				fabric: form.fabric,
				colors,
				color_values: colorValues,
				series_sizes: form.series_sizes,
				pieces_per_series: pieces,
				unit_price: unitPriceRaw || (wholesalePriceNum ? Math.round(wholesalePriceNum / pieces) : retailPriceNum ?? 0),
				retail_price: form.sale_mode === "wholesale" ? null : retailPriceNum,
				wholesale_price: form.sale_mode === "retail" ? null : wholesalePriceNum,
				sale_mode: form.sale_mode,
				status: form.status,
				tags: form.tags,
				images: [...form.images, ...imageLinks],
				sort_order: Math.max(0, Math.round(Number(form.sort_order) || 0)),
				weight_kg: weightKg,
				...parsedCost !== void 0 ? { purchase_cost_dzd: parsedCost } : {}
			}
		} });
	};
	const isBusyImage = compressing || upload.isPending;
	const error = localError || (save.error instanceof Error ? save.error.message : "") || (upload.error instanceof Error ? upload.error.message : "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open,
			onOpenChange,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-5 sm:max-w-3xl sm:p-7",
				dir,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: product ? `${t("productFormEditTitle")} ${product.code}` : t("productFormAddTitle") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("productFormDesc") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/55 bg-champagne/20 px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-extrabold text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.smartTitle })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[11px] leading-5 text-muted-foreground",
										children: aiListingNote ? `💡 ${aiListingNote}` : ui.smartDesc
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										disabled: aiAnalyzing || aiVoiceLoading || isBusyImage,
										"data-testid": "smart-listing-btn",
										onClick: () => smartPhotoInputRef.current?.click(),
										className: "h-10 shrink-0 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90",
										children: aiAnalyzing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.analyzingPhoto })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.smartPhotoBtn })] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										disabled: aiAnalyzing || aiVoiceLoading,
										"data-testid": "voice-listing-btn",
										onClick: () => void productVoice.start(),
										className: cn("h-10 shrink-0 rounded-full border px-4 text-xs font-extrabold", productVoice.recording ? "animate-pulse border-destructive bg-destructive text-white hover:bg-destructive/90" : "border-gold/70 bg-champagne/40 text-ink hover:bg-champagne/70"),
										children: aiVoiceLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.convertingVoice })] }) : productVoice.recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											ui.stopVoicePrefix,
											" (",
											productVoice.seconds,
											" ",
											ui.secUnit,
											")"
										] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.voiceBtn })] })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: smartPhotoInputRef,
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									className: "sr-only",
									disabled: aiAnalyzing || isBusyImage,
									onChange: (event) => {
										const file = event.target.files?.[0];
										handleSmartPhotoFill(file);
										event.target.value = "";
									}
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "product-code",
										children: [
											t("productCodeField"),
											" / ",
											ui.barcodeLabelSuffix
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => set("code", generateRandomModelCode(existingCodes)),
										className: "inline-flex items-center gap-1 text-[10px] font-bold text-gold hover:underline",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3" }),
											" ",
											ui.autoGenerateBtn
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "product-code",
									dir: "ltr",
									required: true,
									value: form.code,
									onChange: (event) => set("code", event.target.value),
									placeholder: "HM-1042"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: ui.barcodeHint
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "product-name",
								children: t("productNameField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "product-name",
								required: true,
								value: form.name,
								onChange: (event) => set("name", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 sm:col-span-2 rounded-2xl border border-gold/25 bg-muted/30 p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-foreground",
								children: ui.multilingualTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "product-name-fr",
										className: "text-xs text-muted-foreground",
										children: ui.nameFrLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "product-name-fr",
										placeholder: "Ex: Robe de soirée en satin",
										value: form.name_fr,
										onChange: (event) => set("name_fr", event.target.value),
										className: "text-xs"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "product-name-en",
										className: "text-xs text-muted-foreground",
										children: ui.nameEnLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "product-name-en",
										placeholder: "Ex: Satin Evening Dress",
										value: form.name_en,
										onChange: (event) => set("name_en", event.target.value),
										className: "text-xs"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 sm:col-span-2 rounded-2xl border border-gold/40 bg-champagne/10 p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "product-description",
										className: "text-xs font-bold text-foreground",
										children: ui.descSectionLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										disabled: aiDescribing || aiAnalyzing,
										"data-testid": "ai-magic-description-btn",
										onClick: () => void handleGenerateMagicDescription(),
										className: "h-8 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90",
										children: aiDescribing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.writingDesc })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.writeWithAiBtn })] })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "product-description",
									rows: 3,
									value: form.description,
									onChange: (event) => set("description", event.target.value),
									placeholder: ui.descPlaceholder,
									className: "text-xs leading-6"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "product-description-fr",
											className: "text-[11px] text-muted-foreground",
											children: ui.descFrLabel
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "product-description-fr",
											rows: 2,
											dir: "ltr",
											value: form.description_fr,
											onChange: (event) => set("description_fr", event.target.value),
											placeholder: "Description élégante en français...",
											className: "text-xs leading-5"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "product-description-en",
											className: "text-[11px] text-muted-foreground",
											children: ui.descEnLabel
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "product-description-en",
											rows: 2,
											dir: "ltr",
											value: form.description_en,
											onChange: (event) => set("description_en", event.target.value),
											placeholder: "Compelling English description...",
											className: "text-xs leading-5"
										})]
									})]
								})
							]
						}),
						form.code.trim().length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-champagne/15 px-3.5 py-2.5 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-ink",
									children: ui.qrPreviewTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 max-w-[220px] rounded-lg border border-gold/30 bg-white px-2.5 py-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code128BarcodeSvg, {
										code: form.code.trim().toUpperCase(),
										className: "h-9 w-full"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-0.5 text-center font-mono text-[10px] font-bold tracking-wider text-ink",
										children: form.code.trim().toUpperCase()
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-gold/40 bg-white p-1",
								children: qrPreviewUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: qrPreviewUrl,
									alt: `QR ${form.code}`,
									className: "size-full object-contain"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-7 text-ink/40" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("mainCategoryField") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.category,
								onValueChange: (value) => {
									const nextCat = value;
									setForm((cur) => ({
										...cur,
										category: nextCat,
										subcategory: nextCat === "clothing" ? cur.subcategory || "women" : ""
									}));
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: categoryOptions.filter((item) => item.value !== "all").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: item.value,
									children: localizeCategory(item.value, locale)
								}, item.value)) })]
							})]
						}),
						form.category === "clothing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("clothingSubcategoryField") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.subcategory || "women",
								onValueChange: (value) => set("subcategory", value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: clothingSubcategoryOptions.filter((item) => item.value !== "").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: item.value,
									children: localizeCategory(item.value, locale)
								}, item.value)) })]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "product-fabric",
								children: t("materialTypeField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "product-fabric",
								value: form.fabric,
								onChange: (event) => set("fabric", event.target.value)
							})]
						}),
						form.category === "clothing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "product-fabric",
								children: t("fabricTypeField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "product-fabric",
								required: true,
								value: form.fabric,
								onChange: (event) => set("fabric", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("saleModeField") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.sale_mode,
								onValueChange: (value) => set("sale_mode", value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.keys(saleModeLabels).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value,
									children: localizeSaleMode(value, locale)
								}, value)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "unit-price",
								children: t("refUnitPriceField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "unit-price",
								required: true,
								type: "number",
								min: "1",
								inputMode: "numeric",
								value: form.unit_price,
								onChange: (event) => set("unit_price", event.target.value)
							})]
						}),
						canViewProfitAndCost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "purchase-cost",
									className: "text-ink font-semibold",
									children: ui.purchaseCostLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "purchase-cost",
									type: "number",
									min: "0",
									inputMode: "numeric",
									value: form.purchase_cost_dzd,
									onChange: (event) => set("purchase_cost_dzd", event.target.value),
									placeholder: ui.purchaseCostPlaceholder
								}),
								Number(form.unit_price) > 0 && form.purchase_cost_dzd.trim() !== "" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: cn("text-[10px] font-bold tabular-nums", Number(form.unit_price) - Number(form.purchase_cost_dzd) > 0 ? "text-emerald-600" : "text-amber-600"),
									children: [
										ui.netProfitLabel,
										" ",
										new Intl.NumberFormat(locale === "en" ? "en-US" : locale === "fr" ? "fr-FR" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "fr-DZ").format(Number(form.unit_price) - Number(form.purchase_cost_dzd)),
										" ",
										ui.currencyDzd
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "pieces",
								children: t("piecesPerSeriesField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "pieces",
								required: true,
								type: "number",
								min: "1",
								max: "100",
								inputMode: "numeric",
								value: form.pieces_per_series,
								onChange: (event) => set("pieces_per_series", event.target.value)
							})]
						}),
						form.sale_mode !== "wholesale" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "retail-price",
								children: t("retailPriceField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "retail-price",
								type: "number",
								min: "1",
								inputMode: "numeric",
								value: form.retail_price,
								onChange: (event) => set("retail_price", event.target.value),
								placeholder: form.unit_price || "2500"
							})]
						}),
						form.sale_mode !== "retail" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "wholesale-price",
								children: t("wholesalePriceField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "wholesale-price",
								type: "number",
								min: "1",
								inputMode: "numeric",
								value: form.wholesale_price,
								onChange: (event) => set("wholesale_price", event.target.value),
								placeholder: form.unit_price && form.pieces_per_series ? String(Number(form.unit_price) * Number(form.pieces_per_series)) : t("autoPlaceholder")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "sizes",
								children: t("sizesDetailsField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "sizes",
								value: form.series_sizes,
								onChange: (event) => set("series_sizes", event.target.value),
								placeholder: "S / M / L / XL / 2XL / 3XL"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "colors",
									children: t("colorsField")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "colors",
									value: form.colorsText,
									onChange: (event) => set("colorsText", event.target.value),
									placeholder: "Noir:#252525, Beige:#c7b494"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: t("colorsHelpNote")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("availabilityStatusField") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.status,
								onValueChange: (value) => set("status", value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.keys(statusLabels).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value,
									children: localizeStatus(value, locale)
								}, value)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "sort-order",
								children: t("sortOrderField")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "sort-order",
								type: "number",
								min: "0",
								value: form.sort_order,
								onChange: (event) => set("sort_order", event.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "product-weight",
									children: t("estWeightField")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "product-weight",
									dir: "ltr",
									type: "number",
									min: "0.05",
									max: "50",
									step: "0.05",
									inputMode: "decimal",
									value: form.weight_kg,
									onChange: (event) => set("weight_kg", event.target.value),
									placeholder: "0.45"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: t("estWeightHelp")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("storyHighlightsField") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: highlightOptions.map((tag) => {
									const active = form.tags.includes(tag.value);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => set("tags", active ? form.tags.filter((item) => item !== tag.value) : [...form.tags, tag.value]),
										className: cn("rounded-full border px-3 py-2 text-[11px]", active ? "border-gold bg-champagne/40" : "text-muted-foreground"),
										children: localizeHighlightTag(tag.value, locale)
									}, tag.value);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-3 rounded-2xl border border-gold/35 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("productImagesField") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-muted-foreground",
										children: t("autoCompressHint")
									})]
								}),
								form.images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-3",
									children: form.images.map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: image,
												alt: `${form.code} ${index + 1}`,
												className: cn("h-24 w-20 rounded-lg object-cover", index === 0 && "ring-2 ring-gold")
											}),
											index === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute inset-x-1 bottom-1 rounded bg-ink/90 px-1 py-0.5 text-center text-[9px] font-bold text-champagne",
												children: ui.primaryPhotoBadge
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `${t("removeItem")} ${index + 1}`,
												onClick: () => set("images", form.images.filter((_, itemIndex) => itemIndex !== index)),
												className: "absolute -start-1 -top-1 grid size-5 place-items-center rounded-full bg-ink text-ink-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
											})
										]
									}, `${image}-${index}`))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											disabled: isBusyImage,
											onClick: () => setCameraOpen(true),
											className: "h-11 rounded-xl border border-gold/55 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4 text-gold" }), t("takeCameraPhotoBtn")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											disabled: isBusyImage,
											onClick: () => setStudioOpen(true),
											className: "h-11 rounded-xl border border-gold bg-champagne/45 px-4 text-xs font-bold text-ink hover:bg-champagne/65",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-gold" }), ui.studioEnhanceBtn]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											htmlFor: "image-upload",
											className: cn("flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 text-xs font-normal hover:bg-muted", isBusyImage && "pointer-events-none opacity-60"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4" }), compressing ? t("compressingLabel") : upload.isPending ? t("uploadingLabel") : t("uploadFromDeviceBtn")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "image-upload",
											type: "file",
											accept: "image/jpeg,image/png,image/webp",
											className: "sr-only",
											disabled: isBusyImage,
											onChange: (event) => {
												const file = event.target.files?.[0];
												handleFileSelected(file);
												event.target.value = "";
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: cameraInputRef,
											type: "file",
											accept: "image/*",
											capture: "environment",
											className: "sr-only",
											disabled: isBusyImage,
											onChange: (event) => {
												const file = event.target.files?.[0];
												handleFileSelected(file);
												event.target.value = "";
											}
										}),
										isBusyImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" })
									]
								}),
								compressionNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-lg border border-gold/35 bg-champagne/20 px-3 py-1.5 text-[11px] font-medium text-ink",
									children: compressionNote
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									dir: "ltr",
									value: imageLink,
									onChange: (event) => setImageLink(event.target.value),
									placeholder: t("pasteImageLinksPlaceholder"),
									rows: 2
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2.5 rounded-2xl border border-gold/40 bg-champagne/10 p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-extrabold text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.auditTitle })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[10px] text-muted-foreground",
										children: ui.auditDesc
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "sm",
									disabled: aiAuditing || aiAnalyzing || aiVoiceLoading,
									"data-testid": "quality-audit-btn",
									onClick: () => void handleQualityAudit(),
									className: "h-9 shrink-0 rounded-full border border-gold bg-ink px-3.5 text-[11px] font-bold text-champagne hover:bg-ink/90",
									children: aiAuditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.auditingBtn })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.auditBtn })] })
								})]
							}), qualityAudit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": "quality-audit-result",
								className: cn("space-y-2 rounded-xl border p-3 text-xs", qualityAudit.verdict === "ready" ? "border-emerald-500/40 bg-emerald-500/5" : "border-amber-500/45 bg-amber-500/5"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-extrabold text-ink",
											children: qualityAudit.verdict === "ready" ? ui.auditReadyBadge : ui.auditReviewBadge
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-extrabold text-gold tabular-nums",
											children: [qualityAudit.score, "/100"]
										})]
									}),
									qualityAudit.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] leading-5 text-foreground",
										children: qualityAudit.summary
									}),
									qualityAudit.issues.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1",
										children: qualityAudit.issues.map((issue, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-1.5 text-[11px] text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("mt-1 size-2 shrink-0 rounded-full", issue.severity === "high" ? "bg-destructive" : issue.severity === "medium" ? "bg-amber-500" : "bg-sky-500") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [issue.area, ":"] }),
												" ",
												issue.message
											] })]
										}, `${issue.area}-${idx}`))
									}),
									qualityAudit.fixes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-background/80 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-extrabold text-gold",
											children: ui.auditFixesHeading
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-1 space-y-0.5 text-[11px] text-muted-foreground",
											children: qualityAudit.fixes.map((fix) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", fix] }, fix))
										})]
									})
								]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "col-span-full rounded-xl bg-destructive/10 p-3 text-xs text-destructive",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full flex gap-3 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								size: "lg",
								disabled: save.isPending || isBusyImage,
								className: "flex-1 rounded-full",
								children: save.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
									" ",
									t("savingLabel")
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}),
									" ",
									t("saveModelBtn")
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								size: "lg",
								className: "rounded-full",
								onClick: () => onOpenChange(false),
								children: t("cancelBtn")
							})]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraCaptureDialog, {
			open: cameraOpen,
			onOpenChange: setCameraOpen,
			onCapture: (file, info) => uploadProcessedFile(file, info),
			onFallbackToFileInput: () => cameraInputRef.current?.click()
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductPhotoStudioDialog, {
			open: studioOpen,
			onOpenChange: setStudioOpen,
			imageSrc: form.images[0] ?? "",
			availableImages: form.images,
			productName: form.name,
			token,
			onSave: (file, info) => uploadProcessedFile(file, info, true)
		})
	] });
}
//#endregion
//#region src/components/admin-shipping-panel.tsx
var ALLOWED_DEST_CHOICES = [
	"DZ",
	"FR",
	"TR",
	"TN",
	"CN"
];
function AdminShippingPanel({ mode, products, token }) {
	const { locale, t } = useLanguage();
	const queryClient = useQueryClient();
	const { refreshConfig } = useShippingConfig();
	const loadFn = useServerFn(getAdminShippingData);
	const saveRouteFn = useServerFn(saveAdminShippingRoute);
	const saveProductMetaFn = useServerFn(saveAdminProductShipping);
	const saveTrackingFn = useServerFn(updateAdminShipmentTracking);
	const publishSharedFn = useServerFn(publishOrderToSharedTransport);
	const blockPhoneFn = useServerFn(blockAdminPhone);
	const [routes, setRoutes] = (0, import_react.useState)(() => DEFAULT_ROUTE_TABLE.map((r) => ({ ...r })));
	const [metaMap, setMetaMap] = (0, import_react.useState)({});
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [savingRouteId, setSavingRouteId] = (0, import_react.useState)(null);
	const [savingCode, setSavingCode] = (0, import_react.useState)(null);
	const [savingOrder, setSavingOrder] = (0, import_react.useState)(null);
	const [publishingOrder, setPublishingOrder] = (0, import_react.useState)(null);
	const [productSearch, setProductSearch] = (0, import_react.useState)("");
	const loadData = async () => {
		setLoading(true);
		try {
			const data = await loadFn({ data: { token } });
			setRoutes(data.routes);
			setMetaMap(data.productMeta);
			setOrders(data.orders);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : t("loadingOrders"));
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadData();
	}, [token, mode]);
	const routeMutation = useMutation({
		mutationFn: saveRouteFn,
		onSuccess: async (saved) => {
			setRoutes((prev) => prev.map((r) => r.id === saved.id ? saved : r));
			await refreshConfig();
			await queryClient.invalidateQueries({ queryKey: ["shipping-config"] });
			toast.success(`${saved.origin} → ${saved.destination} ✓`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("saveRouteBtn"));
		},
		onSettled: () => setSavingRouteId(null)
	});
	const metaMutation = useMutation({
		mutationFn: saveProductMetaFn,
		onSuccess: async (saved) => {
			setMetaMap((prev) => ({
				...prev,
				[saved.code]: saved
			}));
			await refreshConfig();
			toast.success(`${saved.code} ✓`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("saveBtn"));
		},
		onSettled: () => setSavingCode(null)
	});
	const trackingMutation = useMutation({
		mutationFn: saveTrackingFn,
		onSuccess: async (saved) => {
			setOrders((prev) => prev.map((o) => o.order_number === saved.order_number ? saved : o));
			await refreshConfig();
			toast.success(`${saved.order_number} ✓`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("saveUpdateBtn"));
		},
		onSettled: () => setSavingOrder(null)
	});
	const publishSharedMutation = useMutation({
		mutationFn: publishSharedFn,
		onSuccess: async (saved) => {
			setOrders((prev) => prev.map((o) => o.order_number === saved.order_number ? saved : o));
			await refreshConfig();
			toast.success(t("publishedSharedBtn"));
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("publishSharedBtn"));
		},
		onSettled: () => setPublishingOrder(null)
	});
	const blockMutation = useMutation({
		mutationFn: blockPhoneFn,
		onSuccess: (saved) => {
			toast.success(`${t("blockPhoneBtn")}: ${saved.displayPhone}`);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("blockPhoneBtn"));
		}
	});
	const updateRouteField = (id, key, value) => {
		setRoutes((prev) => prev.map((r) => r.id === id ? {
			...r,
			[key]: value
		} : r));
	};
	const getDraftMeta = (product) => {
		const code = product.code.toUpperCase();
		return metaMap[code] ?? getDefaultProductShippingMeta(product.code, getProductPavilion(product.code), product.category, product.subcategory);
	};
	const updateProductDraft = (product, next) => {
		const code = product.code.toUpperCase();
		const base = getDraftMeta(product);
		setMetaMap((prev) => ({
			...prev,
			[code]: {
				...base,
				...next,
				code
			}
		}));
	};
	const toggleAllowedDest = (product, dest) => {
		const current = getDraftMeta(product);
		const updated = current.allowedDestinations.includes(dest) ? current.allowedDestinations.filter((d) => d !== dest) : [...current.allowedDestinations, dest];
		if (updated.length === 0) {
			toast.error(t("allowedCountriesLabel"));
			return;
		}
		updateProductDraft(product, { allowedDestinations: updated });
	};
	const updateOrderField = (orderNumber, key, value) => {
		setOrders((prev) => prev.map((order) => order.order_number === orderNumber ? {
			...order,
			[key]: value
		} : order));
	};
	const filteredProducts = (0, import_react.useMemo)(() => {
		const q = productSearch.trim().toLowerCase();
		if (!q) return products;
		return products.filter((p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q));
	}, [products, productSearch]);
	if (mode === "orders") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-bold",
				children: t("intlOrdersTrackingTitle")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: t("intlOrdersTrackingDesc")
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				className: "rounded-full",
				onClick: () => void loadData(),
				disabled: loading,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-3.5", loading && "animate-spin") }),
					" ",
					t("refreshListBtn")
				]
			})]
		}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground",
			children: t("loadingOrders")
		}) : orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "mx-auto size-8 text-gold" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm font-semibold",
					children: t("noIntlOrdersYet")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: t("noIntlOrdersSub")
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-gold/30 bg-card p-4 shadow-sm sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3 border-b pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "ltr",
										className: "rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold text-champagne",
										children: order.order_number
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", order.payment_mode === "manual_admin_confirmation" ? "border border-gold/50 bg-gold/10 text-foreground" : "bg-success/10 text-success"),
										children: order.payment_mode === "manual_admin_confirmation" ? t("intlManualBadge") : t("domesticCodBadge")
									}),
									order.duplicate_warning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 rounded-full border border-destructive/40 bg-destructive/10 px-2.5 py-0.5 text-[10px] font-bold text-destructive",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3" }),
											" ",
											t("duplicate24hBadge")
										]
									}),
									order.stock_deducted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full border border-gold/40 bg-champagne/30 px-2 py-0.5 text-[10px] font-semibold text-ink",
										children: t("stockDeductedBadge")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm font-bold",
								children: [
									order.shop_name,
									" — ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "ltr",
										children: order.phone
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									order.country,
									" • ",
									order.wilaya,
									" • ",
									t("weightLabel"),
									": ",
									order.total_weight_kg,
									" ",
									t("kgUnit"),
									" • ",
									order.grand_total.toLocaleString("fr-DZ"),
									" ",
									order.currency
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-semibold text-gold",
							children: localizeShipmentStatus(order.shipment_status, locale)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-[11px]",
								children: t("trackingNumberFieldLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								dir: "ltr",
								value: order.tracking_number,
								onChange: (e) => updateOrderField(order.order_number, "tracking_number", e.target.value),
								className: "mt-1 h-9 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-[11px]",
								children: t("carrierFieldLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: order.carrier,
								onChange: (e) => updateOrderField(order.order_number, "carrier", e.target.value),
								className: "mt-1 h-9 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-[11px]",
								children: t("shipmentStatusFieldLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: order.shipment_status,
								onChange: (e) => updateOrderField(order.order_number, "shipment_status", e.target.value),
								className: "mt-1 h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs",
								children: SHIPMENT_STATUSES.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: status,
									children: localizeShipmentStatus(status, locale)
								}, status))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-[11px]",
								children: t("paymentMethodNoteLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: order.payment_method_note,
								onChange: (e) => updateOrderField(order.order_number, "payment_method_note", e.target.value),
								placeholder: t("paymentMethodPlaceholder"),
								className: "mt-1 h-9 text-xs"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								disabled: blockMutation.isPending,
								onClick: () => blockMutation.mutate({ data: {
									token,
									entry: {
										phone: order.phone,
										country: order.phone.startsWith("+33") ? "FR" : order.phone.startsWith("+90") ? "TR" : order.phone.startsWith("+216") ? "TN" : "DZ",
										reason: `${order.order_number}`
									}
								} }),
								className: "rounded-full border-destructive/40 text-xs text-destructive hover:bg-destructive/10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "size-3.5" }),
									" ",
									t("blockPhoneBtn")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								disabled: order.shipment_status === "awaiting_traveler" || publishingOrder === order.order_number,
								onClick: () => {
									setPublishingOrder(order.order_number);
									publishSharedMutation.mutate({ data: {
										token,
										order_number: order.order_number
									} });
								},
								className: cn("rounded-full border-gold/60 text-xs font-semibold", order.shipment_status === "awaiting_traveler" ? "bg-gold/15 text-ink opacity-90" : "bg-ink text-gold hover:bg-ink/90 hover:text-champagne"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5 text-gold" }), order.shipment_status === "awaiting_traveler" ? t("publishedSharedBtn") : t("publishSharedBtn")]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							disabled: savingOrder === order.order_number,
							onClick: () => {
								setSavingOrder(order.order_number);
								trackingMutation.mutate({ data: {
									token,
									tracking: {
										order_number: order.order_number,
										tracking_number: order.tracking_number,
										carrier: order.carrier,
										shipment_status: order.shipment_status,
										payment_method_note: order.payment_method_note
									}
								} });
							},
							className: "rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
								" ",
								t("saveUpdateBtn")
							]
						})]
					})
				]
			}, order.order_number))
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-7 space-y-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "size-5 text-gold" }),
						" ",
						t("shippingRoutesTitle")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t("shippingRoutesDesc")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: "rounded-full",
					onClick: () => void loadData(),
					disabled: loading,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-3.5", loading && "animate-spin") }),
						" ",
						t("refreshBtn")
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4",
				children: routes.map((route) => {
					const origin = getCountryInfo(route.origin);
					const dest = getCountryInfo(route.destination);
					const originName = localizeCountryName(route.origin, locale, origin.name);
					const destName = localizeCountryName(route.destination, locale, dest.name);
					const isCrossBorder = route.origin !== route.destination;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("rounded-2xl border bg-card p-4 transition-opacity", route.enabled ? "border-gold/35" : "border-border opacity-70"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-sm font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-full border border-gold/45 bg-ink px-3 py-1 text-champagne",
										children: [
											origin.flag,
											" ",
											originName,
											" → ",
											dest.flag,
											" ",
											destName
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-medium text-muted-foreground",
										children: isCrossBorder ? t("intlRouteTag") : t("domesticDeliveryTag")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => updateRouteField(route.id, "enabled", !route.enabled),
											className: cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors", route.enabled ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive"),
											children: [route.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }) : null, route.enabled ? t("enabledBadge") : t("disabledBadge")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => updateRouteField(route.id, "customsIncluded", !route.customsIncluded),
											className: cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors", route.customsIncluded ? "border-gold/60 bg-ink text-champagne" : "border-border bg-muted text-muted-foreground"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3 text-gold" }), route.customsIncluded ? t("customsIncludedBadge") : t("customsExcludedBadge")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => updateRouteField(route.id, "travelerDeliveryEnabled", !route.travelerDeliveryEnabled),
											className: cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors", route.travelerDeliveryEnabled ? "border-gold/60 bg-gold/15 text-foreground" : "border-border bg-muted text-muted-foreground"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-3" }), route.travelerDeliveryEnabled ? t("travelerEnabledBadge") : t("travelerDisabledBadge")]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "lg:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-[11px]",
											children: t("carrierFieldLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: route.carrier,
											onChange: (e) => updateRouteField(route.id, "carrier", e.target.value),
											className: "mt-1 h-9 text-xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-[11px]",
										children: t("basePriceLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										value: route.basePriceDzd,
										onChange: (e) => updateRouteField(route.id, "basePriceDzd", Math.max(0, Number(e.target.value) || 0)),
										className: "mt-1 h-9 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-[11px]",
										children: t("pricePerKgLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										value: route.pricePerKgDzd,
										onChange: (e) => updateRouteField(route.id, "pricePerKgDzd", Math.max(0, Number(e.target.value) || 0)),
										className: "mt-1 h-9 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-[11px]",
										children: t("currencyLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: route.currency,
										onChange: (e) => updateRouteField(route.id, "currency", e.target.value),
										className: "mt-1 h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs",
										children: SHIPPING_CURRENCIES.map((currency) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: currency,
											children: currency
										}, currency))
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap items-end justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-full sm:w-72",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-[11px]",
										children: t("estimatedDeliveryDurationLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: route.duration,
										onChange: (e) => updateRouteField(route.id, "duration", e.target.value),
										className: "mt-1 h-9 text-xs"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									disabled: savingRouteId === route.id,
									onClick: () => {
										setSavingRouteId(route.id);
										routeMutation.mutate({ data: {
											token,
											route
										} });
									},
									className: "rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
										" ",
										t("saveRouteBtn")
									]
								})]
							})
						]
					}, route.id);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-4 border-t pt-7",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-5 text-gold" }),
						" ",
						t("productShippingSettingsTitle")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t("productShippingSettingsDesc")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: productSearch,
					onChange: (e) => setProductSearch(e.target.value),
					placeholder: t("searchCodeNamePlaceholder"),
					className: "h-9 w-full rounded-full text-xs sm:w-64"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [filteredProducts.slice(0, 30).map((product) => {
					const draft = getDraftMeta(product);
					const manualPrices = draft.manualPrices ?? {};
					const setManualPrice = (currency, raw) => {
						const num = Number(raw);
						const nextPrices = { ...manualPrices };
						if (raw.trim() === "" || !Number.isFinite(num) || num <= 0) delete nextPrices[currency];
						else nextPrices[currency] = num;
						updateProductDraft(product, { manualPrices: nextPrices });
					};
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-2xl border border-gold/25 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex min-w-0 items-center gap-3 lg:w-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: product.images[0],
										alt: product.name,
										className: "size-12 shrink-0 rounded-xl object-cover",
										loading: "lazy"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "text-[10px] font-bold text-gold",
											children: product.code
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs font-semibold",
											children: product.name
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-[10px]",
											children: t("productOriginLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: draft.originCountry,
											onChange: (e) => updateProductDraft(product, { originCountry: e.target.value }),
											className: "mt-0.5 h-8 rounded-md border border-input bg-background px-2 text-xs",
											children: ALLOWED_DEST_CHOICES.map((code) => {
												const c = getCountryInfo(code);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: code,
													children: [
														c.flag,
														" ",
														localizeCountryName(code, locale, c.name)
													]
												}, code);
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-[10px]",
											children: t("weightPerPieceLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: .05,
											max: 50,
											step: .05,
											value: draft.weightKg,
											onChange: (e) => updateProductDraft(product, { weightKg: Math.max(.05, Number(e.target.value) || .05) }),
											className: "mt-0.5 h-8 w-20 text-xs"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "block text-[10px]",
											children: t("allowedCountriesLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-0.5 flex flex-wrap gap-1.5",
											children: ALLOWED_DEST_CHOICES.map((dest) => {
												const info = getCountryInfo(dest);
												const checked = draft.allowedDestinations.includes(dest);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => toggleAllowedDest(product, dest),
													className: cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors", checked ? "border-gold/60 bg-ink text-champagne" : "border-border bg-muted/50 text-muted-foreground"),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: info.flag }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localizeCountryName(dest, locale, info.name) })]
												}, dest);
											})
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									disabled: savingCode === product.code,
									onClick: () => {
										setSavingCode(product.code);
										metaMutation.mutate({ data: {
											token,
											meta: draft
										} });
									},
									className: "shrink-0 rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "size-3.5 text-gold" }),
										" ",
										t("saveBtn")
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 border-t pt-3 sm:grid-cols-5",
							children: [
								{
									code: "DZD",
									label: `🇩🇿 ${localizeCountryName("DZ", locale)} (DZD)`
								},
								{
									code: "TRY",
									label: `🇹🇷 ${localizeCountryName("TR", locale)} (TRY)`
								},
								{
									code: "USD",
									label: `🇹🇷 USD (USD)`
								},
								{
									code: "EUR",
									label: `🇫🇷 ${localizeCountryName("FR", locale)} (EUR)`
								},
								{
									code: "TND",
									label: `🇹🇳 ${localizeCountryName("TN", locale)} (TND)`
								}
							].map((cur) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-[10px] text-muted-foreground",
								children: cur.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								step: cur.code === "DZD" || cur.code === "TRY" ? "1" : "0.01",
								placeholder: cur.code === "DZD" ? String(product.unit_price) : t("autoPlaceholder"),
								value: manualPrices[cur.code] ?? "",
								onChange: (e) => setManualPrice(cur.code, e.target.value),
								className: "mt-1 h-8 text-xs",
								dir: "ltr"
							})] }, cur.code))
						})]
					}, product.id);
				}), filteredProducts.length > 30 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs text-muted-foreground",
					children: t("showingFirst30Note")
				})]
			})]
		})]
	});
}
//#endregion
//#region src/components/daily-cash-register-card.tsx
var CASH_COPY = {
	ar: {
		title: "ملخص كاسة اليوم",
		subtitle: (count) => `يتحدث تلقائياً مع كل بيع من المول أو الكاسة السريعة (${count} عملية)`,
		detailsBtn: "تفاصيل / إغلاق كاسة اليوم",
		totalSalesLabel: "إجمالي مبيعات اليوم",
		totalCostLabel: "الكابيتال المستهلك / التكلفة",
		netProfitLabel: "صافي الفائدة اليومية",
		modalTitle: "تفاصيل وإغلاق كاسة اليوم",
		modalDesc: "سجل جميع مبيعات اليوم من المول والكاسة السريعة، مع إمكانية تصفير العداد لبدء يوم جديد.",
		summarySales: "إجمالي المبيعات",
		summaryCost: "التكلفة / الكابيتال",
		summaryProfit: "صافي الفائدة",
		logTitle: (count) => `سجل مبيعات اليوم (${count})`,
		logBreakdown: (posCount, mallCount) => `كاسة: ${posCount} · مول: ${mallCount}`,
		emptyLog: "لا توجد مبيعات مسجلة في كاسة اليوم حالياً.",
		posBadge: "كاسة",
		mallBadge: "مول",
		piecesCount: (n) => `${n} قطعة`,
		profitPrefix: "ربح:",
		resetBtn: "إغلاق وتصفير كاسة اليوم لبدء يوم جديد",
		resetConfirmText: "هل أنت متأكد من تصفير عداد كاسة اليوم؟ (تبقى جميع المبيعات محفوظة في التقارير الشهرية)",
		confirmResetBtn: "تأكيد التصفير",
		cancelBtn: "تراجع",
		resetSuccess: "تم إغلاق وتصفير كاسة اليوم — يوم موفق!",
		resetError: "تعذر إغلاق كاسة اليوم"
	},
	fr: {
		title: "Résumé de caisse du jour",
		subtitle: (count) => `Mise à jour auto à chaque vente Mall ou caisse POS (${count} op.)`,
		detailsBtn: "Détails / Clôturer la caisse",
		totalSalesLabel: "Total des ventes du jour",
		totalCostLabel: "Capital utilisé / Coût",
		netProfitLabel: "Bénéfice net du jour",
		modalTitle: "Détails et clôture de la caisse du jour",
		modalDesc: "Journal des ventes du jour (Mall et caisse POS), avec remise à zéro pour une nouvelle journée.",
		summarySales: "Total des ventes",
		summaryCost: "Coût / Capital",
		summaryProfit: "Bénéfice net",
		logTitle: (count) => `Journal des ventes du jour (${count})`,
		logBreakdown: (posCount, mallCount) => `Caisse : ${posCount} · Mall : ${mallCount}`,
		emptyLog: "Aucune vente enregistrée dans la caisse du jour pour le moment.",
		posBadge: "POS",
		mallBadge: "Mall",
		piecesCount: (n) => `${n} pcs`,
		profitPrefix: "Gain :",
		resetBtn: "Clôturer et réinitialiser la caisse pour un nouveau jour",
		resetConfirmText: "Confirmer la réinitialisation du compteur journalier ? (Toutes les ventes restent dans les rapports mensuels)",
		confirmResetBtn: "Confirmer la réinitialisation",
		cancelBtn: "Annuler",
		resetSuccess: "Caisse du jour clôturée et réinitialisée — bonne journée !",
		resetError: "Impossible de clôturer la caisse du jour"
	},
	en: {
		title: "Today's Cash Register Summary",
		subtitle: (count) => `Updates automatically with every Mall or Quick POS sale (${count} sales)`,
		detailsBtn: "Details / Close Today's Register",
		totalSalesLabel: "Today's Total Sales",
		totalCostLabel: "Cost / Capital Used",
		netProfitLabel: "Daily Net Profit",
		modalTitle: "Today's Cash Register Details & Close",
		modalDesc: "Log of all today's Mall and Quick POS sales, with a counter reset to start a fresh day.",
		summarySales: "Total Sales",
		summaryCost: "Cost / Capital",
		summaryProfit: "Net Profit",
		logTitle: (count) => `Today's Sales Log (${count})`,
		logBreakdown: (posCount, mallCount) => `POS: ${posCount} · Mall: ${mallCount}`,
		emptyLog: "No sales recorded in today's cash register yet.",
		posBadge: "POS",
		mallBadge: "Mall",
		piecesCount: (n) => `${n} pcs`,
		profitPrefix: "Profit:",
		resetBtn: "Close & Reset Today's Register for a New Day",
		resetConfirmText: "Are you sure you want to reset today's counter? (All sales remain saved in monthly reports)",
		confirmResetBtn: "Confirm Reset",
		cancelBtn: "Cancel",
		resetSuccess: "Today's register closed & reset — have a great day!",
		resetError: "Could not close today's register"
	},
	tr: {
		title: "Günlük Kasa Özeti",
		subtitle: (count) => `Her AVM veya Hızlı POS satışıyla otomatik güncellenir (${count} işlem)`,
		detailsBtn: "Detaylar / Günlük Kasayı Kapat",
		totalSalesLabel: "Bugünkü Toplam Satış",
		totalCostLabel: "Kullanılan Sermaye / Maliyet",
		netProfitLabel: "Günlük Net Kâr",
		modalTitle: "Günlük Kasa Detayları ve Kapanışı",
		modalDesc: "Bugünkü tüm AVM ve Hızlı POS satışlarının kaydı; yeni bir gün için sayacı sıfırlayabilirsiniz.",
		summarySales: "Toplam Satış",
		summaryCost: "Maliyet / Sermaye",
		summaryProfit: "Net Kâr",
		logTitle: (count) => `Bugünkü Satış Kaydı (${count})`,
		logBreakdown: (posCount, mallCount) => `POS: ${posCount} · AVM: ${mallCount}`,
		emptyLog: "Bugünkü kasada henüz kayıtlı satış yok.",
		posBadge: "POS",
		mallBadge: "AVM",
		piecesCount: (n) => `${n} adet`,
		profitPrefix: "Kâr:",
		resetBtn: "Yeni Gün İçin Kasayı Kapat ve Sıfırla",
		resetConfirmText: "Günlük kasa sayacını sıfırlamak istediğinizden emin misiniz? (Tüm satışlar aylık raporlarda korunur)",
		confirmResetBtn: "Sıfırlamayı Onayla",
		cancelBtn: "Vazgeç",
		resetSuccess: "Günlük kasa kapatıldı ve sıfırlandı — bereketli günler!",
		resetError: "Günlük kasa kapatılamadı"
	},
	zh: {
		title: "今日收银台汇总",
		subtitle: (count) => `商城或快捷 POS 每笔成交自动更新（${count} 笔）`,
		detailsBtn: "详情 / 日结清零",
		totalSalesLabel: "今日总销售额",
		totalCostLabel: "成本 / 占用资金",
		netProfitLabel: "今日净利润",
		modalTitle: "今日收银详情与日结",
		modalDesc: "记录今日商城与快捷 POS 的全部销售明细，可清零计数器以开启新的一天。",
		summarySales: "总销售额",
		summaryCost: "成本 / 本金",
		summaryProfit: "净利润",
		logTitle: (count) => `今日销售明细 (${count})`,
		logBreakdown: (posCount, mallCount) => `POS: ${posCount} · 商城: ${mallCount}`,
		emptyLog: "今日收银台暂无销售记录。",
		posBadge: "POS",
		mallBadge: "商城",
		piecesCount: (n) => `${n} 件`,
		profitPrefix: "利润：",
		resetBtn: "日结并清零今日收银台开启新一天",
		resetConfirmText: "确定要清零今日收银台计数器吗？（所有销售仍保留在月度报表中）",
		confirmResetBtn: "确认清零",
		cancelBtn: "取消",
		resetSuccess: "今日收银台已日结清零 — 祝您营业兴隆！",
		resetError: "无法关闭今日收银台"
	}
};
function fmtTime(iso, locale) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "";
	const timeLocale = locale === "fr" ? "fr-DZ" : locale === "en" ? "en-US" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "ar-DZ";
	return date.toLocaleTimeString(timeLocale, {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function DailyCashRegisterCard({ token, shopId, refreshKey = 0, canReset = true, canViewProfitAndCost = false }) {
	const { locale, dir } = useLanguage();
	const copy = CASH_COPY[locale] ?? CASH_COPY.ar;
	const fmtDzd = (amount) => formatMarketPrice(amount, "DZD", locale);
	const queryClient = useQueryClient();
	const [detailsOpen, setDetailsOpen] = (0, import_react.useState)(false);
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const fetchFn = useServerFn(getDailyCashRegister);
	const resetFn = useServerFn(closeDailyCashRegister);
	const queryKey = [
		"daily-cash-register",
		shopId ?? "default",
		refreshKey
	];
	const query = useQuery({
		queryKey,
		queryFn: () => fetchFn({ data: { token } }),
		refetchInterval: 1e4
	});
	const resetMutation = useMutation({
		mutationFn: () => resetFn({ data: { token } }),
		onSuccess: (updated) => {
			queryClient.setQueryData(queryKey, updated);
			setConfirmReset(false);
			toast.success(copy.resetSuccess);
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : copy.resetError);
		}
	});
	const data = query.data;
	const showProfit = Boolean(canViewProfitAndCost && data?.canViewProfitAndCost !== false);
	const totalSales = data?.totalSalesDzd ?? 0;
	const totalCost = showProfit ? data?.totalCostDzd ?? 0 : 0;
	const netProfit = showProfit ? data?.netProfitDzd ?? 0 : 0;
	const ordersCount = data?.ordersCount ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-testid": "daily-cash-register-card",
		className: "no-print mb-5 overflow-hidden rounded-3xl border-2 border-gold/55 bg-ink p-4 text-champagne shadow-lg sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2.5 border-b border-gold/25 pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-9 shrink-0 place-items-center rounded-xl border border-gold/55 bg-gold/15",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4.5 text-gold" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-extrabold text-champagne sm:text-base",
					children: copy.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] text-champagne/70",
					children: copy.subtitle(ordersCount)
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				size: "sm",
				variant: "outline",
				onClick: () => {
					setConfirmReset(false);
					setDetailsOpen(true);
				},
				className: "h-8 rounded-full border-gold/60 bg-gold/15 px-3 text-[11px] font-bold text-champagne hover:bg-gold hover:text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-3.5" }), copy.detailsBtn]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("mt-3.5 grid grid-cols-1 gap-2.5 sm:gap-3.5", showProfit ? "sm:grid-cols-3" : "sm:grid-cols-1"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-gold/25 bg-white/5 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-[11px] font-medium text-champagne/75",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "size-3.5 text-gold" }),
						" ",
						copy.totalSalesLabel
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-xl font-extrabold text-champagne tabular-nums sm:text-2xl",
					children: query.isLoading ? "..." : fmtDzd(totalSales)
				})]
			}), showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-gold/25 bg-white/5 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-[11px] font-medium text-champagne/75",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-3.5 text-gold" }),
						" ",
						copy.totalCostLabel
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-xl font-extrabold text-champagne/90 tabular-nums sm:text-2xl",
					children: query.isLoading ? "..." : fmtDzd(totalCost)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-emerald-500/45 bg-emerald-950/45 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-[11px] font-bold text-emerald-300",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-3.5 text-emerald-400" }),
						" ",
						copy.netProfitLabel
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("mt-1.5 text-xl font-black tabular-nums sm:text-2xl", netProfit >= 0 ? "text-emerald-400" : "text-rose-400"),
					children: query.isLoading ? "..." : fmtDzd(netProfit)
				})]
			})] })]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: detailsOpen,
		onOpenChange: setDetailsOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir,
			className: "max-h-[90dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl border-gold/45 bg-background p-4 sm:max-w-2xl sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "flex items-center gap-2 text-lg font-bold text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-5 text-gold" }), copy.modalTitle]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs text-muted-foreground",
						children: copy.modalDesc
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("mt-3 grid gap-2", showProfit ? "grid-cols-3" : "grid-cols-1"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-3 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-muted-foreground",
							children: copy.summarySales
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-extrabold tabular-nums sm:text-base",
							children: fmtDzd(totalSales)
						})]
					}), showProfit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-3 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-muted-foreground",
							children: copy.summaryCost
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-extrabold tabular-nums sm:text-base",
							children: fmtDzd(totalCost)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-semibold text-emerald-700 dark:text-emerald-300",
							children: copy.summaryProfit
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-black text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-base",
							children: fmtDzd(netProfit)
						})]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.logTitle(ordersCount) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-normal text-muted-foreground",
							children: copy.logBreakdown(data?.posOrdersCount ?? 0, data?.mallOrdersCount ?? 0)
						})]
					}), !data || data.entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-dashed p-6 text-center text-xs text-muted-foreground",
						children: copy.emptyLog
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-64 space-y-2 overflow-y-auto pe-1",
						children: data.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card px-3 py-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold", entry.source === "pos" ? "bg-gold/25 text-ink" : "bg-ink text-champagne"),
											children: [entry.source === "pos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-2.5" }), entry.source === "pos" ? copy.posBadge : copy.mallBadge]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "font-bold text-ink",
											children: entry.orderNumber
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-muted-foreground",
											children: fmtTime(entry.createdAt, locale)
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 truncate text-[10px] text-muted-foreground",
									children: [
										entry.itemsSummary,
										" (",
										copy.piecesCount(entry.totalPieces),
										")"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-end tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold text-ink",
									children: fmtDzd(entry.salesDzd)
								}), showProfit && entry.profitDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] font-bold text-emerald-600 dark:text-emerald-400",
									children: [
										copy.profitPrefix,
										" ",
										fmtDzd(entry.profitDzd)
									]
								})]
							})]
						}, entry.orderNumber))
					})]
				}),
				canReset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 border-t pt-4",
					children: !confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => setConfirmReset(true),
						className: "w-full rounded-full border-destructive/40 text-xs font-bold text-destructive hover:bg-destructive/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), copy.resetBtn]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5 rounded-2xl border border-destructive/35 bg-destructive/10 p-3 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-destructive",
							children: copy.resetConfirmText
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								disabled: resetMutation.isPending,
								onClick: () => resetMutation.mutate(),
								className: "flex-1 rounded-full bg-destructive text-xs font-bold text-white hover:bg-destructive/90",
								children: resetMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : copy.confirmResetBtn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								onClick: () => setConfirmReset(false),
								className: "rounded-full text-xs",
								children: copy.cancelBtn
							})]
						})]
					})
				})
			]
		})
	})] });
}
//#endregion
//#region src/components/direct-sale-dialog.tsx
function fmtDzd(amount) {
	return `${new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 2 }).format(amount)} DZD`;
}
function DirectSaleDialog({ open, token, onOpenChange, onCompleted }) {
	const { dir, locale, t } = useLanguage();
	const catalogFn = useServerFn(getShopPosCatalog);
	const saleFn = useServerFn(createDirectShopSale);
	const [catalog, setCatalog] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)("");
	const [lines, setLines] = (0, import_react.useState)([]);
	const [customerName, setCustomerName] = (0, import_react.useState)("");
	const [customerPhone, setCustomerPhone] = (0, import_react.useState)("");
	const [wilaya, setWilaya] = (0, import_react.useState)("");
	const [paidInput, setPaidInput] = (0, import_react.useState)("");
	const [paidTouched, setPaidTouched] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open) return;
		let active = true;
		setLoading(true);
		catalogFn({ data: { token } }).then((rows) => {
			if (active) setCatalog(rows);
		}).catch((err) => {
			if (active) toast.error(err instanceof Error ? err.message : t("loadingProductsLabel"));
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [open, token]);
	const totalAmount = (0, import_react.useMemo)(() => Number(lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0).toFixed(2)), [lines]);
	(0, import_react.useEffect)(() => {
		if (!paidTouched) setPaidInput(totalAmount > 0 ? String(totalAmount) : "");
	}, [totalAmount, paidTouched]);
	const paidAmount = Math.max(0, Number(paidInput) || 0);
	const remainingDebt = Number(Math.max(0, totalAmount - paidAmount).toFixed(2));
	const filteredCatalog = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		if (!q) return catalog;
		return catalog.filter(({ product }) => product.name.toLowerCase().includes(q) || product.code.toLowerCase().includes(q));
	}, [catalog, search]);
	const usedPiecesForCode = (code, excludeMode) => lines.filter((l) => l.code === code && (!excludeMode || l.saleMode !== excludeMode)).reduce((s, l) => s + l.quantity * l.piecesPerUnit, 0);
	const addProduct = (row) => {
		const { product, stockQty } = row;
		if (stockQty <= 0) {
			toast.error(`${product.code} — ${t("statusOutOfStock")}`);
			return;
		}
		const defaultMode = product.sale_mode === "wholesale" ? "wholesale" : "retail";
		const piecesPerSeries = Math.max(1, product.pieces_per_series || 1);
		const retailPrice = product.retail_price ?? product.unit_price;
		const wholesalePrice = product.wholesale_price ?? product.unit_price * piecesPerSeries;
		const piecesPerUnit = defaultMode === "wholesale" ? piecesPerSeries : 1;
		const unitPrice = defaultMode === "wholesale" ? wholesalePrice : retailPrice;
		setLines((prev) => {
			const existing = prev.find((l) => l.code === product.code && l.saleMode === defaultMode);
			if (prev.filter((l) => l.code === product.code).reduce((s, l) => s + l.quantity * l.piecesPerUnit, 0) + piecesPerUnit > stockQty) {
				toast.error(`${product.code}: ${t("availableShort")} ${stockQty}`);
				return prev;
			}
			if (existing) return prev.map((l) => l.code === product.code && l.saleMode === defaultMode ? {
				...l,
				quantity: l.quantity + 1
			} : l);
			return [...prev, {
				code: product.code,
				name: product.name,
				saleMode: defaultMode,
				quantity: 1,
				unitPrice,
				piecesPerUnit,
				stockQty,
				allowSwitchMode: product.sale_mode === "both",
				retailPrice,
				wholesalePrice,
				piecesPerSeries
			}];
		});
	};
	const updateLineQty = (code, saleMode, delta) => {
		setLines((prev) => {
			const target = prev.find((l) => l.code === code && l.saleMode === saleMode);
			if (!target) return prev;
			const nextQty = target.quantity + delta;
			if (nextQty <= 0) return prev.filter((l) => !(l.code === code && l.saleMode === saleMode));
			if (prev.filter((l) => l.code === code && l.saleMode !== saleMode).reduce((s, l) => s + l.quantity * l.piecesPerUnit, 0) + nextQty * target.piecesPerUnit > target.stockQty) {
				toast.error(`${code}: ${t("availableShort")} ${target.stockQty}`);
				return prev;
			}
			return prev.map((l) => l.code === code && l.saleMode === saleMode ? {
				...l,
				quantity: nextQty
			} : l);
		});
	};
	const toggleLineMode = (code, currentMode) => {
		const nextMode = currentMode === "retail" ? "wholesale" : "retail";
		setLines((prev) => {
			const target = prev.find((l) => l.code === code && l.saleMode === currentMode);
			if (!target || !target.allowSwitchMode) return prev;
			const nextPiecesPerUnit = nextMode === "wholesale" ? target.piecesPerSeries : 1;
			const nextPrice = nextMode === "wholesale" ? target.wholesalePrice : target.retailPrice;
			const existingNext = prev.find((l) => l.code === code && l.saleMode === nextMode);
			if ((existingNext ? existingNext.quantity + target.quantity : target.quantity) * nextPiecesPerUnit > target.stockQty) {
				toast.error(`${t("availableShort")} ${target.stockQty}`);
				return prev;
			}
			if (existingNext) return prev.filter((l) => !(l.code === code && l.saleMode === currentMode)).map((l) => l.code === code && l.saleMode === nextMode ? {
				...l,
				quantity: l.quantity + target.quantity
			} : l);
			return prev.map((l) => l.code === code && l.saleMode === currentMode ? {
				...l,
				saleMode: nextMode,
				unitPrice: nextPrice,
				piecesPerUnit: nextPiecesPerUnit
			} : l);
		});
	};
	const resetForm = () => {
		setLines([]);
		setCustomerName("");
		setCustomerPhone("");
		setWilaya("");
		setPaidInput("");
		setPaidTouched(false);
		setNote("");
		setSearch("");
	};
	const saleMutation = useMutation({
		mutationFn: saleFn,
		onSuccess: (res) => {
			toast.success(res.remainingDebt > 0 ? `${res.orderNumber} · ${fmtDzd(res.remainingDebt)}` : `${res.orderNumber} ✓`);
			resetForm();
			onOpenChange(false);
			onCompleted({
				orderNumber: res.orderNumber,
				products: res.products
			});
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : t("confirmSalePrintBtn"));
		}
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		if (lines.length === 0) {
			toast.error(t("tapProductToAddNote"));
			return;
		}
		const cleanName = customerName.trim() || t("walkInCustomerPlaceholder");
		const cleanPhone = customerPhone.trim();
		if (remainingDebt > 0 && cleanPhone.replace(/\D/g, "").length < 6) {
			toast.error(t("customerPhoneField"));
			return;
		}
		saleMutation.mutate({ data: {
			token,
			sale: {
				customerName: cleanName,
				customerPhone: cleanPhone,
				wilaya: wilaya.trim() || t("posAddressPlaceholder"),
				paidAmount,
				note: note.trim(),
				items: lines.map((l) => ({
					code: l.code,
					quantity: l.quantity,
					saleMode: l.saleMode
				}))
			}
		} });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:max-w-2xl sm:p-6",
			dir,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 text-lg font-extrabold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-5 text-gold" }),
						" ",
						t("directSaleDialogTitle")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs",
					children: t("directSaleDialogDesc")
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 rounded-2xl border border-gold/30 bg-muted/25 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: t("searchModelPlaceholder"),
								className: "h-9 bg-background ps-9 text-xs"
							})]
						}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-2 py-6 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }),
								" ",
								t("loadingProductsLabel")
							]
						}) : filteredCatalog.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-4 text-center text-xs text-muted-foreground",
							children: t("noMatchingProductsLabel")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid max-h-48 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2",
							children: filteredCatalog.map((row) => {
								const used = usedPiecesForCode(row.product.code);
								const remainingStock = Math.max(0, row.stockQty - used);
								const disabled = remainingStock <= 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled,
									onClick: () => addProduct(row),
									className: cn("flex items-center justify-between gap-2 rounded-xl border bg-card p-2 text-start transition-colors", disabled ? "cursor-not-allowed opacity-50" : "border-border hover:border-gold hover:bg-champagne/15"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs font-bold",
											children: row.product.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "font-semibold text-gold",
													children: row.product.code
												}),
												" · ",
												formatMarketPrice(row.product.retail_price ?? row.product.unit_price, "DZD", locale)
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums", remainingStock > 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"),
										children: remainingStock > 0 ? `${t("availableShort")} ${remainingStock}` : t("outShort")
									})]
								}, row.product.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold",
							children: [
								t("selectedProductsLabel"),
								" (",
								lines.reduce((s, l) => s + l.quantity, 0),
								")"
							]
						}), lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl border border-dashed py-4 text-center text-xs text-muted-foreground",
							children: t("tapProductToAddNote")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card p-2.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate font-bold",
											children: line.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "font-semibold text-gold",
													children: line.code
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· ", fmtDzd(line.unitPrice)] }),
												line.allowSwitchMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => toggleLineMode(line.code, line.saleMode),
													className: "rounded-full border border-gold/45 px-1.5 py-0.2 text-[10px] font-bold text-ink hover:bg-champagne/40",
													children: line.saleMode === "wholesale" ? t("switchToWholesale") : t("switchToRetail")
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": t("decreaseQty"),
												onClick: () => updateLineQty(line.code, line.saleMode, -1),
												className: "grid size-7 place-items-center rounded-full border hover:bg-muted",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-6 text-center font-extrabold tabular-nums",
												children: line.quantity
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": t("increaseQty"),
												onClick: () => updateLineQty(line.code, line.saleMode, 1),
												className: "grid size-7 place-items-center rounded-full border hover:bg-muted",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "min-w-20 text-end font-extrabold tabular-nums",
											children: fmtDzd(line.unitPrice * line.quantity)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": t("removeItem"),
											onClick: () => updateLineQty(line.code, line.saleMode, -line.quantity),
											className: "text-destructive hover:opacity-75",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
										})]
									})
								]
							}, `${line.code}-${line.saleMode}`))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-2.5 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pos-customer-name",
									className: "text-[11px]",
									children: t("customerNameField")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pos-customer-name",
									value: customerName,
									onChange: (e) => setCustomerName(e.target.value),
									placeholder: t("walkInCustomerPlaceholder"),
									className: "h-9 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									htmlFor: "pos-customer-phone",
									className: "text-[11px]",
									children: [
										t("customerPhoneField"),
										" ",
										remainingDebt > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-destructive",
											children: "*"
										}) : t("optionalTag")
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pos-customer-phone",
									dir: "ltr",
									required: remainingDebt > 0,
									value: customerPhone,
									onChange: (e) => setCustomerPhone(e.target.value),
									placeholder: "0555 00 00 00",
									className: "h-9 text-start text-xs tabular-nums"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pos-wilaya",
									className: "text-[11px]",
									children: t("wilayaAddressOptionalField")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pos-wilaya",
									value: wilaya,
									onChange: (e) => setWilaya(e.target.value),
									placeholder: t("posAddressPlaceholder"),
									className: "h-9 text-xs"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-2xl border border-gold/45 bg-ink p-4 text-champagne",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-champagne/80",
									children: t("grandTotalPosLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: "text-lg font-extrabold text-gold tabular-nums",
									children: fmtDzd(totalAmount)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "pos-paid-amount",
										className: "text-[11px] text-champagne/85",
										children: t("paidAmountPosLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "pos-paid-amount",
										type: "number",
										min: 0,
										step: "any",
										dir: "ltr",
										value: paidInput,
										onChange: (e) => {
											setPaidTouched(true);
											setPaidInput(e.target.value);
										},
										placeholder: "0",
										className: "h-9 border-gold/40 bg-white/10 text-start text-xs text-white placeholder:text-white/50 tabular-nums"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										onClick: () => {
											setPaidTouched(true);
											setPaidInput(String(totalAmount));
										},
										className: "h-9 rounded-full border-gold/50 bg-transparent px-3 text-[10px] font-bold text-gold hover:bg-gold hover:text-ink",
										children: t("paidFullBtn")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										onClick: () => {
											setPaidTouched(true);
											setPaidInput("0");
										},
										className: "h-9 rounded-full border-destructive/60 bg-transparent px-3 text-[10px] font-bold text-champagne hover:bg-destructive/20",
										children: t("fullCreditBtn")
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-t border-gold/25 pt-2.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("remainingDebtLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: cn("text-base font-extrabold tabular-nums", remainingDebt > 0 ? "text-amber-300" : "text-emerald-300"),
									children: fmtDzd(remainingDebt)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: note,
								onChange: (e) => setNote(e.target.value),
								placeholder: t("noteOptionalPlaceholder"),
								className: "h-8 border-gold/25 bg-white/5 text-[11px] text-white placeholder:text-white/45"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						disabled: saleMutation.isPending || lines.length === 0,
						className: "h-11 w-full rounded-full bg-gold text-xs font-extrabold text-ink hover:bg-champagne sm:text-sm",
						children: saleMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }),
							" ",
							t("recordingSaleLabel")
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }),
							" ",
							t("confirmSalePrintBtn")
						] })
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/components/merchant-verification-card.tsx
var VERIFY_COPY = {
	ar: {
		missingError: "يرجى إدخال رقم السجل التجاري أو الرقم الجبائي على الأقل.",
		verifiedSuccess: "تم توثيق الحساب وتفعيل شارة «تاجر موثق ✓» بجانب اسم محلك.",
		title: "توثيق حساب التاجر (اختياري)",
		subtitle: "أضف رقم السجل التجاري والرقم الجبائي لإظهار شارة «تاجر موثق ✓» الذهبية بجانب اسم محلك وصفحات منتجاتك.",
		closeBtn: "إخفاء النموذج",
		updateBtn: "تحديث بيانات التوثيق",
		verifyNowBtn: "توثيق الحساب الآن",
		rcLabel: "رقم السجل التجاري (RC)",
		rcPlaceholder: "مثال: 16/00-1234567 B 24",
		nifLabel: "الرقم الجبائي (NIF)",
		nifPlaceholder: "مثال: 002416012345678",
		proofLabel: "نوع النشاط / ملاحظة (اختياري)",
		proofPlaceholder: "مثال: تاجر جملة وتجزئة أزياء",
		hint: "التوثيق اختياري ويعزز ثقة الزبائن في متجرك ويزيد معدل تأكيد الطلبات.",
		saveBtn: "حفظ وتفعيل شارة تاجر موثق ✓"
	},
	fr: {
		missingError: "Saisissez le Registre de Commerce ou le NIF.",
		verifiedSuccess: "Compte vérifié — badge affiché sur votre boutique ✓",
		title: "Vérification du compte (optionnel)",
		subtitle: "Ajoutez votre Registre de Commerce / NIF pour afficher le badge Marchand vérifié ✓.",
		closeBtn: "Fermer",
		updateBtn: "Mettre à jour",
		verifyNowBtn: "Vérifier mon compte",
		rcLabel: "Registre de Commerce (RC)",
		rcPlaceholder: "Ex : 16/00-1234567 B 24",
		nifLabel: "Numéro Fiscal (NIF)",
		nifPlaceholder: "Ex : 002416012345678",
		proofLabel: "Activité / Note (optionnel)",
		proofPlaceholder: "Grossiste & détaillant mode",
		hint: "La vérification est optionnelle et renforce la confiance des acheteurs.",
		saveBtn: "Enregistrer et activer le badge ✓"
	},
	en: {
		missingError: "Please enter Commercial Register or Tax ID (NIF).",
		verifiedSuccess: "Account verified — badge is now live on your shop ✓",
		title: "Merchant Verification (optional)",
		subtitle: "Add your Commercial Register / Tax ID (NIF) to display the Verified Merchant ✓ badge.",
		closeBtn: "Close",
		updateBtn: "Update Details",
		verifyNowBtn: "Verify Now",
		rcLabel: "Commercial Register (RC)",
		rcPlaceholder: "e.g. 16/00-1234567 B 24",
		nifLabel: "Tax ID Number (NIF)",
		nifPlaceholder: "e.g. 002416012345678",
		proofLabel: "Activity / Note (optional)",
		proofPlaceholder: "Wholesale & retail fashion",
		hint: "Verification is optional and boosts buyer confidence in your store.",
		saveBtn: "Save & Activate Verified Badge ✓"
	},
	tr: {
		missingError: "Lütfen Ticaret Sicil No veya Vergi No (NIF) bilgisini girin.",
		verifiedSuccess: "Hesap doğrulandı — rozet mağazanızda aktif ✓",
		title: "Satıcı Hesap Doğrulaması (isteğe bağlı)",
		subtitle: "Mağaza adınızın yanında altın Doğrulanmış Satıcı ✓ rozetini göstermek için Ticaret Sicil / Vergi No ekleyin.",
		closeBtn: "Formu gizle",
		updateBtn: "Bilgileri güncelle",
		verifyNowBtn: "Hesabı şimdi doğrula",
		rcLabel: "Ticaret Sicil No (RC)",
		rcPlaceholder: "Örn: 16/00-1234567 B 24",
		nifLabel: "Vergi Kimlik No (NIF)",
		nifPlaceholder: "Örn: 002416012345678",
		proofLabel: "Faaliyet / Not (isteğe bağlı)",
		proofPlaceholder: "Örn: Toptan ve perakende moda",
		hint: "Doğrulama isteğe bağlıdır, müşteri güvenini ve sipariş onay oranını artırır.",
		saveBtn: "Kaydet ve Doğrulanmış Rozeti Aç ✓"
	},
	zh: {
		missingError: "请至少填写商业注册号或税号（NIF）。",
		verifiedSuccess: "账户已认证 — 金色认证徽章已在店铺页面显示 ✓",
		title: "商家账户认证（可选）",
		subtitle: "填写商业注册号 / 税号（NIF），即可在店铺名称与商品页展示金色「认证商家 ✓」徽章。",
		closeBtn: "收起表单",
		updateBtn: "更新认证信息",
		verifyNowBtn: "立即认证账户",
		rcLabel: "商业注册号 (RC)",
		rcPlaceholder: "例如：16/00-1234567 B 24",
		nifLabel: "税号 (NIF)",
		nifPlaceholder: "例如：002416012345678",
		proofLabel: "主营业务 / 备注（可选）",
		proofPlaceholder: "例如：服饰批发与零售",
		hint: "认证为可选项，有助于提升买家信任度并提高订单确认率。",
		saveBtn: "保存并启用认证徽章 ✓"
	}
};
function MerchantVerificationCard({ shopId, defaultVerified = false, onVerifiedChange }) {
	const { locale } = useLanguage();
	const copy = VERIFY_COPY[locale];
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [commercialRegister, setCommercialRegister] = (0, import_react.useState)("");
	const [nif, setNif] = (0, import_react.useState)("");
	const [activityProof, setActivityProof] = (0, import_react.useState)("");
	const [isVerified, setIsVerified] = (0, import_react.useState)(defaultVerified);
	(0, import_react.useEffect)(() => {
		const sync = () => {
			const existing = getMerchantVerification(shopId);
			if (existing) {
				setCommercialRegister(existing.commercialRegister);
				setNif(existing.nif);
				setActivityProof(existing.activityProof ?? "");
				setIsVerified(existing.isVerified);
				onVerifiedChange?.(existing.isVerified);
			} else {
				setIsVerified(defaultVerified);
				onVerifiedChange?.(defaultVerified);
			}
		};
		sync();
		return subscribeMerchantVerification(sync);
	}, [
		shopId,
		defaultVerified,
		onVerifiedChange
	]);
	const handleSubmit = (event) => {
		event.preventDefault();
		const rc = commercialRegister.trim();
		const taxId = nif.trim();
		if (!rc && !taxId) {
			toast.error(copy.missingError);
			return;
		}
		const saved = saveMerchantVerification({
			shopId,
			commercialRegister: rc,
			nif: taxId,
			activityProof,
			isVerified: true
		});
		setIsVerified(saved.isVerified);
		onVerifiedChange?.(saved.isVerified);
		toast.success(copy.verifiedSuccess);
		setExpanded(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-testid": "merchant-verification-card",
		className: cn("no-print mt-4 overflow-hidden rounded-2xl border transition-colors", isVerified ? "border-gold/55 bg-gradient-to-l from-gold/10 via-card to-card" : "border-border bg-card"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("grid size-10 shrink-0 place-items-center rounded-xl border", isVerified ? "border-gold/60 bg-ink text-gold" : "border-gold/35 bg-champagne/25 text-gold"),
					children: isVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-ink",
							children: copy.title
						}), isVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedMerchantBadge, { compact: true })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[11px] leading-5 text-muted-foreground",
						children: copy.subtitle
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: isVerified ? "outline" : "default",
				size: "sm",
				onClick: () => setExpanded((prev) => !prev),
				className: cn("rounded-full px-4 text-xs font-bold", !isVerified && "border border-gold bg-ink text-champagne hover:bg-ink/90"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: expanded ? copy.closeBtn : isVerified ? copy.updateBtn : copy.verifyNowBtn })]
			})]
		}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "grid gap-3.5 border-t border-gold/25 bg-muted/25 p-4 sm:grid-cols-3 sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "verify-rc",
						className: "text-xs font-bold",
						children: copy.rcLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "verify-rc",
						dir: "ltr",
						value: commercialRegister,
						onChange: (e) => setCommercialRegister(e.target.value),
						placeholder: copy.rcPlaceholder,
						className: "h-10 bg-background text-start text-xs font-mono"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "verify-nif",
						className: "text-xs font-bold",
						children: copy.nifLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "verify-nif",
						dir: "ltr",
						value: nif,
						onChange: (e) => setNif(e.target.value),
						placeholder: copy.nifPlaceholder,
						className: "h-10 bg-background text-start text-xs font-mono"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "verify-proof",
						className: "text-xs font-bold",
						children: copy.proofLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "verify-proof",
						value: activityProof,
						onChange: (e) => setActivityProof(e.target.value),
						placeholder: copy.proofPlaceholder,
						className: "h-10 bg-background text-xs"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 sm:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: copy.hint
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							size: "sm",
							className: "h-9 rounded-full border border-gold bg-ink px-5 text-xs font-bold text-champagne hover:bg-ink/90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5 text-gold" }), copy.saveBtn]
						})
					})]
				})
			]
		})]
	});
}
//#endregion
//#region src/components/post-generator-dialog.tsx
var POST_COPY = {
	ar: {
		title: "صانع المنشورات الإعلانية الجاهزة",
		desc: "بطاقة إعلانية جاهزة للنشر على إنستغرام وفيسبوك وستوري واتساب بشعار محلك وهوية «هاجر مول العالمي».",
		formatSquare: "إنستغرام / فيسبوك (1:1)",
		formatStory: "ستوري واتساب / إنستغرام (9:16)",
		platforms: {
			instagram: "إنستغرام",
			facebook: "فيسبوك",
			tiktok: "تيك توك / ريلز",
			whatsapp: "واتساب"
		},
		tones: {
			arabic: "فصحى راقية",
			darija: "دارجة جزائرية",
			french: "فرنسي",
			turkish: "تركي",
			chinese: "صيني"
		},
		canvasBrandHeadline: "✦  هاجر مول العالمي  ✦",
		canvasBrandSub: "وجهتك للتسوق الراقي والماركات المختارة",
		canvasNoPhoto: "صورة الموديل",
		canvasWholesaleHint: (n) => `سعر الجملة • السيري يحتوي ${n} قطع`,
		canvasBothHint: "متوفر بالتجزئة والجملة • اطلب الآن",
		canvasRetailHint: "جودة عالية • اطلب الآن والتوصيل متوفر",
		canvasFooter: (shop) => `متوفر لدى ${shop} • هاجر مول العالمي`,
		themeObsidian: "أسود وذهبي ملكي",
		themeCream: "كريمي رخامي فاخر",
		logoEnabled: "شعار المحل مفعّل داخل المنشور",
		logoInitialHint: "يظهر الحرف الأول حالياً — يمكنك رفع شعارك",
		changeLogoBtn: "تغيير الشعار",
		uploadLogoBtn: "رفع شعار المحل",
		removeLogoAria: "حذف شعار المحل",
		logoUpdatedToast: "تم تحديث شعار المحل وإظهاره على المنشور",
		logoUpdateError: "تعذر تحديث شعار المحل",
		logoRemovedToast: "تمت العودة إلى الحرف الأول داخل دائرة ذهبية",
		aiStudioTitle: "استوديو الحملات الذكي بـ Gemini",
		badgeActiveBtn: "✓ شارة العرض مفعّلة",
		badgeShowBtn: "إظهار الشارة على التصميم",
		offerHintPlaceholder: "زاوية العرض (اختياري): توصيل مجاني، كمية محدودة...",
		generateCampaignBtn: "توليد الحملة",
		hookPrefix: "جملة الجذب: ",
		copyShortBtn: "نسخ",
		hookCopiedToast: "تم نسخ جملة الجذب",
		campaignIdeasTitle: "أفكار حملة لـ 3 أيام:",
		tagCopiedToast: (tag) => `تم نسخ ${tag}`,
		captionTitle: "نص إعلاني جاهز للنسخ",
		resetCaptionBtn: "الافتراضي",
		copiedBtn: "تم النسخ",
		copyTextBtn: "نسخ النص",
		captionCopiedToast: "تم نسخ النص الإعلاني بنجاح",
		captionManualHint: "يرجى نسخ النص يدوياً من المربع",
		copyManualHint: "يرجى النسخ يدوياً",
		aiLoginRequired: "يرجى تسجيل الدخول إلى لوحة التاجر لاستخدام منشئ الحملات الذكي.",
		aiGeneratedToast: "تم تجهيز الحملة الإعلانية الذكية بنجاح",
		aiErrorToast: "تعذر توليد الحملة الإعلانية حالياً",
		imageLoadError: "تعذر تحميل صورة المنتج الخارجية داخل التصميم. يمكنك تحميل التصميم أو تحديث الصورة من الاستوديو.",
		exportErrorToast: "تعذر تصدير الصورة بسبب حماية الرابط الخارجي.",
		downloadedToast: "تم تحميل المنشور الإعلاني",
		shareCopiedFallback: "تم نسخ النص الإعلاني — اختر المنصة للمشاركة",
		downloadPosterBtn: "📥 تحميل الصورة",
		sharePosterBtn: "📤 مشاركة مباشرة على مواقع التواصل",
		shareFallbackHint: "اختر المنصة للمشاركة المباشرة (تم نسخ النص تلقائياً):",
		whatsappBtn: "واتساب",
		facebookBtn: "فيسبوك"
	},
	fr: {
		title: "Créateur d'affiches publicitaires prêtes à publier",
		desc: "Visuel prêt pour Instagram, Facebook et Story WhatsApp avec le logo de votre boutique et l'identité Hadjer Global Mall.",
		formatSquare: "Instagram / Facebook (1:1)",
		formatStory: "Story WhatsApp / Instagram (9:16)",
		platforms: {
			instagram: "Instagram",
			facebook: "Facebook",
			tiktok: "TikTok / Reels",
			whatsapp: "WhatsApp"
		},
		tones: {
			arabic: "Arabe littéraire",
			darija: "Darija algérienne",
			french: "Français",
			turkish: "Turc",
			chinese: "Chinois"
		},
		canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
		canvasBrandSub: "Votre destination shopping & marques sélectionnées",
		canvasNoPhoto: "Photo du modèle",
		canvasWholesaleHint: (n) => `Prix gros • Série de ${n} pièces`,
		canvasBothHint: "Disponible détail & gros • Commandez maintenant",
		canvasRetailHint: "Haute qualité • Livraison disponible",
		canvasFooter: (shop) => `Chez ${shop} • Hadjer Global Mall`,
		themeObsidian: "Noir & Or royal",
		themeCream: "Crème marbré luxe",
		logoEnabled: "Logo de la boutique activé sur l'affiche",
		logoInitialHint: "Initiale affichée — vous pouvez importer votre logo",
		changeLogoBtn: "Changer le logo",
		uploadLogoBtn: "Importer le logo",
		removeLogoAria: "Supprimer le logo de la boutique",
		logoUpdatedToast: "Logo de la boutique mis à jour sur l'affiche",
		logoUpdateError: "Impossible de mettre à jour le logo",
		logoRemovedToast: "Retour à l'initiale dans le cercle doré",
		aiStudioTitle: "Studio de campagnes IA Gemini",
		badgeActiveBtn: "✓ Badge promo activé",
		badgeShowBtn: "Afficher le badge sur le visuel",
		offerHintPlaceholder: "Angle promo (optionnel) : livraison gratuite, stock limité...",
		generateCampaignBtn: "Générer la campagne",
		hookPrefix: "Accroche : ",
		copyShortBtn: "Copier",
		hookCopiedToast: "Accroche copiée",
		campaignIdeasTitle: "Idées de campagne sur 3 jours :",
		tagCopiedToast: (tag) => `${tag} copié`,
		captionTitle: "Texte publicitaire prêt à copier",
		resetCaptionBtn: "Par défaut",
		copiedBtn: "Copié",
		copyTextBtn: "Copier le texte",
		captionCopiedToast: "Texte publicitaire copié",
		captionManualHint: "Veuillez copier le texte manuellement",
		copyManualHint: "Veuillez copier manuellement",
		aiLoginRequired: "Connectez-vous au tableau marchand pour utiliser le studio IA.",
		aiGeneratedToast: "Campagne publicitaire IA générée avec succès",
		aiErrorToast: "Impossible de générer la campagne pour le moment",
		imageLoadError: "Impossible de charger la photo externe dans l'affiche. Téléchargez le visuel ou mettez à jour la photo depuis le Studio.",
		exportErrorToast: "Impossible d'exporter l'image en raison de la protection CORS.",
		downloadedToast: "Affiche publicitaire téléchargée",
		shareCopiedFallback: "Texte copié — choisissez une plateforme pour partager",
		downloadPosterBtn: "📥 Télécharger l'affiche",
		sharePosterBtn: "📤 Partager sur les réseaux sociaux",
		shareFallbackHint: "Choisissez une plateforme pour partager (texte copié automatiquement) :",
		whatsappBtn: "WhatsApp",
		facebookBtn: "Facebook"
	},
	en: {
		title: "Ready-to-Post Ad Poster Maker",
		desc: "Ready-to-share promo card for Instagram, Facebook, and WhatsApp Story featuring your shop logo and Hadjer Global Mall branding.",
		formatSquare: "Instagram / Facebook (1:1)",
		formatStory: "WhatsApp / Instagram Story (9:16)",
		platforms: {
			instagram: "Instagram",
			facebook: "Facebook",
			tiktok: "TikTok / Reels",
			whatsapp: "WhatsApp"
		},
		tones: {
			arabic: "Formal Arabic",
			darija: "Algerian Darija",
			french: "French",
			turkish: "Turkish",
			chinese: "Chinese"
		},
		canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
		canvasBrandSub: "Your destination for luxury shopping & curated brands",
		canvasNoPhoto: "Model Photo",
		canvasWholesaleHint: (n) => `Wholesale price • Series of ${n} pcs`,
		canvasBothHint: "Available retail & wholesale • Order now",
		canvasRetailHint: "Premium quality • Nationwide delivery",
		canvasFooter: (shop) => `Available at ${shop} • Hadjer Global Mall`,
		themeObsidian: "Royal Black & Gold",
		themeCream: "Luxury Cream Marble",
		logoEnabled: "Shop logo active on the poster",
		logoInitialHint: "Initial shown — upload your shop logo",
		changeLogoBtn: "Change Logo",
		uploadLogoBtn: "Upload Shop Logo",
		removeLogoAria: "Remove shop logo",
		logoUpdatedToast: "Shop logo updated and added to poster",
		logoUpdateError: "Could not update shop logo",
		logoRemovedToast: "Reverted to gold initial badge",
		aiStudioTitle: "Gemini AI Campaign Studio",
		badgeActiveBtn: "✓ Promo badge active",
		badgeShowBtn: "Show badge on poster",
		offerHintPlaceholder: "Offer angle (optional): free shipping, limited stock...",
		generateCampaignBtn: "Generate Campaign",
		hookPrefix: "Hook: ",
		copyShortBtn: "Copy",
		hookCopiedToast: "Opening hook copied",
		campaignIdeasTitle: "3-day campaign ideas:",
		tagCopiedToast: (tag) => `Copied ${tag}`,
		captionTitle: "Ready-to-Copy Ad Caption",
		resetCaptionBtn: "Default",
		copiedBtn: "Copied",
		copyTextBtn: "Copy Text",
		captionCopiedToast: "Ad caption copied successfully",
		captionManualHint: "Please copy the caption manually from the box",
		copyManualHint: "Please copy manually",
		aiLoginRequired: "Please sign in to the merchant panel to use the AI campaign generator.",
		aiGeneratedToast: "Smart AI campaign generated successfully",
		aiErrorToast: "Could not generate campaign right now",
		imageLoadError: "Could not load external product photo into canvas. You can still download or update the photo in Studio.",
		exportErrorToast: "Could not export image due to external link protection.",
		downloadedToast: "Ad poster downloaded",
		shareCopiedFallback: "Caption copied — pick a platform to share",
		downloadPosterBtn: "📥 Download Image",
		sharePosterBtn: "📤 Share on Social Media",
		shareFallbackHint: "Choose a platform to share directly (caption copied automatically):",
		whatsappBtn: "WhatsApp",
		facebookBtn: "Facebook"
	},
	tr: {
		title: "Hazır Reklam Afişi Oluşturucu",
		desc: "Mağaza logonuz ve Hadjer Global Mall kimliğiyle Instagram, Facebook ve WhatsApp Hikayesi için paylaşıma hazır reklam kartı.",
		formatSquare: "Instagram / Facebook (1:1)",
		formatStory: "WhatsApp / Instagram Hikaye (9:16)",
		platforms: {
			instagram: "Instagram",
			facebook: "Facebook",
			tiktok: "TikTok / Reels",
			whatsapp: "WhatsApp"
		},
		tones: {
			arabic: "Seçkin Arapça",
			darija: "Cezayir Darijası",
			french: "Fransızca",
			turkish: "Türkçe",
			chinese: "Çince"
		},
		canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
		canvasBrandSub: "Seçkin alışveriş ve özel markalar için adresiniz",
		canvasNoPhoto: "Model Fotoğrafı",
		canvasWholesaleHint: (n) => `Toptan fiyat • Seri ${n} adet içerir`,
		canvasBothHint: "Perakende ve toptan mevcut • Şimdi sipariş ver",
		canvasRetailHint: "Yüksek kalite • Teslimat mevcuttur",
		canvasFooter: (shop) => `${shop} mağazasında • Hadjer Global Mall`,
		themeObsidian: "Kraliyet Siyahı ve Altın",
		themeCream: "Lüks Krem Mermer",
		logoEnabled: "Mağaza logosu afişte etkin",
		logoInitialHint: "Şu anda baş harf görünüyor — logonuzu yükleyebilirsiniz",
		changeLogoBtn: "Logoyu Değiştir",
		uploadLogoBtn: "Mağaza Logosu Yükle",
		removeLogoAria: "Mağaza logosunu kaldır",
		logoUpdatedToast: "Mağaza logosu güncellendi ve afişe eklendi",
		logoUpdateError: "Mağaza logosu güncellenemedi",
		logoRemovedToast: "Altın daire içindeki baş harfe dönüldü",
		aiStudioTitle: "Gemini Akıllı Kampanya Stüdyosu",
		badgeActiveBtn: "✓ Kampanya rozeti etkin",
		badgeShowBtn: "Rozeti tasarımda göster",
		offerHintPlaceholder: "Kampanya açısı (isteğe bağlı): ücretsiz kargo, sınırlı stok...",
		generateCampaignBtn: "Kampanya Oluştur",
		hookPrefix: "Dikkat Çeken Cümle: ",
		copyShortBtn: "Kopyala",
		hookCopiedToast: "Giriş cümlesi kopyalandı",
		campaignIdeasTitle: "3 günlük kampanya fikirleri:",
		tagCopiedToast: (tag) => `${tag} kopyalandı`,
		captionTitle: "Kopyalamaya Hazır Reklam Metni",
		resetCaptionBtn: "Varsayılan",
		copiedBtn: "Kopyalandı",
		copyTextBtn: "Metni Kopyala",
		captionCopiedToast: "Reklam metni kopyalandı",
		captionManualHint: "Lütfen metni kutudan elle kopyalayın",
		copyManualHint: "Lütfen elle kopyalayın",
		aiLoginRequired: "Akıllı kampanya oluşturucuyu kullanmak için satıcı paneline giriş yapın.",
		aiGeneratedToast: "Akıllı reklam kampanyası başarıyla hazırlandı",
		aiErrorToast: "Şu anda reklam kampanyası oluşturulamadı",
		imageLoadError: "Harici ürün fotoğrafı tasarıma yüklenemedi. Tasarımı indirebilir veya Stüdyo'dan fotoğrafı güncelleyebilirsiniz.",
		exportErrorToast: "Harici bağlantı koruması nedeniyle görsel dışa aktarılamadı.",
		downloadedToast: "Reklam afişi indirildi",
		shareCopiedFallback: "Metin kopyalandı — paylaşmak için platform seçin",
		downloadPosterBtn: "📥 Görseli İndir",
		sharePosterBtn: "📤 Sosyal Medyada Doğrudan Paylaş",
		shareFallbackHint: "Doğrudan paylaşım için platform seçin (metin otomatik kopyalandı):",
		whatsappBtn: "WhatsApp",
		facebookBtn: "Facebook"
	},
	zh: {
		title: "一键生成商品宣传海报",
		desc: "带有您店铺 Logo 与 Hadjer Global Mall 品牌标识的成片海报，适用于 Instagram、Facebook 与 WhatsApp 快拍。",
		formatSquare: "Instagram / Facebook (1:1)",
		formatStory: "WhatsApp / Instagram 快拍 (9:16)",
		platforms: {
			instagram: "Instagram",
			facebook: "Facebook",
			tiktok: "TikTok / 短视频",
			whatsapp: "WhatsApp"
		},
		tones: {
			arabic: "典雅标准阿语",
			darija: "阿尔及利亚方言",
			french: "法语",
			turkish: "土耳其语",
			chinese: "简体中文"
		},
		canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
		canvasBrandSub: "精致购物与精选品牌的全球商城",
		canvasNoPhoto: "商品主图",
		canvasWholesaleHint: (n) => `批发价 • 整手含 ${n} 件`,
		canvasBothHint: "支持零售与批发 • 立即订购",
		canvasRetailHint: "品质优选 • 支持配送上门",
		canvasFooter: (shop) => `${shop} 专柜有售 • Hadjer Global Mall`,
		themeObsidian: "皇家黑金尊享",
		themeCream: "奢华奶油大理石",
		logoEnabled: "店铺 Logo 已显示在海报上",
		logoInitialHint: "当前显示首字母 — 您可以上传店铺 Logo",
		changeLogoBtn: "更换 Logo",
		uploadLogoBtn: "上传店铺 Logo",
		removeLogoAria: "删除店铺 Logo",
		logoUpdatedToast: "店铺 Logo 已更新并展示在海报上",
		logoUpdateError: "无法更新店铺 Logo",
		logoRemovedToast: "已恢复金色首字母徽章",
		aiStudioTitle: "Gemini 智能营销工作室",
		badgeActiveBtn: "✓ 促销角标已开启",
		badgeShowBtn: "在海报上显示角标",
		offerHintPlaceholder: "活动卖点（可选）：包邮、限量发售...",
		generateCampaignBtn: "生成营销方案",
		hookPrefix: "吸睛开头：",
		copyShortBtn: "复制",
		hookCopiedToast: "已复制吸睛开头",
		campaignIdeasTitle: "3 天推广创意：",
		tagCopiedToast: (tag) => `已复制 ${tag}`,
		captionTitle: "可直接复制的推广文案",
		resetCaptionBtn: "恢复默认",
		copiedBtn: "已复制",
		copyTextBtn: "复制文案",
		captionCopiedToast: "推广文案复制成功",
		captionManualHint: "请从文本框手动复制文案",
		copyManualHint: "请手动复制",
		aiLoginRequired: "请先登录商家面板以使用智能营销生成器。",
		aiGeneratedToast: "智能营销活动方案已准备就绪",
		aiErrorToast: "暂时无法生成营销方案",
		imageLoadError: "无法在画布中加载此外部商品图片，您可下载海报或前往影棚更新照片。",
		exportErrorToast: "受外部链接保护限制，无法导出图片。",
		downloadedToast: "宣传海报已下载",
		shareCopiedFallback: "文案已复制 — 请选择平台分享",
		downloadPosterBtn: "📥 下载海报图片",
		sharePosterBtn: "📤 直接分享到社交平台",
		shareFallbackHint: "选择直接分享的平台（文案已自动复制）：",
		whatsappBtn: "WhatsApp",
		facebookBtn: "Facebook"
	}
};
var FORMAT_DIMENSIONS = {
	square: {
		width: 1080,
		height: 1080
	},
	story: {
		width: 1080,
		height: 1920
	}
};
var PLATFORM_IDS = [
	"instagram",
	"facebook",
	"tiktok",
	"whatsapp"
];
var TONE_IDS = [
	"arabic",
	"darija",
	"french",
	"turkish",
	"chinese"
];
function drawRoundedRect(ctx, x, y, width, height, radius) {
	const r = Math.min(radius, width / 2, height / 2);
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + width - r, y);
	ctx.quadraticCurveTo(x + width, y, x + width, y + r);
	ctx.lineTo(x + width, y + height - r);
	ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
	ctx.lineTo(x + r, y + height);
	ctx.quadraticCurveTo(x, y + height, x, y + height - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}
function truncateToWidth(ctx, text, maxWidth) {
	const clean = text.trim();
	if (!clean) return "";
	if (ctx.measureText(clean).width <= maxWidth) return clean;
	let result = clean;
	while (result.length > 3 && ctx.measureText(`${result}…`).width > maxWidth) result = result.slice(0, -1);
	return `${result}…`;
}
function wrapTextLines(ctx, text, maxWidth, maxLines) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return [];
	const lines = [];
	let current = "";
	for (const word of words) {
		const candidate = current ? `${current} ${word}` : word;
		if (ctx.measureText(candidate).width <= maxWidth || !current) current = candidate;
		else {
			lines.push(current);
			if (lines.length === maxLines - 1) {
				current = word;
				break;
			}
			current = word;
		}
	}
	const consumed = lines.join(" ").split(/\s+/).filter(Boolean).length;
	const remaining = words.slice(consumed).join(" ");
	if (remaining) lines.push(truncateToWidth(ctx, remaining, maxWidth));
	else if (current) lines.push(current);
	return lines.slice(0, maxLines);
}
function buildAdCaption(product, shopName, productUrl, locale = "ar") {
	const priceText = formatMarketPrice(product.unit_price, "DZD", locale);
	const localizedName = localizeProductName(product, locale);
	if (locale === "fr") {
		const modeHint = product.sale_mode === "wholesale" && product.pieces_per_series > 1 ? `Série complète (${product.pieces_per_series} pièces)` : product.sale_mode === "both" ? "Disponible en détail et en gros" : "Disponible maintenant";
		return [
			`✨ Nouveauté ${shopName} chez Hadjer Global Mall ✨`,
			localizedName,
			`🔖 Réf. modèle : ${product.code}`,
			`💎 Prix : ${priceText} (${modeHint})`,
			"🚚 Livraison disponible dans toutes les wilayas",
			`🛒 Commander : ${productUrl}`,
			"#HadjerGlobalMall #Mode #Shopping"
		].join("\n");
	}
	if (locale === "en") {
		const modeHint = product.sale_mode === "wholesale" && product.pieces_per_series > 1 ? `Full series (${product.pieces_per_series} pcs)` : product.sale_mode === "both" ? "Available retail & wholesale" : "Available now";
		return [
			`✨ New from ${shopName} at Hadjer Global Mall ✨`,
			localizedName,
			`🔖 Model Code: ${product.code}`,
			`💎 Price: ${priceText} (${modeHint})`,
			"🚚 Delivery available across all wilayas",
			`🛒 Order directly: ${productUrl}`,
			"#HadjerGlobalMall #Fashion #Shopping"
		].join("\n");
	}
	if (locale === "tr") {
		const modeHint = product.sale_mode === "wholesale" && product.pieces_per_series > 1 ? `Tam seri (${product.pieces_per_series} adet)` : product.sale_mode === "both" ? "Perakende ve toptan mevcut" : "Şimdi stokta";
		return [
			`✨ Hadjer Global Mall — ${shopName} Yeni Koleksiyon ✨`,
			localizedName,
			`🔖 Model Kodu: ${product.code}`,
			`💎 Fiyat: ${priceText} (${modeHint})`,
			"🚚 Tüm illere teslimat mevcuttur",
			`🛒 Hemen sipariş verin: ${productUrl}`,
			"#HadjerGlobalMall #Moda #Alisveris"
		].join("\n");
	}
	if (locale === "zh") {
		const modeHint = product.sale_mode === "wholesale" && product.pieces_per_series > 1 ? `整手批发（${product.pieces_per_series} 件）` : product.sale_mode === "both" ? "支持零售与批发" : "现货发售";
		return [
			`✨ Hadjer Global Mall · ${shopName} 新品上架 ✨`,
			localizedName,
			`🔖 型号代码：${product.code}`,
			`💎 价格：${priceText}（${modeHint}）`,
			"🚚 支持全境配送",
			`🛒 立即下单：${productUrl}`,
			"#HadjerGlobalMall #时尚 #优选好物"
		].join("\n");
	}
	const modeHint = product.sale_mode === "wholesale" && product.pieces_per_series > 1 ? `سيري كامل (${product.pieces_per_series} قطع)` : product.sale_mode === "both" ? "متوفر بالتجزئة والجملة" : "متوفر الآن";
	return [
		`✨ جديد ${shopName} في هاجر مول العالمي ✨`,
		localizedName,
		`🔖 كود الموديل: ${product.code}`,
		`💎 السعر: ${priceText} (${modeHint})`,
		"🚚 التوصيل متوفر لجميع الولايات",
		`🛒 للطلب المباشر: ${productUrl}`,
		"#هاجر_مول_العالمي #موضة #تسوق_الجزائر #عروض"
	].join("\n");
}
function drawShopLogoBadge(ctx, options) {
	const { cx, cy, radius, shopName, logoImg, isDark, fontFamily, maxNameWidth, nameFontSize } = options;
	const gold = "#C6A15B";
	const champagne = "#E4C98B";
	ctx.save();
	ctx.shadowColor = isDark ? "rgba(0, 0, 0, 0.55)" : "rgba(44, 32, 16, 0.22)";
	ctx.shadowBlur = 16;
	ctx.shadowOffsetY = 6;
	ctx.beginPath();
	ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
	const ringGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
	ringGrad.addColorStop(0, "#F3DFAD");
	ringGrad.addColorStop(.5, gold);
	ringGrad.addColorStop(1, "#8F6C2B");
	ctx.fillStyle = ringGrad;
	ctx.fill();
	ctx.restore();
	ctx.save();
	ctx.beginPath();
	ctx.arc(cx, cy, radius, 0, Math.PI * 2);
	ctx.clip();
	if (logoImg) {
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
		const iw = logoImg.naturalWidth || logoImg.width || 1;
		const ih = logoImg.naturalHeight || logoImg.height || 1;
		const scale = Math.max(radius * 2 / iw, radius * 2 / ih);
		const dw = iw * scale;
		const dh = ih * scale;
		ctx.drawImage(logoImg, cx - dw / 2, cy - dh / 2, dw, dh);
	} else {
		const initialBg = ctx.createRadialGradient(cx - radius * .25, cy - radius * .25, radius * .1, cx, cy, radius);
		if (isDark) {
			initialBg.addColorStop(0, "#382C1B");
			initialBg.addColorStop(1, "#14110C");
		} else {
			initialBg.addColorStop(0, "#2A2217");
			initialBg.addColorStop(1, "#120F0B");
		}
		ctx.fillStyle = initialBg;
		ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = champagne;
		ctx.font = `800 ${Math.round(radius * .95)}px ${fontFamily}`;
		ctx.fillText(getShopInitial(shopName), cx, cy + 2);
	}
	ctx.restore();
	ctx.save();
	ctx.beginPath();
	ctx.arc(cx, cy, radius - 1.5, 0, Math.PI * 2);
	ctx.strokeStyle = "rgba(255, 240, 200, 0.55)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.restore();
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.direction = /[\u0600-\u06FF]/.test(shopName) ? "rtl" : "ltr";
	ctx.fillStyle = isDark ? "#F9F4EA" : "#18140F";
	ctx.font = `700 ${nameFontSize}px ${fontFamily}`;
	const fittedName = truncateToWidth(ctx, shopName, maxNameWidth);
	ctx.fillText(fittedName, cx, cy + radius + nameFontSize * 1.18);
	ctx.restore();
}
function drawPosterCanvas(canvas, params) {
	const { product, shopName, format, theme, img, logoImg, promoBadge, locale } = params;
	const copy = POST_COPY[locale] ?? POST_COPY.ar;
	const canvasDir = locale === "ar" ? "rtl" : "ltr";
	const { width, height } = FORMAT_DIMENSIONS[format];
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const isDark = theme === "obsidian";
	const isStory = format === "story";
	const gold = "#C6A15B";
	const champagne = "#E4C98B";
	const fontFamily = "\"Noto Sans\", \"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei\", \"Tajawal\", \"Cairo\", Arial, sans-serif";
	if (isDark) {
		const bg = ctx.createRadialGradient(width * .5, height * .34, width * .08, width * .5, height * .5, height * .72);
		bg.addColorStop(0, "#2B2216");
		bg.addColorStop(.5, "#15120D");
		bg.addColorStop(1, "#0B0907");
		ctx.fillStyle = bg;
	} else {
		const bg = ctx.createLinearGradient(0, 0, width, height);
		bg.addColorStop(0, "#FCF9F3");
		bg.addColorStop(.55, "#F3ECE0");
		bg.addColorStop(1, "#E7DBCA");
		ctx.fillStyle = bg;
	}
	ctx.fillRect(0, 0, width, height);
	const pad = isStory ? 44 : 34;
	ctx.save();
	drawRoundedRect(ctx, pad, pad, width - pad * 2, height - pad * 2, 32);
	ctx.strokeStyle = isDark ? "rgba(217, 180, 106, 0.52)" : "rgba(198, 161, 91, 0.65)";
	ctx.lineWidth = 3;
	ctx.stroke();
	drawRoundedRect(ctx, pad + 10, pad + 10, width - (pad + 10) * 2, height - (pad + 10) * 2, 26);
	ctx.strokeStyle = isDark ? "rgba(217, 180, 106, 0.18)" : "rgba(198, 161, 91, 0.28)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.restore();
	const logoRadius = isStory ? 52 : 38;
	const logoCx = isStory ? width - 166 : width - 148;
	drawShopLogoBadge(ctx, {
		cx: logoCx,
		cy: isStory ? 142 : 104,
		radius: logoRadius,
		shopName,
		logoImg,
		isDark,
		fontFamily,
		maxNameWidth: isStory ? 260 : 210,
		nameFontSize: isStory ? 23 : 18
	});
	const brandCx = (pad + 42 + (logoCx - (isStory ? 145 : 120))) / 2;
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.direction = canvasDir;
	ctx.fillStyle = isDark ? champagne : "#8E6D2F";
	ctx.font = `800 ${isStory ? 34 : 26}px ${fontFamily}`;
	ctx.fillText(copy.canvasBrandHeadline, brandCx, isStory ? 136 : 98);
	ctx.fillStyle = isDark ? "rgba(228, 201, 139, 0.72)" : "#7B6849";
	ctx.font = `500 ${isStory ? 22 : 17}px ${fontFamily}`;
	ctx.fillText(copy.canvasBrandSub, brandCx, isStory ? 182 : 134);
	ctx.restore();
	const dividerY = isStory ? 256 : 192;
	ctx.save();
	const lineGrad = ctx.createLinearGradient(pad + 36, 0, width - pad - 36, 0);
	lineGrad.addColorStop(0, "rgba(198, 161, 91, 0)");
	lineGrad.addColorStop(.5, gold);
	lineGrad.addColorStop(1, "rgba(198, 161, 91, 0)");
	ctx.fillStyle = lineGrad;
	ctx.fillRect(pad + 36, dividerY, width - (pad + 36) * 2, 2.5);
	ctx.restore();
	const frameX = isStory ? 104 : 195;
	const frameY = isStory ? 290 : 214;
	const frameW = width - frameX * 2;
	const frameH = isStory ? 995 : 510;
	ctx.save();
	ctx.shadowColor = isDark ? "rgba(0,0,0,0.65)" : "rgba(44,32,16,0.22)";
	ctx.shadowBlur = 44;
	ctx.shadowOffsetY = 18;
	drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 30);
	ctx.fillStyle = isDark ? "#1f1911" : "#ffffff";
	ctx.fill();
	ctx.restore();
	ctx.save();
	drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 30);
	ctx.clip();
	if (img) {
		const iw = img.naturalWidth || img.width || 1;
		const ih = img.naturalHeight || img.height || 1;
		const scale = Math.max(frameW / iw, frameH / ih);
		const drawW = iw * scale;
		const drawH = ih * scale;
		const drawX = frameX + (frameW - drawW) / 2;
		const drawY = frameY + (frameH - drawH) * .25;
		ctx.drawImage(img, drawX, drawY, drawW, drawH);
	} else {
		ctx.fillStyle = isDark ? "#231d14" : "#ece5d9";
		ctx.fillRect(frameX, frameY, frameW, frameH);
		ctx.fillStyle = isDark ? champagne : "#8E6D2F";
		ctx.font = `700 32px ${fontFamily}`;
		ctx.textAlign = "center";
		ctx.fillText(copy.canvasNoPhoto, width / 2, frameY + frameH / 2);
	}
	ctx.restore();
	ctx.save();
	drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 30);
	ctx.strokeStyle = gold;
	ctx.lineWidth = 4;
	ctx.stroke();
	ctx.restore();
	const badgeW = isStory ? 210 : 172;
	const badgeH = isStory ? 62 : 50;
	const badgeX = frameX + 22;
	const badgeY = frameY + 22;
	ctx.save();
	drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 999);
	ctx.fillStyle = "rgba(20, 17, 13, 0.88)";
	ctx.fill();
	ctx.strokeStyle = gold;
	ctx.lineWidth = 2.5;
	ctx.stroke();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.direction = "ltr";
	ctx.fillStyle = champagne;
	ctx.font = `700 ${isStory ? 28 : 23}px ${fontFamily}`;
	ctx.fillText(product.code, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);
	ctx.restore();
	const cleanPromo = promoBadge?.trim();
	if (cleanPromo) {
		ctx.save();
		ctx.font = `800 ${isStory ? 26 : 21}px ${fontFamily}`;
		ctx.direction = /[\u0600-\u06FF]/.test(cleanPromo) ? "rtl" : "ltr";
		const measured = Math.min(frameW * .56, ctx.measureText(cleanPromo).width + (isStory ? 56 : 44));
		const promoW = Math.max(isStory ? 170 : 140, measured);
		const promoH = isStory ? 60 : 48;
		const promoX = frameX + frameW - promoW - 22;
		const promoY = frameY + 22;
		drawRoundedRect(ctx, promoX, promoY, promoW, promoH, 999);
		const promoGrad = ctx.createLinearGradient(promoX, promoY, promoX + promoW, promoY + promoH);
		promoGrad.addColorStop(0, "#E4C98B");
		promoGrad.addColorStop(.55, "#C6A15B");
		promoGrad.addColorStop(1, "#A8823B");
		ctx.fillStyle = promoGrad;
		ctx.fill();
		ctx.strokeStyle = "#14110D";
		ctx.lineWidth = 2;
		ctx.stroke();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#14110D";
		ctx.fillText(truncateToWidth(ctx, cleanPromo, promoW - 26), promoX + promoW / 2, promoY + promoH / 2 + 1);
		ctx.restore();
	}
	const localizedProductName = localizeProductName(product, locale);
	const nameStartY = frameY + frameH + (isStory ? 88 : 50);
	ctx.save();
	ctx.textAlign = "center";
	ctx.direction = canvasDir;
	ctx.fillStyle = isDark ? "#F9F4EA" : "#18140F";
	ctx.font = `800 ${isStory ? 54 : 36}px ${fontFamily}`;
	const nameLines = wrapTextLines(ctx, localizedProductName, width - 150, 2);
	const nameLineGap = isStory ? 68 : 44;
	nameLines.forEach((line, index) => {
		ctx.fillText(line, width / 2, nameStartY + index * nameLineGap);
	});
	ctx.restore();
	const priceY = nameStartY + (nameLines.length - 1) * nameLineGap + (isStory ? 72 : 30);
	const priceText = formatMarketPrice(product.unit_price, "DZD", locale);
	const pillW = isStory ? 520 : 390;
	const pillH = isStory ? 114 : 78;
	const pillX = (width - pillW) / 2;
	ctx.save();
	const pillGrad = ctx.createLinearGradient(pillX, priceY, pillX + pillW, priceY + pillH);
	if (isDark) {
		pillGrad.addColorStop(0, "#D9B872");
		pillGrad.addColorStop(.5, "#C6A15B");
		pillGrad.addColorStop(1, "#A8823B");
	} else {
		pillGrad.addColorStop(0, "#241E16");
		pillGrad.addColorStop(1, "#120F0B");
	}
	drawRoundedRect(ctx, pillX, priceY, pillW, pillH, 999);
	ctx.fillStyle = pillGrad;
	ctx.fill();
	ctx.strokeStyle = isDark ? "#F4E2B6" : gold;
	ctx.lineWidth = 2.5;
	ctx.stroke();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.direction = canvasDir;
	ctx.fillStyle = isDark ? "#14110D" : champagne;
	ctx.font = `900 ${isStory ? 52 : 38}px ${fontFamily}`;
	ctx.fillText(priceText, width / 2, priceY + pillH / 2 + 2);
	ctx.restore();
	const subY = priceY + pillH + (isStory ? 54 : 34);
	const saleHint = product.sale_mode === "wholesale" && product.pieces_per_series > 1 ? copy.canvasWholesaleHint(product.pieces_per_series) : product.sale_mode === "both" ? copy.canvasBothHint : copy.canvasRetailHint;
	ctx.save();
	ctx.textAlign = "center";
	ctx.direction = canvasDir;
	ctx.fillStyle = isDark ? "rgba(228, 201, 139, 0.85)" : "#6D562C";
	ctx.font = `600 ${isStory ? 28 : 21}px ${fontFamily}`;
	ctx.fillText(saleHint, width / 2, subY);
	ctx.restore();
	const footerY = height - (isStory ? 116 : 66);
	ctx.save();
	const footLineGrad = ctx.createLinearGradient(width * .16, 0, width * .84, 0);
	footLineGrad.addColorStop(0, "rgba(198, 161, 91, 0)");
	footLineGrad.addColorStop(.5, isDark ? "rgba(217, 180, 106, 0.65)" : "rgba(198, 161, 91, 0.7)");
	footLineGrad.addColorStop(1, "rgba(198, 161, 91, 0)");
	ctx.fillStyle = footLineGrad;
	ctx.fillRect(width * .16, footerY - (isStory ? 44 : 26), width * .68, 2);
	ctx.textAlign = "center";
	ctx.direction = canvasDir;
	ctx.fillStyle = isDark ? "rgba(245, 238, 220, 0.88)" : "#5C4B2F";
	ctx.font = `600 ${isStory ? 26 : 19}px ${fontFamily}`;
	ctx.fillText(copy.canvasFooter(shopName), width / 2, footerY + 2);
	ctx.restore();
}
function PostGeneratorDialog({ open, onOpenChange, product, shopName, shopId, token }) {
	const { locale, dir, t } = useLanguage();
	const copy = POST_COPY[locale] ?? POST_COPY.ar;
	const generateCampaignFn = useServerFn(generateMarketingCampaignWithGemini);
	const canvasRef = (0, import_react.useRef)(null);
	const logoInputRef = (0, import_react.useRef)(null);
	const [format, setFormat] = (0, import_react.useState)("square");
	const [theme, setTheme] = (0, import_react.useState)("obsidian");
	const [loadedImage, setLoadedImage] = (0, import_react.useState)(null);
	const [loadingImage, setLoadingImage] = (0, import_react.useState)(false);
	const [shopLogoUrl, setShopLogoUrl] = (0, import_react.useState)(null);
	const [loadedLogoImg, setLoadedLogoImg] = (0, import_react.useState)(null);
	const [updatingLogo, setUpdatingLogo] = (0, import_react.useState)(false);
	const [exportError, setExportError] = (0, import_react.useState)("");
	const [captionCopied, setCaptionCopied] = (0, import_react.useState)(false);
	const [showShareFallback, setShowShareFallback] = (0, import_react.useState)(false);
	const [busyAction, setBusyAction] = (0, import_react.useState)(null);
	const [aiPlatform, setAiPlatform] = (0, import_react.useState)("instagram");
	const [aiTone, setAiTone] = (0, import_react.useState)(() => locale === "fr" ? "french" : locale === "tr" ? "turkish" : locale === "zh" ? "chinese" : "arabic");
	const [aiOfferHint, setAiOfferHint] = (0, import_react.useState)("");
	const [aiLoading, setAiLoading] = (0, import_react.useState)(false);
	const [aiResult, setAiResult] = (0, import_react.useState)(null);
	const [customCaption, setCustomCaption] = (0, import_react.useState)(null);
	const [stampPromoBadge, setStampPromoBadge] = (0, import_react.useState)(true);
	const resolvedShopName = (0, import_react.useMemo)(() => {
		if (shopName && shopName.trim()) return shopName.trim();
		if (product) {
			const fromMall = getProductShop(product.code)?.name;
			if (fromMall) return fromMall;
		}
		return t("mallName");
	}, [
		shopName,
		product,
		t
	]);
	const logoStorageKey = (0, import_react.useMemo)(() => normalizeShopLogoKey(shopId, resolvedShopName), [shopId, resolvedShopName]);
	(0, import_react.useEffect)(() => {
		setShopLogoUrl(readStoredShopLogo(logoStorageKey));
		return subscribeShopLogo(logoStorageKey, setShopLogoUrl);
	}, [logoStorageKey, open]);
	(0, import_react.useEffect)(() => {
		if (!shopLogoUrl) {
			setLoadedLogoImg(null);
			return;
		}
		let cancelled = false;
		const img = new Image();
		img.onload = () => {
			if (!cancelled) setLoadedLogoImg(img);
		};
		img.onerror = () => {
			if (!cancelled) setLoadedLogoImg(null);
		};
		img.src = shopLogoUrl;
		return () => {
			cancelled = true;
		};
	}, [shopLogoUrl]);
	const productUrl = (0, import_react.useMemo)(() => {
		if (!product) return "";
		return `${typeof window !== "undefined" ? window.location.origin : ""}/p/${encodeURIComponent(product.code)}`;
	}, [product]);
	const defaultCaption = (0, import_react.useMemo)(() => {
		if (!product) return "";
		return buildAdCaption(product, resolvedShopName, productUrl, locale);
	}, [
		product,
		resolvedShopName,
		productUrl,
		locale
	]);
	const caption = customCaption ?? defaultCaption;
	(0, import_react.useEffect)(() => {
		if (!open || !product) return;
		setExportError("");
		setCaptionCopied(false);
		setShowShareFallback(false);
		setAiResult(null);
		setCustomCaption(null);
		setAiOfferHint("");
		setStampPromoBadge(true);
		const src = product.images[0] ?? "";
		if (!src) {
			setLoadedImage(null);
			setLoadingImage(false);
			return;
		}
		let cancelled = false;
		setLoadingImage(true);
		const img = new Image();
		if (!(src.startsWith("blob:") || src.startsWith("data:") || src.startsWith("/"))) img.crossOrigin = "anonymous";
		img.onload = () => {
			if (cancelled) return;
			setLoadedImage(img);
			setLoadingImage(false);
		};
		img.onerror = () => {
			if (cancelled) return;
			setLoadedImage(null);
			setLoadingImage(false);
			setExportError(copy.imageLoadError);
		};
		img.src = src;
		return () => {
			cancelled = true;
		};
	}, [
		open,
		product,
		copy.imageLoadError
	]);
	const activePromoBadge = stampPromoBadge && aiResult?.promoBadge ? aiResult.promoBadge : void 0;
	const renderPoster = (0, import_react.useCallback)(() => {
		if (!product || !canvasRef.current) return;
		drawPosterCanvas(canvasRef.current, {
			product,
			shopName: resolvedShopName,
			format,
			theme,
			img: loadedImage,
			logoImg: loadedLogoImg,
			promoBadge: activePromoBadge,
			locale
		});
	}, [
		product,
		resolvedShopName,
		format,
		theme,
		loadedImage,
		loadedLogoImg,
		activePromoBadge,
		locale
	]);
	(0, import_react.useEffect)(() => {
		if (open && product) renderPoster();
	}, [
		open,
		product,
		renderPoster
	]);
	const handleLogoFileSelected = async (file) => {
		if (!file) return;
		setUpdatingLogo(true);
		try {
			const dataUrl = await processLogoFileToDataUrl(file, 256);
			saveStoredShopLogo(logoStorageKey, dataUrl);
			setShopLogoUrl(dataUrl);
			toast.success(copy.logoUpdatedToast);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.logoUpdateError);
		} finally {
			setUpdatingLogo(false);
		}
	};
	const handleRemoveLogo = () => {
		saveStoredShopLogo(logoStorageKey, null);
		setShopLogoUrl(null);
		toast.info(copy.logoRemovedToast);
	};
	const exportPosterBlob = async () => {
		const canvas = canvasRef.current;
		if (!canvas) return null;
		try {
			return await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1));
		} catch {
			return null;
		}
	};
	const handleCopyCaption = async () => {
		if (!caption) return;
		try {
			await navigator.clipboard?.writeText(caption);
			setCaptionCopied(true);
			toast.success(copy.captionCopiedToast);
			window.setTimeout(() => setCaptionCopied(false), 2200);
		} catch {
			toast.info(copy.captionManualHint);
		}
	};
	const handleGenerateAiCampaign = async () => {
		if (!product || aiLoading) return;
		if (!token) {
			toast.error(copy.aiLoginRequired);
			return;
		}
		setAiLoading(true);
		try {
			const result = await generateCampaignFn({ data: {
				token,
				platform: aiPlatform,
				tone: aiTone,
				locale,
				shopName: resolvedShopName,
				productCode: product.code,
				productName: product.name,
				unitPrice: product.unit_price,
				saleMode: product.sale_mode,
				piecesPerSeries: product.pieces_per_series,
				fabric: product.fabric,
				...aiOfferHint.trim() ? { offerHint: aiOfferHint.trim() } : {},
				productUrl
			} });
			setAiResult(result);
			if (result.caption) {
				const hashLine = result.hashtags.length > 0 ? `\n\n${result.hashtags.join(" ")}` : "";
				setCustomCaption(`${result.caption}${hashLine}`);
			}
			setStampPromoBadge(Boolean(result.promoBadge));
			toast.success(copy.aiGeneratedToast);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.aiErrorToast);
		} finally {
			setAiLoading(false);
		}
	};
	const handleCopyText = async (text, successMessage) => {
		try {
			await navigator.clipboard?.writeText(text);
			toast.success(successMessage);
		} catch {
			toast.info(copy.copyManualHint);
		}
	};
	const handleDownload = async () => {
		if (!product) return;
		setBusyAction("download");
		setExportError("");
		try {
			const blob = await exportPosterBlob();
			if (!blob) {
				setExportError(copy.exportErrorToast);
				return;
			}
			const url = URL.createObjectURL(blob);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = `hadjer-mall-${product.code}-${format}.png`;
			document.body.appendChild(anchor);
			anchor.click();
			anchor.remove();
			window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
			toast.success(copy.downloadedToast);
		} finally {
			setBusyAction(null);
		}
	};
	const handleShare = async () => {
		if (!product) return;
		setBusyAction("share");
		setExportError("");
		try {
			const blob = await exportPosterBlob();
			const file = blob && typeof File !== "undefined" ? new File([blob], `hadjer-mall-${product.code}-${format}.png`, { type: "image/png" }) : null;
			if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
				const shareData = {
					title: `${localizeProductName(product, locale)} — ${t("mallName")}`,
					text: caption
				};
				if (file && (!navigator.canShare || navigator.canShare({ files: [file] }))) shareData.files = [file];
				try {
					await navigator.share(shareData);
					return;
				} catch (err) {
					if (err instanceof Error && err.name === "AbortError") return;
				}
			}
			try {
				await navigator.clipboard?.writeText(caption);
				setCaptionCopied(true);
				toast.success(copy.shareCopiedFallback);
			} catch {}
			setShowShareFallback(true);
		} finally {
			setBusyAction(null);
		}
	};
	if (!product) return null;
	const whatsappHref = `https://wa.me/?text=${encodeURIComponent(caption)}`;
	const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}&quote=${encodeURIComponent(caption)}`;
	const shopInitial = getShopInitial(resolvedShopName);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir,
			className: "max-h-[92dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden border-gold/45 bg-background p-4 sm:max-w-3xl sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 text-lg font-bold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "size-5 text-gold" }), copy.title]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs text-muted-foreground",
					children: copy.desc
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 grid gap-5 md:grid-cols-[1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: ["square", "story"].map((key) => {
								const active = format === key;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => setFormat(key),
									className: cn("rounded-full border px-3 py-1.5 text-[11px] font-bold transition", active ? "border-gold bg-ink text-champagne" : "border-border bg-card text-muted-foreground hover:border-gold/55"),
									children: key === "square" ? copy.formatSquare : copy.formatStory
								}, key);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mx-auto flex max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-gold/40 bg-ink/5 p-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: canvasRef,
								className: cn("h-auto w-full rounded-xl shadow-md", format === "story" ? "max-h-[380px] w-auto" : "aspect-square")
							}), loadingImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 grid place-items-center bg-background/55 backdrop-blur-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-7 animate-spin text-gold" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": theme === "obsidian",
								onClick: () => setTheme("obsidian"),
								className: cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition", theme === "obsidian" ? "border-gold bg-ink text-champagne" : "border-border text-muted-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-3 rounded-full border border-gold bg-[#15120d]" }), copy.themeObsidian]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": theme === "cream",
								onClick: () => setTheme("cream"),
								className: cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition", theme === "cream" ? "border-gold bg-champagne/40 text-ink" : "border-border text-muted-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-3 rounded-full border border-gold bg-[#f3ece0]" }), copy.themeCream]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-2xl border border-gold/40 bg-card p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink text-lg font-extrabold text-champagne shadow-sm",
									children: shopLogoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: shopLogoUrl,
										alt: resolvedShopName,
										className: "size-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shopInitial })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-bold text-ink",
										children: resolvedShopName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: shopLogoUrl ? copy.logoEnabled : copy.logoInitialHint
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											disabled: updatingLogo,
											onClick: () => logoInputRef.current?.click(),
											className: "h-8 rounded-full border-gold/55 px-3 text-[11px] font-bold hover:bg-champagne/30",
											children: [updatingLogo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-3.5 text-gold" }), shopLogoUrl ? copy.changeLogoBtn : copy.uploadLogoBtn]
										}),
										shopLogoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "icon",
											variant: "ghost",
											"aria-label": copy.removeLogoAria,
											onClick: handleRemoveLogo,
											className: "size-8 rounded-full text-muted-foreground hover:text-destructive",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: logoInputRef,
											type: "file",
											accept: "image/jpeg,image/png,image/webp,image/svg+xml",
											className: "sr-only",
											onChange: (e) => {
												handleLogoFileSelected(e.target.files?.[0]);
												e.target.value = "";
											}
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5 rounded-2xl border border-gold/45 bg-gradient-to-l from-champagne/25 via-champagne/10 to-card p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-extrabold text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.aiStudioTitle })]
									}), aiResult?.promoBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": stampPromoBadge,
										onClick: () => setStampPromoBadge((prev) => !prev),
										className: cn("rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition", stampPromoBadge ? "border-gold bg-ink text-champagne" : "border-gold/40 bg-background text-muted-foreground"),
										children: stampPromoBadge ? copy.badgeActiveBtn : copy.badgeShowBtn
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: PLATFORM_IDS.map((platformId) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setAiPlatform(platformId),
										className: cn("rounded-full border px-2.5 py-1 text-[10px] font-bold transition", aiPlatform === platformId ? "border-gold bg-ink text-champagne" : "border-gold/35 bg-background text-muted-foreground hover:border-gold"),
										children: copy.platforms[platformId]
									}, platformId))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: TONE_IDS.map((toneId) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setAiTone(toneId),
										className: cn("rounded-full border px-2.5 py-1 text-[10px] font-bold transition", aiTone === toneId ? "border-gold bg-gold text-ink" : "border-gold/35 bg-background text-muted-foreground hover:border-gold"),
										children: copy.tones[toneId]
									}, toneId))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: aiOfferHint,
										onChange: (e) => setAiOfferHint(e.target.value),
										maxLength: 180,
										placeholder: copy.offerHintPlaceholder,
										className: "h-9 min-w-0 flex-1 rounded-full border border-gold/40 bg-background px-3 text-[11px] text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										disabled: aiLoading || !token,
										"data-testid": "post-ai-generate-btn",
										onClick: () => void handleGenerateAiCampaign(),
										className: "h-9 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-3.5 text-[11px] font-extrabold text-champagne hover:bg-ink/90 disabled:opacity-50",
										children: [aiLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.generateCampaignBtn })]
									})]
								}),
								aiResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "post-ai-result-box",
									className: "space-y-2 rounded-xl border border-gold/35 bg-background/90 p-2.5 text-[11px]",
									children: [
										aiResult.hook && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-ink",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-gold",
													children: copy.hookPrefix
												}), aiResult.hook]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleCopyText(aiResult.hook, copy.hookCopiedToast),
												className: "shrink-0 text-[10px] font-bold text-gold hover:underline",
												children: copy.copyShortBtn
											})]
										}),
										aiResult.campaignIdeas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1 border-t border-gold/20 pt-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-extrabold text-gold",
												children: copy.campaignIdeasTitle
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-1 text-[10px] leading-4 text-foreground",
												children: aiResult.campaignIdeas.map((idea) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-gold",
														children: "✦"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: idea })]
												}, idea))
											})]
										}),
										aiResult.hashtags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-1 border-t border-gold/20 pt-2",
											children: aiResult.hashtags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleCopyText(tag, copy.tagCopiedToast(tag)),
												className: "rounded-full border border-gold/35 bg-champagne/20 px-2 py-0.5 text-[10px] font-semibold text-ink hover:bg-gold/25",
												children: tag
											}, tag))
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-2xl border border-gold/30 bg-card p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-ink",
									children: copy.captionTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [customCaption !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										variant: "ghost",
										onClick: () => setCustomCaption(null),
										className: "h-8 rounded-full px-2.5 text-[10px] text-muted-foreground hover:text-ink",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3" }),
											" ",
											copy.resetCaptionBtn
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										onClick: () => void handleCopyCaption(),
										className: "h-8 rounded-full border-gold/45 px-3 text-[11px] hover:bg-champagne/30",
										children: captionCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-success" }),
											" ",
											copy.copiedBtn
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5 text-gold" }),
											" ",
											copy.copyTextBtn
										] })
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: caption,
								onChange: (e) => setCustomCaption(e.target.value),
								rows: 7,
								className: "w-full resize-none rounded-xl border border-border bg-background p-3 text-xs leading-6 text-foreground focus:border-gold focus:outline-none"
							})]
						}),
						exportError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200",
							children: exportError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								size: "lg",
								disabled: busyAction !== null || loadingImage,
								onClick: () => void handleDownload(),
								className: "h-12 w-full rounded-full border border-gold/60 bg-ink text-xs font-bold text-champagne hover:bg-ink/90",
								children: [busyAction === "download" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4 text-gold" }), copy.downloadPosterBtn]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								size: "lg",
								disabled: busyAction !== null || loadingImage,
								onClick: () => void handleShare(),
								className: "h-12 w-full rounded-full border border-gold bg-gold text-xs font-bold text-ink hover:bg-gold/90",
								children: [busyAction === "share" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }), copy.sharePosterBtn]
							})]
						}),
						showShareFallback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 rounded-xl border border-gold/35 bg-champagne/20 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-full text-[11px] font-semibold text-ink",
									children: copy.shareFallbackHint
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: whatsappHref,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex h-9 items-center justify-center rounded-full bg-[#1f8a4c] px-4 text-xs font-bold text-white hover:opacity-90",
									children: copy.whatsappBtn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: facebookHref,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex h-9 items-center justify-center rounded-full bg-[#1877F2] px-4 text-xs font-bold text-white hover:opacity-90",
									children: copy.facebookBtn
								})
							]
						})
					]
				})]
			})]
		})
	});
}
//#endregion
//#region src/components/quick-barcode-pos-dialog.tsx
var POS_COPY = {
	ar: {
		title: "الكاسة السريعة (بيع بالكود بار)",
		desc: "امسح كود بار / QR بالكاميرا أو اكتب كود الموديل لإتمام البيع وخصم المخزون وتحديث كاسة اليوم فوراً.",
		cameraUnavailable: "الكاميرا غير متاحة على هذا الجهاز — يمكنك كتابة كود الموديل يدوياً.",
		cameraNoDetector: "تم تشغيل الكاميرا، لكن هذا المتصفح لا يدعم القراءة التلقائية للباركود — أدخل الكود يدوياً بالأسفل.",
		scannedSuccess: (code) => `تمت قراءة الموديل: ${code}`,
		scannedNotFound: (code) => `تم مسح الكود «${code}» لكن لم يُعثر على موديل مطابق.`,
		cameraPermissionHint: "يرجى السماح بالوصول إلى الكاميرا أو كتابة كود الموديل يدوياً.",
		codeNotFoundToast: "لم يتم العثور على موديل بهذا الكود",
		selectProductError: "اختر منتجاً أولاً",
		walkInCustomer: "زبون المحل",
		posWilaya: "بيع مباشر — كاسة سريعة",
		posNote: "بيع سريع بالكود بار (POS)",
		saleSuccess: (num) => `تم تسجيل البيع السريع (${num}) وإضافته لكاسة اليوم`,
		saleError: "تعذر تسجيل عملية البيع",
		shareTitle: (shop) => `🧾 وصل بيع سريع — ${shop}`,
		shareReceiptNum: (num) => `رقم الوصل: ${num}`,
		shareProduct: (name, code) => `المنتج: ${name} (${code})`,
		shareQty: (pcs) => `الكمية: ${pcs} قطعة`,
		shareTotal: (total) => `المبلغ الإجمالي: ${total}`,
		shareThanks: "شكراً لتسوقكم معنا! ✨",
		shareSubject: (num) => `وصل ${num ?? ""}`,
		copiedToast: "تم نسخ تفاصيل الوصل للمشاركة",
		shareWhatsappHint: "يمكنك مشاركة الوصل عبر واتساب",
		confirmedTitle: "تم تأكيد البيع بنجاح",
		productLabel: "المنتج",
		qtyDeductedLabel: "الكمية المخصومة",
		piecesUnit: (n) => `${n} قطعة`,
		amountPaidLabel: "المبلغ المقبوض",
		profitAddedLabel: "الفائدة المضافة للكاسة",
		printReceiptBtn: "طباعة وصل بيع",
		shareReceiptBtn: "مشاركة الوصل",
		sendWaBtn: "إرسال الوصل عبر واتساب",
		newSaleBtn: "عملية بيع سريعة جديدة",
		stopCameraBtn: "إيقاف الكاميرا",
		startCameraBtn: "فتح كاميرا الهاتف لمسح كود بار / QR",
		codePlaceholder: "أو اكتب كود الموديل أو باركود المصنع (مثل HM-1042)...",
		codeAria: "كود الموديل",
		searchBtn: "بحث",
		inStockLabel: "المتوفر في المخزون:",
		retailBtn: "قطعة (تجزئة)",
		wholesaleBtn: (n) => `سيري (${n})`,
		qtyWithPieces: (n) => `الكمية (${n} قطعة)`,
		amountDueLabel: "المبلغ المطلوب",
		netProfitLabel: "صافي الفائدة",
		outOfStockBtn: "الكمية غير متوفرة في المخزون",
		confirmSaleBtn: (total) => `تأكيد البيع السريع · ${total}`
	},
	fr: {
		title: "Caisse Rapide (Vente par Code-barres)",
		desc: "Scannez le code-barres / QR par caméra ou saisissez le code modèle pour encaisser, déduire le stock et mettre à jour la caisse.",
		cameraUnavailable: "Caméra indisponible sur cet appareil — saisissez le code modèle manuellement.",
		cameraNoDetector: "Caméra activée, mais ce navigateur ne prend pas en charge la lecture auto des codes-barres — saisissez le code ci-dessous.",
		scannedSuccess: (code) => `Modèle lu : ${code}`,
		scannedNotFound: (code) => `Code « ${code} » scanné mais aucun modèle correspondant trouvé.`,
		cameraPermissionHint: "Veuillez autoriser l'accès caméra ou saisir le code modèle manuellement.",
		codeNotFoundToast: "Aucun modèle trouvé avec ce code",
		selectProductError: "Veuillez d'abord sélectionner un produit",
		walkInCustomer: "Client boutique",
		posWilaya: "Vente directe — Caisse rapide",
		posNote: "Vente rapide code-barres (POS)",
		saleSuccess: (num) => `Vente rapide (${num}) enregistrée et ajoutée à la caisse du jour`,
		saleError: "Impossible d'enregistrer la vente",
		shareTitle: (shop) => `🧾 Reçu caisse rapide — ${shop}`,
		shareReceiptNum: (num) => `N° de reçu : ${num}`,
		shareProduct: (name, code) => `Produit : ${name} (${code})`,
		shareQty: (pcs) => `Quantité : ${pcs} pcs`,
		shareTotal: (total) => `Montant total : ${total}`,
		shareThanks: "Merci pour votre achat ! ✨",
		shareSubject: (num) => `Reçu ${num ?? ""}`,
		copiedToast: "Détails du reçu copiés pour le partage",
		shareWhatsappHint: "Vous pouvez partager le reçu via WhatsApp",
		confirmedTitle: "Vente confirmée avec succès",
		productLabel: "Produit",
		qtyDeductedLabel: "Quantité déduite",
		piecesUnit: (n) => `${n} pcs`,
		amountPaidLabel: "Montant encaissé",
		profitAddedLabel: "Bénéfice ajouté en caisse",
		printReceiptBtn: "Imprimer le reçu",
		shareReceiptBtn: "Partager le reçu",
		sendWaBtn: "Envoyer sur WhatsApp",
		newSaleBtn: "Nouvelle vente rapide",
		stopCameraBtn: "Arrêter la caméra",
		startCameraBtn: "Ouvrir la caméra pour scanner Code-barres / QR",
		codePlaceholder: "Ou tapez le code modèle ou code-barres (ex : HM-1042)...",
		codeAria: "Code modèle",
		searchBtn: "Chercher",
		inStockLabel: "Stock disponible :",
		retailBtn: "Pièce (Détail)",
		wholesaleBtn: (n) => `Série (${n})`,
		qtyWithPieces: (n) => `Quantité (${n} pcs)`,
		amountDueLabel: "Montant dû",
		netProfitLabel: "Bénéfice net",
		outOfStockBtn: "Quantité indisponible en stock",
		confirmSaleBtn: (total) => `Confirmer la vente · ${total}`
	},
	en: {
		title: "Quick POS (Barcode Checkout)",
		desc: "Scan a barcode / QR code with the camera or type the model code to complete the sale, deduct stock, and update today's register.",
		cameraUnavailable: "Camera is unavailable on this device — enter the model code manually.",
		cameraNoDetector: "Camera started, but this browser doesn't support automatic barcode reading — enter the code below.",
		scannedSuccess: (code) => `Model scanned: ${code}`,
		scannedNotFound: (code) => `Scanned «${code}» but no matching model was found.`,
		cameraPermissionHint: "Please allow camera access or type the model code manually.",
		codeNotFoundToast: "No model found with this code",
		selectProductError: "Please select a product first",
		walkInCustomer: "Walk-in Customer",
		posWilaya: "Direct Sale — Quick POS",
		posNote: "Quick barcode sale (POS)",
		saleSuccess: (num) => `Quick sale (${num}) recorded and added to today's register`,
		saleError: "Could not record the sale",
		shareTitle: (shop) => `🧾 Quick Sale Receipt — ${shop}`,
		shareReceiptNum: (num) => `Receipt No.: ${num}`,
		shareProduct: (name, code) => `Product: ${name} (${code})`,
		shareQty: (pcs) => `Quantity: ${pcs} pcs`,
		shareTotal: (total) => `Total Amount: ${total}`,
		shareThanks: "Thank you for shopping with us! ✨",
		shareSubject: (num) => `Receipt ${num ?? ""}`,
		copiedToast: "Receipt details copied for sharing",
		shareWhatsappHint: "You can share the receipt via WhatsApp",
		confirmedTitle: "Sale Confirmed Successfully",
		productLabel: "Product",
		qtyDeductedLabel: "Stock Deducted",
		piecesUnit: (n) => `${n} pcs`,
		amountPaidLabel: "Amount Collected",
		profitAddedLabel: "Profit Added to Register",
		printReceiptBtn: "Print Receipt",
		shareReceiptBtn: "Share Receipt",
		sendWaBtn: "Send via WhatsApp",
		newSaleBtn: "New Quick Sale",
		stopCameraBtn: "Stop Camera",
		startCameraBtn: "Open Camera to Scan Barcode / QR",
		codePlaceholder: "Or type model code / factory barcode (e.g. HM-1042)...",
		codeAria: "Model code",
		searchBtn: "Search",
		inStockLabel: "In stock:",
		retailBtn: "Piece (Retail)",
		wholesaleBtn: (n) => `Series (${n})`,
		qtyWithPieces: (n) => `Quantity (${n} pcs)`,
		amountDueLabel: "Amount Due",
		netProfitLabel: "Net Profit",
		outOfStockBtn: "Insufficient stock",
		confirmSaleBtn: (total) => `Confirm Quick Sale · ${total}`
	},
	tr: {
		title: "Hızlı Kasa POS (Barkodlu Satış)",
		desc: "Satışı tamamlamak, stoktan düşmek ve günlük kasayı anında güncellemek için kamerayla barkod / QR okutun veya model kodunu yazın.",
		cameraUnavailable: "Bu cihazda kamera kullanılamıyor — model kodunu elle yazabilirsiniz.",
		cameraNoDetector: "Kamera açıldı ancak bu tarayıcı otomatik barkod okumayı desteklemiyor — kodu aşağıya elle girin.",
		scannedSuccess: (code) => `Model okundu: ${code}`,
		scannedNotFound: (code) => `«${code}» kodu okundu ancak eşleşen model bulunamadı.`,
		cameraPermissionHint: "Lütfen kamera erişimine izin verin veya model kodunu elle yazın.",
		codeNotFoundToast: "Bu koda sahip model bulunamadı",
		selectProductError: "Önce bir ürün seçin",
		walkInCustomer: "Mağaza Müşterisi",
		posWilaya: "Doğrudan Satış — Hızlı POS",
		posNote: "Barkodlu hızlı satış (POS)",
		saleSuccess: (num) => `Hızlı satış (${num}) kaydedildi ve günlük kasaya eklendi`,
		saleError: "Satış işlemi kaydedilemedi",
		shareTitle: (shop) => `🧾 Hızlı Satış Fişi — ${shop}`,
		shareReceiptNum: (num) => `Fiş No: ${num}`,
		shareProduct: (name, code) => `Ürün: ${name} (${code})`,
		shareQty: (pcs) => `Adet: ${pcs} adet`,
		shareTotal: (total) => `Toplam Tutar: ${total}`,
		shareThanks: "Bizimle alışveriş yaptığınız için teşekkürler! ✨",
		shareSubject: (num) => `Fiş ${num ?? ""}`,
		copiedToast: "Fiş detayları paylaşım için kopyalandı",
		shareWhatsappHint: "Fişi WhatsApp üzerinden paylaşabilirsiniz",
		confirmedTitle: "Satış Başarıyla Onaylandı",
		productLabel: "Ürün",
		qtyDeductedLabel: "Stoktan Düşülen",
		piecesUnit: (n) => `${n} adet`,
		amountPaidLabel: "Tahsil Edilen Tutar",
		profitAddedLabel: "Kasaya Eklenen Kâr",
		printReceiptBtn: "Fişi Yazdır",
		shareReceiptBtn: "Fişi Paylaş",
		sendWaBtn: "WhatsApp ile Gönder",
		newSaleBtn: "Yeni Hızlı Satış",
		stopCameraBtn: "Kamerayı Durdur",
		startCameraBtn: "Barkod / QR Okutmak İçin Kamerayı Aç",
		codePlaceholder: "Veya model ya da fabrika barkodunu yazın (ör. HM-1042)...",
		codeAria: "Model kodu",
		searchBtn: "Ara",
		inStockLabel: "Mevcut stok:",
		retailBtn: "Adet (Perakende)",
		wholesaleBtn: (n) => `Seri (${n})`,
		qtyWithPieces: (n) => `Miktar (${n} adet)`,
		amountDueLabel: "Ödenecek Tutar",
		netProfitLabel: "Net Kâr",
		outOfStockBtn: "Stokta yeterli miktar yok",
		confirmSaleBtn: (total) => `Hızlı Satışı Onayla · ${total}`
	},
	zh: {
		title: "快捷 POS 收银（扫码销售）",
		desc: "使用相机扫描条形码/二维码，或输入型号代码，立即完成收银、扣减库存并更新今日收银台。",
		cameraUnavailable: "此设备无法使用相机 — 请手动输入型号代码。",
		cameraNoDetector: "相机已开启，但此浏览器不支持自动识别条形码 — 请在下方手动输入代码。",
		scannedSuccess: (code) => `已识别型号：${code}`,
		scannedNotFound: (code) => `已扫描 «${code}»，但未找到匹配型号。`,
		cameraPermissionHint: "请允许访问相机或手动输入型号代码。",
		codeNotFoundToast: "未找到该代码的型号",
		selectProductError: "请先选择商品",
		walkInCustomer: "到店顾客",
		posWilaya: "门店直售 — 快捷 POS",
		posNote: "快捷扫码销售 (POS)",
		saleSuccess: (num) => `已记录快捷销售 (${num}) 并计入今日收银台`,
		saleError: "无法记录此次销售",
		shareTitle: (shop) => `🧾 快捷销售小票 — ${shop}`,
		shareReceiptNum: (num) => `单号：${num}`,
		shareProduct: (name, code) => `商品：${name} (${code})`,
		shareQty: (pcs) => `数量：${pcs} 件`,
		shareTotal: (total) => `总金额：${total}`,
		shareThanks: "感谢惠顾！✨",
		shareSubject: (num) => `小票 ${num ?? ""}`,
		copiedToast: "已复制小票详情以供分享",
		shareWhatsappHint: "您可以通过 WhatsApp 分享小票",
		confirmedTitle: "销售确认成功",
		productLabel: "商品",
		qtyDeductedLabel: "已扣减库存",
		piecesUnit: (n) => `${n} 件`,
		amountPaidLabel: "实收金额",
		profitAddedLabel: "计入收银台利润",
		printReceiptBtn: "打印小票",
		shareReceiptBtn: "分享小票",
		sendWaBtn: "通过 WhatsApp 发送",
		newSaleBtn: "开始新快捷销售",
		stopCameraBtn: "关闭相机",
		startCameraBtn: "打开手机相机扫描条形码 / 二维码",
		codePlaceholder: "或输入型号代码 / 厂商条形码（如 HM-1042）...",
		codeAria: "型号代码",
		searchBtn: "搜索",
		inStockLabel: "当前库存：",
		retailBtn: "单件（零售）",
		wholesaleBtn: (n) => `整手（${n} 件）`,
		qtyWithPieces: (n) => `数量（${n} 件）`,
		amountDueLabel: "应收金额",
		netProfitLabel: "净利润",
		outOfStockBtn: "库存数量不足",
		confirmSaleBtn: (total) => `确认快捷收银 · ${total}`
	}
};
function QuickBarcodePosDialog({ open, onOpenChange, token, products, shopName, canViewProfitAndCost = false, onSaleCompleted, onOpenPrintReceipt }) {
	const { locale, dir, t } = useLanguage();
	const copy = POS_COPY[locale] ?? POS_COPY.ar;
	const fmtDzd = (amount) => formatMarketPrice(amount, "DZD", locale);
	const costMapFn = useServerFn(getAdminProductCostMap);
	const saleFn = useServerFn(createDirectShopSale);
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const scanTimerRef = (0, import_react.useRef)(null);
	const [invMap, setInvMap] = (0, import_react.useState)({});
	const [codeInput, setCodeInput] = (0, import_react.useState)("");
	const [selectedProduct, setSelectedProduct] = (0, import_react.useState)(null);
	const [saleMode, setSaleMode] = (0, import_react.useState)("retail");
	const [quantity, setQuantity] = (0, import_react.useState)(1);
	const [cameraActive, setCameraActive] = (0, import_react.useState)(false);
	const [cameraNote, setCameraNote] = (0, import_react.useState)("");
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const stopCamera = (0, import_react.useCallback)(() => {
		if (scanTimerRef.current !== null) {
			window.clearInterval(scanTimerRef.current);
			scanTimerRef.current = null;
		}
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((track) => track.stop());
			streamRef.current = null;
		}
		if (videoRef.current) videoRef.current.srcObject = null;
		setCameraActive(false);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) {
			stopCamera();
			setCodeInput("");
			setSelectedProduct(null);
			setQuantity(1);
			setCameraNote("");
			setReceipt(null);
			return;
		}
		let active = true;
		costMapFn({ data: { token } }).then((map) => {
			if (active) setInvMap(map);
		}).catch(() => {});
		return () => {
			active = false;
			stopCamera();
		};
	}, [open, token]);
	const matchProductByCode = (0, import_react.useCallback)((rawValue) => {
		const cleaned = rawValue.trim();
		if (!cleaned) return null;
		const candidate = extractScannedProductCode(cleaned);
		return products.find((p) => p.code.toUpperCase() === candidate) ?? products.find((p) => p.code.toUpperCase() === cleaned.toUpperCase()) ?? products.find((p) => p.id === cleaned) ?? null;
	}, [products]);
	const selectMatchedProduct = (0, import_react.useCallback)((product) => {
		setSelectedProduct(product);
		setCodeInput(product.code);
		setSaleMode(product.sale_mode === "wholesale" ? "wholesale" : "retail");
		setQuantity(1);
		setReceipt(null);
	}, []);
	const startCameraScan = async () => {
		setCameraNote("");
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setCameraNote(copy.cameraUnavailable);
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: { ideal: "environment" } },
				audio: false
			});
			streamRef.current = stream;
			setCameraActive(true);
			if (videoRef.current) {
				videoRef.current.srcObject = stream;
				await videoRef.current.play();
			}
			const DetectorCtor = window.BarcodeDetector;
			if (!DetectorCtor) {
				setCameraNote(copy.cameraNoDetector);
				return;
			}
			let detector;
			try {
				detector = new DetectorCtor({ formats: [
					"qr_code",
					"ean_13",
					"ean_8",
					"code_128",
					"code_39",
					"upc_a",
					"upc_e"
				] });
			} catch {
				detector = new DetectorCtor();
			}
			scanTimerRef.current = window.setInterval(() => {
				const video = videoRef.current;
				if (!video || video.readyState < 2) return;
				detector.detect(video).then((barcodes) => {
					const first = barcodes.find((b) => b.rawValue && b.rawValue.trim());
					if (!first?.rawValue) return;
					const found = matchProductByCode(first.rawValue);
					if (found) {
						stopCamera();
						selectMatchedProduct(found);
						toast.success(copy.scannedSuccess(found.code));
					} else {
						setCodeInput(first.rawValue.trim());
						setCameraNote(copy.scannedNotFound(first.rawValue));
					}
				}).catch(() => {});
			}, 450);
		} catch {
			stopCamera();
			setCameraNote(copy.cameraPermissionHint);
		}
	};
	const suggestions = (0, import_react.useMemo)(() => {
		const q = codeInput.trim().toLowerCase();
		if (!q) return products.slice(0, 6);
		return products.filter((p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)).slice(0, 6);
	}, [codeInput, products]);
	const handleLookupSubmit = (event) => {
		event.preventDefault();
		const matched = matchProductByCode(codeInput);
		if (matched) {
			selectMatchedProduct(matched);
			return;
		}
		if (suggestions.length === 1) {
			selectMatchedProduct(suggestions[0]);
			return;
		}
		toast.error(copy.codeNotFoundToast);
	};
	const invEntry = selectedProduct ? invMap[selectedProduct.code.toUpperCase()] ?? {
		stockQty: selectedProduct.status === "out_of_stock" ? 0 : 24,
		purchaseCostDzd: canViewProfitAndCost ? Math.round(selectedProduct.unit_price * .65) : null
	} : null;
	const showProfit = Boolean(canViewProfitAndCost && invEntry?.purchaseCostDzd !== null && invEntry?.purchaseCostDzd !== void 0);
	const allowSwitchMode = selectedProduct?.sale_mode === "both";
	const effectiveUnitPrice = selectedProduct ? saleMode === "wholesale" ? selectedProduct.wholesale_price ?? selectedProduct.unit_price * Math.max(1, selectedProduct.pieces_per_series) : selectedProduct.retail_price ?? selectedProduct.unit_price : 0;
	const piecesPerUnit = selectedProduct && saleMode === "wholesale" ? Math.max(1, selectedProduct.pieces_per_series) : 1;
	const totalPieces = quantity * piecesPerUnit;
	const totalAmountDzd = Math.round(effectiveUnitPrice * quantity);
	const totalCostDzd = showProfit ? Math.round((invEntry?.purchaseCostDzd ?? 0) * totalPieces) : 0;
	const netProfitDzd = showProfit ? totalAmountDzd - totalCostDzd : null;
	const maxStock = invEntry?.stockQty ?? 0;
	const saleMutation = useMutation({
		mutationFn: async () => {
			if (!selectedProduct) throw new Error(copy.selectProductError);
			return saleFn({ data: {
				token,
				sale: {
					customerName: copy.walkInCustomer,
					customerPhone: "",
					wilaya: copy.posWilaya,
					paidAmount: totalAmountDzd,
					note: copy.posNote,
					items: [{
						code: selectedProduct.code,
						saleMode,
						quantity
					}]
				}
			} });
		},
		onSuccess: (res) => {
			if (!selectedProduct) return;
			const localizedName = localizeProductName(selectedProduct, locale);
			setReceipt({
				orderNumber: res.orderNumber,
				productName: localizedName,
				productCode: selectedProduct.code,
				quantity,
				saleMode,
				totalPieces,
				totalAmountDzd,
				netProfitDzd
			});
			setInvMap((prev) => {
				const key = selectedProduct.code.toUpperCase();
				const curr = prev[key];
				if (!curr) return prev;
				return {
					...prev,
					[key]: {
						...curr,
						stockQty: Math.max(0, curr.stockQty - totalPieces)
					}
				};
			});
			onSaleCompleted({
				orderNumber: res.orderNumber,
				products: res.products
			});
			toast.success(copy.saleSuccess(res.orderNumber));
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : copy.saleError);
		}
	});
	const shareReceiptText = receipt ? [
		copy.shareTitle(shopName ?? t("mallName")),
		copy.shareReceiptNum(receipt.orderNumber),
		copy.shareProduct(receipt.productName, receipt.productCode),
		copy.shareQty(receipt.totalPieces),
		copy.shareTotal(fmtDzd(receipt.totalAmountDzd)),
		copy.shareThanks
	].join("\n") : "";
	const handleShareReceipt = async () => {
		if (!shareReceiptText) return;
		if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
			await navigator.share({
				title: copy.shareSubject(receipt?.orderNumber),
				text: shareReceiptText
			});
			return;
		} catch (err) {
			if (err instanceof Error && err.name === "AbortError") return;
		}
		try {
			await navigator.clipboard?.writeText(shareReceiptText);
			toast.success(copy.copiedToast);
		} catch {
			toast.info(copy.shareWhatsappHint);
		}
	};
	const selectedLocalizedName = selectedProduct ? localizeProductName(selectedProduct, locale) : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir,
			className: "max-h-[92dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl border-gold/50 bg-background p-4 sm:max-w-lg sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 text-lg font-extrabold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, { className: "size-5 text-gold" }), copy.title]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs text-muted-foreground",
					children: copy.desc
				})]
			}), receipt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-4 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 p-5 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-11 text-emerald-600" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-extrabold text-ink",
						children: copy.confirmedTitle
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "ltr",
						className: "mt-1 text-xs font-bold tracking-wider text-gold",
						children: receipt.orderNumber
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 rounded-xl border bg-card p-3.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: copy.productLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: receipt.productName
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: copy.qtyDeductedLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold tabular-nums",
									children: copy.piecesUnit(receipt.totalPieces)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between border-t pt-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: copy.amountPaidLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold text-ink tabular-nums",
									children: fmtDzd(receipt.totalAmountDzd)
								})]
							}),
							showProfit && receipt.netProfitDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-emerald-700 dark:text-emerald-300",
									children: copy.profitAddedLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold text-emerald-600 tabular-nums dark:text-emerald-400",
									children: fmtDzd(receipt.netProfitDzd)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							onClick: () => {
								onOpenChange(false);
								onOpenPrintReceipt(receipt.orderNumber);
							},
							className: "h-11 rounded-full bg-ink text-xs font-bold text-champagne hover:bg-ink/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4 text-gold" }),
								" ",
								copy.printReceiptBtn
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => void handleShareReceipt(),
							className: "h-11 rounded-full border-gold text-xs font-bold text-ink hover:bg-champagne/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4 text-gold" }),
								" ",
								copy.shareReceiptBtn
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `https://wa.me/?text=${encodeURIComponent(shareReceiptText)}`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex h-9 items-center justify-center rounded-full bg-[#1f8a4c] px-5 text-xs font-bold text-white hover:opacity-90",
						children: copy.sendWaBtn
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: () => {
							setReceipt(null);
							setSelectedProduct(null);
							setCodeInput("");
							setQuantity(1);
						},
						className: "w-full rounded-full text-xs font-bold",
						children: copy.newSaleBtn
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-2xl border border-gold/40 bg-ink text-champagne",
						children: cameraActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: videoRef,
									playsInline: true,
									muted: true,
									className: "h-48 w-full object-cover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-6 rounded-xl border-2 border-gold/85 shadow-[0_0_0_999px_rgba(0,0,0,0.28)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									onClick: stopCamera,
									className: "absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-gold/60 bg-ink/90 text-xs text-champagne",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraOff, { className: "size-3.5 text-gold" }),
										" ",
										copy.stopCameraBtn
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void startCameraScan(),
							className: "flex w-full items-center justify-center gap-2.5 px-4 py-4 text-xs font-bold text-champagne transition hover:bg-white/5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.startCameraBtn })]
						})
					}),
					cameraNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200",
						children: cameraNote
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleLookupSubmit,
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: codeInput,
								onChange: (e) => setCodeInput(e.target.value),
								placeholder: copy.codePlaceholder,
								"aria-label": copy.codeAria,
								className: "h-11 rounded-full border-gold/50 pe-10 text-xs font-semibold"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "h-11 rounded-full bg-ink px-4 text-xs font-bold text-champagne hover:bg-ink/90",
							children: copy.searchBtn
						})]
					}),
					!selectedProduct && suggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: suggestions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => selectMatchedProduct(item),
							className: "rounded-full border border-gold/40 bg-champagne/20 px-3 py-1 text-[11px] font-bold text-ink transition hover:bg-champagne/50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									children: item.code
								}),
								" ·",
								" ",
								localizeProductName(item, locale).slice(0, 18)
							]
						}, item.id))
					}),
					selectedProduct && invEntry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-2xl border-2 border-gold/55 bg-card p-3.5 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: selectedProduct.images[0],
									alt: selectedLocalizedName,
									className: "size-16 shrink-0 rounded-xl border border-gold/35 object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "ltr",
											className: "text-[10px] font-bold text-gold",
											children: selectedProduct.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "truncate text-sm font-extrabold text-ink",
											children: selectedLocalizedName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 text-[11px] text-muted-foreground tabular-nums",
											children: [
												copy.inStockLabel,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: maxStock > 0 ? "text-foreground" : "text-destructive",
													children: copy.piecesUnit(maxStock)
												})
											]
										})
									]
								})]
							}),
							allowSwitchMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: ["retail", "wholesale"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSaleMode(m);
										setQuantity(1);
									},
									className: cn("h-9 rounded-xl border text-xs font-bold transition", saleMode === m ? "border-gold bg-ink text-champagne" : "border-border text-muted-foreground"),
									children: m === "retail" ? copy.retailBtn : copy.wholesaleBtn(selectedProduct.pieces_per_series)
								}, m))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold",
									children: copy.qtyWithPieces(totalPieces)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									dir: "ltr",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "icon-sm",
											variant: "outline",
											onClick: () => setQuantity((q) => Math.max(1, q - 1)),
											disabled: quantity <= 1,
											className: "size-8 rounded-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-7 text-center text-sm font-extrabold tabular-nums",
											children: quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "icon-sm",
											variant: "outline",
											onClick: () => setQuantity((q) => Math.min(99, q + 1)),
											disabled: totalPieces + piecesPerUnit > maxStock,
											className: "size-8 rounded-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("grid gap-2 text-xs", showProfit ? "grid-cols-2" : "grid-cols-1"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-background p-2.5 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: copy.amountDueLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-base font-extrabold text-ink tabular-nums",
										children: fmtDzd(totalAmountDzd)
									})]
								}), showProfit && netProfitDzd !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-2.5 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-3" }),
											" ",
											copy.netProfitLabel
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-base font-black text-emerald-600 tabular-nums dark:text-emerald-400",
										children: fmtDzd(netProfitDzd)
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "lg",
								disabled: saleMutation.isPending || maxStock < totalPieces,
								onClick: () => saleMutation.mutate(),
								className: "h-12 w-full rounded-full border-2 border-gold bg-ink text-sm font-extrabold text-champagne shadow-md hover:bg-ink/90",
								children: saleMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }) : maxStock < totalPieces ? copy.outOfStockBtn : copy.confirmSaleBtn(fmtDzd(totalAmountDzd))
							})
						]
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/components/admin-dashboard.tsx
var ADMIN_UI_COPY = {
	ar: {
		logoSaved: "تم حفظ شعار المحل بنجاح",
		logoFailed: "تعذر حفظ شعار المحل",
		tabMessages: "💬 رسائل الزبائن",
		logoBtnTitle: "رفع أو تغيير شعار المحل (Logo)",
		changeLogo: "تغيير الشعار",
		uploadLogo: "رفع شعار المحل",
		quickPosBtn: "📷 الكاسة السريعة (بيع بالكود بار)",
		promoPostBtn: "📢 إنشاء منشور إشهاري",
		printLabelBtn: "🏷️ طباعة ملصق الكود"
	},
	fr: {
		logoSaved: "Logo de la boutique enregistré",
		logoFailed: "Impossible d'enregistrer le logo",
		tabMessages: "💬 Messages clients",
		logoBtnTitle: "Téléverser ou changer le logo",
		changeLogo: "Changer le logo",
		uploadLogo: "Ajouter un logo",
		quickPosBtn: "📷 Caisse rapide (Code-barres)",
		promoPostBtn: "📢 Créer une affiche",
		printLabelBtn: "🏷️ Étiquette code"
	},
	en: {
		logoSaved: "Shop logo saved",
		logoFailed: "Could not save shop logo",
		tabMessages: "💬 Customer Messages",
		logoBtnTitle: "Upload or change shop logo",
		changeLogo: "Change Logo",
		uploadLogo: "Upload Shop Logo",
		quickPosBtn: "📷 Quick Barcode POS",
		promoPostBtn: "📢 Promo Poster",
		printLabelBtn: "🏷️ Print Label"
	},
	tr: {
		logoSaved: "Mağaza logosu kaydedildi",
		logoFailed: "Mağaza logosu kaydedilemedi",
		tabMessages: "💬 Müşteri Mesajları",
		logoBtnTitle: "Mağaza logosunu yükle veya değiştir",
		changeLogo: "Logoyu Değiştir",
		uploadLogo: "Mağaza Logosu Yükle",
		quickPosBtn: "📷 Hızlı Barkod Kasa",
		promoPostBtn: "📢 Tanıtım Afişi",
		printLabelBtn: "🏷️ Kod Etiketi Yazdır"
	},
	zh: {
		logoSaved: "店铺标志已保存",
		logoFailed: "无法保存店铺标志",
		tabMessages: "💬 顾客消息",
		logoBtnTitle: "上传或更换店铺标志 (Logo)",
		changeLogo: "更换标志",
		uploadLogo: "上传店铺标志",
		quickPosBtn: "📷 扫码快速收银 (POS)",
		promoPostBtn: "📢 生成推广海报",
		printLabelBtn: "🏷️ 打印条码标签"
	}
};
function AdminDashboard({ initialProducts, session, onLogout }) {
	const { locale, dir, t } = useLanguage();
	const ui = ADMIN_UI_COPY[locale];
	const isShopOwner = session.role === "shop_owner";
	const canManageOperations = session.role === "shop_owner" || session.role === "shop_manager";
	const canManageStaff = isShopOwner;
	const canViewProfitAndCost = isShopOwner;
	const isAccountant = session.role === "accountant";
	const canSeeFinance = canManageOperations || isAccountant;
	const canSeeOrders = canManageOperations || session.role === "order_agent";
	const [products, setProducts] = (0, import_react.useState)(initialProducts);
	const [activeTab, setActiveTab] = (0, import_react.useState)(isAccountant ? "customers" : canSeeOrders && !canManageOperations ? "orders" : "products");
	const [summaryRefresh, setSummaryRefresh] = (0, import_react.useState)(0);
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [posterProduct, setPosterProduct] = (0, import_react.useState)(null);
	const [labelProduct, setLabelProduct] = (0, import_react.useState)(null);
	const [posOpen, setPosOpen] = (0, import_react.useState)(false);
	const [quickPosOpen, setQuickPosOpen] = (0, import_react.useState)(false);
	const [posReceiptOrder, setPosReceiptOrder] = (0, import_react.useState)(null);
	const logoInputRef = (0, import_react.useRef)(null);
	const resolvedShopTitle = session.shopName ?? t("shopAdminFallbackTitle");
	const logoStorageKey = (0, import_react.useMemo)(() => normalizeShopLogoKey(session.shopId, session.shopName ?? "هاجر مول العالمي"), [session.shopId, session.shopName]);
	const [shopLogoUrl, setShopLogoUrl] = (0, import_react.useState)(null);
	const [shopVerified, setShopVerified] = (0, import_react.useState)(() => (session.shopId ?? "dar-hadjer-dz") === "dar-hadjer-dz");
	(0, import_react.useEffect)(() => {
		setShopLogoUrl(readStoredShopLogo(logoStorageKey));
		return subscribeShopLogo(logoStorageKey, setShopLogoUrl);
	}, [logoStorageKey]);
	const handleShopLogoChange = async (file) => {
		if (!file) return;
		try {
			const dataUrl = await processLogoFileToDataUrl(file, 256);
			saveStoredShopLogo(logoStorageKey, dataUrl);
			setShopLogoUrl(dataUrl);
			toast.success(ui.logoSaved);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : ui.logoFailed);
		}
	};
	const queryClient = useQueryClient();
	const visibilityFn = useServerFn(setAdminProductVisibility);
	const unreadCountFn = useServerFn(getAdminChatUnreadCount);
	const subscriptionFn = useServerFn(getShopSubscriptionStatus);
	const [unreadMessagesCount, setUnreadMessagesCount] = (0, import_react.useState)(0);
	const subscription = useQuery({
		queryKey: ["shop-subscription-status", session.shopId ?? "default"],
		queryFn: () => subscriptionFn({ data: { token: session.token } }),
		initialData: session.subscription,
		staleTime: 15e3
	}).data ?? session.subscription;
	const isFreeTrial = subscription?.packageType === "free_trial";
	const isTrialExpired = Boolean(subscription?.isTrialExpired ?? (subscription ? isShopTrialExpired({
		packageType: subscription.packageType,
		trialEndsAt: subscription.trialEndsAt
	}) : false));
	const maxFreeProducts = subscription?.maxProducts ?? 30;
	const hasReachedProductLimit = isFreeTrial && products.length >= maxFreeProducts;
	const unreadQuery = useQuery({
		queryKey: ["admin-chat-unread", session.shopId ?? "default"],
		enabled: canSeeOrders,
		queryFn: () => unreadCountFn({ data: { token: session.token } }),
		refetchInterval: canSeeOrders ? 6e3 : false
	});
	(0, import_react.useEffect)(() => {
		if (typeof unreadQuery.data?.unreadCount === "number") setUnreadMessagesCount(unreadQuery.data.unreadCount);
	}, [unreadQuery.data?.unreadCount]);
	(0, import_react.useEffect)(() => {
		if (!canSeeOrders) return;
		return subscribeChatUpdated(() => {
			queryClient.invalidateQueries({ queryKey: ["admin-chat-unread", session.shopId ?? "default"] });
		});
	}, [
		canSeeOrders,
		queryClient,
		session.shopId
	]);
	const visibility = useMutation({
		mutationFn: visibilityFn,
		onSuccess: async ({ id, is_active }) => {
			setProducts((current) => current.map((product) => product.id === id ? {
				...product,
				is_active
			} : product));
			await queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
		}
	});
	const activeCount = products.filter((product) => product.is_active).length;
	const outCount = products.filter((product) => product.status === "out_of_stock").length;
	const nextCode = (0, import_react.useMemo)(() => generateAutoModelCode(products.map((product) => product.code)), [products]);
	const nextOrder = Math.max(0, ...products.map((product) => product.sort_order)) + 1;
	const tabs = [
		{
			id: "products",
			label: t("tabProducts"),
			icon: Package,
			visible: canManageOperations
		},
		{
			id: "orders",
			label: t("tabOrders"),
			icon: Receipt,
			visible: canSeeOrders || isAccountant
		},
		{
			id: "messages",
			label: ui.tabMessages,
			icon: MessageCircle,
			visible: canSeeOrders,
			badge: unreadMessagesCount
		},
		{
			id: "customers",
			label: t("tabCustomers"),
			icon: Users,
			visible: canSeeFinance
		},
		{
			id: "shipping",
			label: t("tabShipping"),
			icon: Globe,
			visible: canManageOperations
		},
		{
			id: "reports",
			label: t("tabReports"),
			icon: ChartColumn,
			visible: canManageOperations
		},
		{
			id: "security",
			label: t("tabSecurity"),
			icon: ShieldBan,
			visible: canManageOperations
		},
		{
			id: "pixels",
			label: t("tabPixels"),
			icon: TrendingUp,
			visible: canManageOperations
		},
		{
			id: "staff",
			label: t("tabStaff"),
			icon: UsersRound,
			visible: canManageStaff
		}
	];
	const primaryTabs = tabs.filter((tab) => tab.visible && tab.id !== "pixels" && tab.id !== "staff");
	const adminTabs = tabs.filter((tab) => tab.visible && (tab.id === "pixels" || tab.id === "staff"));
	const copyLandingLink = (code) => {
		const url = `${window.location.origin}/p/${encodeURIComponent(code)}`;
		navigator.clipboard?.writeText(url).then(() => toast.success(`${t("copyLandingLink")}: /p/${code}`), () => toast.info(url));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-muted/30",
		dir,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "no-print sticky top-0 z-30 border-b bg-background/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						"data-testid": "merchant-dashboard-logo-home-link",
						"aria-label": t("brandHomeAria"),
						className: "flex min-w-0 shrink items-center rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "logo-wave-wrap max-w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
								alt: t("brandHomeAria"),
								className: "block h-12 w-auto max-w-full object-contain sm:h-14"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "logo-gleam-overlay"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 sm:gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden text-[11px] font-semibold text-muted-foreground sm:inline",
								children: [
									session.shopName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: session.shopName
									}) : null,
									session.shopName ? " · " : "",
									session.displayName,
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gold",
										children: localizeStaffRole(session.role, locale)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "sm",
								className: "rounded-full px-2.5 sm:px-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-4" }),
										" ",
										t("mallShortLink")
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenuButton, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": t("logout"),
								onClick: onLogout,
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" })
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-7xl px-3.5 py-5 sm:px-8 sm:py-8",
				children: [
					(canSeeFinance || canSeeOrders) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyCashRegisterCard, {
						token: session.token,
						shopId: session.shopId,
						refreshKey: summaryRefresh,
						canReset: canManageOperations,
						canViewProfitAndCost
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print flex flex-col justify-between gap-3 sm:flex-row sm:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3.5",
							children: [
								canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => logoInputRef.current?.click(),
									title: ui.logoBtnTitle,
									className: "group relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink text-xl font-extrabold text-champagne shadow-md transition hover:scale-105",
									children: [shopLogoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: shopLogoUrl,
										alt: resolvedShopTitle,
										className: "size-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getShopInitial(resolvedShopTitle) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute inset-0 flex items-center justify-center bg-ink/55 opacity-0 transition group-hover:opacity-100",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4 text-champagne" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-bold tracking-widest text-gold",
											children: t("shopDashboardEyebrow")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
													className: "text-xl font-extrabold sm:text-2xl",
													children: resolvedShopTitle
												}),
												shopVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedMerchantBadge, {}),
												canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => logoInputRef.current?.click(),
													className: "inline-flex items-center gap-1 rounded-full border border-gold/50 bg-champagne/25 px-2.5 py-0.5 text-[10px] font-bold text-ink transition hover:bg-champagne/45",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-3 text-gold" }), shopLogoUrl ? ui.changeLogo : ui.uploadLogo]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 hidden text-xs text-muted-foreground sm:block",
											children: t("shopDashboardSubtitle")
										})
									]
								}),
								canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: logoInputRef,
									type: "file",
									accept: "image/jpeg,image/png,image/webp,image/svg+xml",
									className: "sr-only",
									onChange: (e) => {
										handleShopLogoChange(e.target.files?.[0]);
										e.target.value = "";
									}
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2.5",
							children: [canSeeOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								size: "lg",
								disabled: isTrialExpired,
								"data-testid": "quick-barcode-pos-btn",
								onClick: () => setQuickPosOpen(true),
								className: "h-11 flex-1 rounded-full border-2 border-gold bg-ink px-5 text-sm font-extrabold text-champagne shadow-md transition-transform hover:bg-ink/90 active:scale-[0.99] sm:flex-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, { className: "size-4 text-gold" }),
									" ",
									ui.quickPosBtn
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								size: "lg",
								disabled: isTrialExpired,
								onClick: () => setPosOpen(true),
								className: "h-11 flex-1 rounded-full border border-gold/80 bg-gold px-6 text-sm font-extrabold text-ink shadow-md transition-transform hover:bg-champagne active:scale-[0.99] sm:flex-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-4" }),
									" ",
									t("newSaleBtn")
								]
							})] }), canManageOperations && activeTab === "products" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								disabled: isTrialExpired,
								"data-testid": "add-model-btn",
								className: "h-11 flex-1 rounded-full border border-ink bg-ink px-6 text-sm font-bold text-champagne shadow-md transition-transform hover:bg-ink/90 active:scale-[0.99] sm:flex-none",
								onClick: () => {
									if (isTrialExpired) {
										toast.error(t("trialExpiredBanner"));
										return;
									}
									if (hasReachedProductLimit) {
										toast.error(t("freePlanLimitReached"));
										return;
									}
									setEditing(null);
									setFormOpen(true);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 text-gold" }),
									" ",
									t("addModelBtn")
								]
							})]
						})]
					}),
					isTrialExpired && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alert",
						"data-testid": "trial-expired-readonly-banner",
						className: "no-print mt-4 flex items-start gap-3 rounded-2xl border-2 border-destructive/45 bg-destructive/10 p-4 text-destructive",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 space-y-1 text-xs leading-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold",
								children: t("trialExpiredBanner")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-foreground/80",
								children: t("trialReadOnlyNote")
							})]
						})]
					}),
					isFreeTrial && !isTrialExpired && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "free-trial-status-banner",
						className: "no-print mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-4 shrink-0 text-emerald-700" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subscription?.planName || t("welcomeGiftBadge") }),
								subscription?.trialEndsAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold",
									children: [
										t("trialEndsPrefix"),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "font-mono",
											children: subscription.trialEndsAt.slice(0, 10)
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-testid": "free-trial-product-counter",
								className: "rounded-full border border-emerald-600/30 bg-white px-3 py-0.5 font-extrabold tabular-nums",
								children: [
									t("planLimitCounterPrefix"),
									": ",
									products.length,
									" / ",
									maxFreeProducts
								]
							}), hasReachedProductLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-testid": "free-trial-limit-warning",
								className: "rounded-full bg-amber-500/20 px-3 py-0.5 font-extrabold text-amber-900",
								children: t("freePlanLimitReached")
							})]
						})]
					}),
					canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MerchantVerificationCard, {
						shopId: session.shopId ?? "dar-hadjer-dz",
						defaultVerified: (session.shopId ?? "dar-hadjer-dz") === "dar-hadjer-dz",
						onVerifiedChange: setShopVerified
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print mt-4 grid grid-cols-2 items-center gap-2 border-b pb-4 sm:mt-5 sm:flex sm:flex-wrap",
						role: "tablist",
						"aria-label": t("shopDashboardEyebrow"),
						children: [
							primaryTabs.map((tab) => {
								const Icon = tab.icon;
								const selected = activeTab === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": selected,
									onClick: () => setActiveTab(tab.id),
									className: cn("flex min-w-0 items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center text-xs leading-tight font-bold transition-all sm:rounded-full sm:px-4 sm:py-2", selected ? "border-gold bg-gold text-ink shadow-sm ring-2 ring-gold/30 font-extrabold" : "border-border bg-card text-foreground/80 hover:border-gold/50 hover:text-foreground"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4 shrink-0", selected ? "text-ink" : "text-gold") }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate sm:whitespace-nowrap",
											children: tab.label
										}),
										typeof tab.badge === "number" && tab.badge > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-testid": `tab-badge-${tab.id}`,
											className: "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white shadow-sm tabular-nums",
											children: tab.badge
										})
									]
								}, tab.id);
							}),
							adminTabs.length > 0 && primaryTabs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "col-span-2 my-1 border-t border-gold/25 sm:col-span-1 sm:mx-1 sm:my-0 sm:h-6 sm:w-px sm:border-t-0 sm:bg-border"
							}),
							adminTabs.map((tab) => {
								const Icon = tab.icon;
								const selected = activeTab === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": selected,
									onClick: () => setActiveTab(tab.id),
									className: cn("flex min-w-0 items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center text-xs leading-tight font-bold transition-all sm:rounded-full sm:px-4 sm:py-2", selected ? "border-gold bg-gold text-ink shadow-sm ring-2 ring-gold/30 font-extrabold" : "border-border bg-card text-foreground/80 hover:border-gold/50 hover:text-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4 shrink-0", selected ? "text-ink" : "text-gold") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate sm:whitespace-nowrap",
										children: tab.label
									})]
								}, tab.id);
							})
						]
					}),
					canSeeFinance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "no-print",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailySummaryBar, {
							token: session.token,
							refreshKey: summaryRefresh
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopReferralCard, { token: session.token })]
					}),
					activeTab === "products" && canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 grid grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border bg-card p-4 sm:p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-5 text-gold" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-xl font-bold tabular-nums sm:text-2xl",
											children: isFreeTrial ? `${products.length} / ${maxFreeProducts}` : products.length
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[10px] text-muted-foreground sm:text-xs",
											children: t("kpiShopModels")
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border bg-card p-4 sm:p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-5 text-gold" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-xl font-bold tabular-nums sm:text-2xl",
											children: activeCount
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[10px] text-muted-foreground sm:text-xs",
											children: t("kpiVisibleInStore")
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border bg-card p-4 sm:p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5 text-gold" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-xl font-bold tabular-nums sm:text-2xl",
											children: outCount
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[10px] text-muted-foreground sm:text-xs",
											children: t("kpiOutOfStock")
										})
									]
								})
							]
						}),
						visibility.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "mt-4 rounded-xl bg-destructive/10 p-3 text-xs text-destructive",
							children: visibility.error instanceof Error ? visibility.error.message : "Error"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
							children: products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: cn("overflow-hidden rounded-2xl border bg-card", !product.is_active && "opacity-65"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-4 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: product.images[0],
											alt: product.name,
											width: 88,
											height: 110,
											loading: "lazy",
											className: "h-28 w-22 shrink-0 rounded-xl object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														dir: "ltr",
														className: "text-[10px] font-semibold tracking-wider",
														children: product.code
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: cn("text-[10px] font-bold", product.is_active ? "text-success" : "text-muted-foreground"),
														children: product.is_active ? t("visibleStatus") : t("hiddenStatus")
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "mt-2 truncate text-sm font-semibold",
													children: localizeProductName(product, locale)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-[10px] text-muted-foreground",
													children: [
														localizeCategory(product.category, locale),
														" ·",
														" ",
														localizeStatus(product.status, locale)
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-3 text-sm font-bold tabular-nums",
													children: formatMarketPrice(product.unit_price, "DZD", locale)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => copyLandingLink(product.code),
													className: "mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-gold hover:underline",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3" }),
														" ",
														t("copyLandingLink"),
														" (/p/",
														product.code,
														")"
													]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 border-t border-gold/25",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setPosterProduct(product),
											className: "flex h-10 items-center justify-center gap-1.5 border-e border-gold/25 bg-ink px-2 text-[11px] font-bold text-champagne transition hover:bg-ink/90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "size-3.5 text-gold" }), ui.promoPostBtn]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": `print-label-btn-${product.code}`,
											onClick: () => setLabelProduct(product),
											className: "flex h-10 items-center justify-center gap-1.5 bg-champagne/25 px-2 text-[11px] font-bold text-ink transition hover:bg-champagne/45",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "size-3.5 text-gold" }), ui.printLabelBtn]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 border-t",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isTrialExpired,
											onClick: () => {
												setEditing(product);
												setFormOpen(true);
											},
											className: "flex h-11 items-center justify-center gap-2 border-e text-xs hover:bg-muted disabled:opacity-50",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }),
												" ",
												t("editBtn")
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: visibility.isPending || isTrialExpired,
											onClick: () => visibility.mutate({ data: {
												token: session.token,
												id: product.id,
												is_active: !product.is_active
											} }),
											className: "flex h-11 items-center justify-center gap-2 text-xs hover:bg-muted disabled:opacity-50",
											children: [product.is_active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-3.5" }), product.is_active ? t("hideBtn") : t("showBtn")]
										})]
									})
								]
							}, product.id))
						})
					] }),
					activeTab === "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOrdersWorkbench, {
						token: session.token,
						canPrintBatch: canSeeOrders,
						refreshKey: summaryRefresh,
						onOrderMutated: () => setSummaryRefresh((n) => n + 1)
					}), canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 border-t pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-2 text-sm font-bold text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-4 text-gold" }),
								" ",
								t("advancedIntlShippingTools")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShippingPanel, {
							mode: "orders",
							products,
							token: session.token
						})]
					})] }),
					activeTab === "messages" && canSeeOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminChatInbox, {
						token: session.token,
						shopId: session.shopId,
						onUnreadChange: setUnreadMessagesCount
					}),
					activeTab === "customers" && canSeeFinance && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerLedgersPanel, {
						token: session.token,
						onMutated: () => setSummaryRefresh((n) => n + 1)
					}),
					activeTab === "shipping" && canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShippingPanel, {
						mode: "routes",
						products,
						token: session.token
					}),
					(activeTab === "reports" || activeTab === "security") && canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOperationsPanel, {
						mode: activeTab,
						token: session.token,
						canViewProfitAndCost
					}),
					activeTab === "pixels" && canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleSheetsSettingsCard, { token: session.token }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOperationsPanel, {
						mode: "pixels",
						token: session.token,
						canViewProfitAndCost
					})] }),
					activeTab === "staff" && canManageStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffAccountsPanel, { token: session.token })
				]
			}),
			canManageOperations && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminProductForm, {
				open: formOpen,
				product: editing,
				nextCode,
				nextOrder,
				token: session.token,
				canViewProfitAndCost,
				existingCodes: products.map((product) => product.code),
				onOpenChange: setFormOpen,
				onSaved: async (saved) => {
					setProducts((current) => {
						return (current.some((product) => product.id === saved.id) ? current.map((product) => product.id === saved.id ? saved : product) : [...current, saved]).sort((a, b) => a.sort_order - b.sort_order);
					});
					setFormOpen(false);
					setSummaryRefresh((n) => n + 1);
					await queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
				}
			}),
			canSeeOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectSaleDialog, {
					open: posOpen,
					token: session.token,
					onOpenChange: setPosOpen,
					onCompleted: ({ orderNumber, products: updatedProducts }) => {
						setProducts(updatedProducts);
						setSummaryRefresh((n) => n + 1);
						setPosReceiptOrder(orderNumber);
						queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickBarcodePosDialog, {
					open: quickPosOpen,
					onOpenChange: setQuickPosOpen,
					token: session.token,
					products,
					shopName: session.shopName ?? void 0,
					canViewProfitAndCost,
					onSaleCompleted: ({ products: updatedProducts }) => {
						setProducts(updatedProducts);
						setSummaryRefresh((n) => n + 1);
						queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
					},
					onOpenPrintReceipt: (orderNumber) => setPosReceiptOrder(orderNumber)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BonDeVenteDialog, {
					open: Boolean(posReceiptOrder),
					orderNumber: posReceiptOrder,
					token: session.token,
					onOpenChange: (open) => !open && setPosReceiptOrder(null),
					onUpdated: () => setSummaryRefresh((n) => n + 1)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostGeneratorDialog, {
				open: Boolean(posterProduct),
				product: posterProduct,
				shopId: session.shopId,
				shopName: session.shopName,
				token: session.token,
				onOpenChange: (open) => !open && setPosterProduct(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarcodeLabelDialog, {
				open: Boolean(labelProduct),
				product: labelProduct,
				shopName: session.shopName ?? void 0,
				onOpenChange: (open) => !open && setLabelProduct(null)
			})
		]
	});
}
//#endregion
export { User as a, Gift as c, Wallet as i, consumePendingMallOwnerSession as n, UserCheck as o, setPendingMallOwnerSession as r, RefreshCw as s, AdminDashboard as t };
