import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Banknote,
  ClipboardList,
  LoaderCircle,
  RotateCcw,
  ShoppingBag,
  Store,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { closeDailyCashRegister, getDailyCashRegister } from "@/lib/admin.functions";
import { formatMarketPrice } from "@/lib/pricing";
import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

type CashCopy = {
  title: string;
  subtitle: (count: number) => string;
  detailsBtn: string;
  totalSalesLabel: string;
  totalCostLabel: string;
  netProfitLabel: string;
  modalTitle: string;
  modalDesc: string;
  summarySales: string;
  summaryCost: string;
  summaryProfit: string;
  logTitle: (count: number) => string;
  logBreakdown: (posCount: number, mallCount: number) => string;
  emptyLog: string;
  posBadge: string;
  mallBadge: string;
  piecesCount: (n: number) => string;
  profitPrefix: string;
  resetBtn: string;
  resetConfirmText: string;
  confirmResetBtn: string;
  cancelBtn: string;
  resetSuccess: string;
  resetError: string;
};

const CASH_COPY: Record<AppLocale, CashCopy> = {
  ar: {
    title: "ملخص كاسة اليوم",
    subtitle: (count) => `يتحدث تلقائياً مع كل بيع من المول أو الكاسة السريعة (${count} عملية)`,
    detailsBtn: "تفاصيل / إغلاق كاسة اليوم",
    totalSalesLabel: "إجمالي مبيعات اليوم",
    totalCostLabel: "الكابيتال المستهلك / التكلفة",
    netProfitLabel: "صافي الفائدة اليومية",
    modalTitle: "تفاصيل وإغلاق كاسة اليوم",
    modalDesc:
      "سجل جميع مبيعات اليوم من المول والكاسة السريعة، مع إمكانية تصفير العداد لبدء يوم جديد.",
    summarySales: "إجمالي المبيعات",
    summaryCost: "التكلفة / الكابيتال",
    summaryProfit: "صافي الفائدة",
    logTitle: (count) => `سجل مبيعات اليوم (${count})`,
    logBreakdown: (posCount, mallCount) => `كاسة: ${posCount} · مول: ${mallCount}`,
    emptyLog: "لا توجد مبيعات مسجلة في كاسة اليوم حالياً.",
    posBadge: "كاسة",
    mallBadge: "مول",
    piecesCount: (n) => `${n} قطعة`,
    profitPrefix: "ربح:",
    resetBtn: "إغلاق وتصفير كاسة اليوم لبدء يوم جديد",
    resetConfirmText:
      "هل أنت متأكد من تصفير عداد كاسة اليوم؟ (تبقى جميع المبيعات محفوظة في التقارير الشهرية)",
    confirmResetBtn: "تأكيد التصفير",
    cancelBtn: "تراجع",
    resetSuccess: "تم إغلاق وتصفير كاسة اليوم — يوم موفق!",
    resetError: "تعذر إغلاق كاسة اليوم",
  },
  fr: {
    title: "Résumé de caisse du jour",
    subtitle: (count) => `Mise à jour auto à chaque vente Mall ou caisse POS (${count} op.)`,
    detailsBtn: "Détails / Clôturer la caisse",
    totalSalesLabel: "Total des ventes du jour",
    totalCostLabel: "Capital utilisé / Coût",
    netProfitLabel: "Bénéfice net du jour",
    modalTitle: "Détails et clôture de la caisse du jour",
    modalDesc:
      "Journal des ventes du jour (Mall et caisse POS), avec remise à zéro pour une nouvelle journée.",
    summarySales: "Total des ventes",
    summaryCost: "Coût / Capital",
    summaryProfit: "Bénéfice net",
    logTitle: (count) => `Journal des ventes du jour (${count})`,
    logBreakdown: (posCount, mallCount) => `Caisse : ${posCount} · Mall : ${mallCount}`,
    emptyLog: "Aucune vente enregistrée dans la caisse du jour pour le moment.",
    posBadge: "POS",
    mallBadge: "Mall",
    piecesCount: (n) => `${n} pcs`,
    profitPrefix: "Gain :",
    resetBtn: "Clôturer et réinitialiser la caisse pour un nouveau jour",
    resetConfirmText:
      "Confirmer la réinitialisation du compteur journalier ? (Toutes les ventes restent dans les rapports mensuels)",
    confirmResetBtn: "Confirmer la réinitialisation",
    cancelBtn: "Annuler",
    resetSuccess: "Caisse du jour clôturée et réinitialisée — bonne journée !",
    resetError: "Impossible de clôturer la caisse du jour",
  },
  en: {
    title: "Today's Cash Register Summary",
    subtitle: (count) => `Updates automatically with every Mall or Quick POS sale (${count} sales)`,
    detailsBtn: "Details / Close Today's Register",
    totalSalesLabel: "Today's Total Sales",
    totalCostLabel: "Cost / Capital Used",
    netProfitLabel: "Daily Net Profit",
    modalTitle: "Today's Cash Register Details & Close",
    modalDesc:
      "Log of all today's Mall and Quick POS sales, with a counter reset to start a fresh day.",
    summarySales: "Total Sales",
    summaryCost: "Cost / Capital",
    summaryProfit: "Net Profit",
    logTitle: (count) => `Today's Sales Log (${count})`,
    logBreakdown: (posCount, mallCount) => `POS: ${posCount} · Mall: ${mallCount}`,
    emptyLog: "No sales recorded in today's cash register yet.",
    posBadge: "POS",
    mallBadge: "Mall",
    piecesCount: (n) => `${n} pcs`,
    profitPrefix: "Profit:",
    resetBtn: "Close & Reset Today's Register for a New Day",
    resetConfirmText:
      "Are you sure you want to reset today's counter? (All sales remain saved in monthly reports)",
    confirmResetBtn: "Confirm Reset",
    cancelBtn: "Cancel",
    resetSuccess: "Today's register closed & reset — have a great day!",
    resetError: "Could not close today's register",
  },
  tr: {
    title: "Günlük Kasa Özeti",
    subtitle: (count) => `Her AVM veya Hızlı POS satışıyla otomatik güncellenir (${count} işlem)`,
    detailsBtn: "Detaylar / Günlük Kasayı Kapat",
    totalSalesLabel: "Bugünkü Toplam Satış",
    totalCostLabel: "Kullanılan Sermaye / Maliyet",
    netProfitLabel: "Günlük Net Kâr",
    modalTitle: "Günlük Kasa Detayları ve Kapanışı",
    modalDesc:
      "Bugünkü tüm AVM ve Hızlı POS satışlarının kaydı; yeni bir gün için sayacı sıfırlayabilirsiniz.",
    summarySales: "Toplam Satış",
    summaryCost: "Maliyet / Sermaye",
    summaryProfit: "Net Kâr",
    logTitle: (count) => `Bugünkü Satış Kaydı (${count})`,
    logBreakdown: (posCount, mallCount) => `POS: ${posCount} · AVM: ${mallCount}`,
    emptyLog: "Bugünkü kasada henüz kayıtlı satış yok.",
    posBadge: "POS",
    mallBadge: "AVM",
    piecesCount: (n) => `${n} adet`,
    profitPrefix: "Kâr:",
    resetBtn: "Yeni Gün İçin Kasayı Kapat ve Sıfırla",
    resetConfirmText:
      "Günlük kasa sayacını sıfırlamak istediğinizden emin misiniz? (Tüm satışlar aylık raporlarda korunur)",
    confirmResetBtn: "Sıfırlamayı Onayla",
    cancelBtn: "Vazgeç",
    resetSuccess: "Günlük kasa kapatıldı ve sıfırlandı — bereketli günler!",
    resetError: "Günlük kasa kapatılamadı",
  },
  zh: {
    title: "今日收银台汇总",
    subtitle: (count) => `商城或快捷 POS 每笔成交自动更新（${count} 笔）`,
    detailsBtn: "详情 / 日结清零",
    totalSalesLabel: "今日总销售额",
    totalCostLabel: "成本 / 占用资金",
    netProfitLabel: "今日净利润",
    modalTitle: "今日收银详情与日结",
    modalDesc: "记录今日商城与快捷 POS 的全部销售明细，可清零计数器以开启新的一天。",
    summarySales: "总销售额",
    summaryCost: "成本 / 本金",
    summaryProfit: "净利润",
    logTitle: (count) => `今日销售明细 (${count})`,
    logBreakdown: (posCount, mallCount) => `POS: ${posCount} · 商城: ${mallCount}`,
    emptyLog: "今日收银台暂无销售记录。",
    posBadge: "POS",
    mallBadge: "商城",
    piecesCount: (n) => `${n} 件`,
    profitPrefix: "利润：",
    resetBtn: "日结并清零今日收银台开启新一天",
    resetConfirmText: "确定要清零今日收银台计数器吗？（所有销售仍保留在月度报表中）",
    confirmResetBtn: "确认清零",
    cancelBtn: "取消",
    resetSuccess: "今日收银台已日结清零 — 祝您营业兴隆！",
    resetError: "无法关闭今日收银台",
  },
};

