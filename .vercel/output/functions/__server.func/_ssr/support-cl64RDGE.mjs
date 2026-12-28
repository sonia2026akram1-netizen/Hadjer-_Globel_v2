import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage } from "./button-CI5K_LGF.mjs";
import { s as CircleQuestionMark } from "../_libs/lucide-react7.mjs";
import { n as Clock, t as Phone } from "../_libs/lucide-react17.mjs";
import { t as Mail } from "../_libs/lucide-react32.mjs";
import { t as MapPin } from "../_libs/lucide-react33.mjs";
import { t as MessageCircle } from "../_libs/lucide-react34.mjs";
import { t as PublicInfoLayout } from "./public-info-layout-D6UrKDMY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/support-cl64RDGE.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/support.tsx?tsr-split=component";
function SupportPage() {
	const { t } = useLanguage();
	const channels = [
		{
			icon: Phone,
			label: t("supportPhoneLabel")
		},
		{
			icon: MessageCircle,
			label: t("supportWhatsappLabel")
		},
		{
			icon: Mail,
			label: t("supportEmailLabel")
		},
		{
			icon: Clock,
			label: t("supportHoursLabel")
		},
		{
			icon: MapPin,
			label: t("supportAddressLabel")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PublicInfoLayout, {
		eyebrow: t("supportEyebrow"),
		title: t("supportTitle"),
		intro: t("supportIntro"),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "rounded-3xl border border-gold/30 bg-card p-6 shadow-xs",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "divide-y divide-border",
				children: channels.map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex items-center gap-3 text-sm font-bold text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "grid size-9 shrink-0 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
								className: "size-4",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 33,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 32,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: label }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 35,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "inline-flex rounded-lg border border-dashed border-gold/50 bg-muted/40 px-4 py-2 text-xs text-muted-foreground",
						children: t("infoToBeFilled")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 15
					}, this)]
				}, label, true, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "flex flex-col items-start justify-between gap-4 rounded-3xl border border-gold/35 bg-champagne/20 p-6 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleQuestionMark, {
					className: "mt-0.5 size-5 shrink-0 text-gold",
					"aria-hidden": "true"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "text-sm font-extrabold text-ink",
					children: t("supportHelpShortcutTitle")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 text-xs leading-6 text-muted-foreground",
					children: t("supportHelpShortcutDesc")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 47,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: "/help",
				className: "inline-flex h-10 shrink-0 items-center rounded-full border border-gold bg-ink px-5 text-xs font-bold text-champagne transition hover:bg-ink/90",
				children: t("supportGoHelpBtn")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 54,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 44,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 10
	}, this);
}
//#endregion
export { SupportPage as component };
