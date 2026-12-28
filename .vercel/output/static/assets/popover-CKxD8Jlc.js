import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { $ as concatAriaDescribedby, A as composeEventHandlers, B as isFrame, D as useId, E as useControllableState, Et as require_jsx_runtime, F as getOwnerDocument, G as isVisible, H as isRadioInputElement, J as cn, L as getRootActiveElement, M as findVisible, Ot as require_react, P as getNextTabbableCandidates, S as DismissableLayerBranch, V as isNode, W as isTabbableCandidate, X as createSlot, _ as useFocusScopeBranch, c as hideOthers, d as Presence, et as useComposedRefs, f as Portal, g as FocusScopeBranchProvider, h as FocusScope, j as createUntabbableRadioCheck, k as createContextScope, l as ReactRemoveScroll, m as usePortalRegistry, p as PortalRegistryProvider, u as useFocusGuards, v as useFocusScopeBranchRegistry, w as Primitive, x as DismissableLayer, y as useFocusScopeTabBoundary } from "./dist-CVSYuQSx.js";
import { b as PopperContent, v as Popper, x as createPopperScope, y as PopperAnchor } from "./index-BCCYsoId.js";
import { n as VisuallyHidden } from "./dist-BSXUxO2r.js";
//#region node_modules/@radix-ui/react-popover/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var POPOVER_NAME = "Popover";
var [createPopoverContext, createPopoverScope] = createContextScope(POPOVER_NAME, [createPopperScope]);
var usePopperScope = createPopperScope();
var [PopoverProvider, usePopoverContext] = createPopoverContext(POPOVER_NAME);
var Popover$1 = /* @__PURE__ */ __name((props) => {
	const { __scopePopover, children, open: openProp, defaultOpen, onOpenChange, modal = false } = props;
	const popperScope = usePopperScope(__scopePopover);
	const triggerRef = import_react.useRef(null);
	const contentRef = import_react.useRef(null);
	const focusProxyRef = import_react.useRef(null);
	const beforeGuardRef = import_react.useRef(null);
	const afterGuardRef = import_react.useRef(null);
	const restoreContentTabOrderRef = import_react.useRef(() => {});
	const [hasCustomAnchor, setHasCustomAnchor] = import_react.useState(false);
	const [hasFocusProxy, setHasFocusProxy] = import_react.useState(false);
	const [titleCount, setTitleCount] = import_react.useState(0);
	const [descriptionCount, setDescriptionCount] = import_react.useState(0);
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: defaultOpen ?? false,
		onChange: onOpenChange,
		caller: POPOVER_NAME
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Popper, {
		...popperScope,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverProvider, {
			scope: __scopePopover,
			contentId: useId(),
			titleId: useId(),
			descriptionId: useId(),
			titlePresent: titleCount > 0,
			descriptionPresent: descriptionCount > 0,
			setTitleCount,
			setDescriptionCount,
			triggerRef,
			contentRef,
			focusProxyRef,
			beforeGuardRef,
			afterGuardRef,
			open,
			onOpenChange: setOpen,
			onOpenToggle: import_react.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
			hasCustomAnchor,
			onCustomAnchorAdd: import_react.useCallback(() => setHasCustomAnchor(true), []),
			onCustomAnchorRemove: import_react.useCallback(() => setHasCustomAnchor(false), []),
			hasFocusProxy,
			onFocusProxyAdd: import_react.useCallback(() => setHasFocusProxy(true), []),
			onFocusProxyRemove: import_react.useCallback(() => setHasFocusProxy(false), []),
			onContentTabOrderRemove: import_react.useCallback(() => {
				const content = contentRef.current;
				if (content) {
					restoreContentTabOrderRef.current();
					const guards = [beforeGuardRef.current, afterGuardRef.current].filter((guard) => guard !== null);
					restoreContentTabOrderRef.current = removeFromTabOrder([...getTabbableCandidates(content, { includeUncheckedRadios: true }), ...guards]);
				}
			}, []),
			onContentTabOrderRestore: import_react.useCallback(() => {
				restoreContentTabOrderRef.current();
				restoreContentTabOrderRef.current = () => {};
			}, []),
			modal,
			children
		})
	});
}, "Popover");
var TRIGGER_NAME = "PopoverTrigger";
var PopoverTrigger$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverTrigger2(props, forwardedRef) {
	const { __scopePopover, ...triggerProps } = props;
	const context = usePopoverContext(TRIGGER_NAME, __scopePopover);
	const popperScope = usePopperScope(__scopePopover);
	const composedTriggerRef = useComposedRefs(forwardedRef, context.triggerRef);
	const tabBoundary = useFocusScopeTabBoundary();
	const trigger = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": context.open,
		"aria-controls": context.open ? context.contentId : void 0,
		"data-state": getState(context.open),
		...triggerProps,
		ref: composedTriggerRef,
		onClick: composeEventHandlers(props.onClick, context.onOpenToggle),
		onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
			if (!(event.key === "Tab" && event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey) || !context.open || !context.hasFocusProxy || !tabBoundary) return;
			const candidates = getTabbableCandidates(tabBoundary).filter((candidate) => !candidate.hasAttribute("data-radix-popover-focus-sentinel"));
			if (findVisible(candidates, tabBoundary) === event.currentTarget) {
				event.preventDefault();
				focusCandidates(candidates, "backward");
			}
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [context.hasCustomAnchor ? trigger : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperAnchor, {
		asChild: true,
		...popperScope,
		children: trigger
	}), context.open && context.hasFocusProxy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayerBranch, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
			"aria-hidden": true,
			tabIndex: 0,
			"data-radix-popover-focus-sentinel": "trigger",
			ref: context.focusProxyRef,
			onFocus: (event) => {
				const content = context.contentRef.current;
				const previouslyFocusedElement = event.relatedTarget;
				if (!content || content.contains(previouslyFocusedElement)) return;
				const wasTriggerFocused = previouslyFocusedElement === context.triggerRef.current;
				context.onContentTabOrderRestore();
				if (!focusCandidates(getTabbableCandidates(content), wasTriggerFocused ? "forward" : "backward")) content.focus();
			}
		})
	})] });
}, "PopoverTrigger"));
var PORTAL_NAME = "PopoverPortal";
var [PortalProvider, usePortalContext] = createPopoverContext(PORTAL_NAME, { forceMount: void 0 });
var PopoverPortal = /* @__PURE__ */ __name((props) => {
	const { __scopePopover, forceMount, children, container } = props;
	const context = usePopoverContext(PORTAL_NAME, __scopePopover);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalProvider, {
		scope: __scopePopover,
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
}, "PopoverPortal");
var CONTENT_NAME = "PopoverContent";
var PopoverContent$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContent2(props, forwardedRef) {
	const portalContext = usePortalContext(CONTENT_NAME, props.__scopePopover);
	const { forceMount = portalContext.forceMount, ...contentProps } = props;
	const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: context.modal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentModal, {
			...contentProps,
			ref: forwardedRef
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentNonModal, {
			...contentProps,
			ref: forwardedRef
		})
	});
}, "PopoverContent"));
var Slot = createSlot("PopoverContent.RemoveScroll");
var PopoverContentModal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContentModal2(props, forwardedRef) {
	const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
	const contentRef = import_react.useRef(null);
	const [content, setContent] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, contentRef, setContent);
	const isRightClickOutsideRef = import_react.useRef(false);
	useFocusGuards(content ? getOwnerDocument(content) : null);
	const { nodes: branchNodes, registry: branchRegistry } = useFocusScopeBranchRegistry();
	const portalRegistry = usePortalRegistry();
	import_react.useEffect(() => {
		const content2 = contentRef.current;
		if (content2) {
			const ownerDocument = getOwnerDocument(content2);
			const portalledElements = [...portalRegistry.elements].filter((element) => getOwnerDocument(element) === ownerDocument);
			const hiddenOthers = hideOthers(/* @__PURE__ */ new Set([content2, ...portalledElements]), ownerDocument.body);
			const unsubscribe = portalRegistry.subscribe((element) => {
				if (getOwnerDocument(element) === ownerDocument) return hiddenOthers.keep(element);
			});
			return () => {
				unsubscribe();
				hiddenOthers();
			};
		}
	}, [portalRegistry]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalRegistryProvider, {
		registry: portalRegistry,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReactRemoveScroll, {
			as: Slot,
			allowPinchZoom: true,
			shards: import_react.useMemo(() => [contentRef, ...branchNodes.map((node) => ({ current: node }))], [contentRef, branchNodes]),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentImpl, {
				...props,
				ref: composedRefs,
				branchNodes,
				branchRegistry,
				trapFocus: context.open,
				disableOutsidePointerEvents: true,
				onCloseAutoFocus: composeEventHandlers(props.onCloseAutoFocus, (event) => {
					event.preventDefault();
					if (!isRightClickOutsideRef.current) context.triggerRef.current?.focus();
				}),
				onPointerDownOutside: composeEventHandlers(props.onPointerDownOutside, (event) => {
					const originalEvent = event.detail.originalEvent;
					const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
					const isRightClick = originalEvent.button === 2 || ctrlLeftClick;
					isRightClickOutsideRef.current = isRightClick;
				}, { checkForDefaultPrevented: false }),
				onFocusOutside: composeEventHandlers(props.onFocusOutside, (event) => event.preventDefault(), { checkForDefaultPrevented: false })
			})
		})
	});
}, "PopoverContentModal"));
var PopoverContentNonModal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContentNonModal2(props, forwardedRef) {
	const context = usePopoverContext(CONTENT_NAME, props.__scopePopover);
	const hasInteractedOutsideRef = import_react.useRef(false);
	const hasPointerDownOutsideRef = import_react.useRef(false);
	import_react.useEffect(() => {
		if (context.open) {
			hasInteractedOutsideRef.current = false;
			hasPointerDownOutsideRef.current = false;
		}
	}, [context.open]);
	const followsTriggerTabOrder = props.loopFocus === false && context.open;
	const tabBoundary = useFocusScopeTabBoundary();
	const blurTimerRef = import_react.useRef(0);
	const { onFocusProxyAdd, onFocusProxyRemove, onContentTabOrderRemove, onContentTabOrderRestore } = context;
	import_react.useEffect(() => {
		if (followsTriggerTabOrder) {
			onFocusProxyAdd();
			return () => onFocusProxyRemove();
		}
	}, [
		followsTriggerTabOrder,
		onFocusProxyAdd,
		onFocusProxyRemove
	]);
	import_react.useEffect(() => {
		if (followsTriggerTabOrder && context.open) return () => {
			window.clearTimeout(blurTimerRef.current);
			onContentTabOrderRestore();
		};
	}, [
		followsTriggerTabOrder,
		context.open,
		onContentTabOrderRestore
	]);
	function isTabOrderNode(node) {
		return node === context.focusProxyRef.current || node === context.beforeGuardRef.current || node === context.afterGuardRef.current || isNode(node) && !!context.contentRef.current?.contains(node);
	}
	__name(isTabOrderNode, "isTabOrderNode");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		followsTriggerTabOrder && context.open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayerBranch, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
				"aria-hidden": true,
				tabIndex: 0,
				"data-radix-popover-focus-sentinel": "before",
				ref: context.beforeGuardRef,
				onFocus: (event) => {
					if (isInTabOrder(event.currentTarget)) {
						context.triggerRef.current?.focus();
						onContentTabOrderRemove();
					}
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContentImpl, {
			...props,
			ref: forwardedRef,
			trapFocus: false,
			disableOutsidePointerEvents: false,
			onOpenAutoFocus: composeEventHandlers(props.onOpenAutoFocus, (event) => {
				const content = event.currentTarget;
				const isFocusOutside = !content.contains(getRootActiveElement(content));
				if (followsTriggerTabOrder && event.defaultPrevented && isFocusOutside) onContentTabOrderRemove();
			}, { checkForDefaultPrevented: false }),
			onFocusCapture: composeEventHandlers(props.onFocusCapture, () => {
				if (followsTriggerTabOrder) {
					window.clearTimeout(blurTimerRef.current);
					onContentTabOrderRestore();
				}
			}),
			onBlurCapture: composeEventHandlers(props.onBlurCapture, (event) => {
				if (!followsTriggerTabOrder || isTabOrderNode(event.relatedTarget)) return;
				if (event.relatedTarget) {
					onContentTabOrderRemove();
					return;
				}
				const content = event.currentTarget;
				window.clearTimeout(blurTimerRef.current);
				blurTimerRef.current = window.setTimeout(() => {
					if (!content.contains(getRootActiveElement(content))) onContentTabOrderRemove();
				}, 0);
			}),
			onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
				const content = context.contentRef.current;
				const focusProxy = context.focusProxyRef.current;
				if (!(event.key === "Tab" && !event.shiftKey && !event.ctrlKey && !event.metaKey) || !followsTriggerTabOrder || !content || !focusProxy) return;
				const target = event.target;
				let isLast = getTabbableCandidates(content).reverse().find(isVisible) === target;
				if (!isLast && isRadioInputElement(target)) {
					const candidates = getTabbableCandidates(content, { position: target });
					isLast = candidates.includes(target) && !getNextTabbableCandidates(candidates, target).some(isVisible);
				}
				if (!isLast || isFrame(target)) return;
				const next = getCandidatesAfter(focusProxy, content, tabBoundary, { wrap: false }).find((candidate) => isVisible(candidate) && !candidate.closest("[inert]"));
				if (next && isFrame(next) && !next.contentDocument) {
					focusProxy.focus();
					onContentTabOrderRemove();
				}
			}),
			onCloseAutoFocus: (event) => {
				props.onCloseAutoFocus?.(event);
				if (!event.defaultPrevented) {
					if (!hasInteractedOutsideRef.current) context.triggerRef.current?.focus();
					event.preventDefault();
				}
				hasInteractedOutsideRef.current = false;
				hasPointerDownOutsideRef.current = false;
			},
			onInteractOutside: (event) => {
				props.onInteractOutside?.(event);
				const target = event.target;
				const targetIsTrigger = context.triggerRef.current?.contains(target);
				const isTabOrderFocusOnTrigger = followsTriggerTabOrder && targetIsTrigger && event.detail.originalEvent.type === "focusin";
				const isTriggerPress = targetIsTrigger && event.detail.originalEvent.type === "pointerdown";
				if (!event.defaultPrevented && !isTabOrderFocusOnTrigger && !isTriggerPress) {
					hasInteractedOutsideRef.current = true;
					if (event.detail.originalEvent.type === "pointerdown") hasPointerDownOutsideRef.current = true;
				}
				if (followsTriggerTabOrder && event.detail.originalEvent.type === "focusin") onContentTabOrderRemove();
				if (targetIsTrigger) event.preventDefault();
				if (event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.current) event.preventDefault();
			}
		}),
		followsTriggerTabOrder && context.open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayerBranch, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisuallyHidden, {
				"aria-hidden": true,
				tabIndex: 0,
				"data-radix-popover-focus-sentinel": "after",
				ref: context.afterGuardRef,
				onFocus: (event) => {
					const content = context.contentRef.current;
					const element = context.focusProxyRef.current ?? context.triggerRef.current;
					if (!content || !element || !isInTabOrder(event.currentTarget)) return;
					if (!focusCandidates(getCandidatesAfter(element, content, tabBoundary), "forward")) event.currentTarget.blur();
					onContentTabOrderRemove();
				}
			})
		})
	] });
}, "PopoverContentNonModal"));
var PopoverContentImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function PopoverContentImpl2(props, forwardedRef) {
	const { __scopePopover, trapFocus, loopFocus = true, onOpenAutoFocus, onCloseAutoFocus, disableOutsidePointerEvents, onEscapeKeyDown, onPointerDownOutside, onFocusOutside, onInteractOutside, "aria-describedby": ariaDescribedby, branchNodes, branchRegistry, ...contentProps } = props;
	const context = usePopoverContext(CONTENT_NAME, __scopePopover);
	const popperScope = usePopperScope(__scopePopover);
	const [contentNode, setContentNode] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContentNode, context.contentRef);
	useFocusScopeBranch(contentNode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScopeBranchProvider, {
		registry: branchRegistry,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScope, {
			asChild: true,
			loop: trapFocus || loopFocus,
			trapped: trapFocus,
			branches: branchNodes,
			onMountAutoFocus: onOpenAutoFocus,
			onUnmountAutoFocus: onCloseAutoFocus,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayer, {
				asChild: true,
				disableOutsidePointerEvents,
				onInteractOutside,
				onEscapeKeyDown,
				onPointerDownOutside,
				onFocusOutside,
				onDismiss: () => context.onOpenChange(false),
				deferPointerDownOutside: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopperContent, {
					"data-state": getState(context.open),
					role: "dialog",
					id: context.contentId,
					"aria-labelledby": context.titlePresent ? context.titleId : void 0,
					"aria-describedby": context.descriptionPresent ? concatAriaDescribedby(ariaDescribedby, context.descriptionId) : ariaDescribedby,
					...popperScope,
					...contentProps,
					ref: composedRefs,
					style: {
						...contentProps.style,
						"--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
						"--radix-popover-content-available-width": "var(--radix-popper-available-width)",
						"--radix-popover-content-available-height": "var(--radix-popper-available-height)",
						"--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
						"--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
					}
				})
			})
		})
	});
}, "PopoverContentImpl"));
function getState(open) {
	return open ? "open" : "closed";
}
__name(getState, "getState");
function removeFromTabOrder(elements) {
	const tabIndexAttributes = new Map(elements.map((element) => [element, element.getAttribute("tabindex")]));
	for (const element of elements) element.setAttribute("tabindex", "-1");
	return () => {
		for (const [element, tabIndex] of tabIndexAttributes) if (tabIndex === null) element.removeAttribute("tabindex");
		else element.setAttribute("tabindex", tabIndex);
	};
}
__name(removeFromTabOrder, "removeFromTabOrder");
function isInTabOrder(guard) {
	return guard.tabIndex >= 0;
}
__name(isInTabOrder, "isInTabOrder");
function getTabbableCandidates(container, { position, skippedElements = [], includeUncheckedRadios = false } = {}) {
	const candidates = [];
	const isUntabbableRadio = createUntabbableRadioCheck();
	function addCandidatesInside(parent) {
		for (const element of getRenderedChildren(parent)) {
			if (isTabbableCandidate(element) && (includeUncheckedRadios || !isUntabbableRadio(element)) || element === position) candidates.push(element);
			if ((!element.shadowRoot || Number(element.getAttribute("tabindex")) >= 0) && !skippedElements.includes(element)) addCandidatesInside(element);
		}
	}
	__name(addCandidatesInside, "addCandidatesInside");
	addCandidatesInside(container);
	return candidates;
}
__name(getTabbableCandidates, "getTabbableCandidates");
function getRenderedChildren(parent) {
	if ("assignedElements" in parent) {
		const assignedElements = parent.assignedElements();
		if (assignedElements.length > 0) return assignedElements;
	}
	return Array.from(("shadowRoot" in parent && parent.shadowRoot || parent).children);
}
__name(getRenderedChildren, "getRenderedChildren");
function getShadowHost(node) {
	const rootNode = node.getRootNode();
	return "host" in rootNode ? rootNode.host : null;
}
__name(getShadowHost, "getShadowHost");
function containsNode(parent, node) {
	let current = node;
	while (current && !parent.contains(current)) current = getShadowHost(current);
	return current !== null;
}
__name(containsNode, "containsNode");
function focusCandidates(candidates, direction) {
	return (direction === "forward" ? candidates : [...candidates].reverse()).some((candidate) => {
		if (!isVisible(candidate)) return false;
		const previouslyFocusedElement = getRootActiveElement(candidate);
		candidate.focus();
		if (getRootActiveElement(candidate) === previouslyFocusedElement) return false;
		const frameBody = isFrame(candidate) ? candidate.contentDocument?.body : null;
		if (frameBody) focusCandidates(getTabbableCandidates(frameBody), direction);
		return true;
	});
}
__name(focusCandidates, "focusCandidates");
function getCandidatesAfter(element, content, tabBoundary, { wrap = true } = {}) {
	const candidatesAfter = [];
	const skippedElements = [content];
	let position = element;
	while (true) {
		const host = getShadowHost(position);
		const boundary = tabBoundary?.contains(position) ? tabBoundary : null;
		const container = host ? position.getRootNode() : getOwnerDocument(element).body;
		const candidates = getTabbableCandidates(boundary ?? container, {
			position,
			skippedElements
		});
		candidatesAfter.push(...candidates.slice(candidates.indexOf(position) + 1));
		if (boundary) {
			if (wrap) candidatesAfter.push(...getTabbableCandidates(boundary, { skippedElements: [content] }));
			break;
		}
		if (!host) break;
		position = host;
		skippedElements.push(host);
	}
	return candidatesAfter.filter((candidate) => {
		const sentinel = candidate.getAttribute("data-radix-popover-focus-sentinel");
		if (sentinel === null) return candidate !== content;
		const guardedElement = candidate.previousElementSibling;
		return sentinel === "after" && !!guardedElement && containsNode(guardedElement, element);
	});
}
__name(getCandidatesAfter, "getCandidatesAfter");
//#endregion
//#region src/components/ui/popover.tsx
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-[110] w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
//#endregion
export { PopoverContent as n, PopoverTrigger as r, Popover as t };
