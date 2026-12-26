import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Camera,
  CameraOff,
  CheckCircle2,
  LoaderCircle,
  Minus,
  Plus,
  Printer,
  ScanLine,
  Search,
  Share2,
  TrendingUp,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { getAdminProductCostMap } from "@/lib/admin.functions";
import { extractScannedProductCode } from "@/lib/barcode";
import type { Product } from "@/lib/catalog";
import { createDirectShopSale } from "@/lib/commerce.functions";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

function fmtDzd(amount: number): string {
  return `${new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(Math.round(amount))} دج`;
}

type BarcodeDetectorLike = {
  detect: (source: ImageBitmapSource) => Promise<Array<{ rawValue?: string }>>;
};

type CompletedReceipt = {
  orderNumber: string;
  productName: string;
  productCode: string;
  quantity: number;
  saleMode: "retail" | "wholesale";
  totalPieces: number;
  totalAmountDzd: number;
  netProfitDzd: number;
};

export function QuickBarcodePosDialog({
  open,
  onOpenChange,
  token,
  products,
  shopName,
  onSaleCompleted,
  onOpenPrintReceipt,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  token: string;
  products: Product[];
  shopName?: string | undefined;
  onSaleCompleted: (result: { orderNumber: string; products: Product[] }) => void;
  onOpenPrintReceipt: (orderNumber: string) => void;
}) {
  const costMapFn = useServerFn(getAdminProductCostMap);
  const saleFn = useServerFn(createDirectShopSale);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanTimerRef = useRef<number | null>(null);

  const [invMap, setInvMap] = useState<
    Record<string, { stockQty: number; purchaseCostDzd: number }>
  >({});
  const [codeInput, setCodeInput] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [saleMode, setSaleMode] = useState<"retail" | "wholesale">("retail");
  const [quantity, setQuantity] = useState(1);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraNote, setCameraNote] = useState("");
  const [receipt, setReceipt] = useState<CompletedReceipt | null>(null);

  const stopCamera = useCallback(() => {
    if (scanTimerRef.current !== null) {
      window.clearInterval(scanTimerRef.current);
      scanTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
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
    void costMapFn({ data: { token } })
      .then((map) => {
        if (active) setInvMap(map);
      })
      .catch(() => {
        // Ignore gracefully; fallback defaults will be used
      });
    return () => {
      active = false;
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, token]);

  const matchProductByCode = useCallback(
    (rawValue: string): Product | null => {
      const cleaned = rawValue.trim();
      if (!cleaned) return null;
      const candidate = extractScannedProductCode(cleaned);
      return (
        products.find((p) => p.code.toUpperCase() === candidate) ??
        products.find((p) => p.code.toUpperCase() === cleaned.toUpperCase()) ??
        products.find((p) => p.id === cleaned) ??
        null
      );
    },
    [products],
  );

  const selectMatchedProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setCodeInput(product.code);
    setSaleMode(product.sale_mode === "wholesale" ? "wholesale" : "retail");
    setQuantity(1);
    setReceipt(null);
  }, []);

  const startCameraScan = async () => {
    setCameraNote("");
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraNote("الكاميرا غير متاحة على هذا الجهاز — يمكنك كتابة كود الموديل يدوياً.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const DetectorCtor = (
        window as unknown as {
          BarcodeDetector?: new (opts?: { formats?: string[] }) => BarcodeDetectorLike;
        }
      ).BarcodeDetector;

      if (!DetectorCtor) {
        setCameraNote(
          "تم تشغيل الكاميرا، لكن هذا المتصفح لا يدعم القراءة التلقائية للباركود — أدخل الكود يدوياً بالأسفل.",
        );
        return;
      }

      let detector: BarcodeDetectorLike;
      try {
        detector = new DetectorCtor({
          formats: ["qr_code", "ean_13", "ean_8", "code_128", "code_39", "upc_a", "upc_e"],
        });
      } catch {
        detector = new DetectorCtor();
      }
      scanTimerRef.current = window.setInterval(() => {
        const video = videoRef.current;
        if (!video || video.readyState < 2) return;
        void detector
          .detect(video)
          .then((barcodes) => {
            const first = barcodes.find((b) => b.rawValue && b.rawValue.trim());
            if (!first?.rawValue) return;
            const found = matchProductByCode(first.rawValue);
            if (found) {
              stopCamera();
              selectMatchedProduct(found);
              toast.success(`تمت قراءة الموديل: ${found.code}`);
            } else {
              setCodeInput(first.rawValue.trim());
              setCameraNote(`تم مسح الكود «${first.rawValue}» لكن لم يُعثر على موديل مطابق.`);
            }
          })
          .catch(() => {
            // Skip frame read errors
          });
      }, 450);
    } catch {
      stopCamera();
      setCameraNote("يرجى السماح بالوصول إلى الكاميرا أو كتابة كود الموديل يدوياً.");
    }
  };

  const suggestions = useMemo(() => {
    const q = codeInput.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter((p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [codeInput, products]);

  const handleLookupSubmit = (event: FormEvent) => {
    event.preventDefault();
    const matched = matchProductByCode(codeInput);
    if (matched) {
      selectMatchedProduct(matched);
      return;
    }
    if (suggestions.length === 1) {
      selectMatchedProduct(suggestions[0]!);
      return;
    }
    toast.error("لم يتم العثور على موديل بهذا الكود");
  };

  const invEntry = selectedProduct
    ? (invMap[selectedProduct.code.toUpperCase()] ?? {
        stockQty: selectedProduct.status === "out_of_stock" ? 0 : 24,
        purchaseCostDzd: Math.round(selectedProduct.unit_price * 0.65),
      })
    : null;

  const allowSwitchMode = selectedProduct?.sale_mode === "both";
  const effectiveUnitPrice = selectedProduct
    ? saleMode === "wholesale"
      ? (selectedProduct.wholesale_price ??
        selectedProduct.unit_price * Math.max(1, selectedProduct.pieces_per_series))
      : (selectedProduct.retail_price ?? selectedProduct.unit_price)
    : 0;
  const piecesPerUnit =
    selectedProduct && saleMode === "wholesale"
      ? Math.max(1, selectedProduct.pieces_per_series)
      : 1;
  const totalPieces = quantity * piecesPerUnit;
  const totalAmountDzd = Math.round(effectiveUnitPrice * quantity);
  const totalCostDzd = Math.round((invEntry?.purchaseCostDzd ?? 0) * totalPieces);
  const netProfitDzd = totalAmountDzd - totalCostDzd;
  const maxStock = invEntry?.stockQty ?? 0;

  const saleMutation = useMutation({
    mutationFn: async () => {
      if (!selectedProduct) throw new Error("اختر منتجاً أولاً");
      return saleFn({
        data: {
          token,
          sale: {
            customerName: "زبون المحل",
            customerPhone: "",
            wilaya: "بيع مباشر — كاسة سريعة",
            paidAmount: totalAmountDzd,
            note: "بيع سريع بالكود بار (POS)",
            items: [{ code: selectedProduct.code, saleMode, quantity }],
          },
        },
      });
    },
    onSuccess: (res) => {
      if (!selectedProduct) return;
      setReceipt({
        orderNumber: res.orderNumber,
        productName: selectedProduct.name,
        productCode: selectedProduct.code,
        quantity,
        saleMode,
        totalPieces,
        totalAmountDzd,
        netProfitDzd,
      });
      setInvMap((prev) => {
        const key = selectedProduct.code.toUpperCase();
        const curr = prev[key];
        if (!curr) return prev;
        return {
          ...prev,
          [key]: { ...curr, stockQty: Math.max(0, curr.stockQty - totalPieces) },
        };
      });
      onSaleCompleted({ orderNumber: res.orderNumber, products: res.products });
      toast.success(`تم تسجيل البيع السريع (${res.orderNumber}) وإضافته لكاسة اليوم`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "تعذر تسجيل عملية البيع");
    },
  });

  const shareReceiptText = receipt
    ? [
        `🧾 وصل بيع سريع — ${shopName ?? "هاجر مول العالمي"}`,
        `رقم الوصل: ${receipt.orderNumber}`,
        `المنتج: ${receipt.productName} (${receipt.productCode})`,
        `الكمية: ${receipt.totalPieces} قطعة`,
        `المبلغ الإجمالي: ${fmtDzd(receipt.totalAmountDzd)}`,
        "شكراً لتسوقكم معنا! ✨",
      ].join("\n")
    : "";

  const handleShareReceipt = async () => {
    if (!shareReceiptText) return;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `وصل ${receipt?.orderNumber}`, text: shareReceiptText });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard?.writeText(shareReceiptText);
      toast.success("تم نسخ تفاصيل الوصل للمشاركة");
    } catch {
      toast.info("يمكنك مشاركة الوصل عبر واتساب");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-h-[92dvh] w-[calc(100%-1rem)] max-w-lg overflow-y-auto rounded-3xl border-gold/50 bg-background p-4 sm:p-6"
      >
        <DialogHeader className="text-right">
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-ink">
            <ScanLine className="size-5 text-gold" />
            الكاسة السريعة (بيع بالكود بار)
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            امسح كود بار / QR بالكاميرا أو اكتب كود الموديل لإتمام البيع وخصم المخزون وتحديث كاسة
            اليوم فوراً.
          </DialogDescription>
        </DialogHeader>

        {receipt ? (
          <div className="mt-3 space-y-4 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
            <CheckCircle2 className="mx-auto size-11 text-emerald-600" />
            <div>
              <p className="text-base font-extrabold text-ink">تم تأكيد البيع بنجاح</p>
              <p dir="ltr" className="mt-1 text-xs font-bold tracking-wider text-gold">
                {receipt.orderNumber}
              </p>
            </div>
            <div className="space-y-1.5 rounded-xl border bg-card p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">المنتج</span>
                <span className="font-bold">{receipt.productName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">الكمية المخصومة</span>
                <span className="font-bold tabular-nums">{receipt.totalPieces} قطعة</span>
              </div>
              <div className="flex justify-between border-t pt-1.5">
                <span className="font-bold">المبلغ المقبوض</span>
                <span className="font-extrabold text-ink tabular-nums">
                  {fmtDzd(receipt.totalAmountDzd)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-700 dark:text-emerald-300">
                  الفائدة المضافة للكاسة
                </span>
                <span className="font-extrabold text-emerald-600 tabular-nums dark:text-emerald-400">
                  {fmtDzd(receipt.netProfitDzd)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onOpenPrintReceipt(receipt.orderNumber);
                }}
                className="h-11 rounded-full bg-ink text-xs font-bold text-champagne hover:bg-ink/90"
              >
                <Printer className="size-4 text-gold" /> طباعة وصل بيع
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleShareReceipt()}
                className="h-11 rounded-full border-gold text-xs font-bold text-ink hover:bg-champagne/30"
              >
                <Share2 className="size-4 text-gold" /> مشاركة الوصل
              </Button>
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareReceiptText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#1f8a4c] px-5 text-xs font-bold text-white hover:opacity-90"
            >
              إرسال الوصل عبر واتساب
            </a>

            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setReceipt(null);
                setSelectedProduct(null);
                setCodeInput("");
                setQuantity(1);
              }}
              className="w-full rounded-full text-xs font-bold"
            >
              عملية بيع سريعة جديدة
            </Button>
          </div>
        ) : (
          <div className="mt-2 space-y-4">
            {/* Camera Scanner Area */}
            <div className="overflow-hidden rounded-2xl border border-gold/40 bg-ink text-champagne">
              {cameraActive ? (
                <div className="relative">
                  <video ref={videoRef} playsInline muted className="h-48 w-full object-cover" />
                  <div className="pointer-events-none absolute inset-6 rounded-xl border-2 border-gold/85 shadow-[0_0_0_999px_rgba(0,0,0,0.28)]" />
                  <Button
                    type="button"
                    size="sm"
                    onClick={stopCamera}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-ink/90 text-xs text-champagne border border-gold/60"
                  >
                    <CameraOff className="size-3.5 text-gold" /> إيقاف الكاميرا
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void startCameraScan()}
                  className="flex w-full items-center justify-center gap-2.5 px-4 py-4 text-xs font-bold text-champagne transition hover:bg-white/5"
                >
                  <Camera className="size-5 text-gold" />
                  <span>فتح كاميرا الهاتف لمسح كود بار / QR</span>
                </button>
              )}
            </div>

            {cameraNote && (
              <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200">
                {cameraNote}
              </p>
            )}

            {/* Manual Code Lookup */}
            <form onSubmit={handleLookupSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="أو اكتب كود الموديل أو باركود المصنع (مثل HM-1042)..."
                  aria-label="كود الموديل"
                  className="h-11 rounded-full border-gold/50 pe-10 text-xs font-semibold"
                />
              </div>
              <Button
                type="submit"
                className="h-11 rounded-full bg-ink px-4 text-xs font-bold text-champagne hover:bg-ink/90"
              >
                بحث
              </Button>
            </form>

            {/* Quick Suggestion Chips */}
            {!selectedProduct && suggestions.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectMatchedProduct(item)}
                    className="rounded-full border border-gold/40 bg-champagne/20 px-3 py-1 text-[11px] font-bold text-ink transition hover:bg-champagne/50"
                  >
                    <span dir="ltr">{item.code}</span> · {item.name.slice(0, 18)}
                  </button>
                ))}
              </div>
            )}

            {/* Selected Product Quick Sale Card */}
            {selectedProduct && invEntry && (
              <div className="space-y-3 rounded-2xl border-2 border-gold/55 bg-card p-3.5 shadow-sm">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    className="size-16 shrink-0 rounded-xl border border-gold/35 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="text-[10px] font-bold text-gold">
                      {selectedProduct.code}
                    </p>
                    <h3 className="truncate text-sm font-extrabold text-ink">
                      {selectedProduct.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                      المتوفر في المخزون:{" "}
                      <strong className={maxStock > 0 ? "text-foreground" : "text-destructive"}>
                        {maxStock} قطعة
                      </strong>
                    </p>
                  </div>
                </div>

                {allowSwitchMode && (
                  <div className="grid grid-cols-2 gap-2">
                    {(["retail", "wholesale"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setSaleMode(m);
                          setQuantity(1);
                        }}
                        className={cn(
                          "h-9 rounded-xl border text-xs font-bold transition",
                          saleMode === m
                            ? "border-gold bg-ink text-champagne"
                            : "border-border text-muted-foreground",
                        )}
                      >
                        {m === "retail"
                          ? "قطعة (تجزئة)"
                          : `سيري (${selectedProduct.pieces_per_series})`}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2">
                  <span className="text-xs font-bold">الكمية ({totalPieces} قطعة)</span>
                  <div className="flex items-center gap-2" dir="ltr">
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="outline"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="size-8 rounded-full"
                    >
                      <Minus className="size-3.5" />
                    </Button>
                    <span className="w-7 text-center text-sm font-extrabold tabular-nums">
                      {quantity}
                    </span>
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="outline"
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      disabled={totalPieces + piecesPerUnit > maxStock}
                      className="size-8 rounded-full"
                    >
                      <Plus className="size-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl border bg-background p-2.5 text-center">
                    <p className="text-[10px] text-muted-foreground">المبلغ المطلوب</p>
                    <p className="mt-0.5 text-base font-extrabold text-ink tabular-nums">
                      {fmtDzd(totalAmountDzd)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-2.5 text-center">
                    <p className="flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <TrendingUp className="size-3" /> صافي الفائدة
                    </p>
                    <p className="mt-0.5 text-base font-black text-emerald-600 tabular-nums dark:text-emerald-400">
                      {fmtDzd(netProfitDzd)}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="lg"
                  disabled={saleMutation.isPending || maxStock < totalPieces}
                  onClick={() => saleMutation.mutate()}
                  className="h-12 w-full rounded-full border-2 border-gold bg-ink text-sm font-extrabold text-champagne shadow-md hover:bg-ink/90"
                >
                  {saleMutation.isPending ? (
                    <LoaderCircle className="size-4 animate-spin text-gold" />
                  ) : maxStock < totalPieces ? (
                    "الكمية غير متوفرة في المخزون"
                  ) : (
                    <>تأكيد البيع السريع · {fmtDzd(totalAmountDzd)}</>
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
