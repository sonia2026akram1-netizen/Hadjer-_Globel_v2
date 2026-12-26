import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PostGeneratorDialog, buildAdCaption } from "@/components/post-generator-dialog";
import { ProductPhotoStudioDialog } from "@/components/product-photo-studio-dialog";
import type { Product } from "@/lib/catalog";
import {
  getShopInitial,
  normalizeShopLogoKey,
  readStoredShopLogo,
  saveStoredShopLogo,
} from "@/lib/shop-logo";

const SAMPLE_PRODUCT: Product = {
  id: "prod-studio-1",
  code: "HH-99",
  name: "طقم بليزر ملكي مطرز",
  category: "clothing",
  subcategory: "women",
  fabric: "كريب تركي فاخر",
  colors: ["أسود", "ذهبي"],
  color_values: ["#252525", "#c6a15b"],
  series_sizes: "S / M / L / XL",
  pieces_per_series: 6,
  unit_price: 23400,
  retail_price: 4500,
  wholesale_price: 23400,
  sale_mode: "wholesale",
  status: "available",
  tags: ["new"],
  images: ["/api/images/sample.webp"],
  is_active: true,
  sort_order: 1,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

function mockCanvasContext() {
  const noop = () => {};
  const grad = { addColorStop: noop };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    () =>
      ({
        fillStyle: "",
        strokeStyle: "",
        lineWidth: 1,
        lineCap: "round",
        lineJoin: "round",
        font: "",
        textAlign: "center",
        textBaseline: "middle",
        direction: "rtl",
        filter: "",
        globalAlpha: 1,
        globalCompositeOperation: "source-over",
        shadowColor: "",
        shadowBlur: 0,
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        fillRect: noop,
        strokeRect: noop,
        clearRect: noop,
        beginPath: noop,
        closePath: noop,
        moveTo: noop,
        lineTo: noop,
        quadraticCurveTo: noop,
        arc: noop,
        ellipse: noop,
        fill: noop,
        stroke: noop,
        clip: noop,
        save: noop,
        restore: noop,
        drawImage: noop,
        fillText: noop,
        measureText: (txt: string) => ({ width: txt.length * 10 }),
        createLinearGradient: () => grad,
        createRadialGradient: () => grad,
      }) as unknown as CanvasRenderingContext2D,
  );
}

describe("ProductPhotoStudioDialog", () => {
  beforeEach(() => {
    mockCanvasContext();
  });

  it("renders all 4 studio background presets and lets the merchant switch between them", () => {
    render(
      <ProductPhotoStudioDialog
        open
        onOpenChange={() => {}}
        imageSrc="/api/images/sample.webp"
        productName={SAMPLE_PRODUCT.name}
        onSave={() => {}}
      />,
    );

    expect(screen.getByText("استوديو الخلفيات الذكي لتصوير السلعة")).toBeInTheDocument();
    const marbleBtn = screen.getByRole("button", { name: /خلفية رخامية فخمة/ });
    const beigeBtn = screen.getByRole("button", { name: /خلفية استوديو بيج ناعم/ });
    const boutiqueBtn = screen.getByRole("button", { name: /خلفية ديكور بوتيك عصري/ });
    const royalGoldBtn = screen.getByRole("button", { name: /خلفية ذهبية ملكية/ });

    expect(marbleBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(beigeBtn);
    expect(beigeBtn).toHaveAttribute("aria-pressed", "true");
    expect(marbleBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(boutiqueBtn);
    expect(boutiqueBtn).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(royalGoldBtn);
    expect(royalGoldBtn).toHaveAttribute("aria-pressed", "true");

    expect(screen.getByText("الإضاءة")).toBeInTheDocument();
    expect(screen.getByText("الظل حول المنتج")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /حفظ كصورة رئيسية للموديل/ })).toBeInTheDocument();
  });
});

describe("PostGeneratorDialog", () => {
  beforeEach(() => {
    mockCanvasContext();
    window.localStorage.clear();
  });

  it("computes shop initial fallbacks accurately", () => {
    expect(getShopInitial("بوتيك الأناقة")).toBe("ب");
    expect(getShopInitial("maison lumiere")).toBe("M");
    expect(getShopInitial("   ")).toBe("ه");
  });

  it("builds a complete Arabic promotional caption with product, code, price, and shop name", () => {
    const caption = buildAdCaption(SAMPLE_PRODUCT, "بوتيك الأناقة", "https://example.com/p/HH-99");
    expect(caption).toContain("هاجر مول العالمي");
    expect(caption).toContain("بوتيك الأناقة");
    expect(caption).toContain("HH-99");
    expect(caption).toContain("طقم بليزر ملكي مطرز");
    expect(caption).toContain("دج");
  });

  it("shows fallback golden initial and upload button when no logo is saved yet", () => {
    render(
      <PostGeneratorDialog
        open
        onOpenChange={() => {}}
        product={SAMPLE_PRODUCT}
        shopId="shop-1"
        shopName="بوتيك الأناقة"
      />,
    );

    expect(screen.getByText("ب")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /رفع شعار المحل/ })).toBeInTheDocument();
    expect(screen.getByText("صانع المنشورات الإعلانية الجاهزة")).toBeInTheDocument();

    const storyBtn = screen.getByRole("button", { name: /ستوري واتساب/ });
    fireEvent.click(storyBtn);
    expect(storyBtn).toHaveAttribute("aria-pressed", "true");

    expect(screen.getByRole("button", { name: /تحميل الصورة/ })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /مشاركة مباشرة على مواقع التواصل/ }),
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue(/بوتيك الأناقة/)).toBeInTheDocument();
  });

  it("loads stored shop logo automatically and lets the merchant remove it back to initial", () => {
    const key = normalizeShopLogoKey("shop-2", "دار الأميرة");
    const sampleLogo = "data:image/png;base64,iVBORw0KGgo=";
    saveStoredShopLogo(key, sampleLogo);
    expect(readStoredShopLogo(key)).toBe(sampleLogo);

    render(
      <PostGeneratorDialog
        open
        onOpenChange={() => {}}
        product={SAMPLE_PRODUCT}
        shopId="shop-2"
        shopName="دار الأميرة"
      />,
    );

    expect(screen.getByRole("button", { name: /تغيير الشعار/ })).toBeInTheDocument();
    expect(screen.getByAltText("دار الأميرة")).toHaveAttribute("src", sampleLogo);

    fireEvent.click(screen.getByRole("button", { name: "حذف شعار المحل" }));
    expect(readStoredShopLogo(key)).toBeNull();
    expect(screen.getByText("د")).toBeInTheDocument();
  });
});
