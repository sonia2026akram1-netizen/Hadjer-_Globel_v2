import { randomUUID } from "node:crypto";
import type { ChatMessage, ChatProductContext, ChatThread } from "./chat";

type ChatStoreState = {
  threads: Map<string, ChatThread>;
};

const STORE_KEY = "__hadjerMallLiveChatStore";

function getStore(): ChatStoreState {
  const g = globalThis as typeof globalThis & { [STORE_KEY]?: ChatStoreState };
  if (!g[STORE_KEY]) {
    g[STORE_KEY] = { threads: new Map() };
  }
  return g[STORE_KEY];
}

function makeThreadId(shopId: string, customerId: string, productCode?: string): string {
  const cleanCode = (productCode ?? "").trim().toUpperCase() || "GENERAL";
  return `${shopId}::${customerId}::${cleanCode}`;
}

export function sendCustomerMessage(input: {
  shopId: string;
  shopName: string;
  customerId: string;
  customerName: string;
  text: string;
  imageUrl?: string | undefined;
  clientMessageId?: string | undefined;
  product?: ChatProductContext | null | undefined;
}): ChatThread {
  const { threads } = getStore();
  const threadId = makeThreadId(input.shopId, input.customerId, input.product?.code);
  const now = new Date().toISOString();
  const existing = threads.get(threadId);

  if (
    existing &&
    input.clientMessageId &&
    existing.messages.some((m) => m.clientMessageId === input.clientMessageId)
  ) {
    return existing;
  }

  const message: ChatMessage = {
    id: randomUUID(),
    clientMessageId: input.clientMessageId,
    senderRole: "customer",
    senderName: input.customerName.trim() || "زبون",
    text: input.text.trim(),
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    createdAt: now,
  };

  if (existing) {
    const updated: ChatThread = {
      ...existing,
      shopName: input.shopName || existing.shopName,
      customerName: input.customerName.trim() || existing.customerName,
      product: input.product ?? existing.product,
      messages: [...existing.messages, message],
      unreadBySeller: existing.unreadBySeller + 1,
      updatedAt: now,
    };
    threads.set(threadId, updated);
    return updated;
  }

  const created: ChatThread = {
    id: threadId,
    shopId: input.shopId,
    shopName: input.shopName,
    customerId: input.customerId,
    customerName: input.customerName.trim() || "زبون",
    product: input.product ?? null,
    messages: [message],
    unreadBySeller: 1,
    createdAt: now,
    updatedAt: now,
  };
  threads.set(threadId, created);
  return created;
}

export function getCustomerThread(input: {
  shopId: string;
  customerId: string;
  productCode?: string | undefined;
}): ChatThread | null {
  const { threads } = getStore();
  const threadId = makeThreadId(input.shopId, input.customerId, input.productCode);
  return threads.get(threadId) ?? null;
}

export function listShopThreads(shopId: string): {
  threads: ChatThread[];
  totalUnread: number;
} {
  const { threads } = getStore();
  const list = Array.from(threads.values())
    .filter((thread) => thread.shopId === shopId)
    .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1));
  const totalUnread = list.reduce((sum, thread) => sum + thread.unreadBySeller, 0);
  return { threads: list, totalUnread };
}

export function getShopUnreadCount(shopId: string): number {
  const { threads } = getStore();
  let total = 0;
  for (const thread of threads.values()) {
    if (thread.shopId === shopId) total += thread.unreadBySeller;
  }
  return total;
}

export function replyToShopThread(input: {
  shopId: string;
  threadId: string;
  sellerName: string;
  text: string;
  imageUrl?: string | undefined;
  clientMessageId?: string | undefined;
}): ChatThread {
  const { threads } = getStore();
  const existing = threads.get(input.threadId);
  if (!existing || existing.shopId !== input.shopId) {
    throw new Error("المحادثة غير موجودة أو لا تتبع هذا المحل");
  }

  if (
    input.clientMessageId &&
    existing.messages.some((m) => m.clientMessageId === input.clientMessageId)
  ) {
    return existing;
  }

  const now = new Date().toISOString();
  const message: ChatMessage = {
    id: randomUUID(),
    clientMessageId: input.clientMessageId,
    senderRole: "seller",
    senderName: input.sellerName.trim() || existing.shopName,
    text: input.text.trim(),
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    createdAt: now,
  };

  const updated: ChatThread = {
    ...existing,
    messages: [...existing.messages, message],
    unreadBySeller: 0,
    updatedAt: now,
  };
  threads.set(existing.id, updated);
  return updated;
}

export function markShopThreadRead(input: { shopId: string; threadId: string }): ChatThread | null {
  const { threads } = getStore();
  const existing = threads.get(input.threadId);
  if (!existing || existing.shopId !== input.shopId) return null;
  if (existing.unreadBySeller === 0) return existing;
  const updated: ChatThread = {
    ...existing,
    unreadBySeller: 0,
  };
  threads.set(existing.id, updated);
  return updated;
}

export function resetChatStoreForTests(): void {
  getStore().threads.clear();
}
