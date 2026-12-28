import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  CreditCard,
  Gift,
  Link2,
  LoaderCircle,
  Plus,
  RefreshCw,
  Save,
  Shield,
  Sheet,
  TrendingUp,
  UserCheck,
  UserX,
  Wallet,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  createStaffAccount,
  getDailySummary,
  getSheetsSettings,
  getShopReferralStatus,
  listCustomerLedgers,
  listStaffAccounts,
  recordCustomerPayment,
  saveSheetsSettings,
  testSheetsWebhook,
  updateStaffAccount,
} from "@/lib/commerce.functions";
import {
  MANAGED_SHOP_STAFF_ROLES,
  type CustomerLedgerWithHistory,
  type DailySummary,
  type ManagedShopStaffRole,
  type ShopReferralStatus,
  type StaffAccountPublic,
} from "@/lib/commerce-shared";
import { localizeReferralAlert, localizeStaffRole, type AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

function getIntlNumberLocale(locale: AppLocale): string {
  switch (locale) {
    case "en":
      return "en-US";
    case "fr":
      return "fr-FR";
    case "tr":
      return "tr-TR";
    case "zh":
      return "zh-CN";
    default:
      return "fr-DZ";
  }
}

function fmtDzd(val: number, currency = "DZD", locale: AppLocale = "ar") {
  return `${new Intl.NumberFormat(getIntlNumberLocale(locale), { maximumFractionDigits: 2 }).format(val)} ${currency}`;
}

function SummaryAmount({ val, currency = "DZD" }: { val: number; currency?: string }) {
  const { locale, t } = useLanguage();
  const num = new Intl.NumberFormat(getIntlNumberLocale(locale), {
    maximumFractionDigits: 2,
  }).format(val);
  const unit = currency === "DZD" ? t("currencyUnitDzd") : currency;
  return (
    <>
      <span dir="ltr">{num}</span> {unit}
    </>
  );
}

export function DailySummaryBar({ token, refreshKey = 0 }: { token: string; refreshKey?: number }) {
  const { t } = useLanguage();
  const loadFn = useServerFn(getDailySummary);
  const [summary, setSummary] = useState<DailySummary | null>(null);

  useEffect(() => {
    let active = true;
    void loadFn({ data: { token } })
      .then((res) => {
        if (active) setSummary(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, refreshKey]);

  if (!summary) return null;

  return (
    <section
      aria-label={t("dailySummaryAria")}
      className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3 lg:grid-cols-4"
    >
      <div className="rounded-xl border border-gold/35 bg-card p-3 sm:rounded-2xl sm:p-4">
        <div className="flex items-center justify-between gap-1 text-[10px] text-muted-foreground sm:text-xs">
          <span className="truncate">{t("salesToday")}</span>
          <TrendingUp className="size-3.5 shrink-0 text-gold sm:size-4" />
        </div>
        <p className="mt-1.5 text-end text-sm font-extrabold tabular-nums sm:mt-2 sm:text-xl">
          <SummaryAmount val={summary.salesToday} currency={summary.currency} />
        </p>
        <p className="mt-0.5 text-[9px] text-muted-foreground sm:mt-1 sm:text-[10px]">
          {summary.ordersTodayCount} {t("ordersTodaySuffix")}
        </p>
      </div>

      <div className="rounded-xl border border-success/30 bg-card p-3 sm:rounded-2xl sm:p-4">
        <div className="flex items-center justify-between gap-1 text-[10px] text-muted-foreground sm:text-xs">
          <span className="truncate">{t("collectedToday")}</span>
          <Wallet className="size-3.5 shrink-0 text-success sm:size-4" />
        </div>
        <p className="mt-1.5 text-end text-sm font-extrabold text-success tabular-nums sm:mt-2 sm:text-xl">
          <SummaryAmount val={summary.collectedToday} currency={summary.currency} />
        </p>
        <p className="mt-0.5 text-[9px] text-muted-foreground sm:mt-1 sm:text-[10px]">
          {t("paymentsToday")}
        </p>
      </div>

      <div className="rounded-xl border border-destructive/30 bg-card p-3 sm:rounded-2xl sm:p-4">
        <div className="flex items-center justify-between gap-1 text-[10px] text-muted-foreground sm:text-xs">
          <span className="truncate">{t("totalDebts")}</span>
          <CreditCard className="size-3.5 shrink-0 text-destructive sm:size-4" />
        </div>
        <p className="mt-1.5 text-end text-sm font-extrabold text-destructive tabular-nums sm:mt-2 sm:text-xl">
          <SummaryAmount val={summary.totalDebts} currency={summary.currency} />
        </p>
        <p className="mt-0.5 text-[9px] text-muted-foreground sm:mt-1 sm:text-[10px]">
          {t("onCustomers")}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-3 text-foreground sm:rounded-2xl sm:p-4">
        <p className="text-[10px] font-semibold text-muted-foreground sm:text-xs">
          {t("ordersSourceLabel")}
        </p>
        <div className="mt-1.5 space-y-0.5 text-[10px] tabular-nums sm:mt-2 sm:space-y-1 sm:text-xs">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{t("sourceFacebook")}</span>
            <span className="font-extrabold text-foreground">{summary.bySource.facebook}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{t("sourceTiktok")}</span>
            <span className="font-extrabold text-foreground">{summary.bySource.tiktok}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">{t("sourceDirect")}</span>
            <span className="font-extrabold text-foreground">{summary.bySource.direct}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CustomerLedgersPanel({
  token,
  onMutated,
}: {
  token: string;
  onMutated?: () => void;
}) {
  const { locale, t } = useLanguage();
  const loadFn = useServerFn(listCustomerLedgers);
  const payFn = useServerFn(recordCustomerPayment);

  const [customers, setCustomers] = useState<CustomerLedgerWithHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState("");
  const [payNote, setPayNote] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await loadFn({ data: { token } });
      setCustomers(list);
      if (list.length > 0 && !selectedKey) {
        setSelectedKey(list[0]!.phoneKey);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("loadingCustomers"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const payMutation = useMutation({
    mutationFn: payFn,
    onSuccess: (updated) => {
      setCustomers((prev) => prev.map((c) => (c.phoneKey === updated.phoneKey ? updated : c)));
      setPayAmount("");
      setPayNote("");
      toast.success(t("recordVersementBtn"));
      onMutated?.();
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("recordVersementBtn"));
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.displayPhone.toLowerCase().includes(q) ||
        c.wilaya.toLowerCase().includes(q),
    );
  }, [customers, search]);

  const activeCustomer = customers.find((c) => c.phoneKey === selectedKey) ?? filtered[0] ?? null;

  return (
    <div className="mt-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{t("customersLedgerTitle")}</h2>
          <p className="text-xs text-muted-foreground">{t("customersLedgerDesc")}</p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchNamePhonePlaceholder")}
            className="h-9 min-w-0 flex-1 rounded-full text-xs sm:w-52 sm:flex-none"
          />
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => void loadData()}
            disabled={loading}
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} /> {t("refreshBtn")}
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground">
          {t("loadingCustomers")}
        </div>
      ) : customers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center text-xs text-muted-foreground">
          {t("noCustomersYet")}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <div className="space-y-2">
            {filtered.map((customer) => {
              const isSelected = activeCustomer?.phoneKey === customer.phoneKey;
              return (
                <button
                  key={customer.phoneKey}
                  type="button"
                  onClick={() => setSelectedKey(customer.phoneKey)}
                  className={cn(
                    "w-full rounded-2xl border p-3.5 text-start transition-all",
                    isSelected
                      ? "border-gold bg-ink text-champagne"
                      : "border-border bg-card hover:border-gold/45",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold">{customer.fullName}</p>
                    <span
                      dir="ltr"
                      className={cn(
                        "shrink-0 text-xs font-extrabold tabular-nums",
                        customer.currentBalance > 0
                          ? isSelected
                            ? "text-gold"
                            : "text-destructive"
                          : "text-success",
                      )}
                    >
                      {fmtDzd(customer.currentBalance, customer.currency, locale)}
                    </span>
                  </div>
                  <p dir="ltr" className="mt-1 text-end text-[11px] opacity-75 tabular-nums">
                    {customer.displayPhone}
                  </p>
                </button>
              );
            })}
          </div>

          {activeCustomer && (
            <div className="space-y-4 rounded-2xl border border-gold/35 bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                <div>
                  <h3 className="text-base font-extrabold">{activeCustomer.fullName}</h3>
                  <p className="text-xs text-muted-foreground">
                    <span dir="ltr">{activeCustomer.displayPhone}</span> · {activeCustomer.wilaya}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-[10px] text-muted-foreground">{t("currentBalanceLabel")}</p>
                  <p
                    dir="ltr"
                    className={cn(
                      "text-xl font-extrabold tabular-nums",
                      activeCustomer.currentBalance > 0 ? "text-destructive" : "text-success",
                    )}
                  >
                    {fmtDzd(activeCustomer.currentBalance, activeCustomer.currency, locale)}
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const amt = Number(payAmount);
                  if (!Number.isFinite(amt) || amt <= 0) return;
                  payMutation.mutate({
                    data: {
                      token,
                      payment: {
                        phoneKey: activeCustomer.phoneKey,
                        amount: amt,
                        note: payNote.trim() || "Versement client",
                      },
                    },
                  });
                }}
                className="grid gap-2.5 rounded-xl bg-muted/40 p-3.5 sm:grid-cols-[1fr_1.2fr_auto]"
              >
                <Input
                  type="number"
                  min={1}
                  step="any"
                  required
                  dir="ltr"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder={t("paymentAmountPlaceholder")}
                  className="h-9 text-xs tabular-nums"
                />
                <Input
                  value={payNote}
                  onChange={(e) => setPayNote(e.target.value)}
                  placeholder={t("noteOptionalPlaceholder")}
                  className="h-9 text-xs"
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={payMutation.isPending}
                  className="h-9 rounded-full border border-gold/55 bg-ink px-5 text-xs text-champagne"
                >
                  <Save className="size-3.5 text-gold" /> {t("recordVersementBtn")}
                </Button>
              </form>

              <div>
                <h4 className="mb-2 text-xs font-bold text-muted-foreground">
                  {t("invoicesPaymentsLog")} ({activeCustomer.payments.length})
                </h4>
                <div className="max-h-72 space-y-2 overflow-y-auto">
                  {activeCustomer.payments.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-semibold">
                          {entry.entryType === "invoice"
                            ? t("saleInvoiceLabel")
                            : entry.entryType === "versement"
                              ? t("versementLabel")
                              : t("balanceAdjustmentLabel")}
                          {entry.invoiceNumber ? ` — ${entry.invoiceNumber}` : ""}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {new Date(entry.createdAt).toLocaleString(getIntlNumberLocale(locale))} ·{" "}
                          {entry.recordedBy} · {entry.note}
                        </p>
                      </div>
                      <div className="text-end tabular-nums">
                        <p
                          dir="ltr"
                          className={cn(
                            "font-extrabold",
                            entry.entryType === "versement" ? "text-success" : "text-foreground",
                          )}
                        >
                          {entry.entryType === "versement" ? "-" : "+"}
                          {fmtDzd(Math.abs(entry.amount), entry.currency, locale)}
                        </p>
                        <p dir="ltr" className="text-[10px] text-muted-foreground">
                          {t("currentBalanceLabel")}:{" "}
                          {fmtDzd(entry.balanceAfter, entry.currency, locale)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function StaffAccountsPanel({ token }: { token: string }) {
  const { locale, t } = useLanguage();
  const listFn = useServerFn(listStaffAccounts);
  const createFn = useServerFn(createStaffAccount);
  const updateFn = useServerFn(updateStaffAccount);

  const [staff, setStaff] = useState<StaffAccountPublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState<ManagedShopStaffRole>("shop_manager");
  const [password, setPassword] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      setStaff(await listFn({ data: { token } }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const createMutation = useMutation({
    mutationFn: createFn,
    onSuccess: (created) => {
      setStaff((prev) => [...prev, created]);
      setUsername("");
      setDisplayName("");
      setPassword("");
      toast.success(`${created.displayName} — ${localizeStaffRole(created.role, locale)}`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("createAccountBtn"));
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateFn,
    onSuccess: (updated) => {
      setStaff((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      toast.success(
        `${updated.displayName} — ${updated.isActive ? t("activeBadge") : t("disabledStatus")}`,
      );
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      data: {
        token,
        staff: { username, displayName, role, password },
      },
    });
  };

  return (
    <div className="mt-7 space-y-6">
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Shield className="size-5 text-gold" /> {t("staffPanelTitle")}
        </h2>
        <p className="text-xs text-muted-foreground">{t("staffPanelDesc")}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-2xl border border-gold/35 bg-card p-5 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div>
          <Label className="text-[11px]">{t("staffNameLabel")}</Label>
          <Input
            required
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder={t("staffNamePlaceholder")}
            className="mt-1 h-9 text-xs"
          />
        </div>
        <div>
          <Label className="text-[11px]">{t("englishUsernameLabel")}</Label>
          <Input
            required
            dir="ltr"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ahmed_orders"
            className="mt-1 h-9 text-xs"
          />
        </div>
        <div>
          <Label className="text-[11px]">{t("rolePermissionLabel")}</Label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as ManagedShopStaffRole)}
            className="mt-1 h-9 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            {MANAGED_SHOP_STAFF_ROLES.map((r) => (
              <option key={r} value={r}>
                {localizeStaffRole(r, locale)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="text-[11px]">{t("password8CharsLabel")}</Label>
          <Input
            required
            minLength={8}
            type="password"
            dir="ltr"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1 h-9 text-xs"
          />
        </div>
        <div className="flex items-end">
          <Button
            type="submit"
            disabled={createMutation.isPending}
            className="h-9 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
          >
            {createMutation.isPending ? (
              <LoaderCircle className="size-3.5 animate-spin" />
            ) : (
              <Plus className="size-3.5 text-gold" />
            )}
            {t("createAccountBtn")}
          </Button>
        </div>
      </form>

      {loading ? (
        <div className="rounded-2xl border bg-card p-6 text-center text-xs text-muted-foreground">
          {t("loadingGeneric")}
        </div>
      ) : staff.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-8 text-center text-xs text-muted-foreground">
          {t("noStaffYet")}
        </div>
      ) : (
        <div className="space-y-2.5">
          {staff.map((member) => (
            <div
              key={member.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4"
            >
              <div>
                <p className="text-sm font-bold">
                  {member.displayName}{" "}
                  <span dir="ltr" className="text-xs font-normal text-muted-foreground">
                    (@{member.username})
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-gold">
                  {localizeStaffRole(member.role, locale)} ·{" "}
                  {member.isActive ? t("activeBadge") : t("disabledStatus")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {member.role === "shop_owner" ? (
                  <span className="rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[11px] font-bold text-ink">
                    {localizeStaffRole(member.role, locale)}
                  </span>
                ) : (
                  <>
                    <select
                      value={member.role}
                      onChange={(e) =>
                        updateMutation.mutate({
                          data: {
                            token,
                            update: { id: member.id, role: e.target.value as ManagedShopStaffRole },
                          },
                        })
                      }
                      className="h-8 rounded-full border border-input bg-background px-3 text-[11px]"
                    >
                      {MANAGED_SHOP_STAFF_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {localizeStaffRole(r, locale)}
                        </option>
                      ))}
                    </select>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={updateMutation.isPending}
                      onClick={() =>
                        updateMutation.mutate({
                          data: { token, update: { id: member.id, isActive: !member.isActive } },
                        })
                      }
                      className={cn(
                        "h-8 rounded-full text-[11px]",
                        member.isActive
                          ? "border-destructive/40 text-destructive"
                          : "border-success/40 text-success",
                      )}
                    >
                      {member.isActive ? (
                        <UserX className="size-3.5" />
                      ) : (
                        <UserCheck className="size-3.5" />
                      )}
                      {member.isActive ? t("disableBtn") : t("enableBtn")}
                    </Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function GoogleSheetsSettingsCard({ token }: { token: string }) {
  const { t } = useLanguage();
  const loadFn = useServerFn(getSheetsSettings);
  const saveFn = useServerFn(saveSheetsSettings);
  const testFn = useServerFn(testSheetsWebhook);

  const [webhookUrl, setWebhookUrl] = useState("");
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    void loadFn({ data: { token } })
      .then((res) => {
        setWebhookUrl(res.webhookUrl);
        setConfigured(res.configured);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const saveMutation = useMutation({
    mutationFn: saveFn,
    onSuccess: (res) => {
      setConfigured(res.configured);
      toast.success(`${t("saveLinkBtn")} — ${t("connectedBadge")}`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("saveLinkBtn"));
    },
  });

  const testMutation = useMutation({
    mutationFn: testFn,
    onSuccess: () => {
      toast.success(`${t("testConnectionBtn")} ✓`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("testConnectionBtn"));
    },
  });

  return (
    <div className="mt-7 space-y-4 rounded-2xl border border-gold/35 bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold">
            <Sheet className="size-5 text-gold" /> {t("sheetsTitle")}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{t("sheetsDesc")}</p>
        </div>
        {configured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-[11px] font-bold text-success">
            <CheckCircle2 className="size-3.5" /> {t("connectedBadge")}
          </span>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="sheets-webhook-url" className="text-xs">
          {t("webhookUrlLabel")}
        </Label>
        <Input
          id="sheets-webhook-url"
          dir="ltr"
          value={webhookUrl}
          onChange={(e) => setWebhookUrl(e.target.value)}
          placeholder="https://script.google.com/macros/s/XXXX/exec"
          className="h-10 text-xs"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          disabled={saveMutation.isPending}
          onClick={() => saveMutation.mutate({ data: { token, webhookUrl } })}
          className="rounded-full border border-gold/55 bg-ink px-5 text-xs text-champagne"
        >
          <Save className="size-3.5 text-gold" /> {t("saveLinkBtn")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={testMutation.isPending || !webhookUrl.trim()}
          onClick={() => testMutation.mutate({ data: { token, webhookUrl } })}
          className="rounded-full text-xs"
        >
          {testMutation.isPending ? (
            <LoaderCircle className="size-3.5 animate-spin" />
          ) : (
            <Link2 className="size-3.5" />
          )}
          {t("testConnectionBtn")}
        </Button>
      </div>
    </div>
  );
}

export function ShopReferralCard({ token }: { token: string }) {
  const { locale, t } = useLanguage();
  const loadReferralFn = useServerFn(getShopReferralStatus);
  const [status, setStatus] = useState<ShopReferralStatus | null>(null);

  useEffect(() => {
    let active = true;
    void loadReferralFn({ data: { token } })
      .then((res) => {
        if (active) setStatus(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (!status) return null;

  const slots = [0, 1, 2].map((index) => status.invitedShops[index] ?? null);
  const numLocale = getIntlNumberLocale(locale);

  const copyReferral = () => {
    void navigator.clipboard?.writeText(status.referralCode).then(
      () => toast.success(`${status.referralCode}`),
      () => toast.info(status.referralCode),
    );
  };

  return (
    <section
      aria-label={t("referralCardAria")}
      className="mt-5 rounded-2xl border border-gold/40 bg-card p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-[11px] font-extrabold text-ink">
            <Gift className="size-3.5 text-gold" />
            <span>{t("continuousReferralBadge")}</span>
          </div>
          <h3 className="mt-2 text-sm font-extrabold sm:text-base">
            {t("referralMotivationalHeadline")}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-gold/40 bg-ink px-3.5 py-2 text-champagne">
            <span className="block text-[10px] text-champagne/75">{t("yourReferralCode")}</span>
            <span dir="ltr" className="text-sm font-extrabold tracking-wider text-gold">
              {status.referralCode}
            </span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={copyReferral}
            className="h-10 rounded-xl text-xs"
          >
            <Copy className="size-3.5 text-gold" /> {t("copyCodeBtn")}
          </Button>
        </div>
      </div>

      {status.alertMessage ? (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-900 dark:text-amber-200">
          <AlertTriangle className="size-4 shrink-0 text-amber-600" />
          <span>{localizeReferralAlert(status.activeCount, locale)}</span>
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-success/35 bg-success/10 px-3.5 py-2.5 text-xs font-bold text-success">
          <CheckCircle2 className="size-4 shrink-0" />
          <span>
            {t("referralCongratsPrefix")} <span dir="ltr">{status.currentMonth}</span>:{" "}
            <span dir="ltr" className="font-extrabold">
              {new Intl.NumberFormat(numLocale).format(status.finalMonthlyFeeDzd)}{" "}
              {t("currencyUnitDzd")}
            </span>{" "}
            {t("insteadOf")}{" "}
            <span dir="ltr" className="line-through opacity-70">
              {new Intl.NumberFormat(numLocale).format(status.baseMonthlyFeeDzd)}{" "}
              {t("currencyUnitDzd")}
            </span>
          </span>
        </div>
      )}

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {slots.map((slot, index) => {
          const qualified = slot?.isQualified ?? false;
          return (
            <div
              key={slot ? slot.shopId : `empty-${index}`}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border p-3 text-xs",
                qualified
                  ? "border-success/40 bg-success/10 text-foreground"
                  : "border-border bg-muted/50 text-muted-foreground",
              )}
            >
              <div className="min-w-0">
                <p className="truncate font-bold">
                  {slot ? slot.name : `${t("invitedShopSlotPrefix")}${index + 1}`}
                </p>
                <p className="mt-0.5 text-[10px]">
                  {slot
                    ? qualified
                      ? t("referralSlotQualified")
                      : !slot.isActive
                        ? t("referralSlotSuspended")
                        : t("referralSlotUnpaid")
                    : t("referralSlotEmpty")}
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                  qualified
                    ? "bg-success text-white"
                    : "bg-muted-foreground/20 text-muted-foreground",
                )}
              >
                {qualified ? t("activeBadge") : t("inactiveBadge")}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
