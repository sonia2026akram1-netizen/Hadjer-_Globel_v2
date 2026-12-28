import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { a as adminTokenInputSchema, h as sendCustomerMessageInputSchema, i as adminReplyThreadInputSchema, l as getCustomerThreadInputSchema, r as adminMarkThreadReadInputSchema } from "./chat-mewYge3m.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat.functions-DJqu2Q9A.js
var sendCustomerChatMessage_createServerFn_handler = createServerRpc({
	id: "835db27737356843fc9592cede0d968726844d8ed4a865aead6909dd1b925bb5",
	name: "sendCustomerChatMessage",
	filename: "src/lib/chat.functions.ts"
}, (opts) => sendCustomerChatMessage.__executeServer(opts));
var sendCustomerChatMessage = createServerFn({ method: "POST" }).inputValidator(sendCustomerMessageInputSchema).handler(sendCustomerChatMessage_createServerFn_handler, async ({ data }) => {
	const { sendCustomerMessage } = await import("./chat-store.server-CotiB-G9.mjs");
	return sendCustomerMessage(data);
});
var getCustomerChatThread_createServerFn_handler = createServerRpc({
	id: "28a38238030f7a87fe03a6728d1dbe4b641a4e4bf4b9950a35bd2f4eb39118d4",
	name: "getCustomerChatThread",
	filename: "src/lib/chat.functions.ts"
}, (opts) => getCustomerChatThread.__executeServer(opts));
var getCustomerChatThread = createServerFn({ method: "GET" }).inputValidator(getCustomerThreadInputSchema).handler(getCustomerChatThread_createServerFn_handler, async ({ data }) => {
	const { getCustomerThread } = await import("./chat-store.server-CotiB-G9.mjs");
	return getCustomerThread(data);
});
var listAdminChatThreads_createServerFn_handler = createServerRpc({
	id: "6372318e05b57bf1b34052e88156184f0346d0b63ada10986311ea9ed27bed14",
	name: "listAdminChatThreads",
	filename: "src/lib/chat.functions.ts"
}, (opts) => listAdminChatThreads.__executeServer(opts));
var listAdminChatThreads = createServerFn({ method: "POST" }).inputValidator(adminTokenInputSchema).handler(listAdminChatThreads_createServerFn_handler, async ({ data }) => {
	const { assertShopSession } = await import("./ssr.mjs").then((n) => n.K).then((n) => n.c);
	const { listShopThreads } = await import("./chat-store.server-CotiB-G9.mjs");
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return listShopThreads(shopId);
});
var getAdminChatUnreadCount_createServerFn_handler = createServerRpc({
	id: "8bb11deec1ec97536742008a7b26c87535a59707a213a2e7efaeeb1ef2c02d06",
	name: "getAdminChatUnreadCount",
	filename: "src/lib/chat.functions.ts"
}, (opts) => getAdminChatUnreadCount.__executeServer(opts));
var getAdminChatUnreadCount = createServerFn({ method: "POST" }).inputValidator(adminTokenInputSchema).handler(getAdminChatUnreadCount_createServerFn_handler, async ({ data }) => {
	const { assertShopSession } = await import("./ssr.mjs").then((n) => n.K).then((n) => n.c);
	const { getShopUnreadCount } = await import("./chat-store.server-CotiB-G9.mjs");
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return { unreadCount: getShopUnreadCount(shopId) };
});
var replyAdminChatThread_createServerFn_handler = createServerRpc({
	id: "d8d4629d0bea7bb487853e6ef02f8da792db1c81898ce4316bcf9e916082d85c",
	name: "replyAdminChatThread",
	filename: "src/lib/chat.functions.ts"
}, (opts) => replyAdminChatThread.__executeServer(opts));
var replyAdminChatThread = createServerFn({ method: "POST" }).inputValidator(adminReplyThreadInputSchema).handler(replyAdminChatThread_createServerFn_handler, async ({ data }) => {
	const { assertShopSession } = await import("./ssr.mjs").then((n) => n.K).then((n) => n.c);
	const { replyToShopThread } = await import("./chat-store.server-CotiB-G9.mjs");
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return replyToShopThread({
		shopId,
		threadId: data.threadId,
		sellerName: session.shopName ?? session.displayName,
		text: data.text,
		imageUrl: data.imageUrl,
		clientMessageId: data.clientMessageId
	});
});
var markAdminChatThreadRead_createServerFn_handler = createServerRpc({
	id: "11e8de4f21ff33bc4e44e06cc02e81ee603eb944894aa1660dc6b783e2006499",
	name: "markAdminChatThreadRead",
	filename: "src/lib/chat.functions.ts"
}, (opts) => markAdminChatThreadRead.__executeServer(opts));
var markAdminChatThreadRead = createServerFn({ method: "POST" }).inputValidator(adminMarkThreadReadInputSchema).handler(markAdminChatThreadRead_createServerFn_handler, async ({ data }) => {
	const { assertShopSession } = await import("./ssr.mjs").then((n) => n.K).then((n) => n.c);
	const { markShopThreadRead, getShopUnreadCount } = await import("./chat-store.server-CotiB-G9.mjs");
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return {
		thread: markShopThreadRead({
			shopId,
			threadId: data.threadId
		}),
		totalUnread: getShopUnreadCount(shopId)
	};
});
//#endregion
export { getAdminChatUnreadCount_createServerFn_handler, getCustomerChatThread_createServerFn_handler, listAdminChatThreads_createServerFn_handler, markAdminChatThreadRead_createServerFn_handler, replyAdminChatThread_createServerFn_handler, sendCustomerChatMessage_createServerFn_handler };
