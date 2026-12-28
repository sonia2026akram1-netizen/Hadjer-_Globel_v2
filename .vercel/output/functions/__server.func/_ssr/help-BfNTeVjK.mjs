import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn } from "./button-DjIwipUS.mjs";
import { s as CircleQuestionMark } from "../_libs/lucide-react7.mjs";
import { t as ChevronDown } from "../_libs/lucide-react12.mjs";
import { t as PublicInfoLayout } from "./public-info-layout-B39D8n9C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/help-BfNTeVjK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HelpPage() {
	const { t } = useLanguage();
	const [openKey, setOpenKey] = (0, import_react.useState)("q1");
	const groups = [
		{
			title: t("helpCatBuying"),
			items: [
				{
					key: "q1",
					q: t("helpQ1"),
					a: t("helpA1")
				},
				{
					key: "q2",
					q: t("helpQ2"),
					a: t("helpA2")
				},
				{
					key: "q3",
					q: t("helpQ3"),
					a: t("helpA3")
				}
			]
		},
		{
			title: t("helpCatDelivery"),
			items: [{
				key: "q4",
				q: t("helpQ4"),
				a: t("helpA4")
			}, {
				key: "q5",
				q: t("helpQ5"),
				a: t("helpA5")
			}]
		},
		{
			title: t("helpCatAccount"),
			items: [{
				key: "q6",
				q: t("helpQ6"),
				a: t("helpA6")
			}, {
				key: "q7",
				q: t("helpQ7"),
				a: t("helpA7")
			}]
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PublicInfoLayout, {
		eyebrow: t("helpEyebrow"),
		title: t("helpTitle"),
		intro: t("helpIntro"),
		children: [groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "overflow-hidden rounded-3xl border border-gold/30 bg-card shadow-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-b border-gold/25 bg-champagne/20 px-5 py-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
					className: "size-4 text-gold",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-extrabold text-ink",
					children: group.title
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: group.items.map((item) => {
					const isOpen = openKey === item.key;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": isOpen,
						onClick: () => setOpenKey(isOpen ? null : item.key),
						className: "flex w-full items-center justify-between gap-3 px-5 py-4 text-start text-sm font-bold text-ink transition-colors hover:bg-muted/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
							className: cn("size-4 shrink-0 text-gold transition-transform duration-200", isOpen && "rotate-180"),
							"aria-hidden": "true"
						})]
					}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-5 pb-4 text-xs leading-7 text-muted-foreground",
						children: item.a
					})] }, item.key);
				})
			})]
		}, group.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex justify-center pt-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/support",
				className: "inline-flex h-11 items-center rounded-full border border-gold bg-ink px-6 text-xs font-bold text-champagne transition hover:bg-ink/90",
				children: t("helpMoreSupportBtn")
			})
		})]
	});
}
//#endregion
export { HelpPage as component };
