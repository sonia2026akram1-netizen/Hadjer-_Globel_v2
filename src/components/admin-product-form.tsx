import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Camera,
  ImagePlus,
  LoaderCircle,
  Plus,
  QrCode,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  getAdminProductCostMap,
  upsertAdminProduct,
  uploadAdminProductImage,
} from "@/lib/admin.functions";
import {
  categoryOptions,
  clothingSubcategoryOptions,
  highlightOptions,
  saleModeLabels,
  statusLabels,
  type Product,
  type SaleMode,
} from "@/lib/catalog";
import { buildQrDataUrl, generateRandomModelCode } from "@/lib/barcode";
import { compressImageFile, formatBytesCompact } from "@/lib/image-compress";
import { getDefaultProductWeightKg } from "@/lib/shipping";
import {
  localizeCategory,
  localizeHighlightTag,
  localizeSaleMode,
  localizeStatus,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import { Code128BarcodeSvg } from "./barcode-label-dialog";
import { CameraCaptureDialog } from "./camera-capture-dialog";
import { useLanguage } from "./language-provider";
import { ProductPhotoStudioDialog } from "./product-photo-studio-dialog";
import { useShippingConfig } from "./shipping-config-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

const colorDefaults: Record<string, string> = {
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
  شامبين: "#d5bc8c",
};

const VALID_CATEGORIES = ["clothing", "cosmetics", "kitchenware", "home_decor"] as const;
const LEGACY_CLOTHING_SUBS = ["women", "kids", "pajamas", "aprons"] as const;

type ProductCategory = (typeof VALID_CATEGORIES)[number];

type FormState = {
  code: string;
  name: string;
  name_fr: string;
  name_en: string;
  category: ProductCategory;
  subcategory: string;
  fabric: string;
  colorsText: string;
  series_sizes: string;
  pieces_per_series: string;
  sale_mode: SaleMode;
  unit_price: string;
  purchase_cost_dzd: string;
  retail_price: string;
  wholesale_price: string;
  status: "new" | "available" | "out_of_stock";
  tags: Array<"new" | "bestseller" | "series" | "season">;
  images: string[];
  sort_order: string;
  weight_kg: string;
};

function normalizeCategoryAndSub(product: Product): {
  category: ProductCategory;
  subcategory: string;
} {
  if ((VALID_CATEGORIES as readonly string[]).includes(product.category)) {
    return {
      category: product.category as ProductCategory,
      subcategory: product.subcategory ?? "",
    };
  }
  if ((LEGACY_CLOTHING_SUBS as readonly string[]).includes(product.category)) {
    return {
      category: "clothing",
      subcategory: product.category,
    };
  }
  return { category: "clothing", subcategory: "women" };
}

function makeForm(
  product: Product | null,
  nextCode: string,
  nextOrder: number,
  existingWeightKg?: number,
): FormState {
  if (!product) {
    return {
      code: nextCode,
      name: "",
      name_fr: "",
      name_en: "",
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
      weight_kg: String(getDefaultProductWeightKg("clothing", "women")),
    };
  }
  const { category, subcategory } = normalizeCategoryAndSub(product);
  const derivedWholesale =
    product.wholesale_price ??
    (product.unit_price > 0 ? product.unit_price * Math.max(1, product.pieces_per_series) : null);
  return {
    code: product.code,
    name: product.name,
    name_fr: product.name_fr ?? "",
    name_en: product.name_en ?? "",
    category,
    subcategory,
    fabric: product.fabric,
    colorsText: product.colors
      .map((color, index) => `${color}:${product.color_values[index] ?? "#c7b494"}`)
      .join(", "),
    series_sizes: product.series_sizes,
    pieces_per_series: String(product.pieces_per_series),
    sale_mode: product.sale_mode,
    unit_price: String(product.unit_price),
    purchase_cost_dzd: "",
    retail_price: product.retail_price ? String(product.retail_price) : "",
    wholesale_price: derivedWholesale ? String(derivedWholesale) : "",
    status: product.status,
    tags: product.tags as FormState["tags"],
    images: product.images,
    sort_order: String(product.sort_order),
    weight_kg: String(existingWeightKg ?? getDefaultProductWeightKg(category, subcategory)),
  };
}

export function AdminProductForm({
  open,
  product,
  nextCode,
  nextOrder,
  token,
  existingCodes = [],
  onOpenChange,
  onSaved,
}: {
  open: boolean;
  product: Product | null;
  nextCode: string;
  nextOrder: number;
  token: string;
  existingCodes?: string[];
  onOpenChange: (open: boolean) => void;
  onSaved: (product: Product) => void;
}) {
  const { dir, locale, t } = useLanguage();
  const { getProductMeta, refreshConfig } = useShippingConfig();
  const initialWeight = product ? getProductMeta(product).weightKg : undefined;
  const [form, setForm] = useState<FormState>(() =>
    makeForm(product, nextCode, nextOrder, initialWeight),
  );
  const [imageLink, setImageLink] = useState("");
  const [localError, setLocalError] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const [compressionNote, setCompressionNote] = useState("");
  const [qrPreviewUrl, setQrPreviewUrl] = useState("");
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const saveAsPrimaryRef = useRef(false);

  useEffect(() => {
    const cleaned = form.code.trim().toUpperCase();
    if (!open || cleaned.length < 2) {
      setQrPreviewUrl("");
      return undefined;
    }
    let active = true;
    void buildQrDataUrl(cleaned, { width: 160, margin: 1 })
      .then((url) => {
        if (active) setQrPreviewUrl(url);
      })
      .catch(() => {
        if (active) setQrPreviewUrl("");
      });
    return () => {
      active = false;
    };
  }, [open, form.code]);

  const saveFn = useServerFn(upsertAdminProduct);
  const uploadFn = useServerFn(uploadAdminProductImage);
  const costMapFn = useServerFn(getAdminProductCostMap);
  const save = useMutation({
    mutationFn: saveFn,
    onSuccess: (savedProduct) => {
      void refreshConfig();
      onSaved(savedProduct);
    },
  });
  const upload = useMutation({
    mutationFn: uploadFn,
    onSuccess: (result) => {
      const asPrimary = saveAsPrimaryRef.current;
      saveAsPrimaryRef.current = false;
      setForm((current) => ({
        ...current,
        images: asPrimary ? [result.url, ...current.images] : [...current.images, result.url],
      }));
    },
    onError: () => {
      saveAsPrimaryRef.current = false;
    },
  });

  useEffect(() => {
    if (open) {
      const weightKg = product ? getProductMeta(product).weightKg : undefined;
      setForm(makeForm(product, nextCode, nextOrder, weightKg));
      setImageLink("");
      setLocalError("");
      setCompressionNote("");
      setCameraOpen(false);
      setStudioOpen(false);
      saveAsPrimaryRef.current = false;
      save.reset();
      upload.reset();
      if (product) {
        let active = true;
        void costMapFn({ data: { token } })
          .then((map) => {
            if (!active) return;
            const entry = map[product.code.toUpperCase()];
            if (entry && Number.isFinite(entry.purchaseCostDzd)) {
              setForm((prev) => ({
                ...prev,
                purchase_cost_dzd: String(entry.purchaseCostDzd),
              }));
            }
          })
          .catch(() => {
            // Leave empty gracefully if fetch fails
          });
        return () => {
          active = false;
        };
      }
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, product, nextCode, nextOrder]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const uploadProcessedFile = (file: File, note: string, asPrimary = false) => {
    setLocalError("");
    setCompressionNote(note);
    saveAsPrimaryRef.current = asPrimary;
    const data = new FormData();
    data.set("token", token);
    data.set("file", file);
    upload.mutate({ data });
  };

  const handleFileSelected = async (rawFile: File | undefined) => {
    if (!rawFile) return;
    setLocalError("");
    setCompressing(true);
    try {
      const result = await compressImageFile(rawFile, { maxDimension: 1280, quality: 0.82 });
      const note = result.wasCompressed
        ? `${formatBytesCompact(result.originalBytes)} → ${formatBytesCompact(result.compressedBytes)}`
        : `${formatBytesCompact(result.compressedBytes)}`;
      uploadProcessedFile(result.file, note);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : t("uploadingLabel"));
    } finally {
      setCompressing(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setLocalError("");
    const colorParts = form.colorsText
      .split(/[,،\n]/)
      .map((part) => part.trim())
      .filter(Boolean);
    const colors = colorParts.map((part) => part.split(":")[0]!.trim());
    const colorValues = colorParts.map((part) => {
      const explicit = part.match(/#[0-9a-fA-F]{6}/)?.[0];
      return explicit ?? colorDefaults[part.trim()] ?? "#c7b494";
    });
    const imageLinks = imageLink
      .split(/\n/)
      .map((link) => link.trim())
      .filter(Boolean);

    const pieces = Math.max(1, Math.round(Number(form.pieces_per_series) || 1));
    const unitPriceRaw = Math.max(0, Math.round(Number(form.unit_price) || 0));
    const retailPriceNum = form.retail_price.trim()
      ? Math.round(Number(form.retail_price))
      : form.sale_mode !== "wholesale" && unitPriceRaw > 0
        ? unitPriceRaw
        : null;
    const wholesalePriceNum = form.wholesale_price.trim()
      ? Math.round(Number(form.wholesale_price))
      : form.sale_mode !== "retail" && unitPriceRaw > 0
        ? unitPriceRaw * pieces
        : null;

    const parsedWeight = Number(form.weight_kg);
    const weightKg =
      Number.isFinite(parsedWeight) && parsedWeight >= 0.05
        ? Math.min(50, Number(parsedWeight.toFixed(2)))
        : getDefaultProductWeightKg(form.category, form.subcategory);

    const parsedCost = form.purchase_cost_dzd.trim()
      ? Math.max(0, Math.round(Number(form.purchase_cost_dzd) || 0))
      : undefined;

    save.mutate({
      data: {
        token,
        product: {
          ...(product ? { id: product.id } : {}),
          code: form.code,
          name: form.name,
          name_fr: form.name_fr.trim() ? form.name_fr.trim() : null,
          name_en: form.name_en.trim() ? form.name_en.trim() : null,
          category: form.category,
          subcategory: form.category === "clothing" ? form.subcategory : "",
          fabric: form.fabric,
          colors,
          color_values: colorValues,
          series_sizes: form.series_sizes,
          pieces_per_series: pieces,
          unit_price:
            unitPriceRaw ||
            (wholesalePriceNum ? Math.round(wholesalePriceNum / pieces) : (retailPriceNum ?? 0)),
          retail_price: form.sale_mode === "wholesale" ? null : retailPriceNum,
          wholesale_price: form.sale_mode === "retail" ? null : wholesalePriceNum,
          sale_mode: form.sale_mode,
          status: form.status,
          tags: form.tags,
          images: [...form.images, ...imageLinks],
          sort_order: Math.max(0, Math.round(Number(form.sort_order) || 0)),
          weight_kg: weightKg,
          ...(parsedCost !== undefined ? { purchase_cost_dzd: parsedCost } : {}),
        },
      },
    });
  };

  const isBusyImage = compressing || upload.isPending;
  const error =
    localError ||
    (save.error instanceof Error ? save.error.message : "") ||
    (upload.error instanceof Error ? upload.error.message : "");

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="max-h-[94svh] w-[calc(100%-1rem)] max-w-3xl overflow-y-auto rounded-3xl p-5 sm:p-7"
          dir={dir}
        >
          <DialogHeader className="text-start">
            <DialogTitle>
              {product ? `${t("productFormEditTitle")} ${product.code}` : t("productFormAddTitle")}
            </DialogTitle>
            <DialogDescription>{t("productFormDesc")}</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="product-code">{t("productCodeField")} / الباركود</Label>
                <button
                  type="button"
                  onClick={() => set("code", generateRandomModelCode(existingCodes))}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-gold hover:underline"
                >
                  <RefreshCw className="size-3" /> توليد تلقائي
                </button>
              </div>
              <Input
                id="product-code"
                dir="ltr"
                required
                value={form.code}
                onChange={(event) => set("code", event.target.value)}
                placeholder="HM-1042"
              />
              <p className="text-[10px] text-muted-foreground">
                يُولّد تلقائياً — يمكنك تعديله لوضع باركود المصنع إذا وُجد.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-name">{t("productNameField")}</Label>
              <Input
                id="product-name"
                required
                value={form.name}
                onChange={(event) => set("name", event.target.value)}
              />
            </div>
            <div className="space-y-3 sm:col-span-2 rounded-2xl border border-gold/25 bg-muted/30 p-3.5">
              <p className="text-xs font-bold text-foreground">
                {locale === "fr"
                  ? "Noms multilingues optionnels (Français & Anglais) — s'ils sont vides, le nom original s'affiche"
                  : locale === "en"
                    ? "Optional multilingual names (French & English) — if left blank, original name displays"
                    : "الأسماء بلغات أخرى (اختياري) — إن تُركت فارغة يظهر الاسم الأصلي"}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="product-name-fr" className="text-xs text-muted-foreground">
                    {locale === "fr"
                      ? "Nom en français (optionnel)"
                      : locale === "en"
                        ? "Product name in French (optional)"
                        : "اسم المنتج بالفرنسية (اختياري)"}
                  </Label>
                  <Input
                    id="product-name-fr"
                    placeholder="Ex: Robe de soirée en satin"
                    value={form.name_fr}
                    onChange={(event) => set("name_fr", event.target.value)}
                    className="text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="product-name-en" className="text-xs text-muted-foreground">
                    {locale === "fr"
                      ? "Nom en anglais (optionnel)"
                      : locale === "en"
                        ? "Product name in English (optional)"
                        : "اسم المنتج بالإنجليزية (اختياري)"}
                  </Label>
                  <Input
                    id="product-name-en"
                    placeholder="Ex: Satin Evening Dress"
                    value={form.name_en}
                    onChange={(event) => set("name_en", event.target.value)}
                    className="text-xs"
                  />
                </div>
              </div>
            </div>
            {form.code.trim().length >= 2 && (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-champagne/15 px-3.5 py-2.5 sm:col-span-2">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-ink">
                    معاينة الباركود و QR الجاهز للكاسة السريعة
                  </p>
                  <div className="mt-1.5 max-w-[220px] rounded-lg border border-gold/30 bg-white px-2.5 py-1.5">
                    <Code128BarcodeSvg
                      code={form.code.trim().toUpperCase()}
                      className="h-9 w-full"
                    />
                    <p
                      dir="ltr"
                      className="mt-0.5 text-center font-mono text-[10px] font-bold tracking-wider text-ink"
                    >
                      {form.code.trim().toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-gold/40 bg-white p-1">
                  {qrPreviewUrl ? (
                    <img
                      src={qrPreviewUrl}
                      alt={`QR ${form.code}`}
                      className="size-full object-contain"
                    />
                  ) : (
                    <QrCode className="size-7 text-ink/40" />
                  )}
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label>{t("mainCategoryField")}</Label>
              <Select
                value={form.category}
                onValueChange={(value) => {
                  const nextCat = value as ProductCategory;
                  setForm((cur) => ({
                    ...cur,
                    category: nextCat,
                    subcategory: nextCat === "clothing" ? cur.subcategory || "women" : "",
                  }));
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions
                    .filter((item) => item.value !== "all")
                    .map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {localizeCategory(item.value, locale)}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            {form.category === "clothing" ? (
              <div className="space-y-2">
                <Label>{t("clothingSubcategoryField")}</Label>
                <Select
                  value={form.subcategory || "women"}
                  onValueChange={(value) => set("subcategory", value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {clothingSubcategoryOptions
                      .filter((item) => item.value !== "")
                      .map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {localizeCategory(item.value, locale)}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="product-fabric">{t("materialTypeField")}</Label>
                <Input
                  id="product-fabric"
                  value={form.fabric}
                  onChange={(event) => set("fabric", event.target.value)}
                />
              </div>
            )}
            {form.category === "clothing" && (
              <div className="space-y-2">
                <Label htmlFor="product-fabric">{t("fabricTypeField")}</Label>
                <Input
                  id="product-fabric"
                  required
                  value={form.fabric}
                  onChange={(event) => set("fabric", event.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label>{t("saleModeField")}</Label>
              <Select
                value={form.sale_mode}
                onValueChange={(value) => set("sale_mode", value as SaleMode)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(saleModeLabels) as SaleMode[]).map((value) => (
                    <SelectItem key={value} value={value}>
                      {localizeSaleMode(value, locale)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-price">{t("refUnitPriceField")}</Label>
              <Input
                id="unit-price"
                required
                type="number"
                min="1"
                inputMode="numeric"
                value={form.unit_price}
                onChange={(event) => set("unit_price", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="purchase-cost" className="text-ink font-semibold">
                سعر الشراء / التكلفة (دج)
              </Label>
              <Input
                id="purchase-cost"
                type="number"
                min="0"
                inputMode="numeric"
                value={form.purchase_cost_dzd}
                onChange={(event) => set("purchase_cost_dzd", event.target.value)}
                placeholder="مثال: 1500"
              />
              {Number(form.unit_price) > 0 && form.purchase_cost_dzd.trim() !== "" && (
                <p
                  className={cn(
                    "text-[10px] font-bold tabular-nums",
                    Number(form.unit_price) - Number(form.purchase_cost_dzd) > 0
                      ? "text-emerald-600"
                      : "text-amber-600",
                  )}
                >
                  صافي الربح للقطعة:{" "}
                  {new Intl.NumberFormat("fr-DZ").format(
                    Number(form.unit_price) - Number(form.purchase_cost_dzd),
                  )}{" "}
                  دج
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="pieces">{t("piecesPerSeriesField")}</Label>
              <Input
                id="pieces"
                required
                type="number"
                min="1"
                max="100"
                inputMode="numeric"
                value={form.pieces_per_series}
                onChange={(event) => set("pieces_per_series", event.target.value)}
              />
            </div>
            {form.sale_mode !== "wholesale" && (
              <div className="space-y-2">
                <Label htmlFor="retail-price">{t("retailPriceField")}</Label>
                <Input
                  id="retail-price"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.retail_price}
                  onChange={(event) => set("retail_price", event.target.value)}
                  placeholder={form.unit_price || "2500"}
                />
              </div>
            )}
            {form.sale_mode !== "retail" && (
              <div className="space-y-2">
                <Label htmlFor="wholesale-price">{t("wholesalePriceField")}</Label>
                <Input
                  id="wholesale-price"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.wholesale_price}
                  onChange={(event) => set("wholesale_price", event.target.value)}
                  placeholder={
                    form.unit_price && form.pieces_per_series
                      ? String(Number(form.unit_price) * Number(form.pieces_per_series))
                      : t("autoPlaceholder")
                  }
                />
              </div>
            )}
            <div className="col-span-full space-y-2">
              <Label htmlFor="sizes">{t("sizesDetailsField")}</Label>
              <Input
                id="sizes"
                value={form.series_sizes}
                onChange={(event) => set("series_sizes", event.target.value)}
                placeholder="S / M / L / XL / 2XL / 3XL"
              />
            </div>
            <div className="col-span-full space-y-2">
              <Label htmlFor="colors">{t("colorsField")}</Label>
              <Input
                id="colors"
                value={form.colorsText}
                onChange={(event) => set("colorsText", event.target.value)}
                placeholder="Noir:#252525, Beige:#c7b494"
              />
              <p className="text-[10px] text-muted-foreground">{t("colorsHelpNote")}</p>
            </div>
            <div className="space-y-2">
              <Label>{t("availabilityStatusField")}</Label>
              <Select
                value={form.status}
                onValueChange={(value) => set("status", value as FormState["status"])}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(statusLabels) as Array<Product["status"]>).map((value) => (
                    <SelectItem key={value} value={value}>
                      {localizeStatus(value, locale)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sort-order">{t("sortOrderField")}</Label>
              <Input
                id="sort-order"
                type="number"
                min="0"
                value={form.sort_order}
                onChange={(event) => set("sort_order", event.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="product-weight">{t("estWeightField")}</Label>
              <Input
                id="product-weight"
                dir="ltr"
                type="number"
                min="0.05"
                max="50"
                step="0.05"
                inputMode="decimal"
                value={form.weight_kg}
                onChange={(event) => set("weight_kg", event.target.value)}
                placeholder="0.45"
              />
              <p className="text-[10px] text-muted-foreground">{t("estWeightHelp")}</p>
            </div>
            <div className="col-span-full space-y-2">
              <Label>{t("storyHighlightsField")}</Label>
              <div className="flex flex-wrap gap-2">
                {highlightOptions.map((tag) => {
                  const active = form.tags.includes(tag.value);
                  return (
                    <button
                      key={tag.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        set(
                          "tags",
                          active
                            ? form.tags.filter((item) => item !== tag.value)
                            : [...form.tags, tag.value],
                        )
                      }
                      className={cn(
                        "rounded-full border px-3 py-2 text-[11px]",
                        active ? "border-gold bg-champagne/40" : "text-muted-foreground",
                      )}
                    >
                      {localizeHighlightTag(tag.value, locale)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="col-span-full space-y-3 rounded-2xl border border-gold/35 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label>{t("productImagesField")}</Label>
                <span className="text-[10px] text-muted-foreground">{t("autoCompressHint")}</span>
              </div>
              {form.images.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {form.images.map((image, index) => (
                    <div key={`${image}-${index}`} className="relative">
                      <img
                        src={image}
                        alt={`${form.code} ${index + 1}`}
                        className={cn(
                          "h-24 w-20 rounded-lg object-cover",
                          index === 0 && "ring-2 ring-gold",
                        )}
                      />
                      {index === 0 && (
                        <span className="absolute inset-x-1 bottom-1 rounded bg-ink/90 px-1 py-0.5 text-center text-[9px] font-bold text-champagne">
                          رئيسية
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={`${t("removeItem")} ${index + 1}`}
                        onClick={() =>
                          set(
                            "images",
                            form.images.filter((_, itemIndex) => itemIndex !== index),
                          )
                        }
                        className="absolute -start-1 -top-1 grid size-5 place-items-center rounded-full bg-ink text-ink-foreground"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  disabled={isBusyImage}
                  onClick={() => setCameraOpen(true)}
                  className="h-11 rounded-xl border border-gold/55 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90"
                >
                  <Camera className="size-4 text-gold" />
                  {t("takeCameraPhotoBtn")}
                </Button>
                <Button
                  type="button"
                  disabled={isBusyImage}
                  onClick={() => setStudioOpen(true)}
                  className="h-11 rounded-xl border border-gold bg-champagne/45 px-4 text-xs font-bold text-ink hover:bg-champagne/65"
                >
                  <Sparkles className="size-4 text-gold" />✨ تحسين خلفية الصورة
                </Button>
                <Label
                  htmlFor="image-upload"
                  className={cn(
                    "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 text-xs font-normal hover:bg-muted",
                    isBusyImage && "pointer-events-none opacity-60",
                  )}
                >
                  <ImagePlus className="size-4" />
                  {compressing
                    ? t("compressingLabel")
                    : upload.isPending
                      ? t("uploadingLabel")
                      : t("uploadFromDeviceBtn")}
                </Label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={isBusyImage}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    void handleFileSelected(file);
                    event.target.value = "";
                  }}
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="sr-only"
                  disabled={isBusyImage}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    void handleFileSelected(file);
                    event.target.value = "";
                  }}
                />
                {isBusyImage && <LoaderCircle className="size-4 animate-spin text-gold" />}
              </div>
              {compressionNote && (
                <p className="rounded-lg border border-gold/35 bg-champagne/20 px-3 py-1.5 text-[11px] font-medium text-ink">
                  {compressionNote}
                </p>
              )}
              <Textarea
                dir="ltr"
                value={imageLink}
                onChange={(event) => setImageLink(event.target.value)}
                placeholder={t("pasteImageLinksPlaceholder")}
                rows={2}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="col-span-full rounded-xl bg-destructive/10 p-3 text-xs text-destructive"
              >
                {error}
              </p>
            )}
            <div className="col-span-full flex gap-3 pt-2">
              <Button
                type="submit"
                size="lg"
                disabled={save.isPending || isBusyImage}
                className="flex-1 rounded-full"
              >
                {save.isPending ? (
                  <>
                    <LoaderCircle className="animate-spin" /> {t("savingLabel")}
                  </>
                ) : (
                  <>
                    <Plus /> {t("saveModelBtn")}
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="rounded-full"
                onClick={() => onOpenChange(false)}
              >
                {t("cancelBtn")}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <CameraCaptureDialog
        open={cameraOpen}
        onOpenChange={setCameraOpen}
        onCapture={(file, info) => uploadProcessedFile(file, info)}
        onFallbackToFileInput={() => cameraInputRef.current?.click()}
      />

      <ProductPhotoStudioDialog
        open={studioOpen}
        onOpenChange={setStudioOpen}
        imageSrc={form.images[0] ?? ""}
        availableImages={form.images}
        productName={form.name}
        onSave={(file, info) => uploadProcessedFile(file, info, true)}
      />
    </>
  );
}
