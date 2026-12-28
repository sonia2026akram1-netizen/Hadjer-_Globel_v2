import { createServerFn } from "@tanstack/react-start";
import {
  adminMarkThreadReadInputSchema,
  adminReplyThreadInputSchema,
  adminTokenInputSchema,
  getCustomerThreadInputSchema,
  sendCustomerMessageInputSchema,
} from "./chat";

export const sendCustomerChatMessage = createServerFn({ method: "POST" })
  .inputValidator(sendCustomerMessageInputSchema)
  .handler(async ({ data }) => {
    const { sendCustomerMessage } = await import("./chat-store.server");
    return sendCustomerMessage(data);
  });

export const getCustomerChatThread = createServerFn({ method: "GET" })
  .inputValidator(getCustomerThreadInputSchema)
  .handler(async ({ data }) => {
    const { getCustomerThread } = await import("./chat-store.server");
    return getCustomerThread(data);
  });

export const listAdminChatThreads = createServerFn({ method: "POST" })
  .inputValidator(adminTokenInputSchema)
  .handler(async ({ data }) => {
    const { assertShopSession } = await import("./commerce-repository.server");
    const { listShopThreads } = await import("./chat-store.server");
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    return listShopThreads(shopId);
  });

export const getAdminChatUnreadCount = createServerFn({ method: "POST" })
  .inputValidator(adminTokenInputSchema)
  .handler(async ({ data }) => {
    const { assertShopSession } = await import("./commerce-repository.server");
    const { getShopUnreadCount } = await import("./chat-store.server");
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    return { unreadCount: getShopUnreadCount(shopId) };
  });

export const replyAdminChatThread = createServerFn({ method: "POST" })
  .inputValidator(adminReplyThreadInputSchema)
  .handler(async ({ data }) => {
    const { assertShopSession } = await import("./commerce-repository.server");
    const { replyToShopThread } = await import("./chat-store.server");
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    return replyToShopThread({
      shopId,
      threadId: data.threadId,
      sellerName: session.shopName ?? session.displayName,
      text: data.text,
      imageUrl: data.imageUrl,
      clientMessageId: data.clientMessageId,
    });
  });

export const markAdminChatThreadRead = createServerFn({ method: "POST" })
  .inputValidator(adminMarkThreadReadInputSchema)
  .handler(async ({ data }) => {
    const { assertShopSession } = await import("./commerce-repository.server");
    const { markShopThreadRead, getShopUnreadCount } = await import("./chat-store.server");
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    const thread = markShopThreadRead({ shopId, threadId: data.threadId });
    return { thread, totalUnread: getShopUnreadCount(shopId) };
  });
