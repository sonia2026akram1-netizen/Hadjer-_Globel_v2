import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Ban,
  BarChart3,
  Copy,
  Download,
  ExternalLink,
  Globe2,
  LoaderCircle,
  MessageCircle,
  RefreshCw,
  Save,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  blockAdminPhone,
  getAdminOperationsData,
  removeAdminAbandonedCart,
  saveAdminInventoryItem,
  saveAdminPixels,
  unblockAdminPhone,
} from "@/lib/admin.functions";
import {
  analyzeMarketTrendsWithGemini,
  draftAbandonedCartMessageWithGemini,
  generateBusinessInsightsWithGemini,
  type BusinessInsightsResult,
  type MarketTrendsResult,
} from "@/lib/ai-advisor.functions";
import { buildArabicCsv, downloadCsvFile } from "@/lib/csv";
import { formatMarketPrice } from "@/lib/pricing";
import {
  localizeCategory,
  localizeProductName,
  localizeShipmentStatus,
  type AppLocale,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { useShippingConfig } from "./shipping-config-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

type OpsCopy = {
  insightsReady: string;
  insightsError: string;
  trendsReady: string;
  trendsError: string;
  cartDraftReady: string;
  cartDraftError: string;
  copiedMsg: string;
  copyManuallyMsg: string;
  smartRecoverBtn: string;
  copyMsgBtn: string;
  sendWaBtn: string;
  advisorTitle: string;
  advisorDesc: string;
  advisorUpdateBtn: string;
  advisorAnalyzeBtn: string;
  executiveSummaryLabel: string;
  restockAlertsLabel: string;
  highPriority: string;
  followUpPriority: string;
  pricingTipsLabel: string;
  actionChecklistLabel: string;
  trendsTitle: string;
  trendsDesc: string;
  trendsPlaceholder: string;
  trendsSearchingBtn: string;
  trendsRunBtn: string;
  trendsResultFor: string;
  trendsSourcesLabel: string;
};

const OPS_COPY: Record<AppLocale, OpsCopy> = {
  ar: {
    insightsReady: "تم تجهيز تقرير المستشار الذكي بنجاح",
    insightsError: "تعذر تحليل تقارير المتجر حالياً",
    trendsReady: "تم تحديث رادار اتجاهات السوق من بحث جوجل الحي",
    trendsError: "تعذر جلب اتجاهات السوق حالياً",
    cartDraftReady: "تمت صياغة رسالة الاسترجاع عبر واتساب",
    cartDraftError: "تعذر صياغة رسالة الاسترجاع حالياً",
    copiedMsg: "تم نسخ الرسالة بنجاح",
    copyManuallyMsg: "يرجى نسخ الرسالة يدوياً",
    smartRecoverBtn: "صياغة رسالة استرجاع ذكية",
    copyMsgBtn: "نسخ الرسالة",
    sendWaBtn: "إرسال عبر واتساب",
    advisorTitle: "مستشار المبيعات والتسعير الذكي بـ Gemini",
    advisorDesc:
      "يحلل مؤشرات الأرباح والمخزون والسلات المتروكة لتقديم توصيات عملية لإعادة التزويد وزيادة المبيعات.",
    advisorUpdateBtn: "تحديث التحليل الذكي",
    advisorAnalyzeBtn: "تحليل الأداء والمخزون",
    executiveSummaryLabel: "الملخص التنفيذي",
    restockAlertsLabel: "تنبيهات إعادة التزويد",
    highPriority: "أولوية عالية",
    followUpPriority: "متابعة",
    pricingTipsLabel: "توصيات التسعير والباقات",
    actionChecklistLabel: "خطة عمل فورية اليوم",
    trendsTitle: "رادار اتجاهات السوق والأسعار (بحث جوجل الحي)",
    trendsDesc:
      "يقارن صيحات الموسم وأسعار السوق الفعلية عبر الويب مباشرة لمساعدتك على التسعير الذكي وتوسيع تشكيلتك.",
    trendsPlaceholder: "مثال: قفاطين سهرة جزائرية 2026 أو ملابس أطفال شتوية...",
    trendsSearchingBtn: "جارٍ البحث...",
    trendsRunBtn: "رصد السوق والأسعار",
    trendsResultFor: "نتيجة الرصد لـ:",
    trendsSourcesLabel: "المصادر من بحث جوجل:",
  },
  fr: {
    insightsReady: "Rapport du conseiller IA généré avec succès",
    insightsError: "Impossible d'analyser les rapports pour le moment",
    trendsReady: "Radar des tendances mis à jour via Google Search",
    trendsError: "Impossible de récupérer les tendances du marché",
    cartDraftReady: "Message de relance WhatsApp rédigé",
    cartDraftError: "Impossible de rédiger le message de relance",
    copiedMsg: "Message copié avec succès",
    copyManuallyMsg: "Veuillez copier le message manuellement",
    smartRecoverBtn: "Rédiger un message de relance IA",
    copyMsgBtn: "Copier le message",
    sendWaBtn: "Envoyer sur WhatsApp",
    advisorTitle: "Conseiller ventes & tarifs IA Gemini",
    advisorDesc:
      "Analyse vos marges, stocks et paniers abandonnés pour recommander réassorts et offres à fort impact.",
    advisorUpdateBtn: "Actualiser l'analyse IA",
    advisorAnalyzeBtn: "Analyser performances & stock",
    executiveSummaryLabel: "Synthèse exécutive",
    restockAlertsLabel: "Alertes de réapprovisionnement",
    highPriority: "Haute priorité",
    followUpPriority: "À suivre",
    pricingTipsLabel: "Conseils tarifs & lots",
    actionChecklistLabel: "Plan d'action immédiat du jour",
    trendsTitle: "Radar tendances marché & prix (Google Search)",
    trendsDesc:
      "Compare les tendances de saison et les prix réels du marché en ligne pour affiner votre offre.",
    trendsPlaceholder: "Ex : caftans de soirée 2026 ou vêtements enfants hiver...",
    trendsSearchingBtn: "Recherche...",
    trendsRunBtn: "Analyser marché & prix",
    trendsResultFor: "Résultats pour :",
    trendsSourcesLabel: "Sources Google Search :",
  },
  en: {
    insightsReady: "AI Advisor report ready",
    insightsError: "Could not analyze store reports right now",
    trendsReady: "Market trends radar updated via live Google Search",
    trendsError: "Could not fetch market trends right now",
    cartDraftReady: "WhatsApp cart recovery message drafted",
    cartDraftError: "Could not draft recovery message right now",
    copiedMsg: "Message copied successfully",
    copyManuallyMsg: "Please copy the message manually",
    smartRecoverBtn: "Draft Smart Recovery Message",
    copyMsgBtn: "Copy Message",
    sendWaBtn: "Send via WhatsApp",
    advisorTitle: "Gemini AI Sales & Pricing Advisor",
    advisorDesc:
      "Analyzes margins, stock levels, and abandoned carts to deliver actionable restock and growth advice.",
    advisorUpdateBtn: "Refresh AI Analysis",
    advisorAnalyzeBtn: "Analyze Performance & Stock",
    executiveSummaryLabel: "Executive Summary",
    restockAlertsLabel: "Restock Alerts",
    highPriority: "High Priority",
    followUpPriority: "Monitor",
    pricingTipsLabel: "Pricing & Bundle Tips",
    actionChecklistLabel: "Today's Action Checklist",
    trendsTitle: "Market Trends & Pricing Radar (Live Google Search)",
    trendsDesc:
      "Benchmarks seasonal fashion trends and live online market pricing to guide smart pricing and assortment.",
    trendsPlaceholder: "e.g. evening caftans 2026 or winter kids clothing...",
    trendsSearchingBtn: "Searching...",
    trendsRunBtn: "Scan Market & Prices",
    trendsResultFor: "Scan results for:",
    trendsSourcesLabel: "Sources from Google Search:",
  },
  tr: {
    insightsReady: "Akıllı danışman raporu başarıyla hazırlandı",
    insightsError: "Mağaza raporları şu anda analiz edilemiyor",
    trendsReady: "Pazar trendleri radarı canlı Google Arama ile güncellendi",
    trendsError: "Pazar trendleri şu anda getirilemiyor",
    cartDraftReady: "WhatsApp sepet kurtarma mesajı hazırlandı",
    cartDraftError: "Kurtarma mesajı şu anda oluşturulamadı",
    copiedMsg: "Mesaj başarıyla kopyalandı",
    copyManuallyMsg: "Lütfen mesajı elle kopyalayın",
    smartRecoverBtn: "Akıllı Kurtarma Mesajı Oluştur",
    copyMsgBtn: "Mesajı Kopyala",
    sendWaBtn: "WhatsApp ile Gönder",
    advisorTitle: "Gemini Akıllı Satış ve Fiyatlandırma Danışmanı",
    advisorDesc:
      "Stok yenileme ve satış artışı için kâr marjlarını, stoku ve terk edilen sepetleri analiz eder.",
    advisorUpdateBtn: "Akıllı Analizi Güncelle",
    advisorAnalyzeBtn: "Performans ve Stok Analizi",
    executiveSummaryLabel: "Yönetici Özeti",
    restockAlertsLabel: "Stok Yenileme Uyarıları",
    highPriority: "Yüksek Öncelik",
    followUpPriority: "Takip",
    pricingTipsLabel: "Fiyatlandırma ve Paket Önerileri",
    actionChecklistLabel: "Bugün İçin Hemen Aksiyon Planı",
    trendsTitle: "Pazar Trendleri ve Fiyat Radarı (Canlı Google Arama)",
    trendsDesc:
      "Akıllı fiyatlandırma ve ürün çeşitliliği için sezon trendlerini ve güncel web fiyatlarını karşılaştırır.",
    trendsPlaceholder: "Örn: 2026 abiye kaftanlar veya kışlık çocuk giyim...",
    trendsSearchingBtn: "Aranıyor...",
    trendsRunBtn: "Pazarı ve Fiyatları Tara",
    trendsResultFor: "Tarama sonucu:",
    trendsSourcesLabel: "Google Arama kaynakları:",
  },
  zh: {
    insightsReady: "智能经营顾问报告已生成",
    insightsError: "暂时无法分析店铺报表",
    trendsReady: "已通过 Google 实时搜索更新市场趋势雷达",
    trendsError: "暂时无法获取市场趋势",
    cartDraftReady: "已生成 WhatsApp 召回消息",
    cartDraftError: "暂时无法生成召回消息",
    copiedMsg: "消息已成功复制",
    copyManuallyMsg: "请手动复制消息",
    smartRecoverBtn: "AI 生成弃单召回消息",
    copyMsgBtn: "复制消息",
    sendWaBtn: "通过 WhatsApp 发送",
    advisorTitle: "Gemini 智能销售与定价顾问",
    advisorDesc: "分析利润、库存和弃单数据，提供实用的补货与促销增收建议。",
    advisorUpdateBtn: "刷新智能分析",
    advisorAnalyzeBtn: "分析业绩与库存",
    executiveSummaryLabel: "核心摘要",
    restockAlertsLabel: "补货提醒",
    highPriority: "高优先级",
    followUpPriority: "关注",
    pricingTipsLabel: "定价与组合建议",
    actionChecklistLabel: "今日立即行动清单",
    trendsTitle: "市场趋势与价格雷达（Google 实时搜索）",
    trendsDesc: "直接对比当季流行趋势与在线实际市场价，辅助科学定价与选品。",
    trendsPlaceholder: "例如：2026 晚礼服长袍或冬季童装...",
    trendsSearchingBtn: "正在搜索...",
    trendsRunBtn: "扫描市场与价格",
    trendsResultFor: "洞察结果：",
    trendsSourcesLabel: "Google 搜索来源：",
  },
};

type OperationsData = Awaited<ReturnType<typeof getAdminOperationsData>>;

export function AdminOperationsPanel({
  mode,
  token,
  canViewProfitAndCost = false,
}: {
  mode: "reports" | "security" | "pixels";
  token: string;
  canViewProfitAndCost?: boolean;
}) {
  const { locale, t } = useLanguage();
  const copy = OPS_COPY[locale] ?? OPS_COPY.ar;
  const numLocale =
    locale === "fr"
      ? "fr-DZ"
      : locale === "en"
        ? "en-US"
        : locale === "tr"
          ? "tr-TR"
          : locale === "zh"
            ? "zh-CN"
            : "ar-DZ";
  const { refreshConfig } = useShippingConfig();
  const loadFn = useServerFn(getAdminOperationsData);
  const saveInvFn = useServerFn(saveAdminInventoryItem);
  const blockFn = useServerFn(blockAdminPhone);
  const unblockFn = useServerFn(unblockAdminPhone);
  const deleteCartFn = useServerFn(removeAdminAbandonedCart);
  const savePixelsFn = useServerFn(saveAdminPixels);
  const insightsFn = useServerFn(generateBusinessInsightsWithGemini);
  const marketTrendsFn = useServerFn(analyzeMarketTrendsWithGemini);
  const recoverCartFn = useServerFn(draftAbandonedCartMessageWithGemini);

  const [data, setData] = useState<OperationsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [invDrafts, setInvDrafts] = useState<
    Record<string, { stockQty: number; purchaseCostDzd: number | null }>
  >({});
  const [savingCode, setSavingCode] = useState<string | null>(null);
  const [manualBlockPhone, setManualBlockPhone] = useState("");
  const [manualBlockReason, setManualBlockReason] = useState("");
  const [metaPixelId, setMetaPixelId] = useState("");
  const [tiktokPixelId, setTiktokPixelId] = useState("");
  const [searchInv, setSearchInv] = useState("");
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [insights, setInsights] = useState<BusinessInsightsResult | null>(null);
  const [trendTopic, setTrendTopic] = useState("");
  const [trendsLoading, setTrendsLoading] = useState(false);
  const [trends, setTrends] = useState<MarketTrendsResult | null>(null);
  const [recoveringCartId, setRecoveringCartId] = useState<string | null>(null);
  const [cartDrafts, setCartDrafts] = useState<Record<string, string>>({});

  const fmtDzdPrice = (val: number) => formatMarketPrice(val, "DZD", locale);

  const handleGenerateInsights = async () => {
    if (insightsLoading) return;
    setInsightsLoading(true);
    try {
      const res = await insightsFn({ data: { token, locale } });
      setInsights(res);
      toast.success(copy.insightsReady);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.insightsError);
    } finally {
      setInsightsLoading(false);
    }
  };

  const handleAnalyzeMarketTrends = async () => {
    if (trendsLoading) return;
    setTrendsLoading(true);
    try {
      const res = await marketTrendsFn({
        data: {
          token,
          ...(trendTopic.trim() ? { topic: trendTopic.trim() } : {}),
          locale,
        },
      });
      setTrends(res);
      toast.success(copy.trendsReady);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.trendsError);
    } finally {
      setTrendsLoading(false);
    }
  };

  const handleDraftCartRecovery = async (cartId: string) => {
    if (recoveringCartId) return;
    setRecoveringCartId(cartId);
    try {
      const res = await recoverCartFn({ data: { token, cartId, locale } });
      setCartDrafts((prev) => ({ ...prev, [cartId]: res.message }));
      toast.success(copy.cartDraftReady);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.cartDraftError);
    } finally {
      setRecoveringCartId(null);
    }
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard?.writeText(text);
      toast.success(copy.copiedMsg);
    } catch {
      toast.info(copy.copyManuallyMsg);
    }
  };

  const buildSafeWaUrl = (phone: string, text: string): string => {
    const digits = phone.replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await loadFn({ data: { token } });
      setData(res);
      setMetaPixelId(res.pixels.metaPixelId);
      setTiktokPixelId(res.pixels.tiktokPixelId);
      const drafts: Record<string, { stockQty: number; purchaseCostDzd: number | null }> = {};
      for (const row of res.report.inventoryRows) {
        drafts[row.code] = { stockQty: row.stockQty, purchaseCostDzd: row.purchaseCostDzd };
      }
      setInvDrafts(drafts);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, mode]);

  const invMutation = useMutation({
    mutationFn: saveInvFn,
    onSuccess: async (saved) => {
      await refreshConfig();
      await loadData();
      toast.success(`${saved.code} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("saveBtn")),
    onSettled: () => setSavingCode(null),
  });

  const blockMutation = useMutation({
    mutationFn: blockFn,
    onSuccess: async () => {
      setManualBlockPhone("");
      setManualBlockReason("");
      await loadData();
      toast.success(`${t("blockPhoneBtn")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("blockPhoneBtn")),
  });

  const unblockMutation = useMutation({
    mutationFn: unblockFn,
    onSuccess: async () => {
      await loadData();
      toast.success(`${t("unblockBtn")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("unblockBtn")),
  });

  const deleteCartMutation = useMutation({
    mutationFn: deleteCartFn,
    onSuccess: async () => {
      await loadData();
      toast.success(`${t("removeItem")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("loadingGeneric")),
  });

  const pixelsMutation = useMutation({
    mutationFn: savePixelsFn,
    onSuccess: async () => {
      await refreshConfig();
      await loadData();
      toast.success(`${t("saveSettingsBtn")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("saveSettingsBtn")),
  });

  const exportOrdersCsv = () => {
    if (!data) return;
    const csv = buildArabicCsv(
      [
        t("orderNumberLabel"),
        t("trackingNumberLabel"),
        t("fullNameOrShop"),
        t("phoneNumber"),
        t("shippingCountry"),
        t("wilaya"),
        t("currencyCol"),
        t("grandTotalLabel"),
        t("carrierLabel"),
        t("statusLabel"),
        t("duplicate24hBadge"),
        t("dateLabel"),
      ],
      data.orders.map((o) => [
        o.order_number,
        o.tracking_number,
        o.shop_name,
        o.phone,
        o.country,
        o.wilaya,
        o.currency,
        o.grand_total,
        o.carrier,
        localizeShipmentStatus(o.shipment_status, locale),
        o.duplicate_warning ? "1" : "0",
        o.created_at,
      ]),
    );
    downloadCsvFile(`orders-hadjer-mall-${new Date().toISOString().slice(0, 10)}.csv`, csv);
    toast.success(`${t("exportOrdersCsvBtn")} ✓`);
  };

  const exportProfitCsv = () => {
    if (!data || !canViewProfitAndCost || !data.canViewProfitAndCost) return;
    const csv = buildArabicCsv(
      [
        t("productCodeField"),
        t("productNameField"),
        t("categoryCol"),
        t("statusLabel"),
        t("stockQtyCol"),
        t("purchaseCostLabel"),
        t("salePriceLabel"),
        t("profitCol"),
      ],
      data.report.inventoryRows.map((r) => [
        r.code,
        localizeProductName({ code: r.code, name: r.name }, locale),
        localizeCategory(r.category, locale),
        r.stockQty <= 0 || r.status === "out_of_stock"
          ? t("statusOutOfStock")
          : t("statusAvailable"),
        r.stockQty,
        r.purchaseCostDzd ?? 0,
        r.unitPriceDzd,
        r.marginPerPieceDzd ?? 0,
      ]),
    );
    downloadCsvFile(
      `inventory-profit-hadjer-mall-${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
    );
    toast.success(`${t("exportInventoryCsvBtn")} ✓`);
  };

  if (loading && !data) {
    return (
      <div className="mt-7 rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground">
        {t("loadingGeneric")}
      </div>
    );
  }

  if (!data) return null;

  if (mode === "pixels") {
    return (
      <div className="mt-7 space-y-6">
        <div className="rounded-2xl border border-gold/40 bg-card p-5 shadow-sm sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <TrendingUp className="size-5 text-gold" /> {t("pixelsTitle")}
          </h2>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">{t("pixelsDesc")}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="meta-pixel-id">{t("metaPixelIdLabel")}</Label>
              <Input
                id="meta-pixel-id"
                dir="ltr"
                value={metaPixelId}
                onChange={(e) => setMetaPixelId(e.target.value)}
                placeholder="123456789012345"
                className="mt-1.5 h-10 text-start text-xs"
              />
            </div>
            <div>
              <Label htmlFor="tiktok-pixel-id">{t("tiktokPixelIdLabel")}</Label>
              <Input
                id="tiktok-pixel-id"
                dir="ltr"
                value={tiktokPixelId}
                onChange={(e) => setTiktokPixelId(e.target.value.toUpperCase())}
                placeholder="C8A1B2C3D4E5F6G7"
                className="mt-1.5 h-10 text-start text-xs"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="size-4 text-gold" /> {t("pixelsSecurityNote")}
            </p>
            <Button
              size="sm"
              disabled={pixelsMutation.isPending}
              onClick={() =>
                pixelsMutation.mutate({
                  data: { token, pixels: { metaPixelId, tiktokPixelId } },
                })
              }
              className="rounded-full border border-gold/55 bg-ink px-5 text-champagne hover:bg-ink/90"
            >
              <Save className="size-3.5 text-gold" /> {t("saveSettingsBtn")}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "security") {
    return (
      <div className="mt-7 space-y-6">
        <section className="rounded-2xl border border-gold/35 bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Ban className="size-5 text-gold" /> {t("blockedPhonesTitle")} (
                {data.blockedPhones.length})
              </h2>
              <p className="text-xs text-muted-foreground">{t("blockedPhonesDesc")}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => void loadData()}
            >
              <RefreshCw className="size-3.5" /> {t("refreshBtn")}
            </Button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <Input
              dir="ltr"
              value={manualBlockPhone}
              onChange={(e) => setManualBlockPhone(e.target.value)}
              placeholder="+213555000000"
              className="h-10 text-start text-xs"
            />
            <Input
              value={manualBlockReason}
              onChange={(e) => setManualBlockReason(e.target.value)}
              placeholder={t("blockReasonPlaceholder")}
              className="h-10 text-xs"
            />
            <Button
              size="sm"
              disabled={blockMutation.isPending || manualBlockPhone.trim().length < 6}
              onClick={() =>
                blockMutation.mutate({
                  data: {
                    token,
                    entry: {
                      phone: manualBlockPhone,
                      country: manualBlockPhone.startsWith("+33")
                        ? "FR"
                        : manualBlockPhone.startsWith("+90")
                          ? "TR"
                          : manualBlockPhone.startsWith("+216")
                            ? "TN"
                            : "DZ",
                      reason: manualBlockReason || t("blockedPhonesTitle"),
                    },
                  },
                })
              }
              className="h-10 rounded-full border border-destructive/40 bg-destructive px-5 text-xs text-destructive-foreground"
            >
              <Ban className="size-3.5" /> {t("blockPhoneBtn")}
            </Button>
          </div>

          {data.blockedPhones.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed p-5 text-center text-xs text-muted-foreground">
              {t("noBlockedPhones")}
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {data.blockedPhones.map((entry) => (
                <div
                  key={entry.phoneKey}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-xs"
                >
                  <div>
                    <p dir="ltr" className="text-start font-bold">
                      {entry.displayPhone}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{entry.reason}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={unblockMutation.isPending}
                    onClick={() =>
                      unblockMutation.mutate({ data: { token, phoneKey: entry.phoneKey } })
                    }
                    className="rounded-full text-[11px]"
                  >
                    {t("unblockBtn")}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-gold/35 bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <ShoppingCart className="size-5 text-gold" /> {t("abandonedCartsTitle")} (
            {data.abandonedCarts.length})
          </h2>
          <p className="text-xs text-muted-foreground">{t("abandonedCartsDesc")}</p>

          {data.abandonedCarts.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed p-5 text-center text-xs text-muted-foreground">
              {t("noAbandonedCarts")}
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {data.abandonedCarts.map((cart) => (
                <div
                  key={cart.id}
                  className="rounded-xl border border-gold/25 bg-muted/25 p-4 text-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold">
                        {cart.shopName} — <span dir="ltr">{cart.phone}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {cart.country} {cart.wilaya ? `• ${cart.wilaya}` : ""} •{" "}
                        {t("estimatedValueLabel")}: {cart.estimatedTotal} {cart.currency}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => deleteCartMutation.mutate({ data: { token, id: cart.id } })}
                      aria-label={t("removeItem")}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                  <p className="mt-2 text-[11px] text-foreground">
                    {cart.items
                      .map(
                        (item) =>
                          `${localizeProductName({ code: item.code, name: item.name }, locale)} (${item.total_pieces} ${t("pieceUnitWord")})`,
                      )
                      .join(" · ")}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-gold/20 pt-2.5">
                    <Button
                      type="button"
                      size="sm"
                      disabled={recoveringCartId === cart.id}
                      data-testid={`cart-ai-recover-${cart.id}`}
                      onClick={() => void handleDraftCartRecovery(cart.id)}
                      className="h-8 gap-1.5 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90 disabled:opacity-50"
                    >
                      {recoveringCartId === cart.id ? (
                        <LoaderCircle className="size-3.5 animate-spin text-gold" />
                      ) : (
                        <Sparkles className="size-3.5 text-gold" />
                      )}
                      <span>{copy.smartRecoverBtn}</span>
                    </Button>
                  </div>

                  {cartDrafts[cart.id] && (
                    <div className="mt-2.5 space-y-2 rounded-xl border border-gold/35 bg-background p-2.5">
                      <textarea
                        rows={4}
                        value={cartDrafts[cart.id]}
                        onChange={(e) =>
                          setCartDrafts((prev) => ({ ...prev, [cart.id]: e.target.value }))
                        }
                        className="w-full resize-none rounded-lg border border-border bg-card p-2 text-[11px] leading-5 text-foreground focus:border-gold focus:outline-none"
                      />
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => void handleCopyMessage(cartDrafts[cart.id] ?? "")}
                          className="h-7 gap-1 rounded-full border-gold/45 px-3 text-[10px] font-bold"
                        >
                          <Copy className="size-3 text-gold" /> {copy.copyMsgBtn}
                        </Button>
                        <a
                          href={buildSafeWaUrl(cart.phone, cartDrafts[cart.id] ?? "")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1 rounded-full bg-[#1f8a4c] px-3 text-[10px] font-bold text-white hover:opacity-90"
                        >
                          <MessageCircle className="size-3" /> {copy.sendWaBtn}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  const showProfit = Boolean(canViewProfitAndCost && data.canViewProfitAndCost);

  const filteredInventory = data.report.inventoryRows.filter((row) => {
    const q = searchInv.trim().toLowerCase();
    if (!q) return true;
    return row.code.toLowerCase().includes(q) || row.name.toLowerCase().includes(q);
  });

  return (
    <div className="mt-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <BarChart3 className="size-5 text-gold" /> {t("reportsTitle")}
          </h2>
          <p className="text-xs text-muted-foreground">{t("reportsDesc")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="rounded-full" onClick={exportOrdersCsv}>
            <Download className="size-3.5 text-gold" /> {t("exportOrdersCsvBtn")}
          </Button>
          {showProfit && (
            <Button
              size="sm"
              onClick={exportProfitCsv}
              className="rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
            >
              <Download className="size-3.5 text-gold" /> {t("exportInventoryCsvBtn")}
            </Button>
          )}
        </div>
      </div>

      <div
        className={cn("grid grid-cols-2 gap-3", showProfit ? "lg:grid-cols-4" : "lg:grid-cols-3")}
      >
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("activeOrdersKpi")}</p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {data.report.summary.activeOrdersCount}
          </p>
        </div>
        {showProfit && data.report.summary.totalProfitDzd !== null && (
          <div className="rounded-2xl border border-gold/30 bg-card p-4">
            <p className="text-[11px] text-muted-foreground">{t("netProfitKpi")}</p>
            <p className="mt-2 text-xl font-bold text-success tabular-nums">
              {fmtDzdPrice(data.report.summary.totalProfitDzd)}
            </p>
          </div>
        )}
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("outOfStockKpi")}</p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {data.report.summary.outOfStockProductsCount}
          </p>
        </div>
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("abandonedBlockedKpi")}</p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {data.report.summary.abandonedCartsCount} / {data.report.summary.blockedPhonesCount}
          </p>
        </div>
      </div>

      {/* Gemini AI Business & Restock Advisor */}
      {showProfit && (
        <section className="rounded-2xl border border-gold/45 bg-gradient-to-l from-champagne/25 via-champagne/10 to-card p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink">
                <Sparkles className="size-4 text-gold" />
                <span>{copy.advisorTitle}</span>
              </h3>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{copy.advisorDesc}</p>
            </div>
            <Button
              type="button"
              size="sm"
              disabled={insightsLoading}
              data-testid="advisor-generate-btn"
              onClick={() => void handleGenerateInsights()}
              className="h-9 gap-1.5 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90 disabled:opacity-50"
            >
              {insightsLoading ? (
                <LoaderCircle className="size-3.5 animate-spin text-gold" />
              ) : (
                <Sparkles className="size-3.5 text-gold" />
              )}
              <span>{insights ? copy.advisorUpdateBtn : copy.advisorAnalyzeBtn}</span>
            </Button>
          </div>

          {insights && (
            <div data-testid="advisor-insights-box" className="mt-4 space-y-3.5">
              {insights.executiveSummary && (
                <div className="rounded-xl border border-gold/35 bg-background/90 p-3.5">
                  <p className="text-[10px] font-extrabold text-gold">
                    {copy.executiveSummaryLabel}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-foreground">
                    {insights.executiveSummary}
                  </p>
                </div>
              )}

              <div className="grid gap-3 md:grid-cols-2">
                {insights.restockAlerts.length > 0 && (
                  <div className="space-y-2 rounded-xl border border-gold/30 bg-background/90 p-3.5">
                    <p className="text-[11px] font-extrabold text-ink">{copy.restockAlertsLabel}</p>
                    <ul className="space-y-2">
                      {insights.restockAlerts.map((alert) => (
                        <li
                          key={alert.code}
                          className="rounded-lg border border-gold/25 bg-card p-2.5 text-[11px]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-bold text-ink">
                              {localizeProductName({ code: alert.code, name: alert.name }, locale)}
                            </span>
                            <span
                              className={cn(
                                "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-extrabold",
                                alert.priority === "high"
                                  ? "bg-destructive/15 text-destructive"
                                  : "bg-champagne/40 text-ink",
                              )}
                            >
                              {alert.priority === "high"
                                ? copy.highPriority
                                : copy.followUpPriority}
                            </span>
                          </div>
                          <p
                            dir="ltr"
                            className="mt-0.5 text-start font-mono text-[10px] text-gold"
                          >
                            {alert.code}
                          </p>
                          <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
                            {alert.reason}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-3">
                  {insights.pricingAndBundleTips.length > 0 && (
                    <div className="space-y-1.5 rounded-xl border border-gold/30 bg-background/90 p-3.5">
                      <p className="text-[11px] font-extrabold text-ink">{copy.pricingTipsLabel}</p>
                      <ul className="space-y-1.5 text-[11px] leading-5 text-foreground">
                        {insights.pricingAndBundleTips.map((tip) => (
                          <li key={tip} className="flex items-start gap-1.5">
                            <span className="text-gold">✦</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {insights.actionChecklist.length > 0 && (
                    <div className="space-y-1.5 rounded-xl border border-gold/30 bg-ink p-3.5 text-champagne">
                      <p className="text-[11px] font-extrabold text-gold">
                        {copy.actionChecklistLabel}
                      </p>
                      <ul className="space-y-1.5 text-[11px] leading-5">
                        {insights.actionChecklist.map((step) => (
                          <li key={step} className="flex items-start gap-1.5">
                            <span className="text-gold">✓</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Google Search Grounding: Market Trends & Price Radar */}
      <section className="rounded-2xl border border-gold/45 bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <Globe2 className="size-4 text-gold" />
              <span>{copy.trendsTitle}</span>
            </h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{copy.trendsDesc}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <Input
            value={trendTopic}
            onChange={(event) => setTrendTopic(event.target.value)}
            placeholder={copy.trendsPlaceholder}
            className="h-9 flex-1 text-xs"
            data-testid="market-trends-input"
          />
          <Button
            type="button"
            size="sm"
            disabled={trendsLoading}
            data-testid="market-trends-btn"
            onClick={() => void handleAnalyzeMarketTrends()}
            className="h-9 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90"
          >
            {trendsLoading ? (
              <LoaderCircle className="size-3.5 animate-spin text-gold" />
            ) : (
              <Globe2 className="size-3.5 text-gold" />
            )}
            <span>{trendsLoading ? copy.trendsSearchingBtn : copy.trendsRunBtn}</span>
          </Button>
        </div>

        {trends && (
          <div
            data-testid="market-trends-result"
            className="mt-4 space-y-3 rounded-xl border border-gold/30 bg-champagne/10 p-3.5"
          >
            <p className="text-[10px] font-extrabold text-gold">
              {copy.trendsResultFor} {trends.query}
            </p>
            <div className="whitespace-pre-line text-xs leading-6 text-foreground">
              {trends.report}
            </div>
            {trends.sources.length > 0 && (
              <div className="border-t border-gold/25 pt-2.5">
                <p className="mb-1.5 text-[10px] font-extrabold text-ink">
                  {copy.trendsSourcesLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {trends.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1 rounded-full border border-gold/40 bg-background px-2.5 py-1 text-[10px] font-semibold text-ink hover:border-gold hover:bg-champagne/30"
                    >
                      <ExternalLink className="size-3 shrink-0 text-gold" />
                      <span className="max-w-[200px] truncate">{src.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {Object.keys(data.report.summary.revenueByCurrency).length > 0 && (
        <div className="rounded-2xl border border-gold/35 bg-ink p-4 text-champagne">
          <p className="text-xs font-bold text-gold">{t("salesByCurrencyTitle")}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {Object.entries(data.report.summary.revenueByCurrency).map(([currency, amount]) => (
              <div
                key={currency}
                className="rounded-xl border border-gold/30 bg-black/50 px-4 py-2 text-xs"
              >
                <span className="text-champagne/75">{currency}: </span>
                <strong className="text-gold tabular-nums">
                  {amount.toLocaleString(numLocale)}
                </strong>
              </div>
            ))}
          </div>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="border-b px-4 py-3">
          <h3 className="text-sm font-bold">{t("salesByCategoryTitle")}</h3>
        </div>
        {data.report.salesByCategoryAndCurrency.length === 0 ? (
          <p className="p-6 text-center text-xs text-muted-foreground">{t("noSalesYet")}</p>
        ) : (
          <>
            <div className="divide-y sm:hidden">
              {data.report.salesByCategoryAndCurrency.map((row) => (
                <div
                  key={`${row.category}-${row.currency}-m`}
                  className="space-y-1.5 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{localizeCategory(row.category, locale)}</span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold">
                      {row.currency}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground tabular-nums">
                    <span>
                      {t("ordersCol")}:{" "}
                      <strong className="text-foreground">{row.ordersCount}</strong>
                    </span>
                    <span>
                      {t("piecesShortCol")}:{" "}
                      <strong className="text-foreground">{row.unitsSold}</strong>
                    </span>
                    <span>
                      {t("salesCol")}:{" "}
                      <strong className="text-foreground">
                        {row.salesAmount.toLocaleString(numLocale)}
                      </strong>
                    </span>
                    {showProfit && row.estimatedProfitDzd !== null && (
                      <span>
                        {t("profitCol")}:{" "}
                        <strong className="text-success">
                          {fmtDzdPrice(row.estimatedProfitDzd)}
                        </strong>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full text-start text-xs">
                <thead className="bg-muted/60 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2.5 text-start">{t("categoryCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("currencyCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("ordersCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("unitsCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("salesCol")}</th>
                    {showProfit && (
                      <>
                        <th className="px-4 py-2.5 text-start">{t("estCostCol")}</th>
                        <th className="px-4 py-2.5 text-start">{t("netProfitCol")}</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.report.salesByCategoryAndCurrency.map((row) => (
                    <tr key={`${row.category}-${row.currency}`}>
                      <td className="px-4 py-2.5 font-semibold">
                        {localizeCategory(row.category, locale)}
                      </td>
                      <td className="px-4 py-2.5">{row.currency}</td>
                      <td className="px-4 py-2.5 tabular-nums">{row.ordersCount}</td>
                      <td className="px-4 py-2.5 tabular-nums">{row.unitsSold}</td>
                      <td className="px-4 py-2.5 tabular-nums">
                        {row.salesAmount.toLocaleString(numLocale)}
                      </td>
                      {showProfit && (
                        <>
                          <td className="px-4 py-2.5 tabular-nums">
                            {row.estimatedCostDzd !== null
                              ? fmtDzdPrice(row.estimatedCostDzd)
                              : "—"}
                          </td>
                          <td className="px-4 py-2.5 font-bold text-success tabular-nums">
                            {row.estimatedProfitDzd !== null
                              ? fmtDzdPrice(row.estimatedProfitDzd)
                              : "—"}
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="border-b px-4 py-3">
          <h3 className="text-sm font-bold">{t("stockByCategoryTitle")}</h3>
        </div>
        <div className="divide-y sm:hidden">
          {data.report.stockByCategory.map((row) => (
            <div key={`${row.category}-m`} className="space-y-1.5 p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">{localizeCategory(row.category, locale)}</span>
                {showProfit && row.inventoryCostValueDzd !== null && (
                  <span className="text-[11px] font-bold text-gold tabular-nums">
                    {fmtDzdPrice(row.inventoryCostValueDzd)}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px] text-muted-foreground tabular-nums">
                <span>
                  {t("modelsCol")}: <strong className="text-foreground">{row.productsCount}</strong>
                </span>
                <span>
                  {t("piecesShortCol")}:{" "}
                  <strong className="text-foreground">{row.totalUnits}</strong>
                </span>
                <span>
                  {t("outOfStockCol")}:{" "}
                  <strong className="text-destructive">{row.outOfStockCount}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-start text-xs">
            <thead className="bg-muted/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 text-start">{t("categoryCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("modelsCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("totalUnitsCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("outOfStockCol")}</th>
                {showProfit && <th className="px-4 py-2.5 text-start">{t("costValueCol")}</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.report.stockByCategory.map((row) => (
                <tr key={row.category}>
                  <td className="px-4 py-2.5 font-semibold">
                    {localizeCategory(row.category, locale)}
                  </td>
                  <td className="px-4 py-2.5 tabular-nums">{row.productsCount}</td>
                  <td className="px-4 py-2.5 tabular-nums">{row.totalUnits}</td>
                  <td className="px-4 py-2.5 tabular-nums">{row.outOfStockCount}</td>
                  {showProfit && (
                    <td className="px-4 py-2.5 tabular-nums">
                      {row.inventoryCostValueDzd !== null
                        ? fmtDzdPrice(row.inventoryCostValueDzd)
                        : "—"}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold">{t("inventoryMgmtTitle")}</h3>
            <p className="text-[11px] text-muted-foreground">{t("inventoryNote")}</p>
          </div>
          <Input
            value={searchInv}
            onChange={(e) => setSearchInv(e.target.value)}
            placeholder={t("searchCodeNamePlaceholder")}
            className="h-9 w-full rounded-full text-xs sm:w-60"
          />
        </div>

        <div className="space-y-2">
          {filteredInventory.slice(0, 30).map((row) => {
            const draft = invDrafts[row.code] ?? {
              stockQty: row.stockQty,
              purchaseCostDzd: row.purchaseCostDzd,
            };
            const out = draft.stockQty <= 0;
            const costValue = draft.purchaseCostDzd ?? 0;
            return (
              <div
                key={row.code}
                className={cn(
                  "flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between",
                  out ? "border-destructive/30 bg-destructive/5" : "border-border bg-muted/15",
                )}
              >
                <div className="min-w-0 sm:w-56">
                  <span dir="ltr" className="text-[10px] font-bold text-gold">
                    {row.code}
                  </span>
                  <p className="truncate text-xs font-semibold">
                    {localizeProductName({ code: row.code, name: row.name }, locale)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {t("salePriceLabel")}: {fmtDzdPrice(row.unitPriceDzd)}
                    {showProfit && draft.purchaseCostDzd !== null && (
                      <>
                        {" "}
                        • {t("marginLabel")}:{" "}
                        {fmtDzdPrice(row.unitPriceDzd - draft.purchaseCostDzd)}
                      </>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-end gap-3">
                  <div>
                    <Label className="text-[10px]">{t("stockQtyCol")}</Label>
                    <Input
                      type="number"
                      min={0}
                      value={draft.stockQty}
                      onChange={(e) =>
                        setInvDrafts((prev) => ({
                          ...prev,
                          [row.code]: {
                            ...draft,
                            stockQty: Math.max(0, Math.round(Number(e.target.value) || 0)),
                          },
                        }))
                      }
                      className="mt-0.5 h-8 w-24 text-xs"
                    />
                  </div>
                  {showProfit && (
                    <div>
                      <Label className="text-[10px]">{t("purchaseCostLabel")}</Label>
                      <Input
                        type="number"
                        min={0}
                        value={costValue}
                        onChange={(e) =>
                          setInvDrafts((prev) => ({
                            ...prev,
                            [row.code]: {
                              ...draft,
                              purchaseCostDzd: Math.max(0, Math.round(Number(e.target.value) || 0)),
                            },
                          }))
                        }
                        className="mt-0.5 h-8 w-28 text-xs"
                      />
                    </div>
                  )}
                  <Button
                    size="sm"
                    disabled={savingCode === row.code}
                    onClick={() => {
                      setSavingCode(row.code);
                      invMutation.mutate({
                        data: {
                          token,
                          item: {
                            code: row.code,
                            stockQty: draft.stockQty,
                            purchaseCostDzd: showProfit ? costValue : 0,
                          },
                        },
                      });
                    }}
                    className="h-8 rounded-full border border-gold/55 bg-ink px-4 text-xs text-champagne"
                  >
                    <Save className="size-3 text-gold" /> {t("saveBtn")}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
