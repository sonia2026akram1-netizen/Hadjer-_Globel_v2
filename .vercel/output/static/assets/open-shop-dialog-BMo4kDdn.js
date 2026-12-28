import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { $ as concatAriaDescribedby, A as composeEventHandlers, D as useId, E as useControllableState, Et as require_jsx_runtime, F as getOwnerDocument, I as getOwnerWindow, J as cn, L as getRootActiveElement, O as useLayoutEffect2, Ot as require_react, V as isNode, Z as createSlottable, _ as useFocusScopeBranch, _t as localizeRentalPlan, d as Presence, et as useComposedRefs, f as Portal, k as createContextScope, pt as localizePavilion, q as Button, rt as useLanguage, w as Primitive, x as DismissableLayer } from "./dist-CVSYuQSx.js";
import { n as useServerFn } from "./createServerFn-qEt8mvKK.js";
import { a as formatPrice } from "./catalog-core-DGtxdEaG.js";
import { t as VerifiedMerchantBadge } from "./verified-merchant-badge-agplzTDF.js";
import { i as Check } from "./pricing-DzMaewXv.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CwpL_7Bc.js";
import { B as EyeOff, T as registerPendingShop, z as Eye } from "./commerce.functions-D_qFs4Oy.js";
import { t as Send } from "./send-DC6h8jEP.js";
import { C as RENTAL_PLANS, N as ADMIN_WHATSAPP_DISPLAY, S as MALL_PAVILIONS } from "./shipping-core-DmLNdsWW.js";
import { D as DialogDescription, E as DialogContent, G as LoaderCircle, I as Sparkles, O as DialogHeader, P as Store, Q as Crown, T as Dialog, U as MessageCircleMore, b as PopperContent, k as DialogTitle, q as Info, v as Popper, w as Input, x as createPopperScope, y as PopperAnchor } from "./index-BCCYsoId.js";
import { n as VisuallyHidden } from "./dist-BSXUxO2r.js";
import { t as Label } from "./label-DCLfa-O2.js";
import { t as getRentShopWhatsAppUrl } from "./whatsapp-76C9bpMz.js";
//#region node_modules/@radix-ui/react-tooltip/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var [createTooltipContext, createTooltipScope] = createContextScope("Tooltip", [createPopperScope]);
var usePopperScope = createPopperScope();
var PROVIDER_NAME = "TooltipProvider";
var DEFAULT_DELAY_DURATION = 700;
var TOOLTIP_OPEN = "tooltip.open";
var [TooltipProviderContextProvider, useTooltipProviderContext] = createTooltipContext(PROVIDER_NAME);
var interactionTrackers = /* @__PURE__ */ new WeakMap();
function trackInteractions(ownerDocument) {
	let tracker = interactionTrackers.get(ownerDocument);
	if (!tracker) {
		const newTracker = {
			isPointer: false,
			users: 0,
			handlePointerDown: /* @__PURE__ */ __name(() => newTracker.isPointer = true, "handlePointerDown"),
			handleKeyDown: /* @__PURE__ */ __name(() => newTracker.isPointer = false, "handleKeyDown")
		};
		ownerDocument.addEventListener("pointerdown", newTracker.handlePointerDown, true);
		ownerDocument.addEventListener("keydown", newTracker.handleKeyDown, true);
		interactionTrackers.set(ownerDocument, newTracker);
		tracker = newTracker;
	}
	const current = tracker;
	current.users++;
	return () => {
		current.users--;
		if (current.users > 0) return;
		ownerDocument.removeEventListener("pointerdown", current.handlePointerDown, true);
		ownerDocument.removeEventListener("keydown", current.handleKeyDown, true);
		interactionTrackers.delete(ownerDocument);
	};
}
__name(trackInteractions, "trackInteractions");
var isLastInteractionPointer = /* @__PURE__ */ __name((ownerDocument) => interactionTrackers.get(ownerDocument)?.isPointer ?? false, "isLastInteractionPointer");
var TooltipProvider$1 = /* @__PURE__ */ __name((props) => {
	const { __scopeTooltip, delayDuration = DEFAULT_DELAY_DURATION, skipDelayDuration = 300, disableHoverableContent = false, children } = props;
	const isOpenDelayedRef = import_react.useRef(true);
	const isPointerInTransitRef = import_react.useRef(false);
	const skipDelayTimerRef = import_react.useRef(0);
	import_react.useEffect(() => {
		return () => window.clearTimeout(skipDelayTimerRef.current);
	}, []);
	import_react.useEffect(() => trackInteractions(getOwnerDocument(null)), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProviderContextProvider, {
		scope: __scopeTooltip,
		isOpenDelayedRef,
		delayDuration,
		onOpen: import_react.useCallback(() => {
			if (skipDelayDuration <= 0) return;
			window.clearTimeout(skipDelayTimerRef.current);
			isOpenDelayedRef.current = false;
		}, [skipDelayDuration]),
		onClose: import_react.useCallback(() => {
			if (skipDelayDuration <= 0) return;
			window.clearTimeout(skipDelayTimerRef.current);
			skipDelayTimerRef.current = window.setTimeout(() => isOpenDelayedRef.current = true, skipDelayDuration);
		}, [skipDelayDuration]),
		isPointerInTransitRef,
		onPointerInTransitChange: import_react.useCallback((inTransit) => {
			isPointerInTransitRef.current = inTransit;
		}, []),
		disableHoverableContent,
		children
	});
}, "TooltipProvider");
var TOOLTIP_NAME = "Tooltip";
var [TooltipContextProvider, useTooltipContext] = createTooltipContext(TOOLTIP_NAME);
var Tooltip$1 = /* @__PURE__ */ __name((props) => {
	const { __scopeTooltip, children, open: openProp, defaultOpen, onOpenChange, disableHoverableContent: disableHoverableContentProp, delayDuration: delayDurationProp } = props;
	const providerContext = useTooltipProviderContext(TOOLTIP_NAME, props.__scopeTooltip);
	const popperScope = usePopperScope(__scopeTooltip);
	const triggerRef = import_react.useRef(null);
	const [triggerChangeListeners] = import_react.useState(() => /* @__PURE__ */ new Set());
	const onTriggerChange = import_react.useCallback((trigger) => {
		triggerRef.current = trigger;
		for (const listener of triggerChangeListeners) listener(trigger);
	}, [triggerChangeListeners]);
	const subscribeToTriggerChange = import_react.useCallback((listener) => {
		triggerChangeListeners.add(listener);
		return () => {
			triggerChangeListeners.delete(listener);
		};
	}, [triggerChangeListeners]);
	const [contentIdState, setContentId] = import_react.useState(void 0);
	const generatedContentId = useId();
	const openTimerRef = import_react.useRef(0);
	const disableHoverableContent = disableHoverableContentProp ?? providerContext.disableHoverableContent;
	const delayDuration = delayDurationProp ?? providerContext.delayDuration;
	const wasOpenDelayedRef = import_react.useRef(false);
	const contentId = contentIdState ?? generatedContentId;
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: defaultOpen ?? false,
		onChange: /* @__PURE__ */ __name((open2) => {
			if (open2) {
				providerContext.onOpen();
				document.dispatchEvent(new CustomEvent(TOOLTIP_OPEN, { detail: contentId }));
			} else providerContext.onClose();
			onOpenChange?.(open2);
		}, "onChange"),
		caller: TOOLTIP_NAME
	});
	const stateAttribute = import_react.useMemo(() => {
		return open ? wasOpenDelayedRef.current ? "delayed-open" : "instant-open" : "closed";
	}, [open]);
	const handleOpen = import_react.useCallback(() => {
		window.clearTimeout(openTimerRef.current);
		openTimerRef.current = 0;
		wasOpenDelayedRef.current = false;
		setOpen(true);
	}, [setOpen]);
	const handleClose = import_react.useCallback(() => {
		window.clearTimeout(openTimerRef.current);
		openTimerRef.current = 0;
		setOpen(false);
	}, [setOpen]);
	const handleDelayedOpen = import_react.useCallback(() => {
		window.clearTimeout(openTimerRef.current);
		openTimerRef.current = window.setTimeout(() => {
			wasOpenDelayedRef.current = true;
			setOpen(true);
			openTimerRef.current = 0;
		}, delayDuration);
	}, [delayDuration, setOpen]);
	import_react.useEffect(() => {
		return () => {
			if (openTimerRef.current) {
				window.clearTimeout(openTimerRef.current);
				openTimerRef.current = 0;
			}
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Popper, {
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContextProvider, {
			scope: __scopeTooltip,
			contentId,
			setContentId,
			open,
			stateAttribute,
			triggerRef,
			onTriggerChange,
			subscribeToTriggerChange,
			onTriggerEnter: import_react.useCallback(() => {
				if (providerContext.isOpenDelayedRef.current) handleDelayedOpen();
				else handleOpen();
			}, [
				providerContext.isOpenDelayedRef,
				handleDelayedOpen,
				handleOpen
			]),
			onTriggerLeave: import_react.useCallback(() => {
				if (disableHoverableContent) handleClose();
				else {
					window.clearTimeout(openTimerRef.current);
					openTimerRef.current = 0;
				}
			}, [handleClose, disableHoverableContent]),
			onOpen: handleOpen,
			onClose: handleClose,
			disableHoverableContent,
			children
		})
	});
}, "Tooltip");
var TRIGGER_NAME = "TooltipTrigger";
var TooltipTrigger$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TooltipTrigger2(props, forwardedRef) {
	const { __scopeTooltip, "aria-describedby": ariaDescribedby, ...triggerProps } = props;
	const context = useTooltipContext(TRIGGER_NAME, __scopeTooltip);
	const providerContext = useTooltipProviderContext(TRIGGER_NAME, __scopeTooltip);
	const popperScope = usePopperScope(__scopeTooltip);
	const onTriggerChange = context.onTriggerChange;
	const triggerElementRef = import_react.useRef(null);
	const triggerRef = import_react.useCallback((node) => {
		triggerElementRef.current = node;
		if (node) onTriggerChange(node);
	}, [onTriggerChange]);
	const composedRefs = useComposedRefs(forwardedRef, triggerRef);
	const isPointerDownRef = import_react.useRef(false);
	const hasPointerMoveOpenedRef = import_react.useRef(false);
	const isWindowBlurredRef = import_react.useRef(false);
	const handlePointerUp = import_react.useCallback(() => isPointerDownRef.current = false, []);
	import_react.useEffect(() => {
		const ownerDocument = getOwnerDocument(triggerElementRef.current);
		return () => ownerDocument.removeEventListener("pointerup", handlePointerUp);
	}, [handlePointerUp]);
	import_react.useEffect(() => trackInteractions(getOwnerDocument(triggerElementRef.current)), []);
	const { open, onClose } = context;
	const handleBlur = import_react.useCallback(/* @__PURE__ */ __name(function handleBlur2() {
		getOwnerWindow(triggerElementRef.current).removeEventListener("blur", handleBlur2);
		hasPointerMoveOpenedRef.current = false;
		onClose();
	}, "handleBlur"), [onClose]);
	import_react.useEffect(() => {
		const ownerWindow = getOwnerWindow(triggerElementRef.current);
		if (open && hasPointerMoveOpenedRef.current) ownerWindow.addEventListener("blur", handleBlur);
		return () => ownerWindow.removeEventListener("blur", handleBlur);
	}, [open, handleBlur]);
	import_react.useEffect(() => {
		const ownerWindow = getOwnerWindow(triggerElementRef.current);
		let resetFrame;
		const cancelReset = /* @__PURE__ */ __name(() => {
			if (resetFrame !== void 0) {
				ownerWindow.cancelAnimationFrame(resetFrame);
				resetFrame = void 0;
			}
		}, "cancelReset");
		const handleWindowBlur = /* @__PURE__ */ __name(() => {
			cancelReset();
			const trigger = triggerElementRef.current;
			isWindowBlurredRef.current = trigger !== null && getRootActiveElement(trigger) === trigger;
		}, "handleWindowBlur");
		const handleWindowFocus = /* @__PURE__ */ __name(() => {
			cancelReset();
			if (isWindowBlurredRef.current) resetFrame = ownerWindow.requestAnimationFrame(() => {
				isWindowBlurredRef.current = false;
				resetFrame = void 0;
			});
		}, "handleWindowFocus");
		ownerWindow.addEventListener("blur", handleWindowBlur);
		ownerWindow.addEventListener("focus", handleWindowFocus);
		return () => {
			ownerWindow.removeEventListener("blur", handleWindowBlur);
			ownerWindow.removeEventListener("focus", handleWindowFocus);
			cancelReset();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperAnchor, {
		asChild: true,
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
			"aria-describedby": context.open ? concatAriaDescribedby(ariaDescribedby, context.contentId) : ariaDescribedby,
			"data-state": context.stateAttribute,
			...triggerProps,
			ref: composedRefs,
			onPointerMove: composeEventHandlers(props.onPointerMove, (event) => {
				if (event.pointerType === "touch") return;
				if (!hasPointerMoveOpenedRef.current && !providerContext.isPointerInTransitRef.current) {
					context.onTriggerEnter();
					hasPointerMoveOpenedRef.current = true;
					getOwnerWindow(triggerElementRef.current).addEventListener("blur", handleBlur);
				}
			}),
			onPointerLeave: composeEventHandlers(props.onPointerLeave, () => {
				context.onTriggerLeave();
				hasPointerMoveOpenedRef.current = false;
				if (!open) getOwnerWindow(triggerElementRef.current).removeEventListener("blur", handleBlur);
			}),
			onPointerDown: composeEventHandlers(props.onPointerDown, () => {
				if (context.open) context.onClose();
				isPointerDownRef.current = true;
				getOwnerDocument(triggerElementRef.current).addEventListener("pointerup", handlePointerUp, { once: true });
			}),
			onFocus: composeEventHandlers(props.onFocus, () => {
				if (isWindowBlurredRef.current) {
					isWindowBlurredRef.current = false;
					return;
				}
				if (isPointerDownRef.current || isLastInteractionPointer(getOwnerDocument(triggerElementRef.current))) return;
				context.onOpen();
			}),
			onBlur: composeEventHandlers(props.onBlur, handleBlur),
			onClick: composeEventHandlers(props.onClick, context.onClose)
		})
	});
}, "TooltipTrigger"));
var PORTAL_NAME = "TooltipPortal";
var [PortalProvider, usePortalContext] = createTooltipContext(PORTAL_NAME, { forceMount: void 0 });
var TooltipPortal = /* @__PURE__ */ __name((props) => {
	const { __scopeTooltip, forceMount, children, container } = props;
	const context = useTooltipContext(PORTAL_NAME, __scopeTooltip);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalProvider, {
		scope: __scopeTooltip,
		forceMount,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || context.open,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
				asChild: true,
				container,
				children
			})
		})
	});
}, "TooltipPortal");
var CONTENT_NAME = "TooltipContent";
var TooltipContent$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TooltipContent2(props, forwardedRef) {
	const portalContext = usePortalContext(CONTENT_NAME, props.__scopeTooltip);
	const { forceMount = portalContext.forceMount, side = "top", ...contentProps } = props;
	const context = useTooltipContext(CONTENT_NAME, props.__scopeTooltip);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: context.disableHoverableContent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContentImpl, {
			side,
			...contentProps,
			ref: forwardedRef
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContentHoverable, {
			side,
			...contentProps,
			ref: forwardedRef
		})
	});
}, "TooltipContent"));
var TooltipContentHoverable = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TooltipContentHoverable2(props, forwardedRef) {
	const context = useTooltipContext(CONTENT_NAME, props.__scopeTooltip);
	const providerContext = useTooltipProviderContext(CONTENT_NAME, props.__scopeTooltip);
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	const [pointerGraceArea, setPointerGraceArea] = import_react.useState(null);
	const { triggerRef, subscribeToTriggerChange, onClose } = context;
	const content = ref.current;
	const [trigger, setTrigger] = import_react.useState(null);
	useLayoutEffect2(() => {
		setTrigger(triggerRef.current);
		return subscribeToTriggerChange(setTrigger);
	}, [triggerRef, subscribeToTriggerChange]);
	const { onPointerInTransitChange } = providerContext;
	const handleRemoveGraceArea = import_react.useCallback(() => {
		setPointerGraceArea(null);
		onPointerInTransitChange(false);
	}, [onPointerInTransitChange]);
	const handleCreateGraceArea = import_react.useCallback((event, hoverTarget) => {
		const currentTarget = event.currentTarget;
		const isCrossDocument = getOwnerDocument(currentTarget) !== getOwnerDocument(hoverTarget);
		const currentOffset = isCrossDocument ? getFrameOffset(currentTarget) : {
			x: 0,
			y: 0
		};
		const targetOffset = isCrossDocument ? getFrameOffset(hoverTarget) : {
			x: 0,
			y: 0
		};
		const exitPoint = {
			x: event.clientX + currentOffset.x,
			y: event.clientY + currentOffset.y
		};
		const paddedExitPoints = getPaddedExitPoints(exitPoint, getExitSideFromRect(exitPoint, offsetRect(currentTarget.getBoundingClientRect(), currentOffset)));
		const hoverTargetPoints = getPointsFromRect(offsetRect(hoverTarget.getBoundingClientRect(), targetOffset));
		const graceArea = getHull([...paddedExitPoints, ...hoverTargetPoints]);
		setPointerGraceArea(graceArea);
		onPointerInTransitChange(true);
	}, [onPointerInTransitChange]);
	import_react.useEffect(() => {
		return () => handleRemoveGraceArea();
	}, [handleRemoveGraceArea]);
	import_react.useEffect(() => {
		if (trigger && content) {
			const handleTriggerLeave = /* @__PURE__ */ __name((event) => handleCreateGraceArea(event, content), "handleTriggerLeave");
			const handleContentLeave = /* @__PURE__ */ __name((event) => handleCreateGraceArea(event, trigger), "handleContentLeave");
			trigger.addEventListener("pointerleave", handleTriggerLeave);
			content.addEventListener("pointerleave", handleContentLeave);
			return () => {
				trigger.removeEventListener("pointerleave", handleTriggerLeave);
				content.removeEventListener("pointerleave", handleContentLeave);
			};
		}
	}, [
		trigger,
		content,
		handleCreateGraceArea,
		handleRemoveGraceArea
	]);
	import_react.useEffect(() => {
		if (pointerGraceArea) {
			const ownerDocuments = /* @__PURE__ */ new Set([getOwnerDocument(content), getOwnerDocument(triggerRef.current)]);
			const isCrossDocument = ownerDocuments.size > 1;
			const handleTrackPointerGrace = /* @__PURE__ */ __name((event) => {
				const target = event.target;
				const offset = isCrossDocument ? getFrameOffset(target) : {
					x: 0,
					y: 0
				};
				const pointerPosition = {
					x: event.clientX + offset.x,
					y: event.clientY + offset.y
				};
				const hasEnteredTarget = triggerRef.current?.contains(target) || content?.contains(target);
				const isPointerOutsideGraceArea = !isPointInPolygon(pointerPosition, pointerGraceArea);
				if (hasEnteredTarget) handleRemoveGraceArea();
				else if (isPointerOutsideGraceArea) {
					handleRemoveGraceArea();
					onClose();
				}
			}, "handleTrackPointerGrace");
			for (const ownerDocument of ownerDocuments) ownerDocument.addEventListener("pointermove", handleTrackPointerGrace);
			return () => {
				for (const ownerDocument of ownerDocuments) ownerDocument.removeEventListener("pointermove", handleTrackPointerGrace);
			};
		}
	}, [
		triggerRef,
		content,
		pointerGraceArea,
		onClose,
		handleRemoveGraceArea
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContentImpl, {
		...props,
		ref: composedRefs
	});
}, "TooltipContentHoverable"));
var Slottable = createSlottable("TooltipContent");
var TooltipContentImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function TooltipContentImpl2(props, forwardedRef) {
	const { __scopeTooltip, children, "aria-label": ariaLabel, id: idProp, onEscapeKeyDown, onPointerDownOutside, ...contentProps } = props;
	const context = useTooltipContext(CONTENT_NAME, __scopeTooltip);
	const popperScope = usePopperScope(__scopeTooltip);
	const hasIntersectedOnceRef = import_react.useRef(false);
	const { onClose, triggerRef, subscribeToTriggerChange, open } = context;
	const [contentNode, setContentNode] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContentNode);
	useFocusScopeBranch(contentNode);
	import_react.useEffect(() => {
		hasIntersectedOnceRef.current = false;
		if (!open) return;
		if (typeof IntersectionObserver === "undefined") {
			hasIntersectedOnceRef.current = true;
			return;
		}
		let observer;
		const observeTrigger = /* @__PURE__ */ __name((trigger) => {
			observer?.disconnect();
			hasIntersectedOnceRef.current = false;
			if (!trigger) return;
			observer = new IntersectionObserver(([entry]) => {
				if (entry?.isIntersecting) {
					hasIntersectedOnceRef.current = true;
					observer?.disconnect();
				}
			}, {
				root: null,
				rootMargin: "0px",
				threshold: .1
			});
			observer.observe(trigger);
		}, "observeTrigger");
		observeTrigger(triggerRef.current);
		const unsubscribe = subscribeToTriggerChange(observeTrigger);
		return () => {
			unsubscribe();
			observer?.disconnect();
		};
	}, [
		open,
		triggerRef,
		subscribeToTriggerChange
	]);
	import_react.useEffect(() => {
		const handleTooltipOpen = /* @__PURE__ */ __name((event) => {
			if (event.detail === context.contentId) return;
			onClose();
		}, "handleTooltipOpen");
		document.addEventListener(TOOLTIP_OPEN, handleTooltipOpen);
		return () => document.removeEventListener(TOOLTIP_OPEN, handleTooltipOpen);
	}, [context.contentId, onClose]);
	import_react.useEffect(() => {
		if (!open) return;
		const handleScroll = /* @__PURE__ */ __name((event) => {
			const trigger = triggerRef.current;
			if (trigger && isNode(event.target) && event.target.contains(trigger) && hasIntersectedOnceRef.current) onClose();
		}, "handleScroll");
		const ownerWindow = getOwnerWindow(triggerRef.current);
		ownerWindow.addEventListener("scroll", handleScroll, { capture: true });
		return () => ownerWindow.removeEventListener("scroll", handleScroll, { capture: true });
	}, [
		open,
		triggerRef,
		onClose
	]);
	const { setContentId } = context;
	useLayoutEffect2(() => {
		setContentId(idProp);
		return () => {
			setContentId(void 0);
		};
	}, [idProp, setContentId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayer, {
		asChild: true,
		disableOutsidePointerEvents: false,
		onEscapeKeyDown,
		onPointerDownOutside,
		onFocusOutside: (event) => event.preventDefault(),
		onDismiss: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopperContent, {
			"data-state": context.stateAttribute,
			role: ariaLabel ? void 0 : "tooltip",
			id: ariaLabel ? void 0 : context.contentId,
			...popperScope,
			...contentProps,
			ref: composedRefs,
			style: {
				...contentProps.style,
				"--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
				"--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
				"--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
				"--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
				"--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slottable, { children }), ariaLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
				id: context.contentId,
				role: "tooltip",
				children: ariaLabel
			}) : null]
		})
	});
}, "TooltipContentImpl"));
function getFrameOffset(node) {
	let x = 0;
	let y = 0;
	let currentWindow = getOwnerWindow(node);
	while (currentWindow && currentWindow.frameElement) try {
		const frameRect = currentWindow.frameElement.getBoundingClientRect();
		x += frameRect.left;
		y += frameRect.top;
		currentWindow = currentWindow.parent;
	} catch {
		break;
	}
	return {
		x,
		y
	};
}
__name(getFrameOffset, "getFrameOffset");
function offsetRect(rect, offset) {
	return {
		top: rect.top + offset.y,
		right: rect.right + offset.x,
		bottom: rect.bottom + offset.y,
		left: rect.left + offset.x
	};
}
__name(offsetRect, "offsetRect");
function getExitSideFromRect(point, rect) {
	const top = Math.abs(rect.top - point.y);
	const bottom = Math.abs(rect.bottom - point.y);
	const right = Math.abs(rect.right - point.x);
	const left = Math.abs(rect.left - point.x);
	switch (Math.min(top, bottom, right, left)) {
		case left: return "left";
		case right: return "right";
		case top: return "top";
		case bottom: return "bottom";
		default: throw new Error("unreachable");
	}
}
__name(getExitSideFromRect, "getExitSideFromRect");
function getPaddedExitPoints(exitPoint, exitSide, padding = 5) {
	const paddedExitPoints = [];
	switch (exitSide) {
		case "top":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y + padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "bottom":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			});
			break;
		case "left":
			paddedExitPoints.push({
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "right": paddedExitPoints.push({
			x: exitPoint.x - padding,
			y: exitPoint.y - padding
		}, {
			x: exitPoint.x - padding,
			y: exitPoint.y + padding
		});
	}
	return paddedExitPoints;
}
__name(getPaddedExitPoints, "getPaddedExitPoints");
function getPointsFromRect(rect) {
	const { top, right, bottom, left } = rect;
	return [
		{
			x: left,
			y: top
		},
		{
			x: right,
			y: top
		},
		{
			x: right,
			y: bottom
		},
		{
			x: left,
			y: bottom
		}
	];
}
__name(getPointsFromRect, "getPointsFromRect");
function isPointInPolygon(point, polygon) {
	const { x, y } = point;
	let inside = false;
	for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
		const ii = polygon[i];
		const jj = polygon[j];
		const xi = ii.x;
		const yi = ii.y;
		const xj = jj.x;
		const yj = jj.y;
		if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
	}
	return inside;
}
__name(isPointInPolygon, "isPointInPolygon");
function getHull(points) {
	const newPoints = points.slice();
	newPoints.sort((a, b) => {
		if (a.x < b.x) return -1;
		else if (a.x > b.x) return 1;
		else if (a.y < b.y) return -1;
		else if (a.y > b.y) return 1;
		else return 0;
	});
	return getHullPresorted(newPoints);
}
__name(getHull, "getHull");
function getHullPresorted(points) {
	if (points.length <= 1) return points.slice();
	const upperHull = [];
	for (let i = 0; i < points.length; i++) {
		const p = points[i];
		while (upperHull.length >= 2) {
			const q = upperHull[upperHull.length - 1];
			const r = upperHull[upperHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) upperHull.pop();
			else break;
		}
		upperHull.push(p);
	}
	upperHull.pop();
	const lowerHull = [];
	for (let i = points.length - 1; i >= 0; i--) {
		const p = points[i];
		while (lowerHull.length >= 2) {
			const q = lowerHull[lowerHull.length - 1];
			const r = lowerHull[lowerHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) lowerHull.pop();
			else break;
		}
		lowerHull.push(p);
	}
	lowerHull.pop();
	if (upperHull.length === 1 && lowerHull.length === 1 && upperHull[0].x === lowerHull[0].x && upperHull[0].y === lowerHull[0].y) return upperHull;
	else return upperHull.concat(lowerHull);
}
__name(getHullPresorted, "getHullPresorted");
//#endregion
//#region src/components/ui/tooltip.tsx
var TooltipProvider = TooltipProvider$1;
var Tooltip = Tooltip$1;
var TooltipTrigger = TooltipTrigger$1;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent$1, {
	ref,
	sideOffset,
	className: cn("z-[110] overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}) }));
TooltipContent.displayName = TooltipContent$1.displayName;
//#endregion
//#region src/components/open-shop-dialog.tsx
var pavilionOptions = MALL_PAVILIONS.filter((p) => p.id !== "all");
var FEATURED_PLANS = RENTAL_PLANS.filter((p) => p.id === "free_trial" || p.id === "monthly" || p.id === "lifetime");
function OpenShopDialog({ open, defaultPavilion = "dz", onOpenChange, onShopCreated: _onShopCreated }) {
	const { locale, dir, t } = useLanguage();
	const registerFn = useServerFn(registerPendingShop);
	const [owner, setOwner] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [pavilion, setPavilion] = (0, import_react.useState)(defaultPavilion);
	const [specialty, setSpecialty] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [planId, setPlanId] = (0, import_react.useState)("lifetime");
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [createdShop, setCreatedShop] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (open) {
			setPavilion(defaultPavilion);
			setError("");
			setCreatedShop(null);
			setShowPassword(false);
		}
	}, [open, defaultPavilion]);
	const selectedPlan = FEATURED_PLANS.find((plan) => plan.id === planId) ?? FEATURED_PLANS[0];
	const localizedSelectedPlan = localizeRentalPlan(selectedPlan.id, locale);
	const pavilionInfo = localizePavilion(pavilion, locale);
	const validateFields = () => {
		const trimmedOwner = owner.trim();
		const trimmedName = name.trim();
		const trimmedSpecialty = specialty.trim();
		const trimmedPhone = phone.trim();
		const normalizedUsername = username.trim().toLowerCase();
		if (trimmedOwner.length < 2) {
			setError(locale === "fr" ? "Veuillez saisir votre nom complet." : locale === "en" ? "Please enter your full name." : locale === "tr" ? "Lütfen adınızı ve soyadınızı girin." : locale === "zh" ? "请输入您的姓名。" : "يرجى إدخال الاسم الكامل للتاجر.");
			return null;
		}
		if (trimmedName.length < 2) {
			setError(locale === "fr" ? "Veuillez saisir le nom de la boutique (2+ caractères)." : locale === "en" ? "Please enter the shop name (at least 2 characters)." : locale === "tr" ? "Lütfen mağaza adını girin (en az 2 karakter)." : locale === "zh" ? "请输入店铺名称（至少 2 个字符）。" : "يرجى إدخال اسم المحل (حرفان على الأقل).");
			return null;
		}
		if (trimmedSpecialty.length < 2) {
			setError(locale === "fr" ? "Veuillez préciser la spécialité de votre boutique." : locale === "en" ? "Please enter your shop specialty." : locale === "tr" ? "Lütfen mağazanızın uzmanlık alanını belirtin." : locale === "zh" ? "请输入店铺经营类目。" : "يرجى إدخال تخصص المحل (مثال: ملابس نسائية، تجميل...).");
			return null;
		}
		if (!/^\+?[0-9\s-]{8,20}$/.test(trimmedPhone)) {
			setError(locale === "fr" ? "Veuillez saisir un numéro de téléphone / WhatsApp valide." : locale === "en" ? "Please enter a valid phone or WhatsApp number." : locale === "tr" ? "Lütfen geçerli bir telefon veya WhatsApp numarası girin." : locale === "zh" ? "请输入有效的电话或 WhatsApp 号码。" : "يرجى إدخال رقم هاتف / واتساب صحيح.");
			return null;
		}
		if (!/^[a-z0-9_.-]{3,32}$/.test(normalizedUsername)) {
			setError(locale === "fr" ? "Nom d'utilisateur : 3 à 32 caractères (lettres anglaises, chiffres, _, ., -)." : locale === "en" ? "Username must be 3-32 characters (English letters, numbers, _, ., -)." : locale === "tr" ? "Kullanıcı adı 3-32 karakter olmalıdır (İngilizce harf, rakam, _, ., -)." : locale === "zh" ? "用户名需为 3-32 位英文字母、数字或 _ . -。" : "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً (بدون مسافات).");
			return null;
		}
		if (password.length < 8) {
			setError(locale === "fr" ? "Le mot de passe doit contenir au moins 8 caractères." : locale === "en" ? "Password must be at least 8 characters long." : locale === "tr" ? "Şifre en az 8 karakter olmalıdır." : locale === "zh" ? "密码长度至少需要 8 位字符。" : "كلمة السر يجب أن لا تقل عن 8 أحرف.");
			return null;
		}
		return {
			ownerName: trimmedOwner,
			shopName: trimmedName,
			pavilion,
			city: pavilionInfo.country,
			specialty: trimmedSpecialty,
			phone: trimmedPhone,
			planId,
			username: normalizedUsername,
			password
		};
	};
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (submitting) return;
		setError("");
		const payload = validateFields();
		if (!payload) return;
		setSubmitting(true);
		try {
			const res = await registerFn({ data: payload });
			setPassword("");
			setError("");
			setCreatedShop({
				id: res.shopId,
				name: res.shopName,
				owner: res.ownerName,
				phone: res.phone,
				pavilion: res.pavilion,
				city: res.city,
				specialty: res.specialty,
				planId: res.planId,
				isVerified: res.planId === "lifetime"
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "تعذر إرسال طلب تسجيل المحل");
		} finally {
			setSubmitting(false);
		}
	};
	const createdPavilion = createdShop ? localizePavilion(createdShop.pavilion, locale) : null;
	const currencyUnit = locale === "ar" ? "دج" : "DZD";
	const formatSaasPriceNumber = (price) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(price);
	const freeTrialNote = FEATURED_PLANS.find((plan) => plan.id === "free_trial") ? localizeRentalPlan("free_trial", locale).note : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-2xl md:max-w-5xl overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/45 bg-background p-4 shadow-2xl sm:p-7",
			dir,
			children: createdShop && createdPavilion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 py-5 text-center",
				"data-testid": "open-shop-pending-success",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mx-auto grid size-16 place-items-center rounded-full border-2 border-emerald-500/40 bg-emerald-500/15 text-emerald-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
						className: "mt-4 text-center sm:text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "whitespace-normal break-words text-xl font-extrabold text-ink",
							children: t("openShopPendingSuccessTitle")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
							className: "mt-2 flex flex-wrap items-center justify-center gap-2 whitespace-normal break-words text-sm leading-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "break-words text-foreground",
									children: createdShop.name
								}),
								createdShop.isVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedMerchantBadge, { compact: true }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "break-words",
									children: [
										"— ",
										createdPavilion.flag,
										" ",
										createdPavilion.label
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-5 w-full max-w-md min-w-0 space-y-1.5 break-words rounded-2xl border border-gold/35 bg-champagne/20 p-4 text-start text-sm leading-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: locale === "fr" ? "Nom :" : locale === "en" ? "Name:" : locale === "tr" ? "Ad:" : locale === "zh" ? "姓名：" : "الاسم:" }),
								" ",
								createdShop.owner
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: locale === "fr" ? "Spécialité :" : locale === "en" ? "Specialty:" : locale === "tr" ? "Uzmanlık:" : locale === "zh" ? "主营：" : "التخصص:" }),
								" ",
								createdShop.specialty
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: locale === "fr" ? "Téléphone :" : locale === "en" ? "Phone:" : locale === "tr" ? "Telefon:" : locale === "zh" ? "电话：" : "رقم الهاتف:" }),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: "font-mono",
									children: createdShop.phone
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: locale === "fr" ? "Formule choisie :" : locale === "en" ? "Selected plan:" : locale === "tr" ? "Seçilen paket:" : locale === "zh" ? "所选套餐：" : "الباقة المختارة:" }),
								" ",
								localizedSelectedPlan.name,
								" —",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: "inline-block whitespace-nowrap font-extrabold text-ink tabular-nums",
									children: selectedPlan.price === 0 ? t("freePriceLabel") : formatPrice(selectedPlan.price)
								}),
								" ",
								"(",
								localizedSelectedPlan.period,
								")"
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-col justify-center gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							className: "min-h-12 h-auto w-full flex-1 rounded-full bg-emerald-600 px-4 py-2.5 text-center text-sm font-extrabold leading-snug whitespace-normal break-words text-white shadow-md hover:bg-emerald-700 sm:max-w-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: getRentShopWhatsAppUrl(createdShop, selectedPlan),
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircleMore, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "whitespace-normal break-words text-center",
									children: locale === "fr" ? "Envoyer via WhatsApp Admin" : locale === "en" ? "Send to Admin WhatsApp" : locale === "tr" ? "Yönetici WhatsApp'ına Gönder" : locale === "zh" ? "发送至管理员 WhatsApp" : "إرسال البيانات عبر واتساب الإدارة"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "lg",
							className: "min-h-12 h-auto rounded-full border-gold/50 px-6 py-2.5 font-bold whitespace-normal break-words",
							onClick: () => onOpenChange(false),
							children: t("viewShopInMall")
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "min-w-0 border-b border-gold/25 pb-4 pe-10 text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-gold whitespace-normal break-words",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("merchantRentalSystemLabel") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "mt-2.5 whitespace-normal break-words text-xl font-extrabold leading-snug text-ink sm:text-2xl",
							children: t("openShopModalTitle")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "text-xs leading-6 text-muted-foreground sm:text-sm",
							children: locale === "fr" ? "Choisissez votre formule puis complétez vos informations pour enregistrer votre demande en toute sécurité." : locale === "en" ? "Choose your plan and complete the form below to securely submit your shop request." : locale === "tr" ? "Paketinizi seçin ve mağaza talebinizi güvenle göndermek için formu doldurun." : locale === "zh" ? "选择您的套餐并填写下方资料，安全提交开店申请。" : "اختر الباقة المناسبة ثم أكمل النموذج لإرسال طلب فتح محلك بأمان."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5",
					"data-testid": "subscription-plans-comparison",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-3 flex items-center gap-1.5 text-xs font-extrabold text-ink sm:text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: locale === "fr" ? "1. Choisissez votre formule d'abonnement" : locale === "en" ? "1. Choose your subscription plan" : locale === "tr" ? "1. Abonelik paketinizi seçin" : locale === "zh" ? "1. 选择您的入驻方案" : "1. اختر باقة الاشتراك المناسبة لمحلك:" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 gap-3 md:grid-cols-3 md:items-stretch",
							children: FEATURED_PLANS.map((plan) => {
								const isLifetime = plan.id === "lifetime";
								const isFreeTrial = plan.id === "free_trial";
								const active = planId === plan.id;
								const localizedPlan = localizeRentalPlan(plan.id, locale);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `plan-card-${plan.id}`,
									"aria-pressed": active,
									onClick: () => setPlanId(plan.id),
									className: cn("pricing-card-enter group flex h-full w-full min-w-0 flex-col justify-between rounded-2xl border bg-white p-4 text-start transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-5", active ? "border-gold bg-champagne/10 ring-2 ring-gold/30 shadow-md" : "border-neutral-200 hover:border-gold/60 shadow-xs"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "w-full min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mb-2.5 flex min-h-6 items-center justify-between gap-2",
												children: [isFreeTrial ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-testid": "free-plan-badge",
													className: "inline-flex items-center rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white whitespace-nowrap",
													children: t("freeBadge")
												}) : isLifetime ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													"data-testid": "lifetime-limited-badge",
													className: "inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0CF6B] via-[#D4AF37] to-[#BA8F29] px-2.5 py-0.5 text-[11px] font-bold text-[#111315] whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: locale === "fr" ? "Offre limitée" : locale === "en" ? "Limited" : locale === "tr" ? "Sınırlı" : locale === "zh" ? "限时" : "عرض محدود" })]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700 whitespace-nowrap",
													children: locale === "fr" ? "Flexible" : locale === "en" ? "Flexible" : locale === "tr" ? "Esnek" : locale === "zh" ? "灵活" : "مرنة"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: cn("grid size-5 shrink-0 place-items-center rounded-full border transition-colors", active ? "border-ink bg-ink text-gold" : "border-neutral-300 bg-white text-transparent"),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
														className: "size-3",
														strokeWidth: 3
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "min-w-0 whitespace-normal break-words text-[15px] font-extrabold leading-snug text-ink",
												children: localizedPlan.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2.5 flex flex-wrap items-baseline gap-1.5 border-b border-neutral-100 pb-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-baseline gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														dir: "ltr",
														className: "text-2xl font-black tracking-tight text-ink tabular-nums",
														children: formatSaasPriceNumber(plan.price)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-neutral-600",
														children: currencyUnit
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "whitespace-nowrap text-xs font-medium text-neutral-500",
													children: ["/ ", localizedPlan.period]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-3 space-y-1.5 text-start",
												children: localizedPlan.features.slice(0, 3).map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex min-w-0 items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
														className: "size-3.5 shrink-0 text-gold",
														strokeWidth: 2.75,
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-w-0 flex-1 whitespace-normal break-words text-xs font-medium leading-5 text-neutral-700",
														children: feature
													})]
												}, feature))
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: cn("mt-4 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl px-3 text-center text-xs font-bold whitespace-nowrap transition-colors", active ? "border border-gold/60 bg-ink text-champagne" : "border border-neutral-200 bg-neutral-100 text-ink group-hover:bg-ink group-hover:text-white"),
										children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "size-3.5 shrink-0 text-gold",
											strokeWidth: 2.75
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: active ? locale === "fr" ? "Sélectionnée" : locale === "en" ? "Selected" : locale === "tr" ? "Seçildi" : locale === "zh" ? "已选择" : "الباقة المختارة" : locale === "fr" ? "Choisir" : locale === "en" ? "Select" : locale === "tr" ? "Seç" : locale === "zh" ? "选择" : "اختيار الباقة" })]
									})]
								}, plan.id);
							})
						}),
						freeTrialNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "plan-note-free_trial",
							className: "mt-2.5 flex items-start gap-1.5 text-[11px] leading-5 text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
								delayDuration: 150,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": freeTrialNote,
										className: "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full text-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
											className: "size-3.5",
											"aria-hidden": "true"
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
									side: "top",
									dir,
									className: "max-w-xs border border-gold/40 bg-ink px-3 py-2 text-xs leading-5 text-champagne",
									children: freeTrialNote
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "min-w-0 whitespace-normal break-words",
								children: freeTrialNote
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "mt-6 rounded-2xl border border-gold/35 bg-muted/25 p-4 sm:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3.5 text-xs font-extrabold text-ink sm:text-sm",
							children: locale === "fr" ? "2. Formulaire d'inscription du marchand" : locale === "en" ? "2. Merchant registration form" : locale === "tr" ? "2. Satıcı kayıt formu" : locale === "zh" ? "2. 商家注册表" : "2. نموذج تسجيل التاجر:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "rent-shop-owner",
										className: "text-xs font-bold",
										children: locale === "fr" ? "Nom complet" : locale === "en" ? "Full name" : locale === "tr" ? "Ad Soyad" : locale === "zh" ? "姓名" : "الاسم"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "rent-shop-owner",
										required: true,
										value: owner,
										onChange: (e) => setOwner(e.target.value),
										placeholder: locale === "ar" ? "الاسم الكامل للتاجر" : locale === "tr" ? "Ad Soyad" : locale === "zh" ? "商家全名" : "Full name",
										className: "h-10 bg-background"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "rent-shop-name",
										className: "text-xs font-bold",
										children: t("shopNameLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "rent-shop-name",
										required: true,
										value: name,
										onChange: (e) => setName(e.target.value),
										placeholder: locale === "ar" ? "مثال: دار النور للأزياء" : locale === "tr" ? "Örn. Nur Moda Evi" : locale === "zh" ? "例如：明光服饰店" : "Boutique Lumière",
										className: "h-10 bg-background"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs font-bold",
										children: locale === "fr" ? "Pavillon / Pays" : locale === "en" ? "Pavilion / Country" : locale === "tr" ? "Bölüm / Ülke" : locale === "zh" ? "展馆 / 国家" : "الجناح / الدولة"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										dir,
										value: pavilion,
										onValueChange: (v) => setPavilion(v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											className: "h-10 w-full gap-2 rounded-lg border-input bg-background px-3 text-sm font-medium focus:border-gold focus:ring-gold/40",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											dir,
											className: "rounded-xl border border-gold/40 bg-background p-1.5 shadow-xl",
											children: pavilionOptions.map((item) => {
												const localized = localizePavilion(item.id, locale, item.flag);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
													value: item.id,
													className: "py-2.5 ps-3 pe-9 text-sm",
													children: [
														localized.flag,
														" ",
														localized.label
													]
												}, item.id);
											})
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "rent-shop-specialty",
										className: "text-xs font-bold",
										children: locale === "fr" ? "Spécialité" : locale === "en" ? "Specialty" : locale === "tr" ? "Uzmanlık Alanı" : locale === "zh" ? "主营类目" : "التخصص"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "rent-shop-specialty",
										required: true,
										value: specialty,
										onChange: (e) => setSpecialty(e.target.value),
										placeholder: locale === "fr" ? "Mode, cosmétiques, déco..." : locale === "en" ? "Fashion, cosmetics, decor..." : locale === "tr" ? "Moda, kozmetik, ev dekoru..." : locale === "zh" ? "女装、美妆、家居装饰..." : "مثال: ملابس نسائية، عطور، أواني...",
										className: "h-10 bg-background"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "rent-shop-phone",
										className: "text-xs font-bold",
										children: locale === "fr" ? "Numéro de téléphone" : locale === "en" ? "Phone number" : locale === "tr" ? "Telefon numarası" : locale === "zh" ? "联系电话" : "رقم الهاتف"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "rent-shop-phone",
										dir: "ltr",
										required: true,
										type: "tel",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "+213 555 00 00 00",
										className: "h-10 bg-background text-start tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs font-bold",
										children: locale === "fr" ? "Formule choisie" : locale === "en" ? "Selected plan" : locale === "tr" ? "Seçilen paket" : locale === "zh" ? "已选方案" : "الباقة المختارة"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										dir,
										value: planId,
										onValueChange: (v) => setPlanId(v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"data-testid": "open-shop-plan-select",
											className: "h-10 w-full gap-2 rounded-lg border-gold/50 bg-background px-3 text-sm font-semibold focus:border-gold focus:ring-gold/40 [&>span]:flex [&>span]:w-full [&>span]:min-w-0 [&>span]:items-center [&>span]:pe-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											dir,
											className: "rounded-xl border border-gold/40 bg-background p-1.5 shadow-xl",
											children: FEATURED_PLANS.map((plan) => {
												const localized = localizeRentalPlan(plan.id, locale);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: plan.id,
													className: "py-2.5 ps-3 pe-9 text-sm",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex w-full min-w-0 items-center justify-between gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "min-w-0 truncate font-semibold",
															children: localized.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap text-xs font-extrabold text-ink tabular-nums group-data-[state=checked]:text-gold",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																dir: "ltr",
																children: formatSaasPriceNumber(plan.price)
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currencyUnit })]
														})]
													})
												}, plan.id);
											})
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "rent-shop-username",
										className: "text-xs font-bold",
										children: t("openShopUsernameLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "rent-shop-username",
										"data-testid": "open-shop-username-input",
										dir: "ltr",
										required: true,
										autoComplete: "username",
										value: username,
										onChange: (e) => setUsername(e.target.value),
										placeholder: t("openShopUsernamePlaceholder"),
										className: "h-10 bg-background text-start"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "rent-shop-password",
										className: "text-xs font-bold",
										children: t("openShopPasswordLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "rent-shop-password",
											"data-testid": "open-shop-password-input",
											dir: "ltr",
											required: true,
											minLength: 8,
											type: showPassword ? "text" : "password",
											autoComplete: "new-password",
											value: password,
											onChange: (e) => setPassword(e.target.value),
											placeholder: "••••••••",
											className: cn("h-10 bg-background text-start", dir === "rtl" ? "pl-10 pr-3" : "pr-10 pl-3")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"data-testid": "open-shop-password-toggle",
											"aria-label": showPassword ? t("hidePasswordAria") : t("showPasswordAria"),
											onClick: () => setShowPassword((prev) => !prev),
											className: "absolute inset-y-0 end-0 flex w-10 items-center justify-center rounded-e-md text-muted-foreground transition-colors hover:text-foreground",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2.5 text-[11px] leading-5 text-muted-foreground",
							children: t("openShopPasswordHint")
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "mt-3.5 whitespace-normal break-words rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-semibold text-destructive",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-col gap-2.5 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								size: "lg",
								disabled: submitting,
								"data-testid": "open-shop-whatsapp-btn",
								className: "inline-flex min-h-12 h-auto w-full flex-1 items-center justify-center gap-2 rounded-full border border-gold/60 bg-ink px-4 py-2.5 text-center text-sm font-extrabold leading-snug whitespace-normal break-words text-champagne shadow-lg shadow-black/15 transition hover:bg-ink/90 active:scale-[0.99]",
								children: submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-5 shrink-0 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "whitespace-normal break-words text-center",
									children: t("openShopSubmittingLabel")
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "whitespace-normal break-words text-center",
									children: t("openShopSubmitBtn")
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								size: "lg",
								className: "min-h-12 h-auto rounded-full border-gold/45 px-6 py-2.5 font-bold whitespace-normal break-words",
								onClick: () => onOpenChange(false),
								children: t("cancel")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							dir: "ltr",
							className: "mt-2.5 text-center text-[11px] font-medium text-muted-foreground",
							children: ["WhatsApp Admin: ", ADMIN_WHATSAPP_DISPLAY]
						})
					]
				})
			] })
		})
	});
}
//#endregion
export { OpenShopDialog };
