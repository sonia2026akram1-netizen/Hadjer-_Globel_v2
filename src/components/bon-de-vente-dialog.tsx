import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { FileDown, LoaderCircle, MessageCircle, Printer, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  DEFAULT_BON_STORE_META,
  buildBonDeVenteWhatsappUrl,
  shareOrDownloadBonPdf,
  type BonStoreMeta,
} from "@/lib/bon-de-vente-pdf";
import { getOrderInvoice, updateInvoiceVersement } from "@/lib/commerce.functions";
import type { InvoiceRecord } from "@/lib/commerce-shared";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

function fmtAmount(amount: number, currency: string) {
  const num = new Intl.NumberFormat("fr-DZ", {
    minimumFractionDigits: currency === "DZD" ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${num} ${currency}`;
}

export function BonDeVenteDialog({
  open,
  orderNumber,
  token,
  onOpenChange,
  onUpdated,
}: {
  open: boolean;
  orderNumber: string | null;
  token: string;
  onOpenChange: (open: boolean) => void;
  onUpdated?: () => void;
}) {
  const { dir, t } = useLanguage();
  const loadFn = useServerFn(getOrderInvoice);
  const saveVersementFn = useServerFn(updateInvoiceVersement);

  const [invoice, setInvoice] = useState<InvoiceRecord | null>(null);
  const [shopMeta, setShopMeta] = useState<BonStoreMeta>(DEFAULT_BON_STORE_META);
  const [canEditVersement, setCanEditVersement] = useState(false);
  const [versementDraft, setVersementDraft] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pdfBusy, setPdfBusy] = useState(false);
  const [waReadyUrl, setWaReadyUrl] = useState("");

  useEffect(() => {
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
    void loadFn({ data: { token, orderNumber } })
      .then((res) => {
        if (!active) return;
        const resolvedMeta = res.shopMeta ?? DEFAULT_BON_STORE_META;
        setInvoice(res.invoice);
        setShopMeta(resolvedMeta);
        setCanEditVersement(res.canEditVersement);
        setVersementDraft(String(res.invoice.versement));
        setWaReadyUrl(buildBonDeVenteWhatsappUrl(res.invoice, resolvedMeta));
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : t("preparingInvoiceLabel"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, orderNumber, token]);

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
    },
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

  const printTimestamp = new Date().toLocaleString("fr-FR");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-6"
        dir={dir}
      >
        <DialogHeader className="no-print text-start">
          <DialogTitle className="text-lg font-bold">{t("bonDialogTitle")}</DialogTitle>
          <DialogDescription className="text-xs">{t("bonDialogDesc")}</DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-xs text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin text-gold" /> {t("preparingInvoiceLabel")}
          </div>
        ) : error ? (
          <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-xs text-destructive">
            {error}
          </p>
        ) : invoice ? (
          <div className="space-y-4">
            {/* Printable 80mm thermal ticket (French thermal standard preserved) */}
            <div
              id="thermal-bon-de-vente"
              dir="ltr"
              className="mx-auto w-full max-w-[302px] rounded-xl border border-dashed border-neutral-400 bg-white p-4 font-mono text-[11px] leading-5 text-black shadow-sm"
            >
              <div className="text-center">
                <p dir="auto" className="text-sm font-bold tracking-wide">
                  {shopMeta.name}
                </p>
                <p dir="auto" className="text-[10px]">
                  {shopMeta.wilaya}
                </p>
                <p dir="ltr" className="text-[10px] tabular-nums">
                  Tél: {shopMeta.phone}
                </p>
              </div>

              <div className="my-2.5 border-t border-dashed border-black" />

              <div className="text-center text-xs font-bold">BON DE VENTE</div>
              <div className="mt-1.5 space-y-0.5 text-[10px]">
                <div className="flex justify-between gap-2">
                  <span>Facture N°:</span>
                  <span className="font-bold tabular-nums">{invoice.factureNumber}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Date:</span>
                  <span className="tabular-nums">
                    {new Date(invoice.createdAt).toLocaleString("fr-FR")}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Client:</span>
                  <span className="truncate font-semibold">{invoice.customerName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Tél:</span>
                  <span className="tabular-nums">{invoice.customerPhone}</span>
                </div>
              </div>

              <div className="my-2.5 border-t border-dashed border-black" />

              <table className="w-full text-[10px] tabular-nums">
                <thead>
                  <tr className="border-b border-black font-bold">
                    <th className="py-1 text-left">Produit</th>
                    <th className="py-1 text-right">Qté</th>
                    <th className="py-1 text-right">PrixU</th>
                    <th className="py-1 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, idx) => (
                    <tr
                      key={`${item.code}-${idx}`}
                      className="border-b border-dotted border-neutral-300"
                    >
                      <td className="py-1 pr-1 text-left">
                        {item.name === "Livraison" ? "Livraison" : item.name}
                      </td>
                      <td className="py-1 text-right">{item.qty}</td>
                      <td className="py-1 text-right">{item.priceU}</td>
                      <td className="py-1 text-right font-semibold">{item.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="my-2.5 border-t border-dashed border-black" />

              <div className="space-y-1 text-[11px] tabular-nums">
                <div className="flex justify-between">
                  <span>Ancien Solde:</span>
                  <span>{fmtAmount(invoice.ancienSolde, invoice.currency)}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>{fmtAmount(invoice.totalAmount, invoice.currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Versement:</span>
                  <span>{fmtAmount(invoice.versement, invoice.currency)}</span>
                </div>
                <div className="flex justify-between border-t border-black pt-1 text-xs font-extrabold">
                  <span>Nouveau Solde:</span>
                  <span>{fmtAmount(invoice.nouveauSolde, invoice.currency)}</span>
                </div>
              </div>

              <div className="my-2.5 border-t border-dashed border-black" />

              <div className="text-center text-[10px]">
                <p className="font-semibold">Merci pour votre confiance !</p>
                <p className="mt-0.5 text-[9px] text-neutral-600 tabular-nums">
                  Imprimé le: {printTimestamp}
                </p>
              </div>
            </div>

            {canEditVersement && (
              <div className="no-print space-y-2.5 rounded-2xl border border-gold/35 bg-muted/40 p-3.5">
                <Label className="text-xs font-bold">{t("recordCustomerVersementLabel")}</Label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <Input
                    type="number"
                    min={0}
                    step="any"
                    dir="ltr"
                    value={versementDraft}
                    onChange={(e) => setVersementDraft(e.target.value)}
                    placeholder="0"
                    className="h-9 text-xs tabular-nums"
                  />
                  <Button
                    type="button"
                    size="sm"
                    disabled={versementMutation.isPending}
                    onClick={() =>
                      versementMutation.mutate({
                        data: {
                          token,
                          payload: {
                            orderNumber: invoice.orderNumber,
                            versement: Math.max(0, Number(versementDraft) || 0),
                            note: noteDraft.trim(),
                          },
                        },
                      })
                    }
                    className="h-9 rounded-full border border-gold/55 bg-ink px-4 text-xs text-champagne"
                  >
                    <Save className="size-3.5 text-gold" /> {t("saveBtn")}
                  </Button>
                </div>
                <Input
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder={t("paymentNotePlaceholder")}
                  className="h-8 text-[11px]"
                />
                <p dir="ltr" className="text-[10px] text-muted-foreground">
                  Nouveau Solde = Ancien Solde + Total - Versement
                </p>
              </div>
            )}

            <div className="no-print grid grid-cols-2 gap-2">
              <Button
                type="button"
                onClick={handlePrint}
                className="h-10 rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
              >
                <Printer className="size-4 text-gold" /> {t("print80mmBtn")}
              </Button>
              <Button
                type="button"
                disabled={pdfBusy}
                onClick={() => void handleSharePdf()}
                className="h-10 rounded-full bg-gold text-xs font-bold text-ink hover:bg-champagne"
              >
                {pdfBusy ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <>
                    <FileDown className="size-4" /> {t("pdfShareBtn")}
                  </>
                )}
              </Button>
            </div>

            {waReadyUrl && (
              <Button
                asChild
                variant="outline"
                className="no-print h-10 w-full rounded-full border-success/50 text-xs font-bold text-success hover:bg-success/10"
              >
                <a href={waReadyUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" /> {t("openCustomerWhatsappBtn")}
                </a>
              </Button>
            )}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
