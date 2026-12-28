import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, Minus, Plus, Receipt, Search, ShoppingCart, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog";
import { createDirectShopSale, getShopPosCatalog } from "@/lib/commerce.functions";
import { formatMarketPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

type CatalogRow = {
  product: Product;
  stockQty: number;
};

type CartLine = {
  code: string;
  name: string;
  saleMode: "retail" | "wholesale";
  quantity: number;
  unitPrice: number;
  piecesPerUnit: number;
  stockQty: number;
  allowSwitchMode: boolean;
  retailPrice: number;
  wholesalePrice: number;
  piecesPerSeries: number;
};

function fmtDzd(amount: number) {
  return `${new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 2 }).format(amount)} DZD`;
}

export function DirectSaleDialog({
  open,
  token,
  onOpenChange,
  onCompleted,
}: {
  open: boolean;
  token: string;
  onOpenChange: (open: boolean) => void;
  onCompleted: (result: { orderNumber: string; products: Product[] }) => void;
}) {
  const { dir, locale, t } = useLanguage();
  const catalogFn = useServerFn(getShopPosCatalog);
  const saleFn = useServerFn(createDirectShopSale);

  const [catalog, setCatalog] = useState<CatalogRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [lines, setLines] = useState<CartLine[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [paidInput, setPaidInput] = useState("");
  const [paidTouched, setPaidTouched] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    void catalogFn({ data: { token } })
      .then((rows) => {
        if (active) setCatalog(rows);
      })
      .catch((err) => {
        if (active) toast.error(err instanceof Error ? err.message : t("loadingProductsLabel"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, token]);

  const totalAmount = useMemo(
    () => Number(lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0).toFixed(2)),
    [lines],
  );

  useEffect(() => {
    if (!paidTouched) {
      setPaidInput(totalAmount > 0 ? String(totalAmount) : "");
    }
  }, [totalAmount, paidTouched]);

  const paidAmount = Math.max(0, Number(paidInput) || 0);
  const remainingDebt = Number(Math.max(0, totalAmount - paidAmount).toFixed(2));

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      ({ product }) =>
        product.name.toLowerCase().includes(q) || product.code.toLowerCase().includes(q),
    );
  }, [catalog, search]);

  const usedPiecesForCode = (code: string, excludeMode?: "retail" | "wholesale") =>
    lines
      .filter((l) => l.code === code && (!excludeMode || l.saleMode !== excludeMode))
      .reduce((s, l) => s + l.quantity * l.piecesPerUnit, 0);

  const addProduct = (row: CatalogRow) => {
    const { product, stockQty } = row;
    if (stockQty <= 0) {
      toast.error(`${product.code} — ${t("statusOutOfStock")}`);
      return;
    }
    const defaultMode: "retail" | "wholesale" =
      product.sale_mode === "wholesale" ? "wholesale" : "retail";
    const piecesPerSeries = Math.max(1, product.pieces_per_series || 1);
    const retailPrice = product.retail_price ?? product.unit_price;
    const wholesalePrice = product.wholesale_price ?? product.unit_price * piecesPerSeries;
    const piecesPerUnit = defaultMode === "wholesale" ? piecesPerSeries : 1;
    const unitPrice = defaultMode === "wholesale" ? wholesalePrice : retailPrice;

    setLines((prev) => {
      const existing = prev.find((l) => l.code === product.code && l.saleMode === defaultMode);
      const currentUsed = prev
        .filter((l) => l.code === product.code)
        .reduce((s, l) => s + l.quantity * l.piecesPerUnit, 0);
      if (currentUsed + piecesPerUnit > stockQty) {
        toast.error(`${product.code}: ${t("availableShort")} ${stockQty}`);
        return prev;
      }
      if (existing) {
        return prev.map((l) =>
          l.code === product.code && l.saleMode === defaultMode
            ? { ...l, quantity: l.quantity + 1 }
            : l,
        );
      }
      return [
        ...prev,
        {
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
          piecesPerSeries,
        },
      ];
    });
  };

  const updateLineQty = (code: string, saleMode: "retail" | "wholesale", delta: number) => {
    setLines((prev) => {
      const target = prev.find((l) => l.code === code && l.saleMode === saleMode);
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((l) => !(l.code === code && l.saleMode === saleMode));
      }
      const otherUsed = prev
        .filter((l) => l.code === code && l.saleMode !== saleMode)
        .reduce((s, l) => s + l.quantity * l.piecesPerUnit, 0);
      if (otherUsed + nextQty * target.piecesPerUnit > target.stockQty) {
        toast.error(`${code}: ${t("availableShort")} ${target.stockQty}`);
        return prev;
      }
      return prev.map((l) =>
        l.code === code && l.saleMode === saleMode ? { ...l, quantity: nextQty } : l,
      );
    });
  };

  const toggleLineMode = (code: string, currentMode: "retail" | "wholesale") => {
    const nextMode: "retail" | "wholesale" = currentMode === "retail" ? "wholesale" : "retail";
    setLines((prev) => {
      const target = prev.find((l) => l.code === code && l.saleMode === currentMode);
      if (!target || !target.allowSwitchMode) return prev;
      const nextPiecesPerUnit = nextMode === "wholesale" ? target.piecesPerSeries : 1;
      const nextPrice = nextMode === "wholesale" ? target.wholesalePrice : target.retailPrice;
      const existingNext = prev.find((l) => l.code === code && l.saleMode === nextMode);
      const totalNeeded =
        (existingNext ? existingNext.quantity + target.quantity : target.quantity) *
        nextPiecesPerUnit;
      if (totalNeeded > target.stockQty) {
        toast.error(`${t("availableShort")} ${target.stockQty}`);
        return prev;
      }
      if (existingNext) {
        return prev
          .filter((l) => !(l.code === code && l.saleMode === currentMode))
          .map((l) =>
            l.code === code && l.saleMode === nextMode
              ? { ...l, quantity: l.quantity + target.quantity }
              : l,
          );
      }
      return prev.map((l) =>
        l.code === code && l.saleMode === currentMode
          ? {
              ...l,
              saleMode: nextMode,
              unitPrice: nextPrice,
              piecesPerUnit: nextPiecesPerUnit,
            }
          : l,
      );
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
      toast.success(
        res.remainingDebt > 0
          ? `${res.orderNumber} · ${fmtDzd(res.remainingDebt)}`
          : `${res.orderNumber} ✓`,
      );
      resetForm();
      onOpenChange(false);
      onCompleted({ orderNumber: res.orderNumber, products: res.products });
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("confirmSalePrintBtn"));
    },
  });

  const handleSubmit = (e: FormEvent) => {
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
    saleMutation.mutate({
      data: {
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
            saleMode: l.saleMode,
          })),
        },
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:max-w-2xl sm:p-6"
        dir={dir}
      >
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold">
            <ShoppingCart className="size-5 text-gold" /> {t("directSaleDialogTitle")}
          </DialogTitle>
          <DialogDescription className="text-xs">{t("directSaleDialogDesc")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2 rounded-2xl border border-gold/30 bg-muted/25 p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchModelPlaceholder")}
                className="h-9 bg-background ps-9 text-xs"
              />
            </div>

            {loading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-xs text-muted-foreground">
                <LoaderCircle className="size-4 animate-spin text-gold" />{" "}
                {t("loadingProductsLabel")}
              </div>
            ) : filteredCatalog.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">
                {t("noMatchingProductsLabel")}
              </p>
            ) : (
              <div className="grid max-h-48 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
                {filteredCatalog.map((row) => {
                  const used = usedPiecesForCode(row.product.code);
                  const remainingStock = Math.max(0, row.stockQty - used);
                  const disabled = remainingStock <= 0;
                  return (
                    <button
                      key={row.product.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => addProduct(row)}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-xl border bg-card p-2 text-start transition-colors",
                        disabled
                          ? "cursor-not-allowed opacity-50"
                          : "border-border hover:border-gold hover:bg-champagne/15",
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{row.product.name}</p>
                        <p className="text-[10px] text-muted-foreground">
                          <span dir="ltr" className="font-semibold text-gold">
                            {row.product.code}
                          </span>
                          {" · "}
                          {formatMarketPrice(
                            row.product.retail_price ?? row.product.unit_price,
                            "DZD",
                            locale,
                          )}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums",
                          remainingStock > 0
                            ? "bg-success/10 text-success"
                            : "bg-destructive/10 text-destructive",
                        )}
                      >
                        {remainingStock > 0
                          ? `${t("availableShort")} ${remainingStock}`
                          : t("outShort")}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold">
              {t("selectedProductsLabel")} ({lines.reduce((s, l) => s + l.quantity, 0)})
            </p>
            {lines.length === 0 ? (
              <p className="rounded-xl border border-dashed py-4 text-center text-xs text-muted-foreground">
                {t("tapProductToAddNote")}
              </p>
            ) : (
              <div className="space-y-2">
                {lines.map((line) => (
                  <div
                    key={`${line.code}-${line.saleMode}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card p-2.5 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{line.name}</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
                        <span dir="ltr" className="font-semibold text-gold">
                          {line.code}
                        </span>
                        <span>· {fmtDzd(line.unitPrice)}</span>
                        {line.allowSwitchMode && (
                          <button
                            type="button"
                            onClick={() => toggleLineMode(line.code, line.saleMode)}
                            className="rounded-full border border-gold/45 px-1.5 py-0.2 text-[10px] font-bold text-ink hover:bg-champagne/40"
                          >
                            {line.saleMode === "wholesale"
                              ? t("switchToWholesale")
                              : t("switchToRetail")}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={t("decreaseQty")}
                        onClick={() => updateLineQty(line.code, line.saleMode, -1)}
                        className="grid size-7 place-items-center rounded-full border hover:bg-muted"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-6 text-center font-extrabold tabular-nums">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={t("increaseQty")}
                        onClick={() => updateLineQty(line.code, line.saleMode, 1)}
                        className="grid size-7 place-items-center rounded-full border hover:bg-muted"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span dir="ltr" className="min-w-20 text-end font-extrabold tabular-nums">
                        {fmtDzd(line.unitPrice * line.quantity)}
                      </span>
                      <button
                        type="button"
                        aria-label={t("removeItem")}
                        onClick={() => updateLineQty(line.code, line.saleMode, -line.quantity)}
                        className="text-destructive hover:opacity-75"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="space-y-1">
              <Label htmlFor="pos-customer-name" className="text-[11px]">
                {t("customerNameField")}
              </Label>
              <Input
                id="pos-customer-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t("walkInCustomerPlaceholder")}
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="pos-customer-phone" className="text-[11px]">
                {t("customerPhoneField")}{" "}
                {remainingDebt > 0 ? <span className="text-destructive">*</span> : t("optionalTag")}
              </Label>
              <Input
                id="pos-customer-phone"
                dir="ltr"
                required={remainingDebt > 0}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="0555 00 00 00"
                className="h-9 text-start text-xs tabular-nums"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="pos-wilaya" className="text-[11px]">
                {t("wilayaAddressOptionalField")}
              </Label>
              <Input
                id="pos-wilaya"
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                placeholder={t("posAddressPlaceholder")}
                className="h-9 text-xs"
              />
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-gold/45 bg-ink p-4 text-champagne">
            <div className="flex items-center justify-between text-sm">
              <span className="text-champagne/80">{t("grandTotalPosLabel")}</span>
              <span dir="ltr" className="text-lg font-extrabold text-gold tabular-nums">
                {fmtDzd(totalAmount)}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="space-y-1">
                <Label htmlFor="pos-paid-amount" className="text-[11px] text-champagne/85">
                  {t("paidAmountPosLabel")}
                </Label>
                <Input
                  id="pos-paid-amount"
                  type="number"
                  min={0}
                  step="any"
                  dir="ltr"
                  value={paidInput}
                  onChange={(e) => {
                    setPaidTouched(true);
                    setPaidInput(e.target.value);
                  }}
                  placeholder="0"
                  className="h-9 border-gold/40 bg-white/10 text-start text-xs text-white placeholder:text-white/50 tabular-nums"
                />
              </div>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setPaidTouched(true);
                    setPaidInput(String(totalAmount));
                  }}
                  className="h-9 rounded-full border-gold/50 bg-transparent px-3 text-[10px] font-bold text-gold hover:bg-gold hover:text-ink"
                >
                  {t("paidFullBtn")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setPaidTouched(true);
                    setPaidInput("0");
                  }}
                  className="h-9 rounded-full border-destructive/60 bg-transparent px-3 text-[10px] font-bold text-champagne hover:bg-destructive/20"
                >
                  {t("fullCreditBtn")}
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gold/25 pt-2.5 text-xs">
              <span>{t("remainingDebtLabel")}</span>
              <span
                dir="ltr"
                className={cn(
                  "text-base font-extrabold tabular-nums",
                  remainingDebt > 0 ? "text-amber-300" : "text-emerald-300",
                )}
              >
                {fmtDzd(remainingDebt)}
              </span>
            </div>

            <Input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("noteOptionalPlaceholder")}
              className="h-8 border-gold/25 bg-white/5 text-[11px] text-white placeholder:text-white/45"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={saleMutation.isPending || lines.length === 0}
            className="h-11 w-full rounded-full bg-gold text-xs font-extrabold text-ink hover:bg-champagne sm:text-sm"
          >
            {saleMutation.isPending ? (
              <>
                <LoaderCircle className="size-4 animate-spin" /> {t("recordingSaleLabel")}
              </>
            ) : (
              <>
                <Receipt className="size-4" /> {t("confirmSalePrintBtn")}
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
