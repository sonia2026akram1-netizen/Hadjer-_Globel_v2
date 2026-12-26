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
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

function fmtDzd(amount: number): string {
  return `${new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(Math.round(amount))} دج`;
}

function fmtTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("ar-DZ", { hour: "2-digit", minute: "2-digit" });
}

export function DailyCashRegisterCard({
  token,
  shopId,
  refreshKey = 0,
  canReset = true,
}: {
  token: string;
  shopId: string | null;
  refreshKey?: number;
  canReset?: boolean;
}) {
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
      toast.success("تم إغلاق وتصفير كاسة اليوم — يوم موفق!");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "تعذر إغلاق كاسة اليوم");
    },
  });

  const data = query.data;
  const totalSales = data?.totalSalesDzd ?? 0;
  const totalCost = data?.totalCostDzd ?? 0;
  const netProfit = data?.netProfitDzd ?? 0;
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
              <h2 className="text-sm font-extrabold text-champagne sm:text-base">
                ملخص كاسة اليوم
              </h2>
              <p className="text-[10px] text-champagne/70">
                يتحدث تلقائياً مع كل بيع من المول أو الكاسة السريعة ({ordersCount} عملية)
              </p>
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
            تفاصيل / إغلاق كاسة اليوم
          </Button>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3.5">
          <div className="rounded-2xl border border-gold/25 bg-white/5 px-4 py-3">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-champagne/75">
              <Banknote className="size-3.5 text-gold" /> إجمالي مبيعات اليوم
            </p>
            <p className="mt-1.5 text-xl font-extrabold text-champagne tabular-nums sm:text-2xl">
              {query.isLoading ? "..." : fmtDzd(totalSales)}
            </p>
          </div>

          <div className="rounded-2xl border border-gold/25 bg-white/5 px-4 py-3">
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-champagne/75">
              <Wallet className="size-3.5 text-gold" /> الكابيتال المستهلك / التكلفة
            </p>
            <p className="mt-1.5 text-xl font-extrabold text-champagne/90 tabular-nums sm:text-2xl">
              {query.isLoading ? "..." : fmtDzd(totalCost)}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/45 bg-emerald-950/45 px-4 py-3">
            <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
              <TrendingUp className="size-3.5 text-emerald-400" /> صافي الفائدة اليومية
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
        </div>
      </section>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent
          dir="rtl"
          className="max-h-[90dvh] w-[calc(100%-1rem)] max-w-2xl overflow-y-auto rounded-3xl border-gold/45 bg-background p-4 sm:p-6"
        >
          <DialogHeader className="text-right">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold text-ink">
              <Wallet className="size-5 text-gold" />
              تفاصيل وإغلاق كاسة اليوم
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              سجل جميع مبيعات اليوم من المول والكاسة السريعة، مع إمكانية تصفير العداد لبدء يوم جديد.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-xl border bg-card p-3 text-center">
              <p className="text-[10px] text-muted-foreground">إجمالي المبيعات</p>
              <p className="mt-1 text-sm font-extrabold tabular-nums sm:text-base">
                {fmtDzd(totalSales)}
              </p>
            </div>
            <div className="rounded-xl border bg-card p-3 text-center">
              <p className="text-[10px] text-muted-foreground">التكلفة / الكابيتال</p>
              <p className="mt-1 text-sm font-extrabold tabular-nums sm:text-base">
                {fmtDzd(totalCost)}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-center">
              <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                صافي الفائدة
              </p>
              <p className="mt-1 text-sm font-black text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-base">
                {fmtDzd(netProfit)}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>سجل مبيعات اليوم ({ordersCount})</span>
              <span className="text-[10px] font-normal text-muted-foreground">
                كاسة: {data?.posOrdersCount ?? 0} · مول: {data?.mallOrdersCount ?? 0}
              </span>
            </div>

            {!data || data.entries.length === 0 ? (
              <div className="rounded-2xl border border-dashed p-6 text-center text-xs text-muted-foreground">
                لا توجد مبيعات مسجلة في كاسة اليوم حالياً.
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
                          {entry.source === "pos" ? "كاسة" : "مول"}
                        </span>
                        <span dir="ltr" className="font-bold text-ink">
                          {entry.orderNumber}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {fmtTime(entry.createdAt)}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[10px] text-muted-foreground">
                        {entry.itemsSummary} ({entry.totalPieces} قطعة)
                      </p>
                    </div>
                    <div className="text-end tabular-nums">
                      <p className="font-extrabold text-ink">{fmtDzd(entry.salesDzd)}</p>
                      <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        ربح: {fmtDzd(entry.profitDzd)}
                      </p>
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
                  إغلاق وتصفير كاسة اليوم لبدء يوم جديد
                </Button>
              ) : (
                <div className="space-y-2.5 rounded-2xl border border-destructive/35 bg-destructive/10 p-3 text-center">
                  <p className="text-xs font-bold text-destructive">
                    هل أنت متأكد من تصفير عداد كاسة اليوم؟ (تبقى جميع المبيعات محفوظة في التقارير
                    الشهرية)
                  </p>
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
                        "تأكيد التصفير"
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-full text-xs"
                    >
                      تراجع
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
