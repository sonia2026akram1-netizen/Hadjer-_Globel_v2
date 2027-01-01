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
          <div className="relative z-10 max-w-3xl">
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
            <div className="mt-3 space-y-3 text-xs leading-7 text-champagne/85 sm:text-sm">
              <p>
                {locale === "fr"
                  ? "Hajer-Mall est le premier complexe commercial numérique qui réunit les commerçants et les clients algériens en Algérie et à l'étranger sous un même toit, pour offrir à tous une expérience d'achat internationale à l'âme algérienne."
                  : locale === "en"
                    ? "Hajer-Mall is the first digital shopping mall uniting Algerian merchants and shoppers at home and abroad under one roof, delivering a global shopping experience with an Algerian spirit."
                    : locale === "tr"
                      ? "Hajer-Mall, Cezayir içindeki ve yurt dışındaki Cezayirli satıcıları ve müşterileri tek çatı altında buluşturan ilk dijital ticaret merkezidir; herkese Cezayir ruhuyla küresel bir alışveriş deneyimi sunar."
                      : locale === "zh"
                        ? "Hajer-Mall 是首个将海内外阿尔及利亚商户与消费者汇聚于同一屋檐下的数字商城，为所有人带来蕴含阿尔及利亚精神的全球购物体验。"
                        : "هاجر مول العالمي (Hajer-Mall) هو أول صرح تجاري رقمي يجمع التجار والزبائن الجزائريين في الداخل والخارج تحت سقف واحد، ليمنح الجميع تجربة تسوق عالمية بروح جزائرية."}
              </p>
              <p>
                {locale === "fr"
                  ? "À travers 5 pavillons internationaux (Algérie, France, Tunisie, Turquie, Chine), nous relions le client algérien où qu'il réside aux marchés mondiaux : la diaspora peut acquérir des produits authentiques du pays ou acheter auprès des commerçants de la communauté locale, tandis que les clients en Algérie commandent depuis les pavillons internationaux en dinar algérien."
                  : locale === "en"
                    ? "Through 5 international pavilions (Algeria, France, Tunisia, Turkey, China), we connect Algerian shoppers wherever they live to global markets: diaspora customers can buy authentic home products or shop from community merchants abroad, while customers in Algeria shop international pavilions and pay in Algerian dinars."
                    : locale === "tr"
                      ? "5 uluslararası pavilyon (Cezayir, Fransa, Tunus, Türkiye, Çin) aracılığıyla Cezayirli müşterileri nerede yaşarlarsa yaşasınlar dünya pazarlarına bağlıyoruz: yurt dışındaki müşteriler özgün ülke ürünlerine veya yerel topluluk satıcılarına ulaşırken, Cezayir'deki müşteriler uluslararası pavilyonlardan Cezayir dinarı ile alışveriş yapar."
                      : locale === "zh"
                        ? "通过 5 大国际展馆（阿尔及利亚、法国、突尼斯、土耳其、中国），我们将身处世界各地的阿尔及利亚消费者与全球市场紧密相连：海外侨胞既可购买地道家乡商品，也可向当地社区商户选购；阿尔及利亚境内消费者则可从国际展馆购物并以阿尔及利亚第纳尔结算。"
                        : "من خلال 5 أجنحة دولية (الجزائر، فرنسا، تونس، تركيا، الصين)، نربط الزبون الجزائري أينما أقام بأسواق العالم؛ حيث يمكن للزبون في المهجر اقتناء منتجات الوطن الأصيلة أو التسوق من تجار الجالية في بلد إقامته، بينما يتسوق الزبون داخل الجزائر من الأجنحة الدولية وتصله طلباته بالدينار الجزائري."}
              </p>
              <p>
                {locale === "fr"
                  ? "En parallèle, nous ouvrons aux commerçants et importateurs algériens les portes de la visibilité et de l'exportation grâce à un écosystème complet offrant des boutiques en ligne intelligentes et des outils marketing intégrés qui rendent leurs produits visibles en Algérie et dans le monde entier."
                  : locale === "en"
                    ? "At the same time, we open doors of reach and export for Algerian merchants and importers through an integrated ecosystem featuring smart online storefronts and built-in marketing tools that make their goods visible across Algeria and worldwide."
                    : locale === "tr"
                      ? "Aynı zamanda Cezayirli satıcılara ve ithalatçılara, ürünlerini Cezayir'de ve tüm dünyada görünür kılan akıllı çevrimiçi mağazalar ve entegre pazarlama araçları sunan bütüncül bir sistemle büyüme ve ihracat kapılarını açıyoruz."
                      : locale === "zh"
                        ? "与此同时，我们通过集智能网店与内置营销工具于一体的综合生态，为阿尔及利亚商户和进口商打开推广与出口之门，让他们的商品在阿尔及利亚乃至全球被看见。"
                        : "وفي الوقت ذاته، نفتح للتاجر الجزائري والمستورد أبواب الانتشار والتصدير عبر منظومة متكاملة توفر محلات إلكترونية ذكية وأدوات تسويق مدمجة تجعل بضاعته مرئية في الجزائر وكل العالم."}
              </p>
            </div>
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
