import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import { MarketProvider } from "@/components/market-provider";
import { QuickView } from "@/components/quick-view";
import { SellerChatDialog } from "@/components/seller-chat-dialog";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { StoreProvider } from "@/components/store-provider";
import type { Product } from "@/lib/catalog";
import { CUSTOMER_QUICK_REPLIES, sendCustomerMessageInputSchema } from "@/lib/chat";
import {
  getCustomerThread,
  getShopUnreadCount,
  listShopThreads,
  markShopThreadRead,
  replyToShopThread,
  resetChatStoreForTests,
  sendCustomerMessage,
} from "@/lib/chat-store.server";

const TEST_PRODUCT: Product = {
  id: "prod-chat-1",
  code: "HH-55",
  name: "قفطان عصري فاخر",
  category: "clothing",
  subcategory: "women",
  fabric: "ساتان حريري",
  colors: ["ذهبي", "أسود"],
  color_values: ["#c6a15b", "#18140f"],
  series_sizes: "S / M / L / XL",
  pieces_per_series: 6,
  unit_price: 19500,
  retail_price: 3800,
  wholesale_price: 19500,
  sale_mode: "wholesale",
  status: "available",
  tags: ["new"],
  images: ["/api/images/sample.webp"],
  is_active: true,
  sort_order: 1,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

describe("Live Chat server store", () => {
  beforeEach(() => {
    resetChatStoreForTests();
  });

  it("includes required Arabic quick-reply prompts", () => {
    expect(CUSTOMER_QUICK_REPLIES).toContain("هل يتوفر هذا اللون؟");
    expect(CUSTOMER_QUICK_REPLIES).toContain("كم سعر الجملة؟");
  });

  it("creates product-scoped threads, enforces idempotency, isolates shops, and tracks unread counts", () => {
    const first = sendCustomerMessage({
      shopId: "dar-hadjer-dz",
      shopName: "دار هاجر للأزياء",
      customerId: "cust-123456",
      customerName: "أمينة",
      text: "هل يتوفر هذا اللون؟",
      clientMessageId: "c-1",
      product: {
        code: "HH-55",
        name: "قفطان عصري فاخر",
        image: "/api/images/sample.webp",
        unitPrice: 19500,
      },
    });
    expect(first.unreadBySeller).toBe(1);
    expect(first.product?.code).toBe("HH-55");

    // Duplicate clientMessageId must not duplicate message or inflate unread count
    const retry = sendCustomerMessage({
      shopId: "dar-hadjer-dz",
      shopName: "دار هاجر للأزياء",
      customerId: "cust-123456",
      customerName: "أمينة",
      text: "هل يتوفر هذا اللون؟",
      clientMessageId: "c-1",
      product: {
        code: "HH-55",
        name: "قفطان عصري فاخر",
        image: "/api/images/sample.webp",
        unitPrice: 19500,
      },
    });
    expect(retry.messages).toHaveLength(1);
    expect(retry.unreadBySeller).toBe(1);

    // Second customer message increments unread count
    sendCustomerMessage({
      shopId: "dar-hadjer-dz",
      shopName: "دار هاجر للأزياء",
      customerId: "cust-123456",
      customerName: "أمينة",
      text: "كم سعر الجملة؟",
      clientMessageId: "c-2",
      product: {
        code: "HH-55",
        name: "قفطان عصري فاخر",
        image: "/api/images/sample.webp",
        unitPrice: 19500,
      },
    });
    expect(getShopUnreadCount("dar-hadjer-dz")).toBe(2);

    // Shop isolation: another shop cannot see or reply to dar-hadjer-dz thread
    expect(listShopThreads("other-shop").threads).toHaveLength(0);
    expect(() =>
      replyToShopThread({
        shopId: "other-shop",
        threadId: first.id,
        sellerName: "محل آخر",
        text: "اختراق",
      }),
    ).toThrow();

    // Mark as read clears unread count
    markShopThreadRead({ shopId: "dar-hadjer-dz", threadId: first.id });
    expect(getShopUnreadCount("dar-hadjer-dz")).toBe(0);

    // Seller reply is visible back to customer
    replyToShopThread({
      shopId: "dar-hadjer-dz",
      threadId: first.id,
      sellerName: "دار هاجر للأزياء",
      text: "نعم، متوفر حالياً ✓",
      clientMessageId: "s-1",
    });

    const customerView = getCustomerThread({
      shopId: "dar-hadjer-dz",
      customerId: "cust-123456",
      productCode: "HH-55",
    });
    expect(customerView?.messages).toHaveLength(3);
    expect(customerView?.messages[2]?.senderRole).toBe("seller");
    expect(customerView?.messages[2]?.text).toBe("نعم، متوفر حالياً ✓");
  });

  it("supports image-only customer messages and validates image data URLs", () => {
    const validImg = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ==";
    const parsed = sendCustomerMessageInputSchema.parse({
      shopId: "dar-hadjer-dz",
      shopName: "دار هاجر للأزياء",
      customerId: "cust-img-1234",
      text: "",
      imageUrl: validImg,
    });
    expect(parsed.imageUrl).toBe(validImg);

    const saved = sendCustomerMessage({
      shopId: "dar-hadjer-dz",
      shopName: "دار هاجر للأزياء",
      customerId: "cust-img-1234",
      customerName: "زبون",
      text: "",
      imageUrl: validImg,
      clientMessageId: "img-1",
    });
    expect(saved.messages[0]?.imageUrl).toBe(validImg);

    // Reject empty text with no image
    expect(() =>
      sendCustomerMessageInputSchema.parse({
        shopId: "dar-hadjer-dz",
        shopName: "دار هاجر للأزياء",
        customerId: "cust-img-1234",
        text: "   ",
      }),
    ).toThrow();

    // Reject unsafe non-image URI
    expect(() =>
      sendCustomerMessageInputSchema.parse({
        shopId: "dar-hadjer-dz",
        shopName: "دار هاجر للأزياء",
        customerId: "cust-img-1234",
        text: "",
        imageUrl: "javascript:alert(1)",
      }),
    ).toThrow();
  });
});

describe("QuickView live chat trigger", () => {
  it("renders the 💬 تواصل مع البائع button inside the product details modal", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <MarketProvider>
            <ShippingConfigProvider>
              <StoreProvider>
                <QuickView product={TEST_PRODUCT} onClose={() => {}} />
              </StoreProvider>
            </ShippingConfigProvider>
          </MarketProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    expect(screen.getByTestId("quickview-chat-seller-btn")).toHaveTextContent("تواصل مع البائع");
  });

  it("renders SellerChatDialog auth gate when signed out and full chat UI when signed in", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const authModule = await import("@/components/customer-auth-provider");
    const supabaseChat = await import("@/lib/supabase-chat");
    const { vi } = await import("vitest");

    // 1. Validate schemas
    expect(
      supabaseChat.customerSignUpSchema.safeParse({
        name: "أمينة",
        email: "amina@example.com",
        password: "secret",
      }).success,
    ).toBe(true);
    expect(
      supabaseChat.customerSignUpSchema.safeParse({
        name: "أ",
        email: "not-an-email",
        password: "123",
      }).success,
    ).toBe(false);
    expect(supabaseChat.isSafeChatImageSrc("javascript:alert(1)")).toBe(false);
    expect(
      supabaseChat.isSafeChatImageSrc(
        "https://example.supabase.co/storage/v1/object/sign/chat-images/x.jpg",
      ),
    ).toBe(true);

    // 2. Signed-out visitor with Supabase configured sees Name/Email/Password auth gate + Forgot Password
    const authSpy = vi.spyOn(authModule, "useCustomerAuth").mockReturnValue({
      user: null,
      customerName: "",
      loading: false,
      configured: true,
      isPasswordRecovery: false,
      signOut: vi.fn(async () => {}),
      refreshProfile: vi.fn(async () => {}),
    });

    const { rerender } = render(
      <QueryClientProvider client={queryClient}>
        <SellerChatDialog
          open
          onOpenChange={() => {}}
          shopId="dar-hadjer-dz"
          shopName="دار هاجر للأزياء"
          product={{
            code: TEST_PRODUCT.code,
            name: TEST_PRODUCT.name,
            image: TEST_PRODUCT.images[0] ?? "",
            unitPrice: TEST_PRODUCT.unit_price,
          }}
        />
      </QueryClientProvider>,
    );

    expect(screen.getByTestId("chat-product-context")).toHaveTextContent("تستفسر عن هذا المنتج:");
    expect(screen.getByTestId("chat-auth-gate")).toBeInTheDocument();
    expect(screen.getByLabelText("الاسم الكامل")).toBeInTheDocument();
    expect(screen.getByLabelText("البريد الإلكتروني")).toBeInTheDocument();
    expect(screen.getByLabelText("كلمة السر")).toBeInTheDocument();
    expect(screen.getByText(/لا يظهر بريدك الإلكتروني أبداً/)).toBeInTheDocument();

    // Switch to Sign In tab -> shows Forgot Password link
    screen.getByTestId("chat-auth-tab-signin").click();
    expect(await screen.findByText("نسيت كلمة السر؟")).toBeInTheDocument();

    // 3. Signed-in customer sees the chat composer, photo button, and sign-out button
    vi.spyOn(supabaseChat, "loadCustomerChatThread").mockResolvedValue(null);
    authSpy.mockReturnValue({
      user: { id: "user-123" } as never,
      customerName: "أمينة بن علي",
      loading: false,
      configured: true,
      isPasswordRecovery: false,
      signOut: vi.fn(async () => {}),
      refreshProfile: vi.fn(async () => {}),
    });

    rerender(
      <QueryClientProvider client={queryClient}>
        <SellerChatDialog
          open
          onOpenChange={() => {}}
          shopId="dar-hadjer-dz"
          shopName="دار هاجر للأزياء"
          product={{
            code: TEST_PRODUCT.code,
            name: TEST_PRODUCT.name,
            image: TEST_PRODUCT.images[0] ?? "",
            unitPrice: TEST_PRODUCT.unit_price,
          }}
        />
      </QueryClientProvider>,
    );

    expect(screen.getByTestId("chat-signout-btn")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("اكتب رسالتك هنا...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "إرسال صورة" })).toBeInTheDocument();
    expect(screen.getByLabelText("اختيار صورة للإرسال")).toHaveAttribute("accept", "image/*");
    expect(screen.getByRole("button", { name: "إرسال" })).toBeInTheDocument();
    expect(
      await screen.findByText("اكتب رسالتك أو أرسل صورة بالأسفل وسيرد عليك صاحب المحل مباشرة."),
    ).toBeInTheDocument();
    authSpy.mockRestore();
  });
});
