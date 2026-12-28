import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as useLanguage } from "./button-DjIwipUS.mjs";
import { n as Compass, r as Building2, t as ScrollText } from "../_libs/lucide-react8.mjs";
import { t as MapPin } from "../_libs/lucide-react33.mjs";
import { t as PublicInfoLayout } from "./public-info-layout-B39D8n9C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-v6RFpqyA.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	const { t } = useLanguage();
	const sections = [
		{
			icon: Building2,
			label: t("aboutStoryLabel")
		},
		{
			icon: Compass,
			label: t("aboutVisionLabel")
		},
		{
			icon: MapPin,
			label: t("aboutLocationLabel")
		},
		{
			icon: ScrollText,
			label: t("aboutFoundedLabel")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PublicInfoLayout, {
		eyebrow: t("aboutEyebrow"),
		title: t("aboutTitle"),
		intro: t("aboutIntro"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: sections.map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-gold/30 bg-card p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 shrink-0 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-5",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold text-ink",
						children: label
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 min-h-[72px] rounded-2xl border border-dashed border-gold/50 bg-muted/35 p-4 text-xs leading-6 text-muted-foreground",
					children: t("infoToBeFilled")
				})]
			}, label))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center text-xs text-muted-foreground",
			children: t("aboutPlaceholderHint")
		})]
	});
}
//#endregion
export { AboutPage as component };
