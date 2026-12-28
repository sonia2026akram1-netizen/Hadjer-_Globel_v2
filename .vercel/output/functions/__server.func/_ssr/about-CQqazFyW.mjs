import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage } from "./button-CI5K_LGF.mjs";
import { n as Compass, r as Building2, t as ScrollText } from "../_libs/lucide-react8.mjs";
import { t as MapPin } from "../_libs/lucide-react33.mjs";
import { t as PublicInfoLayout } from "./public-info-layout-D6UrKDMY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-CQqazFyW.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/about.tsx?tsr-split=component";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PublicInfoLayout, {
		eyebrow: t("aboutEyebrow"),
		title: t("aboutTitle"),
		intro: t("aboutIntro"),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: sections.map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "rounded-3xl border border-gold/30 bg-card p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "grid size-10 shrink-0 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
							className: "size-5",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "text-sm font-extrabold text-ink",
						children: label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-4 min-h-[72px] rounded-2xl border border-dashed border-gold/50 bg-muted/35 p-4 text-xs leading-6 text-muted-foreground",
					children: t("infoToBeFilled")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 13
				}, this)]
			}, label, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "text-center text-xs text-muted-foreground",
			children: t("aboutPlaceholderHint")
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 10
	}, this);
}
//#endregion
export { AboutPage as component };
