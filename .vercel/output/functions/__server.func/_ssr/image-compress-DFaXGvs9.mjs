import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { f as TRANSLATIONS } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, i as languageOptions, r as cn, t as Button } from "./button-DjIwipUS.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { a as Circle, i as Globe, o as ChevronRight } from "../_libs/lucide-react13.mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu~about-v6RFpqyA~admin-Cm7geiys~help-BfNTeVjK~merchant-fQ~gfml60he+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/image-compress-DFaXGvs9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm focus:outline-hidden focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-[110] min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-[110] max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm focus:outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm focus:outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm focus:outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
function LanguageMenuButton({ className }) {
	const { locale, dir, setLocale, t } = useLanguage();
	const [open, setOpen] = (0, import_react.useState)(false);
	const currentLanguage = languageOptions.find((opt) => opt.value === locale) ?? languageOptions[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, {
		open,
		onOpenChange: setOpen,
		dir,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "ghost",
				size: "icon",
				"aria-label": `${t("language")}: ${currentLanguage.label} (${currentLanguage.short})`,
				title: t("chooseLanguage"),
				"data-testid": "language-menu-trigger",
				className: cn("flex size-9 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full border border-gold/55 bg-background text-foreground shadow-xs transition-colors hover:border-gold hover:bg-ink hover:text-champagne focus-visible:ring-gold", className),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
					className: "size-3.5 text-gold",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					dir: "ltr",
					className: "text-[9px] font-extrabold leading-none tracking-tight",
					children: currentLanguage.short
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, {
			align: "end",
			sideOffset: 8,
			className: "min-w-[180px] rounded-2xl border border-gold/60 bg-ink p-1.5 text-champagne shadow-2xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-1",
				children: languageOptions.map((option) => {
					const active = option.value === locale;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
						onSelect: () => {
							setLocale(option.value);
							setOpen(false);
						},
						className: cn("flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition-colors", active ? "bg-gold font-extrabold text-ink focus:bg-gold focus:text-ink" : "text-champagne/95 hover:bg-white/10 hover:text-gold focus:bg-white/10 focus:text-gold"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-base leading-none",
								children: option.flag
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								option.label,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									dir: "ltr",
									className: "text-xs opacity-85",
									children: [
										"(",
										option.short,
										")"
									]
								})
							] })]
						}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "size-4 shrink-0",
							"aria-hidden": "true"
						})]
					}, option.value);
				})
			})
		})]
	});
}
var PREFERRED_MIME_TYPES = [
	"audio/webm;codecs=opus",
	"audio/webm",
	"audio/mp4",
	"audio/ogg;codecs=opus",
	"audio/ogg"
];
function pickSupportedMimeType() {
	if (typeof window === "undefined" || typeof MediaRecorder === "undefined") return "";
	for (const candidate of PREFERRED_MIME_TYPES) if (typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported(candidate)) return candidate;
	return "";
}
function blobToDataUrl(blob, readErrorMessage) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") resolve(reader.result);
			else reject(new Error(readErrorMessage));
		};
		reader.onerror = () => reject(new Error(readErrorMessage));
		reader.readAsDataURL(blob);
	});
}
function useVoiceRecorder({ maxDurationMs = 2e4, locale = "ar", onRecorded, onError }) {
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const chunksRef = (0, import_react.useRef)([]);
	const timerRef = (0, import_react.useRef)(null);
	const stopTimeoutRef = (0, import_react.useRef)(null);
	const cancelledRef = (0, import_react.useRef)(false);
	const cleanup = (0, import_react.useCallback)(() => {
		if (timerRef.current !== null) {
			window.clearInterval(timerRef.current);
			timerRef.current = null;
		}
		if (stopTimeoutRef.current !== null) {
			window.clearTimeout(stopTimeoutRef.current);
			stopTimeoutRef.current = null;
		}
		if (streamRef.current) {
			for (const track of streamRef.current.getTracks()) track.stop();
			streamRef.current = null;
		}
		mediaRecorderRef.current = null;
		setRecording(false);
		setSeconds(0);
	}, []);
	(0, import_react.useEffect)(() => cleanup, [cleanup]);
	const stop = (0, import_react.useCallback)(() => {
		cancelledRef.current = false;
		const recorder = mediaRecorderRef.current;
		if (recorder && recorder.state !== "inactive") recorder.stop();
		else cleanup();
	}, [cleanup]);
	const cancel = (0, import_react.useCallback)(() => {
		cancelledRef.current = true;
		const recorder = mediaRecorderRef.current;
		if (recorder && recorder.state !== "inactive") recorder.stop();
		else cleanup();
	}, [cleanup]);
	const start = (0, import_react.useCallback)(async () => {
		const copy = TRANSLATIONS[locale];
		if (recording) {
			stop();
			return;
		}
		if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
			onError?.(copy.micUnsupported);
			return;
		}
		try {
			cancelledRef.current = false;
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			streamRef.current = stream;
			const mimeType = pickSupportedMimeType();
			const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
			mediaRecorderRef.current = recorder;
			chunksRef.current = [];
			recorder.ondataavailable = (event) => {
				if (event.data && event.data.size > 0) chunksRef.current.push(event.data);
			};
			recorder.onstop = () => {
				const wasCancelled = cancelledRef.current;
				const resolvedMime = (recorder.mimeType || mimeType || "audio/webm").split(";")[0];
				const blob = new Blob(chunksRef.current, { type: resolvedMime });
				cleanup();
				if (wasCancelled || blob.size < 256) return;
				blobToDataUrl(blob, copy.micCaptureFailed).then((dataUrl) => onRecorded(dataUrl)).catch((err) => {
					onError?.(err instanceof Error ? err.message : copy.micCaptureFailed);
				});
			};
			recorder.start();
			setRecording(true);
			setSeconds(0);
			timerRef.current = window.setInterval(() => {
				setSeconds((s) => s + 1);
			}, 1e3);
			stopTimeoutRef.current = window.setTimeout(() => {
				stop();
			}, maxDurationMs);
		} catch {
			cleanup();
			onError?.(copy.micDenied);
		}
	}, [
		recording,
		stop,
		cleanup,
		maxDurationMs,
		onRecorded,
		onError,
		locale
	]);
	return {
		recording,
		seconds,
		supported: typeof window !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== "undefined",
		start,
		stop,
		cancel
	};
}
function formatBytesCompact(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	const kb = bytes / 1024;
	if (kb < 1024) return `${Math.round(kb)} KB`;
	return `${(kb / 1024).toFixed(1)} MB`;
}
async function compressImageFile(file, options) {
	const originalBytes = file.size;
	if (typeof window === "undefined" || typeof document === "undefined") return {
		file,
		originalBytes,
		compressedBytes: originalBytes,
		wasCompressed: false
	};
	const maxDimension = options?.maxDimension ?? 1280;
	const quality = options?.quality ?? .82;
	try {
		const objectUrl = URL.createObjectURL(file);
		let img;
		try {
			img = await new Promise((resolve, reject) => {
				const el = new Image();
				el.onload = () => resolve(el);
				el.onerror = () => reject(/* @__PURE__ */ new Error("تعذر قراءة الصورة"));
				el.src = objectUrl;
			});
		} finally {
			URL.revokeObjectURL(objectUrl);
		}
		const largest = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
		const scale = largest > maxDimension ? maxDimension / largest : 1;
		const targetWidth = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
		const targetHeight = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
		const canvas = document.createElement("canvas");
		canvas.width = targetWidth;
		canvas.height = targetHeight;
		const ctx = canvas.getContext("2d");
		if (!ctx) return {
			file,
			originalBytes,
			compressedBytes: originalBytes,
			wasCompressed: false
		};
		ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
		const exportBlob = (mimeType) => new Promise((resolve) => canvas.toBlob(resolve, mimeType, quality));
		let blob = await exportBlob("image/webp");
		let extension = "webp";
		let outputType = "image/webp";
		if (!blob || blob.type !== "image/webp") {
			blob = await exportBlob("image/jpeg");
			extension = "jpg";
			outputType = "image/jpeg";
		}
		if (!blob || blob.size >= originalBytes && scale === 1) return {
			file,
			originalBytes,
			compressedBytes: originalBytes,
			wasCompressed: false
		};
		const safeBaseName = file.name.replace(/\.[^.]+$/, "") || "product-photo";
		const compressedFile = new File([blob], `${safeBaseName}.${extension}`, {
			type: outputType,
			lastModified: Date.now()
		});
		return {
			file: compressedFile,
			originalBytes,
			compressedBytes: compressedFile.size,
			wasCompressed: true
		};
	} catch {
		return {
			file,
			originalBytes,
			compressedBytes: originalBytes,
			wasCompressed: false
		};
	}
}
async function canvasToCompressedFile(canvas, baseName = "camera-product", quality = .82) {
	const exportBlob = (mimeType) => new Promise((resolve) => canvas.toBlob(resolve, mimeType, quality));
	let blob = await exportBlob("image/webp");
	let extension = "webp";
	let outputType = "image/webp";
	if (!blob || blob.type !== "image/webp") {
		blob = await exportBlob("image/jpeg");
		extension = "jpg";
		outputType = "image/jpeg";
	}
	if (!blob) throw new Error("تعذر حفظ الصورة الملتقطة");
	return new File([blob], `${baseName}-${Date.now()}.${extension}`, {
		type: outputType,
		lastModified: Date.now()
	});
}
//#endregion
export { useVoiceRecorder as a, formatBytesCompact as i, canvasToCompressedFile as n, compressImageFile as r, LanguageMenuButton as t };