function fmtTime(iso: string, locale: AppLocale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const timeLocale =
    locale === "fr"
      ? "fr-DZ"
      : locale === "en"
        ? "en-US"
        : locale === "tr"
          ? "tr-TR"
          : locale === "zh"
            ? "zh-CN"
            : "ar-DZ";
  return date.toLocaleTimeString(timeLocale, { hour: "2-digit", minute: "2-digit" });
}

export function DailyCashRegisterCard({
  token,
  shopId,
  refreshKey = 0,
  canReset = true,
  canViewProfitAndCost = false,
}: {
  token: string;
  shopId: string | null;
  refreshKey?: number;
  canReset?: boolean;
  canViewProfitAndCost?: boolean;
}) {
  const { locale, dir } = useLanguage();
  const copy = CASH_COPY[locale] ?? CASH_COPY.ar;
  const fmtDzd = (amount: number) => formatMarketPrice(amount, "DZD", locale);
  const queryClient = useQueryClient();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const fetchFn = useServerFn(getDailyCashRegister);
  const resetFn = useServerFn(closeDailyCashRegister);

  const queryKey = ["daily-cash-register", shopId ?? "default", refreshKey] as const;
  const query = useQuery({
    queryKey,
    queryFn: () => fetchFn({ data: { token } }),
    refetchInterval: 10000,
  });

  const resetMutation = useMutation({
    mutationFn: () => resetFn({ data: { token } }),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKey, updated);
      setConfirmReset(false);
      toast.success(copy.resetSuccess);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : copy.resetError);
    },
  });

  const data = query.data;
  const showProfit = Boolean(canViewProfitAndCost && data?.canViewProfitAndCost !== false);
  const totalSales = data?.totalSalesDzd ?? 0;
  const totalCost = showProfit ? (data?.totalCostDzd ?? 0) : 0;
  const netProfit = showProfit ? (data?.netProfitDzd ?? 0) : 0;
  const ordersCount = data?.ordersCount ?? 0;

  return (
    <>
      <section
        data-testid="daily-cash-register-card"
        className="no-print mb-5 overflow-hidden rounded-3xl border-2 border-gold/55 bg-ink p-4 text-champagne shadow-lg sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-gold/25 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-gold/55 bg-gold/15">
              <Wallet className="size-4.5 text-gold" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-champagne sm:text-base">{copy.title}</h2>
              <p className="text-[10px] text-champagne/70">{copy.subtitle(ordersCount)}</p>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              setConfirmReset(false);
              setDetailsOpen(true);
            }}
            className="h-8 rounded-full border-gold/60 bg-gold/15 px-3 text-[11px] font-bold text-champagne hover:bg-gold hover:text-ink"
          >
            <ClipboardList className="size-3.5" />
            {copy.detailsBtn}
          </Button>
        </div>

        <div
          className={cn(
            "mt-3.5 grid grid-cols-1 gap-2.5 sm:gap-3.5",
            showProfit ? "sm:grid-cols-3" : "sm:grid-cols-1",
          )}
        >
          <div className="rounded-2xl border border-gold/25 bg-white/5 px-4 py-3">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-champagne/75">
              <Banknote className="size-3.5 text-gold" /> {copy.totalSalesLabel}
            </p>
            <p className="mt-1.5 text-xl font-extrabold text-champagne tabular-nums sm:text-2xl">
              {query.isLoading ? "..." : fmtDzd(totalSales)}
            </p>
          </div>

          {showProfit && (
            <>
              <div className="rounded-2xl border border-gold/25 bg-white/5 px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-champagne/75">
                  <Wallet className="size-3.5 text-gold" /> {copy.totalCostLabel}
                </p>
                <p className="mt-1.5 text-xl font-extrabold text-champagne/90 tabular-nums sm:text-2xl">
                  {query.isLoading ? "..." : fmtDzd(totalCost)}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/45 bg-emerald-950/45 px-4 py-3">
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                  <TrendingUp className="size-3.5 text-emerald-400" /> {copy.netProfitLabel}
                </p>
                <p
                  className={cn(
                    "mt-1.5 text-xl font-black tabular-nums sm:text-2xl",
                    netProfit >= 0 ? "text-emerald-400" : "text-rose-400",
                  )}
                >
                  {query.isLoading ? "..." : fmtDzd(netProfit)}
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent
          dir={dir}
          className="max-h-[90dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl border-gold/45 bg-background p-4 sm:max-w-2xl sm:p-6"
        >
          <DialogHeader className="text-start">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold text-ink">
              <Wallet className="size-5 text-gold" />
              {copy.modalTitle}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {copy.modalDesc}
            </DialogDescription>
          </DialogHeader>

          <div className={cn("mt-3 grid gap-2", showProfit ? "grid-cols-3" : "grid-cols-1")}>
            <div className="rounded-xl border bg-card p-3 text-center">
              <p className="text-[10px] text-muted-foreground">{copy.summarySales}</p>
              <p className="mt-1 text-sm font-extrabold tabular-nums sm:text-base">
                {fmtDzd(totalSales)}
              </p>
            </div>
            {showProfit && (
              <>
                <div className="rounded-xl border bg-card p-3 text-center">
                  <p className="text-[10px] text-muted-foreground">{copy.summaryCost}</p>
                  <p className="mt-1 text-sm font-extrabold tabular-nums sm:text-base">
                    {fmtDzd(totalCost)}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-center">
                  <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {copy.summaryProfit}
                  </p>
                  <p className="mt-1 text-sm font-black text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-base">
                    {fmtDzd(netProfit)}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>{copy.logTitle(ordersCount)}</span>
              <span className="text-[10px] font-normal text-muted-foreground">
                {copy.logBreakdown(data?.posOrdersCount ?? 0, data?.mallOrdersCount ?? 0)}
              </span>
            </div>

            {!data || data.entries.length === 0 ? (
              <div className="rounded-2xl border border-dashed p-6 text-center text-xs text-muted-foreground">
                {copy.emptyLog}
              </div>
            ) : (
              <div className="max-h-64 space-y-2 overflow-y-auto pe-1">
                {data.entries.map((entry) => (
                  <div
                    key={entry.orderNumber}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card px-3 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold",
                            entry.source === "pos"
                              ? "bg-gold/25 text-ink"
                              : "bg-ink text-champagne",
                          )}
                        >
                          {entry.source === "pos" ? (
                            <Store className="size-2.5" />
                          ) : (
                            <ShoppingBag className="size-2.5" />
                          )}
                          {entry.source === "pos" ? copy.posBadge : copy.mallBadge}
                        </span>
                        <span dir="ltr" className="font-bold text-ink">
                          {entry.orderNumber}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {fmtTime(entry.createdAt, locale)}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[10px] text-muted-foreground">
                        {entry.itemsSummary} ({copy.piecesCount(entry.totalPieces)})
                      </p>
                    </div>
                    <div className="text-end tabular-nums">
                      <p className="font-extrabold text-ink">{fmtDzd(entry.salesDzd)}</p>
                      {showProfit && entry.profitDzd !== null && (
                        <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          {copy.profitPrefix} {fmtDzd(entry.profitDzd)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {canReset && (
            <div className="mt-4 border-t pt-4">
              {!confirmReset ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmReset(true)}
                  className="w-full rounded-full border-destructive/40 text-xs font-bold text-destructive hover:bg-destructive/10"
                >
                  <RotateCcw className="size-4" />
                  {copy.resetBtn}
                </Button>
              ) : (
                <div className="space-y-2.5 rounded-2xl border border-destructive/35 bg-destructive/10 p-3 text-center">
                  <p className="text-xs font-bold text-destructive">{copy.resetConfirmText}</p>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      disabled={resetMutation.isPending}
                      onClick={() => resetMutation.mutate()}
                      className="flex-1 rounded-full bg-destructive text-xs font-bold text-white hover:bg-destructive/90"
                    >
                      {resetMutation.isPending ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        copy.confirmResetBtn
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-full text-xs"
                    >
                      {copy.cancelBtn}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
