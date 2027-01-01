import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { CommercePanels } from "@/components/commerce-panels";
import { useLanguage } from "@/components/language-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/store-sections";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  const { dir, locale, t } = useLanguage();
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div dir={dir} className="storefront flex min-h-screen flex-col overflow-x-clip bg-[#FAF8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-12 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <div className="space-y-8">
          {/* Quiet back link + Editorial Header */}
          <div className="space-y-4">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B]/70 transition-colors hover:text-[#0B132B]"
            >
              <BackIcon className="size-3.5 text-[#C8A24A]" aria-hidden="true" />
              <span>{t("infoBackToMall")}</span>
            </a>

            <header className="border-b border-[#C8A24A]/20 pb-5">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#0B132B] sm:text-3xl">
                {t("aboutTitle")}
              </h1>
              <div className="mt-2.5 h-[2px] w-14 rounded-full bg-[#C8A24A]" aria-hidden="true" />
            </header>
          </div>

          {/* Editorial Narrative */}
          <article className="max-w-3xl space-y-8">
            <section className="space-y-2.5">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0B132B] sm:text-xl">
                {locale === "fr"
                  ? "Notre mission"
                  : locale === "en"
                    ? "Our Mission"
                    : locale === "tr"
                      ? "Misyonumuz"
                      : locale === "zh"
                        ? "我们的使命"
                        : "رسالتنا"}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#0B132B]/80 sm:text-base">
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
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0B132B] sm:text-xl">
                {locale === "fr"
                  ? "L'expérience client et les 5 pavillons"
                  : locale === "en"
                    ? "Shopper Experience & Five Pavilions"
                    : locale === "tr"
                      ? "Müşteri Deneyimi ve 5 Pavilyon"
                      : locale === "zh"
                        ? "购物体验与五大展馆"
                        : "تجربة الزبون والأجنحة الخمسة"}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#0B132B]/80 sm:text-base">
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
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0B132B] sm:text-xl">
                {locale === "fr"
                  ? "L'opportunité pour les commerçants"
                  : locale === "en"
                    ? "Merchant Opportunity"
                    : locale === "tr"
                      ? "Satıcılar İçin Fırsat"
                      : locale === "zh"
                        ? "商户机遇"
                        : "فرصة التاجر والمستورد"}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#0B132B]/80 sm:text-base">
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
            </section>

            <div className="pt-1">
              <a
                href="/#mall-shops"
                className="inline-flex items-center justify-center rounded-full bg-[#0B132B] px-7 py-3 text-sm font-bold text-[#F5D77F] shadow-xs transition-colors hover:bg-[#162447]"
              >
                {locale === "fr"
                  ? "Parcourir les boutiques"
                  : locale === "en"
                    ? "Browse shops"
                    : locale === "tr"
                      ? "Mağazaları keşfet"
                      : locale === "zh"
                        ? "浏览店铺"
                        : "تصفّح المحلات"}
              </a>
            </div>
          </article>

          {/* Lightweight Feature Cards */}
          <section className="space-y-4 border-t border-[#C8A24A]/20 pt-8">
            <h2 className="text-lg font-extrabold tracking-tight text-[#0B132B]">
              {locale === "fr"
                ? "Les piliers de la plateforme"
                : locale === "en"
                  ? "Platform Pillars"
                  : locale === "tr"
                    ? "Platformun Temelleri"
                    : locale === "zh"
                      ? "平台核心优势"
                      : "ركائز ومميزات المنصة"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white p-5 shadow-[0_1px_4px_rgba(11,19,43,0.04)]">
                <Compass className="size-5 text-[#C8A24A]" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-extrabold text-[#0B132B]">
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
                <p className="mt-1.5 text-xs leading-relaxed text-[#0B132B]/70">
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

              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white p-5 shadow-[0_1px_4px_rgba(11,19,43,0.04)]">
                <ShieldCheck className="size-5 text-[#C8A24A]" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-extrabold text-[#0B132B]">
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
                <p className="mt-1.5 text-xs leading-relaxed text-[#0B132B]/70">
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

              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white p-5 shadow-[0_1px_4px_rgba(11,19,43,0.04)]">
                <Sparkles className="size-5 text-[#C8A24A]" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-extrabold text-[#0B132B]">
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
                <p className="mt-1.5 text-xs leading-relaxed text-[#0B132B]/70">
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
          </section>

          {/* Minimal Stats Row */}
          <section className="space-y-4">
            <h2 className="text-xs font-extrabold tracking-wide text-[#C8A24A]">
              {locale === "fr"
                ? "HADJER GLOBAL MALL EN CHIFFRES"
                : locale === "en"
                  ? "HADJER GLOBAL MALL AT A GLANCE"
                  : locale === "tr"
                    ? "RAKAMLARLA HADJER GLOBAL MALL"
                    : locale === "zh"
                      ? "商城概览与规模"
                      : "هاجر مول العالمي في أرقام"}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white px-4 py-4 text-center shadow-[0_1px_4px_rgba(11,19,43,0.03)]">
                <p className="text-2xl font-black text-[#0B132B] tabular-nums">5</p>
                <p className="mt-1 text-[11px] font-semibold text-[#0B132B]/65">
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
              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white px-4 py-4 text-center shadow-[0_1px_4px_rgba(11,19,43,0.03)]">
                <p className="text-2xl font-black text-[#0B132B] tabular-nums">69+</p>
                <p className="mt-1 text-[11px] font-semibold text-[#0B132B]/65">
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
              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white px-4 py-4 text-center shadow-[0_1px_4px_rgba(11,19,43,0.03)]">
                <p className="text-2xl font-black text-[#0B132B] tabular-nums">100%</p>
                <p className="mt-1 text-[11px] font-semibold text-[#0B132B]/65">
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
              <div className="rounded-2xl border border-[#C8A24A]/20 bg-white px-4 py-4 text-center shadow-[0_1px_4px_rgba(11,19,43,0.03)]">
                <p className="text-2xl font-black text-[#0B132B] tabular-nums">24/7</p>
                <p className="mt-1 text-[11px] font-semibold text-[#0B132B]/65">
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
          </section>
        </div>
      </main>
      <SiteFooter />
      <CommercePanels />
    </div>
  );
}
