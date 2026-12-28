import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn } from "./button-CI5K_LGF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-gallery-CPIAlXQd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/product-gallery.tsx";
var GALLERY_COPY = {
	ar: {
		viewDetails: "عرض تفاصيل",
		photo: "صورة",
		fabricDetails: "تفاصيل القماش"
	},
	fr: {
		viewDetails: "Voir les détails",
		photo: "Photo",
		fabricDetails: "Détails du tissu"
	},
	en: {
		viewDetails: "View details",
		photo: "Photo",
		fabricDetails: "Fabric details"
	},
	tr: {
		viewDetails: "Detayları gör",
		photo: "Fotoğraf",
		fabricDetails: "Kumaş detayları"
	},
	zh: {
		viewDetails: "查看详情",
		photo: "图片",
		fabricDetails: "面料细节"
	}
};
function ProductGallery({ images, name, detailed = false, onImageClick }) {
	const { locale } = useLanguage();
	const copy = GALLERY_COPY[locale];
	const scrollRef = (0, import_react.useRef)(null);
	const [active, setActive] = (0, import_react.useState)(0);
	const [failed, setFailed] = (0, import_react.useState)({});
	const safeImages = images.length > 0 ? images : [""];
	const slides = safeImages.length > 1 ? safeImages.map((src) => ({
		src,
		zoom: false
	})) : [{
		src: safeImages[0],
		zoom: false
	}, {
		src: safeImages[0],
		zoom: true
	}];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "group/gallery relative overflow-hidden bg-muted",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: scrollRef,
			className: "scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain",
			onScroll: (event) => {
				const element = event.currentTarget;
				if (!element.clientWidth) return;
				const index = Math.min(slides.length - 1, Math.round(Math.abs(element.scrollLeft) / element.clientWidth));
				setActive(index);
			},
			children: slides.map((slide, index) => {
				const showFallback = !slide.src || failed[slide.src];
				return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					"aria-label": onImageClick ? `${copy.viewDetails} ${name}` : `${name} — ${copy.photo} ${index + 1}`,
					onClick: onImageClick,
					tabIndex: onImageClick ? 0 : -1,
					className: "relative block w-full shrink-0 snap-center overflow-hidden text-start",
					children: [!showFallback ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: slide.src,
						alt: `${name}${slide.zoom ? ` — ${copy.fabricDetails}` : ""}`,
						width: 576,
						height: 720,
						loading: "lazy",
						referrerPolicy: "no-referrer",
						onError: () => setFailed((current) => ({
							...current,
							[slide.src]: true
						})),
						className: cn("aspect-[4/5] w-full object-cover transition-transform duration-500", slide.zoom ? "scale-[1.7] object-[50%_35%]" : detailed ? "hover:scale-[1.025]" : "group-hover:scale-[1.025]")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 73,
						columnNumber: 17
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "grid aspect-[4/5] w-full place-items-center bg-gradient-to-br from-champagne/40 to-muted px-4 text-center text-xs font-medium text-muted-foreground",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 91,
						columnNumber: 17
					}, this), slide.zoom && !showFallback && /* @__PURE__ */ (void 0)("span", {
						className: "absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-[9px] text-white backdrop-blur-sm",
						children: copy.fabricDetails
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 96,
						columnNumber: 17
					}, this)]
				}, `${slide.src}-${index}`, true, {
					fileName: _jsxFileName,
					lineNumber: 60,
					columnNumber: 13
				}, this);
			})
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 44,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/15 px-2 py-1.5 backdrop-blur-sm",
			children: slides.map((_, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: cn("h-1 rounded-full transition-all", active === index ? "w-4 bg-white" : "w-1 bg-white/60") }, index, false, {
				fileName: _jsxFileName,
				lineNumber: 106,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 104,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 43,
		columnNumber: 5
	}, this);
}
//#endregion
export { ProductGallery as t };
