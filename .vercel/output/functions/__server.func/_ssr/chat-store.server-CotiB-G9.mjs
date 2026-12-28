import { randomUUID } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-store.server-CotiB-G9.js
var STORE_KEY = "__hadjerMallLiveChatStore";
function getStore() {
	const g = globalThis;
	if (!g[STORE_KEY]) g[STORE_KEY] = { threads: /* @__PURE__ */ new Map() };
	return g[STORE_KEY];
}
function makeThreadId(shopId, customerId, productCode) {
	return `${shopId}::${customerId}::${(productCode ?? "").trim().toUpperCase() || "GENERAL"}`;
}
function sendCustomerMessage(input) {
	const { threads } = getStore();
	const threadId = makeThreadId(input.shopId, input.customerId, input.product?.code);
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const existing = threads.get(threadId);
	if (existing && input.clientMessageId && existing.messages.some((m) => m.clientMessageId === input.clientMessageId)) return existing;
	const message = {
		id: randomUUID(),
		clientMessageId: input.clientMessageId,
		senderRole: "customer",
		senderName: input.customerName.trim() || "زبون",
		text: input.text.trim(),
		...input.imageUrl ? { imageUrl: input.imageUrl } : {},
		createdAt: now
	};
	if (existing) {
		const updated = {
			...existing,
			shopName: input.shopName || existing.shopName,
			customerName: input.customerName.trim() || existing.customerName,
			product: input.product ?? existing.product,
			messages: [...existing.messages, message],
			unreadBySeller: existing.unreadBySeller + 1,
			updatedAt: now
		};
		threads.set(threadId, updated);
		return updated;
	}
	const created = {
		id: threadId,
		shopId: input.shopId,
		shopName: input.shopName,
		customerId: input.customerId,
		customerName: input.customerName.trim() || "زبون",
		product: input.product ?? null,
		messages: [message],
		unreadBySeller: 1,
		createdAt: now,
		updatedAt: now
	};
	threads.set(threadId, created);
	return created;
}
function getCustomerThread(input) {
	const { threads } = getStore();
	const threadId = makeThreadId(input.shopId, input.customerId, input.productCode);
	return threads.get(threadId) ?? null;
}
function listShopThreads(shopId) {
	const { threads } = getStore();
	const list = Array.from(threads.values()).filter((thread) => thread.shopId === shopId).sort((a, b) => b.updatedAt > a.updatedAt ? 1 : -1);
	return {
		threads: list,
		totalUnread: list.reduce((sum, thread) => sum + thread.unreadBySeller, 0)
	};
}
function getShopUnreadCount(shopId) {
	const { threads } = getStore();
	let total = 0;
	for (const thread of threads.values()) if (thread.shopId === shopId) total += thread.unreadBySeller;
	return total;
}
function replyToShopThread(input) {
	const { threads } = getStore();
	const existing = threads.get(input.threadId);
	if (!existing || existing.shopId !== input.shopId) throw new Error("المحادثة غير موجودة أو لا تتبع هذا المحل");
	if (input.clientMessageId && existing.messages.some((m) => m.clientMessageId === input.clientMessageId)) return existing;
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const message = {
		id: randomUUID(),
		clientMessageId: input.clientMessageId,
		senderRole: "seller",
		senderName: input.sellerName.trim() || existing.shopName,
		text: input.text.trim(),
		...input.imageUrl ? { imageUrl: input.imageUrl } : {},
		createdAt: now
	};
	const updated = {
		...existing,
		messages: [...existing.messages, message],
		unreadBySeller: 0,
		updatedAt: now
	};
	threads.set(existing.id, updated);
	return updated;
}
function markShopThreadRead(input) {
	const { threads } = getStore();
	const existing = threads.get(input.threadId);
	if (!existing || existing.shopId !== input.shopId) return null;
	if (existing.unreadBySeller === 0) return existing;
	const updated = {
		...existing,
		unreadBySeller: 0
	};
	threads.set(existing.id, updated);
	return updated;
}
//#endregion
export { getCustomerThread, getShopUnreadCount, listShopThreads, markShopThreadRead, replyToShopThread, sendCustomerMessage };
