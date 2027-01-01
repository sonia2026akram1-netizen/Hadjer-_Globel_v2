import { createFileRoute } from "@tanstack/react-router";
import { Building2, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { PublicInfoLayout } from "@/components/public-info-layout";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  const { locale, t } = useLanguage();

  return (
    <PublicInfoLayout eyebrow={t("aboutEyebrow")} title={t("aboutTitle")}>
      <div className="space-y-6">
        {/* Hero Banner / Vision Statement */}
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-ink via-[#132047] to-ink p-8 text-champagne shadow-xl sm:p-10">
          <div className="absolute -end-10 -top-10 size-48 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-extrabold text-gold">
              <Building2 className="size-3.5" />
              <span>
                {locale === "fr"
                  ? "Destination d'Excellence"
                  : locale === "en"
                    ? "Global Excellence Destination"
                    : locale === "tr"
                      ? "Küresel Mükemmeliyet"
                      : locale === "zh"
                        ? "全球卓越商城"
                        : "منصة التجارة الدولية الرائدة"}
              </span>
            </span>
            <h2 className="mt-4 text-xl font-extrabold tracking-tight text-champagne sm:text-2xl">
              {locale === "fr"
                ? "Connecter les meilleurs marchands internationaux et acheteurs exigeants"
                : locale === "en"
                  ? "Connecting premier international merchants and discerning buyers"
                  : locale === "tr"
                    ? "Seçkin uluslararası satıcıları ve alıcıları buluşturan adres"
                    : locale === "zh"
                      ? "连结全球顶尖商户与追求品质的尊贵买家"
                      : "بوابة التجارة العالمية العابرة للحدود لتألق المتاجر والبراندات"}
            </h2>
            <p className="mt-3 text-xs leading-7 text-champagne/85 sm:text-sm">
              {locale === "fr"
                ? "Hadjer Global Mall réunit des pavillons d'exception (Algérie, France, Turquie, Chine, Tunisie) au sein d'un écosystème e-commerce moderne, sécurisé et multilingue."
                : locale === "en"
                  ? "Hadjer Global Mall unites exceptional pavilions (Algeria, France, Turkey, China, Tunisia) within a modern, secure, and multilingual e-commerce ecosystem."
                  : locale === "tr"
                    ? "Hadjer Global Mall; Cezayir, Fransa, Türkiye, Çin ve Tunus'tan seçkin pavilyonları modern, güvenli ve çok dilli bir ekosistemde buluşturur."
                    : locale === "zh"
                      ? "哈杰尔全球商城汇聚阿尔及利亚、法国、土耳其、中国、突尼斯等地的卓越展馆，打造安全、现代的多语言跨境电商生态。"
                      : "يجمع هاجر مول العالمي نخبة المتاجر والبراندات ضمن أجنحة دولية متكاملة (الجزائر، فرنسا، تركيا، الصين، تونس)، مقدماً تجربة تسوق رقمية راقية، سريعة، وآمنة بمعايير عالمية."}
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-gold/30 bg-card p-6 shadow-sm transition-all hover:border-gold/60">
            <span className="grid size-12 place-items-center rounded-2xl border border-gold/40 bg-champagne/20 text-gold">
              <Compass className="size-6" />
            </span>
            <h3 className="mt-4 text-base font-extrabold text-ink">
              {locale === "fr"
                ? "Vision Internationale"
                : locale === "en"
                  ? "Global Vision"
                  : locale === "tr"
                    ? "Küresel Vizyon"
                    : locale === "zh"
                      ? "全球视野"
                      : "رؤية دولية طموحة"}
            </h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              {locale === "fr"
                ? "Faciliter l'expansion numérique des marchands et offrir aux clients un accès direct à des produits authentiques de qualité supérieure."
                : locale === "en"
                  ? "Empowering merchant digital growth while providing shoppers direct access to premium authentic goods across borders."
                  : locale === "tr"
                    ? "Satıcıların dijital büyümesini desteklerken, müşterilere sınırsız ve güvenilir alışveriş deneyimi sunmak."
                    : locale === "zh"
                      ? "赋能商户数字化增长，为全球消费者提供跨越国界的优质正品直达体验。"
                      : "تمكين المتاجر من توسيع نطاق وصولها الرقمي، ومنح المتسوقين تجربة وصول مباشر لبضائع أصلية ومميزة بكل سهولة."}
            </p>
          </div>

          <div className="rounded-3xl border border-gold/30 bg-card p-6 shadow-sm transition-all hover:border-gold/60">
            <span className="grid size-12 place-items-center rounded-2xl border border-gold/40 bg-champagne/20 text-gold">
              <ShieldCheck className="size-6" />
            </span>
            <h3 className="mt-4 text-base font-extrabold text-ink">
              {locale === "fr"
                ? "Sécurité et Confiance"
                : locale === "en"
                  ? "Security & Trust"
                  : locale === "tr"
                    ? "Güvenilirlik"
                    : locale === "zh"
                      ? "安全与信赖"
                      : "ثقة وموثوقية عالية"}
            </h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              {locale === "fr"
                ? "Des boutiques vérifiées, des transactions protégées et un suivi rigoureux des commandes et des livraisons."
                : locale === "en"
                  ? "Verified storefronts, protected transactions, and rigorous end-to-end delivery tracking."
                  : locale === "tr"
                    ? "Doğrulanmış mağazalar, güvenli işlemler ve titiz sipariş takibi."
                    : locale === "zh"
                      ? "严选认证店铺、交易全程保障、订单与物流实时追踪。"
                      : "متاجر موثقة ومعتمدة، معاملات محمية بالكامل، ومتابعة دقيقة لمسار الطلبات والطرود حتى الاستلام."}
            </p>
          </div>

          <div className="rounded-3xl border border-gold/30 bg-card p-6 shadow-sm transition-all hover:border-gold/60">
            <span className="grid size-12 place-items-center rounded-2xl border border-gold/40 bg-champagne/20 text-gold">
              <Sparkles className="size-6" />
            </span>
            <h3 className="mt-4 text-base font-extrabold text-ink">
              {locale === "fr"
                ? "Innovation Continue"
                : locale === "en"
                  ? "Continuous Innovation"
                  : locale === "tr"
                    ? "Sürekli İnovasyon"
                    : locale === "zh"
                      ? "持续创新"
                      : "ابتكار تقني مستمر"}
            </h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              {locale === "fr"
                ? "Intégration d'outils intelligents (IA, POS rapide, multi-devises) pour simplifier la gestion quotidienne des commerçants."
                : locale === "en"
                  ? "Integrating smart tools (AI listings, fast POS, multi-currency) to streamline merchant operations."
                  : locale === "tr"
                    ? "Satıcı operasyonlarını kolaylaştırmak için akıllı araçlar (Yapay zeka, hızlı POS, çoklu para birimi)."
                    : locale === "zh"
                      ? "集成智能工具（AI上架、快速POS、多币种结算），全面简化商户日常运营。"
                      : "دمج أحدث الأدوات الذكية (مساعد الذكاء الاصطناعي، الكاسة السريعة POS، العملات المتعددة) لخدمة التجار والعملاء."}
            </p>
          </div>
        </div>

        {/* Global Stats / Highlights */}
        <div className="rounded-3xl border border-gold/35 bg-champagne/20 p-6 text-center sm:p-8">
          <h3 className="text-sm font-extrabold tracking-wide text-gold">
            {locale === "fr"
              ? "HADJER GLOBAL MALL EN CHIFFRES"
              : locale === "en"
                ? "HADJER GLOBAL MALL AT A GLANCE"
                : locale === "tr"
                  ? "RAKAMLARLA HADJER GLOBAL MALL"
                  : locale === "zh"
                    ? "商城概览与规模"
                    : "هاجر مول العالمي في أرقام"}
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-gold/25 bg-background p-4 shadow-2xs">
              <p className="text-2xl font-black text-ink">5</p>
              <p className="mt-1 text-[11px] font-bold text-muted-foreground">
                {locale === "fr"
                  ? "Pavillons internationaux"
                  : locale === "en"
                    ? "International Pavilions"
                    : locale === "tr"
                      ? "Uluslararası Pavilyon"
                      : locale === "zh"
                        ? "国际展馆"
                        : "أجنحة دولية"}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/25 bg-background p-4 shadow-2xs">
              <p className="text-2xl font-black text-ink">69+</p>
              <p className="mt-1 text-[11px] font-bold text-muted-foreground">
                {locale === "fr"
                  ? "Wilayas desservies (DZ)"
                  : locale === "en"
                    ? "Wilayas Covered (DZ)"
                    : locale === "tr"
                      ? "Kapsanan Bölgeler"
                      : locale === "zh"
                        ? "服务覆盖区域"
                        : "ولاية جزائرية"}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/25 bg-background p-4 shadow-2xs">
              <p className="text-2xl font-black text-ink">100%</p>
              <p className="mt-1 text-[11px] font-bold text-muted-foreground">
                {locale === "fr"
                  ? "Sécurisé et Protégé"
                  : locale === "en"
                    ? "Secure & Protected"
                    : locale === "tr"
                      ? "Güvenli ve Korumalı"
                      : locale === "zh"
                        ? "安全防护"
                        : "متاجر موثقة"}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/25 bg-background p-4 shadow-2xs">
              <p className="text-2xl font-black text-ink">24/7</p>
              <p className="mt-1 text-[11px] font-bold text-muted-foreground">
                {locale === "fr"
                  ? "Support et Commandes"
                  : locale === "en"
                    ? "Support & Ordering"
                    : locale === "tr"
                      ? "Destek ve Sipariş"
                      : locale === "zh"
                        ? "全天候支持"
                        : "دعم متواصل"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </PublicInfoLayout>
  );
}
