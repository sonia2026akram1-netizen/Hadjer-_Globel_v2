import { r as __toESM, t as __commonJSMin } from "./rolldown-runtime-DC62tzP2.js";
import { i as __spreadArray, r as __rest, t as __assign } from "./tslib.es6-B1NP4NDs.js";
//#region node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var ctor = payload._result, thenable = ctor();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
//#endregion
//#region node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
//#endregion
//#region node_modules/react-dom/cjs/react-dom.production.js
/**
* @license React
* react-dom.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function noop() {}
	var Internals = {
		d: {
			f: noop,
			r: function() {
				throw Error(formatProdErrorMessage(522));
			},
			D: noop,
			C: noop,
			L: noop,
			m: noop,
			X: noop,
			S: noop,
			M: noop
		},
		p: 0,
		findDOMNode: null
	};
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable");
	var REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	function createPortal$1(children, containerInfo, implementation) {
		var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		return {
			$$typeof: REACT_PORTAL_TYPE,
			key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
			children,
			containerInfo,
			implementation
		};
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function getCrossOriginStringAs(as, input) {
		if ("font" === as) return "";
		if ("string" === typeof input) return "use-credentials" === input ? input : "";
	}
	exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
	exports.browser = function(reason) {
		return {
			$$typeof: REACT_RECOVERABLE_TYPE,
			_reason: reason
		};
	};
	exports.createPortal = function(children, container) {
		var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType) throw Error(formatProdErrorMessage(299));
		return createPortal$1(children, container, null, key);
	};
	exports.flushSync = function(fn) {
		var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
		try {
			if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
		} finally {
			ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
		}
	};
	exports.preconnect = function(href, options) {
		"string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
	};
	exports.prefetchDNS = function(href) {
		"string" === typeof href && Internals.d.D(href);
	};
	exports.preinit = function(href, options) {
		if ("string" === typeof href && options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
			"style" === as ? Internals.d.S(href, "string" === typeof options.precedence ? options.precedence : void 0, {
				crossOrigin,
				integrity,
				fetchPriority
			}) : "script" === as && Internals.d.X(href, {
				crossOrigin,
				integrity,
				fetchPriority,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0
			});
		}
	};
	exports.preinitModule = function(href, options) {
		if ("string" === typeof href) if ("object" === typeof options && null !== options) {
			if (null == options.as || "script" === options.as) {
				var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
				Internals.d.M(href, {
					crossOrigin,
					integrity: "string" === typeof options.integrity ? options.integrity : void 0,
					nonce: "string" === typeof options.nonce ? options.nonce : void 0,
					fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
				});
			}
		} else options ?? Internals.d.M(href);
	};
	exports.preload = function(href, options) {
		if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
			Internals.d.L(href, as, {
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				type: "string" === typeof options.type ? options.type : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
				referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
				imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
				imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
				media: "string" === typeof options.media ? options.media : void 0
			});
		}
	};
	exports.preloadModule = function(href, options) {
		if ("string" === typeof href) if (options) {
			var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
			Internals.d.m(href, {
				as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
			});
		} else Internals.d.m(href);
	};
	exports.requestFormReset = function(form) {
		Internals.d.r(form);
	};
	exports.unstable_batchedUpdates = function(fn, a) {
		return fn(a);
	};
	exports.useFormState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useFormState(action, initialState, permalink);
	};
	exports.useFormStatus = function() {
		return ReactSharedInternals.H.useHostTransitionStatus();
	};
	exports.version = "19.3.1";
}));
//#endregion
//#region node_modules/react-dom/index.js
var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_production();
}));
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
//#endregion
//#region node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
//#endregion
//#region node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => (0, import_react.createElement)("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
//#endregion
//#region src/lib/translations.ts
var TRANSLATIONS = {
	ar: {
		brandPart1: "هاجر",
		brandPart2: "مول",
		brandPart3: "العالمي",
		brandHomeAria: "هاجر مول العالمي — الصفحة الرئيسية",
		offerBanner: "هاجر مول العالمي • 5 أجنحة دولية: الجزائر، الصين، تركيا، فرنسا وتونس • نظام تأجير المحلات للتجار • جميع الولايات (69 ولاية) والتوصيل الدولي • افتح محلك في هاجر مول واعرض منتجاتك للعالم 🌍 • محلك لا يعرف الحدود • من الجزائر إلى العالم، ابدأ تجارتك اليوم • 5 أجنحة دولية تنتظر منتجاتك • محل إلكتروني مفتوح 24 ساعة ✨",
		countryCurrency: "الدولة والعملة:",
		navMainAria: "التنقل الرئيسي",
		navShops: "المحلات المؤجرة",
		navProducts: "المنتجات",
		navRent: "تأجير محل",
		trackShipment: "تتبع شحنتك",
		openShopInMall: "افتح محلك في المول",
		browseShops: "تصفّح المحلات",
		favorites: "المفضلة",
		cart: "سلة الطلب",
		language: "اللغة",
		chooseLanguage: "اختر اللغة",
		menuAria: "القائمة",
		pauseStrip: "إيقاف الحركة للتمرير باليد",
		playStrip: "تشغيل الحركة التلقائية للأجنحة",
		pavilionsNavAria: "أجنحة هاجر مول العالمي",
		heroSectionAria: "استقبال هاجر مول العالمي",
		heroCarouselAria: "عارض هاجر مول العالمي",
		heroSlideNavAria: "تنقل الشرائح",
		heroSlide1Label: "هاجر مول العالمي",
		heroSlide1Title: "أول مول تجاري عالمي بنظام تأجير المحلات للتجار",
		heroSlide1Sub: "تسوّق من 5 أجنحة دولية في دقائق وتفاوض وأتمم طلباتك مباشرة عبر المحادثة الذكية المدمجة داخل المول.",
		heroSlide2Label: "أجنحة التجميل والعناية",
		heroSlide2Title: "محلات مستحضرات التجميل والعناية في مكان واحد",
		heroSlide2Sub: "ماركات وموردون من الجزائر، فرنسا وتركيا بأسعار الجملة والتجزئة.",
		heroSlide3Label: "الأواني وأدوات المطبخ",
		heroSlide3Title: "أرقى الأواني وتجهيزات المطبخ العصرية",
		heroSlide3Sub: "تشكيلات مختارة للمحلات والبيوت مع توصيل منظم إلى جميع الولايات (69 ولاية) والتوصيل الدولي.",
		heroSlide4Label: "المنزل والديكور",
		heroSlide4Title: "لمسات ديكور عالمية تزيّن كل بيت ومتجر",
		heroSlide4Sub: "اكتشف محلات الديكور والتأثيث المؤجرة داخل المول.",
		motionPaused: "الحركة متوقفة",
		pause: "إيقاف",
		play: "تشغيل",
		statsPavilions: "5 أجنحة دولية",
		statsShopsSuffix: "محلاً مؤجراً",
		statsProductsSuffix: "موديلاً متوفراً",
		statsShipping: "توصيل داخلي ودولي",
		heroPavilionsEyebrow: "أجنحة هاجر مول العالمية",
		heroChoosePavilionAria: "اختيار جناح المول",
		shopsCountUnit: "محلات",
		pavilion_all: "الكل",
		pavilion_dz: "الجناح الجزائري",
		pavilion_cn: "الجناح الصيني",
		pavilion_tr: "الجناح التركي",
		pavilion_fr: "الجناح الفرنسي",
		pavilion_tn: "الجناح التونسي",
		searchPlaceholder: "ابحث عن منتج، محل، أو بصورة...",
		searchInputAria: "ابحث عن منتج، محل، أو بصورة",
		searchClear: "مسح البحث",
		searchImagePreviewAlt: "معاينة البحث بالصورة",
		searchRemoveImage: "إزالة الصورة المرفوعة",
		searchCameraAria: "البحث بالصورة أو الكاميرا",
		searchCameraTitle: "اختر صورة من الهاتف أو التقط صورة",
		searchResultsAria: "نتائج البحث الفورية",
		searchImageMatchHeader: "نتائج مطابقة للصورة (أولوية لمحلات VIP)",
		searchClose: "إغلاق",
		searchMatchingShops: "المحلات المطابقة",
		searchMatchingProducts: "المنتجات المطابقة",
		enterShop: "دخول المحل",
		showAll: "عرض الكل",
		vipBadge: "VIP",
		vipShopBadge: "محل VIP مميز",
		rentedShopsTitle: "المحلات المؤجرة في المول",
		pavilionShopsPrefix: "محلات",
		showAllPavilionShops: "عرض كل محلات الجناح",
		rentShopIn: "أجّر محلاً في",
		modelsCountSuffix: "موديلات",
		addingProductsSoon: "قيد إضافة المنتجات",
		newShopTag: "محل جديد",
		merchantLabel: "التاجر:",
		ordinaryDeliveryAlt: "توصيل عادي",
		sharedDeliveryAlt: "توصيل تشاركي",
		allPavilionProducts: "منتجات كل الأجنحة",
		productsOfShop: "منتجات",
		productCollectionTitle: "تشكيلة المنتجات",
		clearShopFilter: "إلغاء تحديد المحل",
		clearStoryFilter: "إلغاء تصفية القصص",
		availableModelsSuffix: "موديلاً متاحاً للعرض",
		emptyNewShopTitle: "هذا المحل الجديد جاهز لإضافة منتجاته قريباً",
		emptyComingSoon: "قريباً",
		emptyNotFoundTitle: "لم نجد موديلاً مطابقاً",
		emptyNotFoundSub: "جرّب اسماً آخر أو كوداً مختلفاً، أو تصفّح كل أجنحة المول.",
		showAllProductsAndPavilions: "عرض كل المنتجات والأجنحة",
		loadMoreModels: "عرض موديلات أكثر",
		remainingSuffix: "متبقية",
		outOfStock: "نفدت الكمية",
		currentlyUnavailable: "غير متوفر حالياً",
		remainingPiecesPrefix: "متبقي",
		pieceUnit: "قطعة",
		kgUnit: "كغ",
		deliveryLabel: "التوصيل:",
		addShort: "أضف",
		soldOutShort: "نفذ",
		addToCartAriaPrefix: "إضافة",
		addToCartAriaSuffix: "إلى السلة",
		favAddAria: "إضافة إلى المفضلة",
		favRemoveAria: "إزالة من المفضلة",
		value1Title: "5 أجنحة دولية",
		value1Text: "الجزائر، الصين، تركيا، فرنسا وتونس",
		value2Title: "تأجير محلات مرن",
		value2Text: "اعرض بضاعتك واستقبل طلباتك فوراً",
		value3Title: "جميع الولايات والتوصيل الدولي",
		value3Text: "تغطية 69 ولاية جزائرية وتوصيل دولي منظم",
		stepsEyebrow: "نظام تأجير المحلات في هاجر مول العالمي",
		stepsTitle: "ابدأ تجارتك في ثلاث خطوات",
		step1Badge: "الخطوة الأولى",
		step1Title: "اختر جناحك وباقة الإيجار",
		step1Text: "حدّد الجناح المناسب لتجارتك (الجزائر، الصين، تركيا، فرنسا أو تونس) واختر الباقة المناسبة.",
		step2Badge: "الخطوة الثانية",
		step2Title: "اعرض منتجاتك للزبائن",
		step2Text: "يظهر محلك مباشرة داخل جناح بلدك مع تفاصيل السعر بالجملة أو التجزئة وكود كل منتج.",
		step3Badge: "الخطوة الثالثة",
		step3Title: "استقبل الطلبيات عبر واتساب",
		step3Text: "يتسوق الزبائن والتجار من محلك وتصلك طلبياتهم منسّقة وجاهزة للتأكيد والشحن.",
		bookShopNow: "احجز محلك الآن في المول",
		footerDesc: "مول تجاري عالمي يجمع التجار والموردين من الجزائر، الصين، تركيا، فرنسا وتونس تحت سقف واحد بنظام تأجير محلات مرن وطلبات مباشرة عبر واتساب.",
		footerSections: "أقسام المول",
		allProducts: "كل المنتجات",
		rentForMerchants: "تأجير محل للتجار",
		mallWhatsapp: "واتساب إدارة المول",
		footerHelpTitle: "للاستفسار وتأجير المحلات",
		footerDeliveryNote: "التوصيل متاح إلى جميع ولايات الجزائر الـ69 مع التوصيل الدولي إلى تونس، فرنسا وتركيا. يتم تأكيد الحجوزات والطلبات عبر واتساب.",
		rights: "© 2026 هاجر مول العالمي. جميع الحقوق محفوظة.",
		admin: "إدارة المول",
		openFavoritesAria: "فتح المفضلة",
		openCartAria: "فتح سلة الطلب",
		cartDesc: "يُحسب وزن الشحنة وتكلفة التوصيل ومدته تلقائياً حسب بلد التوصيل.",
		cartEmptyTitle: "سلتك بانتظار اختياراتك",
		cartEmptySub: "أضف الموديلات بالسيري، وستجد هنا كل الكميات والوزن وتكلفة الشحن تلقائياً.",
		browseCollection: "تصفح التشكيلة",
		seriesWord: "سيري",
		seriesPluralWord: "السيريات",
		piecesPluralWord: "القطع",
		weightWord: "الوزن",
		destinationCountryLabel: "بلد التوصيل",
		selectDestinationPlaceholder: "اختر بلد التوصيل لحساب الشحن",
		noSharedShippingRoute: "لا يوجد بلد شحن مشترك لكل المنتجات في السلة.",
		smartLightParcelTitle: "شحن ذكي للطرود الخفيفة",
		smartHeavyParcelTitle: "شحن دولي للطرود الكبيرة",
		estimatedDurationLabel: "المدة المتوقعة:",
		carrierLabel: "شركة الشحن",
		shippingCostLabel: "تكلفة الشحن",
		estimatedTimeLabel: "المدة التقديرية",
		shippingUnavailableNow: "غير متاح للشحن حالياً",
		intlPaymentOptionsTitle: "خيارات الدفع للطلبات الدولية",
		productsSubtotalLabel: "مجموع المنتجات",
		deliveryShortLabel: "التوصيل",
		grandTotalLabel: "المجموع الكلي",
		proceedCheckout: "إتمام معلومات الطلب",
		chooseAvailableCountryFirst: "اختر بلد توصيل متاح أولاً",
		myFavoritesTitle: "موديلاتي المفضلة",
		myFavoritesDesc: "احتفظ باختياراتك وارجع إليها في أي وقت.",
		noFavoritesTitle: "لا توجد موديلات محفوظة",
		noFavoritesSub: "اضغط على القلب في بطاقة أي موديل ليظهر هنا.",
		discoverCollection: "اكتشف التشكيلة",
		addedPieceToast: "أُضيفت حبة واحدة إلى السلة",
		addedSeriesToast: "أُضيف سيري واحد إلى السلة",
		addOnePiece: "أضف حبة واحدة",
		addOneSeries: "أضف سيري واحد",
		productDetailsPrefix: "تفاصيل",
		quickViewIntro: "موديل مختار ضمن هاجر مول العالمي، متوفر للطلب المباشر حسب المقاسات والألوان الموضحة.",
		availableStockPrefix: "المتوفر:",
		fabricTypeLabel: "نوع القماش",
		seriesPiecesLabel: "قطع السيري",
		piecesCountSuffix: "قطع",
		availableColorsLabel: "الألوان المتوفرة",
		seriesSizesLabel: "تفاصيل السيري والمقاسات",
		originCountryLabel: "بلد الإرسال",
		weightPerPieceLabel: "الوزن / قطعة",
		shippingAvailableToLabel: "الشحن المتاح",
		algeriaDeliveryMethodLabel: "طريقة التوصيل داخل الجزائر",
		chooseCountryForShippingCalc: "اختر بلد التوصيل لحساب تكلفة الشحن حسب الوزن والمدة.",
		piecePriceLabel: "سعر الحبة",
		seriesPriceLabel: "سعر السيري",
		piecesCountInputLabel: "عدد القطع",
		seriesCountInputLabel: "عدد السيريات",
		totalPiecesWeightLabel: "إجمالي القطع / الوزن",
		chooseCountryFirst: "اختر بلد التوصيل أولاً",
		addToOrderCart: "أضف إلى سلة الطلب",
		canEditQtyBeforeOrder: "يمكنك تعديل الكميات قبل إرسال الطلب",
		addedModelToast: "أُضيف الموديل إلى السلة",
		trackShipmentTitle: "تتبع شحنتك",
		trackShipmentDesc: "أدخل رقم الطلب (HH-...) أو رقم التتبع (HJM-...) للاطلاع على حالة الشحنة وشركة التوصيل.",
		searchBtn: "بحث",
		shipmentNotFound: "لم يتم العثور على الشحنة",
		trackingNumberLabel: "رقم التتبع",
		awaitingTravelerTitle: "بانتظار مسافر/سائق",
		awaitingTravelerDesc: "تم نشر طلبيتك في شبكة النقل التشاركي وسيتم تأكيد الانطلاق فور ارتباط مسافر أو سائق بالمسار.",
		orderNumberLabel: "رقم الطلب",
		weightDurationLabel: "الوزن / المدة",
		intlPaymentStatusTitle: "حالة الدفع (شحن دولي)",
		orderInfoTitle: "معلومات الطلبية",
		orderInfoDesc: "أدخل معلومات الزبون وعنوان التوصيل حسب بلدك. الأسعار تُحسب تلقائياً بالخادم بعملة",
		estimatedWeightLabel: "الوزن التقديري للشحنة",
		shippingPriceLabel: "سعر التوصيل",
		customerOrShopNameLabel: "اسم الزبون أو المحل",
		phoneLabel: "رقم الهاتف",
		intlPhoneLabel: "رقم الهاتف الدولي",
		blockedPhoneAlert: "هذا الرقم محظور من تقديم طلبات جديدة. تواصل مع إدارة المول للاستفسار.",
		duplicateOrderAlert: "تنبيه: تم تسجيل طلب سابق بنفس الرقم خلال آخر 24 ساعة",
		wilayaDzLabel: "الولاية (69 ولاية جزائرية)",
		selectWilayaPlaceholder: "اختر ولاية من الولايات الـ 69",
		communeLabel: "البلدية",
		selectCommunePlaceholder: "اختر البلدية أو اكتبها بالأسفل",
		wilayaTnLabel: "الولاية (24 ولاية تونسية)",
		selectTnWilayaPlaceholder: "اختر ولاية من الولايات الـ 24",
		cityLabel: "المدينة",
		districtLabel: "الحي / المنطقة",
		postalCodeLabel: "الرمز البريدي",
		paymentMethodLabel: "طريقة الدفع",
		codLabel: "الدفع عند الاستلام",
		manualConfirmPaymentLabel: "تأكيد يدوي من المدير",
		intlPaymentOrderLabel: "طريقة الدفع للطلبية الدولية",
		abandonedCartConsent: "أوافق على حفظ بيانات السلة والهاتف مؤقتاً لمساعدتي في إتمام طلبي لاحقاً في حال لم أُكمل التأكيد الآن (يمكن للإدارة حذفه في أي وقت).",
		abandonedCartSaved: "تم حفظ السلة بموافقتك لمتابعة الطلب.",
		submittingOrder: "جارٍ تسجيل الطلب...",
		submitManualConfirmOrder: "إرسال الطلب للتأكيد اليدوي",
		confirmCodOrder: "تأكيد الطلب (الدفع عند الاستلام)",
		orderSecurityNote: "تُرسل تفاصيل الطلب إلى إدارة هاجر مول العالمي فقط.",
		orderSuccessTitle: "تم تسجيل طلبيتك بنجاح",
		trackShipmentNow: "تتبع الشحنة الآن",
		sendOrderWhatsapp: "إرسال الطلبية كاملة عبر واتساب",
		printReceipt: "طباعة الوصل",
		openShopSuccessTitle: "تم حجز محلك في المول بنجاح",
		merchantRentalSystemLabel: "نظام تأجير المحلات للتجار",
		openShopModalTitle: "افتح محلك في هاجر مول العالمي",
		openShopModalDesc: "اختر جناح بلدك وباقة الإيجار المناسبة ليظهر محلك فوراً أمام آلاف الزبائن والتجار.",
		shopNameLabel: "اسم المحل",
		merchantFullNameLabel: "اسم التاجر / الشركة",
		phoneWhatsappLabel: "رقم الهاتف / واتساب",
		cityOrWilayaLabel: "المدينة / الولاية",
		requiredPavilionLabel: "الجناح المطلوب",
		mainCategoryLabel: "القسم الرئيسي",
		shopSpecialtyLabel: "تخصص المحل",
		chooseRentalPlanLabel: "اختر باقة الإيجار",
		shopShortDescLabel: "وصف مختصر للمحل (اختياري)",
		confirmOpenShop: "تأكيد فتح المحل",
		cancel: "إلغاء",
		sendRentalWhatsapp: "إرسال تأكيد الإيجار عبر واتساب",
		viewShopInMall: "استعراض المحل في المول",
		openShopPendingSuccessTitle: "تم استلام طلبك بنجاح، سيتم تفعيل محلك بعد موافقة الإدارة",
		openShopUsernameLabel: "اسم المستخدم للدخول",
		openShopUsernamePlaceholder: "مثال: boutique_noor",
		openShopPasswordLabel: "كلمة السر (8 أحرف على الأقل)",
		openShopPasswordHint: "ستُستخدم هذه البيانات لتسجيل الدخول من «دخول التجار» بعد تفعيل محلك.",
		showPasswordAria: "إظهار كلمة السر",
		hidePasswordAria: "إخفاء كلمة السر",
		openShopSubmittingLabel: "جارٍ إرسال الطلب وتسجيل الحساب...",
		merchantLoginBtn: "دخول التجار",
		merchantPortalTitle: "بوابة التجار — هاجر مول العالمي",
		merchantPortalSub: "سجّل الدخول بحساب محلك لإدارة المنتجات والطلبيات والفواتير.",
		pendingRequestsTitle: "طلبات المحلات المعلقة",
		pendingRequestsEmpty: "لا توجد طلبات محلات معلقة حالياً.",
		pendingBadge: "بانتظار الموافقة",
		approveShopBtn: "تفعيل",
		rejectShopBtn: "رفض / تعطيل",
		registeredAtLabel: "تاريخ الطلب:",
		planWord: "الباقة:",
		locationWord: "الموقع:",
		freePriceLabel: "مجانية (0 دج)",
		welcomeGiftBadge: "هدية ترحيبية",
		freeBadge: "مجانية",
		openShopSubmitBtn: "إرسال طلب فتح المحل",
		trialEndsPrefix: "تجريبي — ينتهي في",
		trialExpiredBadge: "منتهية التجربة",
		expiredTrialsTitle: "المحلات المنتهية تجربتها",
		extendTrialBtn: "تمديد",
		upgradePaidPlanBtn: "ترقية إلى باقة مدفوعة",
		upgradeToMonthlyBtn: "ترقية إلى الباقة الشهرية",
		upgradeToLifetimeBtn: "ترقية إلى الباقة التأسيسية",
		deliveredSalesLabel: "إجمالي المبيعات المسلَّمة",
		trialExpiredBanner: "انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار",
		trialReadOnlyNote: "لوحة التحكم في وضع قراءة فقط — لا تُحذف بياناتك أو منتجاتك أو صورك.",
		freePlanLimitReached: "وصلت للحد الأقصى للباقة المجانية، قم بالترقية لإضافة المزيد",
		planLimitCounterPrefix: "حد الباقة:",
		adminPortalTitle: "بوابة الإدارة — هاجر مول العالمي",
		adminPortalSub: "لوحة صاحب المول معزولة كلياً عن لوحات المحلات وبيانات زبائنها وطلبياتها.",
		previewModeBadge: "وضع المعاينة التجريبي",
		previewModeDesc: "الدخول المباشر متاح في المعاينة فقط ببيانات تجريبية، وتبقى الصفحة مغلقة بكلمة سر في النسخة المنشورة.",
		mallOwnerTab: "صاحب المول",
		shopDashboardTab: "لوحة المحل",
		previewDirectEntryHint: "يمكنك الدخول مباشرة إلى لوحة صاحب المول دون كلمة سر داخل المعاينة.",
		enteringLoader: "جارٍ الدخول...",
		enterMallOwnerDashboard: "دخول مباشر إلى لوحة صاحب المول",
		setupAdminPasswordHint: "اختر كلمة سر الإدارة (8 أحرف على الأقل) لحماية لوحة صاحب المول في النسخة المنشورة.",
		newAdminPasswordLabel: "كلمة سر الإدارة الجديدة",
		confirmPasswordLabel: "تأكيد كلمة السر",
		savePasswordAndEnter: "حفظ كلمة السر ودخول صاحب المول",
		adminPasswordLabel: "كلمة سر الإدارة",
		mallOwnerIsolationNote: "صاحب المول يرى قائمة المحلات، إدارتها، والعمولات فقط دون أي طلبيات أو زبائن أو منتجات.",
		verifyingLoader: "جارٍ التحقق...",
		enterAsMallOwner: "دخول صاحب المول",
		staffUsernameLabel: "اسم مستخدم المحل (مدير / موظف / محاسب)",
		passwordLabel: "كلمة المرور",
		enterShopDashboard: "دخول إلى لوحة المحل",
		backToStore: "العودة إلى المتجر",
		openingDashboardLoader: "جارٍ فتح لوحة الإدارة...",
		mallOwnerHeaderBadge: "صاحب المول · عزل كامل مفعّل",
		mallStorefrontLink: "واجهة المول",
		logout: "تسجيل الخروج",
		ownerEyebrow: "إدارة المحلات والعمولات",
		ownerTitle: "لوحة صاحب المول",
		ownerSubtitle: "أضف المحلات، أنشئ حسابات مدرائها، حدّد العمولات، وتابع المستحق والمدفوع والباقي تلقائياً. بيانات طلبيات وزبائن ومنتجات وديون كل محل معزولة تماماً داخل لوحته الخاصة.",
		refresh: "تحديث",
		addNewShop: "إضافة محل جديد",
		totalDueCommissions: "مجموع العمولات المستحقة",
		totalDueCommissionsNote: "تُحسب تلقائياً في الخادم من المسلَّم وتُلغى عند الإرجاع",
		totalPaidCommissions: "مجموع العمولات المدفوعة",
		totalPaidCommissionsNote: "إجمالي المقبوضات المسجلة من المحلات",
		totalRemainingCommissions: "مجموع العمولات الباقية",
		totalRemainingCommissionsNote: "المستحق مطروحاً منه المدفوع",
		shopsListTitle: "قائمة المحلات",
		loadingShops: "جارٍ تحميل قائمة المحلات...",
		noShopsYet: "لا توجد محلات بعد. اضغط «إضافة محل جديد» لإضافة أول محل وإنشاء حساب مديره.",
		activeStatus: "مفعّل",
		suspendedStatus: "موقوف",
		commissionLabel: "العمولة:",
		percentOfDelivered: "% من المسلَّم",
		fixedPerDeliveredOrder: "لكل طلبية مسلّمة",
		managerLabel: "صاحب المحل:",
		noManagerYet: "بدون حساب صاحب محل بعد",
		referralCodeLabel: "كود الإحالة:",
		activeShortLabel: "نشط",
		discount30ActiveLabel: "خصم 30% مفعل",
		fullSubscriptionLabel: "اشتراك كامل",
		dueLabel: "المستحقة",
		paidLabel: "المدفوعة",
		remainingLabel: "الباقية",
		suspendAction: "إيقاف",
		activateAction: "تفعيل",
		vipEnabled: "VIP مفعّل",
		enableVip: "تفعيل VIP",
		paidThisMonth: "مدفوع هذا الشهر",
		unpaidThisMonth: "غير مدفوع",
		commissionBtn: "العمولة",
		updateManagerBtn: "تحديث صاحب المحل",
		createManagerBtn: "إنشاء صاحب محل",
		recordPaymentBtn: "تسجيل دفعة",
		paymentHistoryBtn: "سجل الدفعات",
		addShopDialogTitle: "إضافة محل جديد وإنشاء حساب صاحبه",
		addShopDialogDesc: "لكل محل بياناته ومنتجاته وطلبياته وإعداداته المعزولة تماماً داخل لوحته الخاصة.",
		shopPhoneLabel: "هاتف المحل",
		pavilionFieldLabel: "الجناح",
		cityOptionalLabel: "المدينة (اختياري)",
		inviterReferralCodeLabel: "كود الإحالة الداعي (اختياري)",
		enableVipCheckbox: "تفعيل عضوية VIP للمحل",
		commissionTypeLabel: "نوع العمولة",
		commissionTypePercentage: "نسبة مئوية (%) من المسلَّم",
		commissionTypeFixed: "مبلغ ثابت لكل طلبية مسلّمة",
		percentageLabel: "النسبة (%)",
		amountLabel: "المبلغ",
		shopManagerAccountHeading: "حساب صاحب المحل",
		managerDisplayNameLabel: "اسم صاحب المحل",
		englishUsernameLabel: "اسم المستخدم (إنجليزي)",
		password8CharsLabel: "كلمة المرور (8 أحرف على الأقل)",
		createShopAndManagerBtn: "إنشاء المحل وحساب صاحبه",
		editCommissionTitle: "تعديل عمولة",
		editCommissionDesc: "تُحسب العمولة تلقائياً في الخادم عند تسليم الطلبية وتُلغى تلقائياً عند إرجاعها.",
		calculationMethodLabel: "طريقة الحساب",
		currencyLabel: "العملة",
		saveCommissionBtn: "حفظ العمولة",
		managerAccountTitle: "حساب صاحب المحل",
		managerAccountDesc: "هذا الحساب يرى ويدير بيانات هذا المحل فقط، ولا يمكنه الوصول لأي محل آخر.",
		newPassword8PlusLabel: "كلمة مرور جديدة (8 أحرف+)",
		saveManagerBtn: "حفظ بيانات صاحب المحل",
		recordCommissionPaymentTitle: "تسجيل دفعة عمولة",
		currentRemainingLabel: "الباقي حالياً:",
		paidAmountLabel: "المبلغ المدفوع",
		noteOptionalLabel: "ملاحظة (اختياري)",
		confirmPaymentBtn: "تأكيد تسجيل الدفعة",
		paymentHistoryTitle: "سجل دفعات العمولة",
		paymentHistoryDesc: "يعرض المبالغ المدفوعة وتواريخها فقط دون أي تفاصيل طلبيات أو زبائن.",
		loadingGeneric: "جارٍ التحميل...",
		noCommissionPaymentsYet: "لا توجد دفعات عمولة مسجلة لهذا المحل بعد.",
		mallShortLink: "المول",
		shopDashboardEyebrow: "لوحة تحكم المحل • بياناتك محمية وخاصة",
		shopAdminFallbackTitle: "إدارة المحل",
		shopDashboardSubtitle: "أدر منتجاتك، الطلبات، فواتير Bon de Vente 80mm، ملصقات Bordereau، ديون الزبائن، وإعدادات التتبع والشحن الخاصة بمحلك فقط.",
		newSaleBtn: "بيع جديد",
		addModelBtn: "إضافة موديل",
		tabProducts: "موديلات المحل",
		tabOrders: "الطلبات والفواتير",
		tabCustomers: "الزبائن والديون",
		tabShipping: "الشحن الدولي",
		tabReports: "التقارير والمخزون",
		tabSecurity: "الحظر والمتروكة",
		tabPixels: "الربط والإحصائيات",
		tabStaff: "موظفو المحل",
		kpiShopModels: "موديلات محلك",
		kpiVisibleInStore: "ظاهرة في المتجر",
		kpiOutOfStock: "نفذت كميتها",
		visibleStatus: "ظاهر",
		hiddenStatus: "مخفي",
		copyLandingLink: "نسخ رابط صفحة الهبوط",
		editBtn: "تعديل",
		hideBtn: "إخفاء",
		showBtn: "إظهار",
		advancedIntlShippingTools: "أدوات الشحن الدولي والنقل التشاركي المتقدمة",
		dailySummaryAria: "الملخص اليومي",
		salesToday: "مبيعات اليوم",
		ordersTodaySuffix: "طلب اليوم",
		collectedToday: "المقبوض اليوم",
		paymentsToday: "دفعات اليوم",
		totalDebts: "إجمالي الديون",
		onCustomers: "على الزبائن",
		ordersSourceLabel: "مصدر الطلبات",
		sourceFacebook: "فيسبوك",
		sourceTiktok: "تيك توك",
		sourceDirect: "مباشر",
		referralCardAria: "نظام الإحالة والخصم الشهري 30%",
		continuousReferralBadge: "نظام الإحالة المستمر",
		referralMotivationalHeadline: "ادعُ 3 محلات واحصل على خصم 30% شهرياً طوال فترة اشتراكهم معنا!",
		yourReferralCode: "كود الإحالة الخاص بك",
		copyCodeBtn: "نسخ الكود",
		referralCongratsPrefix: "تهانينا! خصم 30% مفعّل على فاتورتك لشهر",
		insteadOf: "بدلاً من",
		invitedShopSlotPrefix: "المحل المدعو #",
		referralSlotQualified: "نشط / مدفوع هذا الشهر",
		referralSlotSuspended: "موقوف حالياً",
		referralSlotUnpaid: "بانتظار تسديد اشتراك الشهر",
		referralSlotEmpty: "بانتظار تسجيل محل بكودك",
		activeBadge: "نشط",
		inactiveBadge: "غير نشط",
		customersLedgerTitle: "سجل الزبائن والديون والدفعات",
		customersLedgerDesc: "تابع رصيد كل زبون (Solde)، فواتيره (Bon de Vente)، ودفعاته (Versements) وتواريخها — تُحسب في الخادم فقط.",
		searchNamePhonePlaceholder: "بحث بالاسم أو الهاتف...",
		loadingCustomers: "جارٍ تحميل سجلات الزبائن...",
		noCustomersYet: "ستظهر سجلات الزبائن والديون هنا تلقائياً فور تسجيل أول طلبية أو فاتورة.",
		currentBalanceLabel: "الرصيد الحالي (Solde)",
		paymentAmountPlaceholder: "مبلغ الدفعة (Versement)",
		recordVersementBtn: "تسجيل دفعة",
		invoicesPaymentsLog: "سجل الفواتير والدفعات",
		saleInvoiceLabel: "فاتورة بيع",
		versementLabel: "دفعة (Versement)",
		balanceAdjustmentLabel: "تعديل رصيد",
		staffPanelTitle: "حسابات الموظفين والصلاحيات",
		staffPanelDesc: "أنشئ حسابات منفصلة بكلمات مرور مشفرة على الخادم: المدير العام (صلاحية كاملة)، موظف الطلبيات (الطلبات وطباعة الوصل والـ Bordereau فقط)، والمحاسب (الديون والدفعات والملخص اليومي فقط).",
		staffNameLabel: "اسم الموظف",
		rolePermissionLabel: "الدور والصلاحية",
		createAccountBtn: "إنشاء حساب",
		noStaffYet: "لا توجد حسابات موظفين إضافية بعد. استخدم النموذج أعلاه لإضافة موظف طلبيات أو محاسب.",
		disableBtn: "تعطيل",
		enableBtn: "تفعيل",
		disabledStatus: "معطّل",
		sheetsTitle: "ربط Google Sheets (Apps Script Webhook)",
		sheetsDesc: "أضف رابط نشر Google Apps Script الرسمي لحفظ كل طلبية جديدة تلقائياً مع مصدرها (فيسبوك / تيك توك / مباشر). يبقى الرابط محفوظاً في الخادم فقط.",
		connectedBadge: "متصل",
		saveLinkBtn: "حفظ الرابط",
		testConnectionBtn: "اختبار الاتصال",
		ordersWorkbenchTitle: "إدارة الطلبات، الوصل الحراري (80mm)، وملصقات التوصيل",
		ordersWorkbenchDesc: "غيّر حالة الطلب بنقرة واحدة، اطبع Bon de Vente 80mm، أو حدد عدة طلبات لطباعة ملصقات Bordereau مع رمز QR دفعة واحدة.",
		printBatchBordereau: "طباعة ملصقات Bordereau",
		loadingOrders: "جارٍ تحميل الطلبات...",
		noOrdersYet: "لا توجد طلبات مسجلة حالياً",
		noOrdersSub: "فور إرسال طلب من المتجر أو من صفحة هبوط أحد المنتجات سيظهر هنا مباشرة.",
		sourcePrefix: "المصدر:",
		directPosBadge: "بيع مباشر · بلا عمولة المول",
		duplicate24hBadge: "مكرر 24س",
		receipt80mmBtn: "وصل 80mm",
		bordereauLabelBtn: "ملصق Bordereau",
		syncedSheets: "مزامن مع Sheets",
		resyncSheets: "إعادة مزامنة Sheets",
		sendToSheets: "إرسال إلى Sheets",
		intlOrdersTrackingTitle: "الطلبات الدولية وتتبع الشحنات",
		intlOrdersTrackingDesc: "أدر رقم التتبع، شركة الشحن، حالة الشحنة، وطريقة الدفع المعتمدة للطلبات الدولية.",
		refreshListBtn: "تحديث القائمة",
		shippingRoutesTitle: "جدول مسارات الشحن الدولي والمحلي",
		shippingRoutesDesc: "عدّل شركة الشحن، السعر الأساسي + السعر لكل كغ، العملة، المدة، وحالة التفعيل أو شمول الجمارك وتوصيل المسافرين.",
		intlRouteTag: "مسار دولي (تأكيد يدوي)",
		domesticDeliveryTag: "توصيل داخلي",
		customsIncludedBadge: "الجمارك مشمولة",
		customsExcludedBadge: "الجمارك غير مشمولة",
		travelerEnabledBadge: "توصيل المسافرين: مفعّل",
		travelerDisabledBadge: "توصيل المسافرين: متوقف",
		basePriceLabel: "السعر الأساسي",
		pricePerKgLabel: "السعر لكل كغ",
		estimatedDeliveryDurationLabel: "مدة التوصيل التقديرية",
		saveRouteBtn: "حفظ المسار",
		productShippingSettingsTitle: "إعدادات الشحن لكل منتج",
		productShippingSettingsDesc: "حدد لكل منتج: بلد الإرسال، البلدان المسموح الشحن إليها، والوزن التقديري للقطعة الواحدة (كغ).",
		searchCodeNamePlaceholder: "بحث بالكود أو الاسم...",
		productOriginLabel: "دولة المنتج (الإرسال)",
		allowedCountriesLabel: "الدول المسموح الشحن إليها",
		saveBtn: "حفظ",
		blockPhoneBtn: "حظر الرقم",
		publishSharedBtn: "نشر في النقل التشاركي",
		publishedSharedBtn: "تم النشر: بانتظار مسافر/سائق",
		saveUpdateBtn: "حفظ التحديث",
		reportsTitle: "تقارير المبيعات والأرباح والمخزون",
		reportsDesc: "ملخص الأرباح (المبيعات − تكلفة الشراء) حسب القسم والعملة، مع تصدير CSV عربي جاهز لـ Excel.",
		exportOrdersCsvBtn: "تصدير الطلبات CSV",
		exportInventoryCsvBtn: "تصدير المخزون والأرباح CSV",
		activeOrdersKpi: "الطلبات النشطة",
		netProfitKpi: "إجمالي الربح الصافي التقديري",
		outOfStockKpi: "منتجات نفدت كميتها",
		abandonedBlockedKpi: "سلات متروكة / أرقام محظورة",
		salesByCurrencyTitle: "إجمالي المبيعات حسب العملة",
		salesByCategoryTitle: "المبيعات والأرباح حسب القسم والعملة",
		stockByCategoryTitle: "ملخص المخزون حسب القسم",
		inventoryMgmtTitle: "إدارة المخزون وتكلفة الشراء لكل منتج",
		blockedPhonesTitle: "قائمة الأرقام المحظورة",
		unblockBtn: "فك الحظر",
		abandonedCartsTitle: "الطلبات المتروكة بموافقة الزبائن",
		pixelsTitle: "إعدادات Meta Pixel و TikTok Pixel",
		saveSettingsBtn: "حفظ الإعدادات",
		refreshBtn: "تحديث",
		noteOptionalPlaceholder: "ملاحظة (اختياري)...",
		webhookUrlLabel: "رابط Webhook (HTTPS · script.google.com)",
		staffNamePlaceholder: "أحمد / سارة",
		currencyUnitDzd: "دج",
		returnedShortBtn: "مرتجع",
		selectOrderAriaPrefix: "تحديد الطلب",
		noIntlOrdersYet: "لا توجد طلبات مسجلة حالياً في الذاكرة التشغيلية",
		noIntlOrdersSub: "فور إرسال أي طلب جديد من المتجر سيظهر هنا تلقائياً برقم تتبع وحالة شحنة قابلة للتحديث.",
		intlManualBadge: "شحن دولي — تأكيد يدوي (لا دفع عند الاستلام)",
		domesticCodBadge: "توصيل داخلي — دفع عند الاستلام",
		stockDeductedBadge: "مخصوم من المخزون",
		weightLabel: "الوزن",
		trackingNumberFieldLabel: "رقم التتبع",
		carrierFieldLabel: "شركة الشحن",
		shipmentStatusFieldLabel: "حالة الشحنة",
		paymentMethodNoteLabel: "طريقة الدفع (ملاحظة للزبون)",
		paymentMethodPlaceholder: "تحويل بنكي / BaridiMob / Wise...",
		enabledBadge: "مفعّل",
		disabledBadge: "موقوف",
		autoPlaceholder: "تلقائي",
		showingFirst30Note: "يتم عرض أول 30 منتجاً — استخدم مربع البحث للوصول السريع لأي موديل.",
		pixelsDesc: "أدخل معرّفات التتبع الرسمية فقط. يتم تتبع أحداث عرض المنتج، الإضافة للسلة، بدء الطلب، وإتمام الشراء تلقائياً.",
		metaPixelIdLabel: "معرّف Meta Pixel (Facebook / Instagram)",
		tiktokPixelIdLabel: "معرّف TikTok Pixel",
		pixelsSecurityNote: "يتم التحقق من صيغة المعرّفات على الخادم لمنع أي أكواد غير مصرح بها.",
		blockedPhonesDesc: "يُمنع أي رقم في هذه القائمة من إرسال طلبات جديدة تلقائياً عبر الخادم.",
		blockReasonPlaceholder: "سبب الحظر (مثال: طلبات وهمية متكررة)",
		noBlockedPhones: "لا توجد أرقام محظورة حالياً.",
		abandonedCartsDesc: "تظهر هنا فقط السلات التي وافق أصحابها صراحةً على حفظها للمتابعة قبل إتمام الطلب.",
		noAbandonedCarts: "لا توجد سلات متروكة محفوظة حالياً.",
		estimatedValueLabel: "القيمة التقديرية",
		pieceUnitWord: "قطعة",
		noSalesYet: "لا توجد مبيعات مسجلة بعد — بمجرد تأكيد أول طلب سيظهر التفصيل هنا تلقائياً.",
		ordersCol: "الطلبات",
		unitsCol: "القطع المباعة",
		piecesShortCol: "القطع",
		salesCol: "المبيعات",
		profitCol: "الربح",
		categoryCol: "القسم",
		currencyCol: "العملة",
		estCostCol: "التكلفة التقديرية (دج)",
		netProfitCol: "الربح الصافي (دج)",
		modelsCol: "الموديلات",
		totalUnitsCol: "إجمالي القطع",
		outOfStockCol: "نفدت الكمية",
		costValueCol: "قيمة المخزون بالتكلفة",
		inventoryNote: "ينقص المخزون تلقائياً عند تأكيد الطلب ويعود عند إلغائه، وتظهر شارة «نفدت الكمية» تلقائياً عند الصفر.",
		salePriceLabel: "سعر البيع",
		marginLabel: "الهامش",
		stockQtyCol: "المخزون (قطعة)",
		purchaseCostLabel: "تكلفة الشراء (دج)",
		productFormEditTitle: "تعديل",
		productFormAddTitle: "إضافة موديل جديد",
		productFormDesc: "أدخل تفاصيل الموديل والسيري كما ستظهر للزوار.",
		productCodeField: "كود الموديل",
		productNameField: "اسم الموديل",
		mainCategoryField: "الفئة الرئيسية",
		clothingSubcategoryField: "تصنيف الملابس",
		materialTypeField: "الخامة / النوع",
		fabricTypeField: "نوع القماش",
		saleModeField: "طريقة البيع",
		refUnitPriceField: "سعر القطعة المرجعي (دج)",
		piecesPerSeriesField: "عدد قطع السيري",
		retailPriceField: "سعر الحبة (دج)",
		wholesalePriceField: "سعر السيري كاملاً (دج)",
		sizesDetailsField: "تفاصيل السيري والمقاسات",
		colorsField: "الألوان",
		colorsHelpNote: "يمكن كتابة أسماء الألوان فقط، أو إضافة درجة اللون بعد نقطتين.",
		availabilityStatusField: "حالة التوفر",
		sortOrderField: "ترتيب الظهور",
		estWeightField: "الوزن التقديري (كغ)",
		estWeightHelp: "يُستخدم تلقائياً لاحتساب الشحن الدولي الذكي: أقل من 3 كغ عبر مسافر موثوق، و3 كغ فأكثر عبر DHL / Aramex.",
		storyHighlightsField: "ظهور الموديل في القصص",
		productImagesField: "صور الموديل",
		autoCompressHint: "يتم ضغط الصور تلقائياً قبل الرفع (حد أقصى 1280px)",
		takeCameraPhotoBtn: "التقط صورة بالكاميرا",
		uploadFromDeviceBtn: "رفع صورة من الجهاز",
		compressingLabel: "جارٍ الضغط...",
		uploadingLabel: "جارٍ الرفع...",
		pasteImageLinksPlaceholder: "أو ألصق رابط صورة https://... (رابطاً في كل سطر)",
		saveModelBtn: "حفظ الموديل",
		savingLabel: "جارٍ الحفظ...",
		cancelBtn: "إلغاء",
		bonDialogTitle: "وصل البيع الحراري — Bon de Vente (80mm)",
		bonDialogDesc: "معاينة وطباعة وصل 80mm بالمصطلحات الفرنسية مع حساب الرصيد تلقائياً ومشاركة PDF عبر واتساب.",
		preparingInvoiceLabel: "جارٍ تجهيز الفاتورة...",
		recordCustomerVersementLabel: "تسجيل دفعة الزبون (Versement)",
		paymentNotePlaceholder: "ملاحظة الدفعة (اختياري)...",
		print80mmBtn: "طباعة 80mm",
		pdfShareBtn: "PDF / مشاركة",
		openCustomerWhatsappBtn: "فتح محادثة واتساب للزبون",
		bordereauDialogTitle: "وصل التوصيل (Bordereau)",
		bordereauDialogDesc: "ملصق طرد جاهز للطباعة يتضمن المرسل، المستلم، الهاتف، العنوان، المبلغ المطلوب عند الاستلام، ورمز QR.",
		printAllPrefix: "طباعة الكل",
		printLabelBtn: "طباعة الملصق",
		labelSingular: "ملصق",
		labelPlural: "ملصقات",
		directSaleDialogTitle: "بيع جديد (بيع مباشر)",
		directSaleDialogDesc: "اختر المنتجات والكميات، أدخل المبلغ المدفوع، وسجّل الباقي ديناً عند الحاجة مع طباعة وصل 80mm وإنقاص المخزون تلقائياً.",
		searchModelPlaceholder: "ابحث باسم الموديل أو الكود (مثال: HH-01)...",
		loadingProductsLabel: "جارٍ تحميل المنتجات...",
		noMatchingProductsLabel: "لا توجد منتجات مطابقة.",
		selectedProductsLabel: "المنتجات المختارة",
		tapProductToAddNote: "اضغط على أي منتج بالأعلى لإضافته إلى الفاتورة.",
		customerNameField: "اسم الزبون",
		walkInCustomerPlaceholder: "زبون مباشر",
		customerPhoneField: "هاتف الزبون",
		optionalTag: "(اختياري)",
		wilayaAddressOptionalField: "الولاية / العنوان (اختياري)",
		posAddressPlaceholder: "بيع مباشر — المحل",
		grandTotalPosLabel: "المجموع الكلي (Total)",
		paidAmountPosLabel: "المبلغ المدفوع (Versement)",
		paidFullBtn: "خالص",
		fullCreditBtn: "آجل كامل",
		remainingDebtLabel: "الباقي (يُسجّل ديناً على الزبون)",
		confirmSalePrintBtn: "تأكيد البيع وطباعة الوصل 80mm",
		recordingSaleLabel: "جارٍ تسجيل البيع...",
		switchToWholesale: "جملة (تبديل)",
		switchToRetail: "تجزئة (تبديل)",
		availableShort: "متوفر:",
		outShort: "نفد",
		landingNotFoundTitle: "المنتج غير متوفر حالياً",
		landingNotFoundDesc: "تحقق من رابط الإعلان أو عد إلى المتجر.",
		backToStoreBtn: "العودة إلى المتجر",
		landingOrderRecorded: "تم تسجيل طلبك بنجاح",
		landingSubmitAnother: "تقديم طلب آخر",
		landingOrderNowTitle: "اطلب الآن في أقل من دقيقة",
		landingFastDelivery: "توصيل سريع 69 ولاية",
		landingCodBadge: "الدفع عند الاستلام",
		landingConfirmOrderBtn: "تأكيد الطلب الآن",
		landingConfirmingBtn: "جارٍ تأكيد الطلب...",
		landingOrderNowMobileBtn: "اطلب الآن",
		landingAvailableFast: "متوفر للشحن السريع",
		removeItem: "حذف",
		fullNameOrShop: "الزبون / المحل",
		phoneNumber: "رقم الهاتف",
		shippingCountry: "الدولة",
		wilaya: "الولاية",
		statusLabel: "الحالة",
		dateLabel: "تاريخ الطلب",
		statusOutOfStock: "نفدت الكمية",
		statusAvailable: "متوفر",
		mallBrandName: "هاجر مول العالمي",
		address: "العنوان",
		decreaseQty: "إنقاص الكمية",
		increaseQty: "زيادة الكمية",
		sendWhatsappOrder: "تأكيد الطلب عبر واتساب",
		perPiece: "للقطعة",
		perSeriesLabel: "للسيري",
		piecesCount: "قطع",
		buyRetail: "بالحبة",
		buyWholesale: "بالسيري (جملة)",
		fullName: "الاسم الكامل",
		customerNamePlaceholder: "مثال: أمينة بن علي",
		governorate: "الولاية (24)",
		commune: "البلدية",
		districtOrAddress: "الحي / العنوان",
		chooseCommune: "اختر البلدية...",
		quantityLabel: "الكمية",
		estimatedSubtotal: "المجموع التقديري",
		totalLabel: "المجموع",
		contactSeller: "تواصل مع البائع",
		demoBadge: "نموذج تجريبي",
		directChatSeller: "محادثة مباشرة مع البائع",
		chatInquiringProduct: "تستفسر عن هذا المنتج:",
		chatStartWith: "ابدأ المحادثة مع",
		chatPromptHint: "اكتب رسالتك أو أرسل صورة بالأسفل وسيرد عليك صاحب المحل مباشرة.",
		chatPlaceholder: "اكتب رسالتك هنا...",
		chatSendBtn: "إرسال",
		customsNoticeText: "الرسوم الجمركية غير مشمولة في السعر وقد تُضاف عند الاستلام حسب قوانين بلد التوصيل.",
		customsIncludedText: "الرسوم الجمركية مشمولة في هذا المسار حسب إعدادات الإدارة.",
		internationalPaymentNotice: "في الشحن الدولي لا يتوفر الدفع عند الاستلام — اختر طريقة الدفع الدولية بالأسفل وسيتم تأكيد الطلب من المدير.",
		offlineModeBanner: "أنت تتصفح النسخة المحفوظة بدون إنترنت",
		backOnlineBanner: "تم استعادة الاتصال بالإنترنت",
		installAppBtn: "تثبيت التطبيق للتصفح بدون نت",
		installIosBtn: "تثبيت على آيفون / آيباد",
		installIosTitle: "تثبيت هاجر مول العالمي على هاتفك",
		installIosStep1: "اضغط على زر المشاركة في متصفح Safari.",
		installIosStep2: "اختر إضافة إلى الشاشة الرئيسية (Add to Home Screen).",
		closeBtn: "إغلاق",
		authChatGateTitle: "سجّل دخولك لمراسلة البائع",
		authChatGateDesc: "التصفح والشراء متاحان بدون تسجيل. أنشئ حسابك بسرعة لتبدأ المحادثة وتحفظ رسائلك.",
		authTabSignUp: "حساب جديد",
		authTabSignIn: "تسجيل الدخول",
		authNameLabel: "الاسم الكامل",
		authNamePlaceholder: "مثال: أمينة بن علي",
		authEmailLabel: "البريد الإلكتروني",
		authEmailPlaceholder: "example@email.com",
		authPasswordLabel: "كلمة السر",
		authPasswordPlaceholder: "6 أحرف على الأقل",
		authSignUpSubmitBtn: "إنشاء الحساب وفتح المحادثة",
		authSignInSubmitBtn: "دخول وفتح المحادثة",
		authForgotPasswordLink: "نسيت كلمة السر؟",
		authBackToSignIn: "العودة لتسجيل الدخول",
		authForgotPasswordTitle: "استعادة كلمة السر",
		authForgotPasswordDesc: "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة السر.",
		authSendResetLinkBtn: "إرسال رابط الاستعادة",
		authResetLinkSent: "تم إرسال رابط إعادة تعيين كلمة السر إلى بريدك الإلكتروني.",
		authResetNewPasswordTitle: "تعيين كلمة سر جديدة",
		authResetNewPasswordDesc: "أدخل كلمة السر الجديدة لحسابك.",
		authNewPasswordPlaceholder: "كلمة السر الجديدة (6 أحرف+)",
		authConfirmPasswordPlaceholder: "تأكيد كلمة السر الجديدة",
		authSaveNewPasswordBtn: "حفظ كلمة السر الجديدة",
		authPasswordUpdated: "تم تحديث كلمة السر بنجاح ✓",
		authPasswordMinError: "كلمة السر يجب أن تكون 6 أحرف على الأقل.",
		authPasswordMismatch: "كلمتا السر غير متطابقتين.",
		authGenericError: "حدث خطأ غير متوقع، حاول مرة أخرى.",
		authSignOutBtn: "تسجيل الخروج",
		authSignedOutToast: "تم تسجيل الخروج بنجاح.",
		authSignedInAs: "مسجّل باسم:",
		authPrivacyNote: "يظهر اسمك فقط لصاحب المحل ولا يظهر بريدك الإلكتروني أبداً.",
		authSupabaseNotConfiguredTitle: "خدمة المراسلة غير مفعّلة بعد",
		authSupabaseNotConfiguredDesc: "يرجى ربط رابط ومفتاح Supabase الحقيقيين وتنفيذ كود SQL لتفعيل الحسابات والرسائل.",
		inboxMerchantSignInTitle: "دخول صاحب المحل لصندوق الرسائل",
		inboxMerchantSignInDesc: "سجّل الدخول بحسابك في Supabase المرتبط بهذا المحل للرد على رسائل الزبائن.",
		inboxNotShopOwnerTitle: "هذا الحساب غير مرتبط بهذا المحل",
		inboxNotShopOwnerDesc: "أضف معرّف المستخدم التالي في جدول shop_owners في Supabase لمنحه صلاحية قراءة رسائل هذا المحل والرد عليها:",
		inboxCopyUserId: "نسخ المعرّف",
		inboxUserIdCopied: "تم نسخ المعرّف",
		inboxAttachPhoto: "إرسال صورة",
		inboxSendingPhoto: "جارٍ رفع الصورة...",
		menuMyAccount: "حسابي / تسجيل الدخول",
		menuMyAccountLabel: "حسابي",
		menuShopsAndProducts: "المحلات والمنتجات",
		menuPavilionsSub: "الأجنحة الدولية",
		menuTrackOrder: "تتبع الطلب",
		menuShopServices: "خدمات المحلات",
		menuAboutUs: "من نحن",
		menuSupport: "الدعم",
		menuHelp: "المساعدة",
		menuCurrentBadge: "الصفحة الحالية",
		accountModalTitle: "حسابي",
		accountModalSignedInDesc: "يمكنك تسجيل الخروج في أي وقت. يظهر اسمك فقط لأصحاب المحلات عند المراسلة.",
		infoBackToMall: "العودة إلى المول",
		infoToBeFilled: "[لم يُضف بعد — املأه هنا]",
		servicesEyebrow: "للتجار وأصحاب المشاريع",
		servicesTitle: "خدمات المحلات",
		servicesIntro: "اعرض محلك ومنتجاتك داخل أجنحة المول لتصل إلى المتسوقين وتستقبل استفساراتهم وطلباتهم بسهولة. جميع الأسعار والشروط تُحدَّد من إدارة المول.",
		servicesOpenShopBtn: "افتح محلك",
		servicesCard1Title: "واجهة مخصصة لمحلك",
		servicesCard1Desc: "عرض المحل ضمن الجناح المناسب مع منتجاته وصوره وتفاصيله الأساسية.",
		servicesCard2Title: "تواصل مباشر مع الزبائن",
		servicesCard2Desc: "استقبال رسائل وصور استفسارات الزبائن عبر محادثة خاصة ومحمية.",
		servicesCard3Title: "تفاصيل الباقات والشروط",
		servicesCard3Desc: "تُضاف تفاصيل الاشتراكات والرسوم وشروط التعاقد من قِبل الإدارة.",
		servicesPlaceholderPricingLabel: "الأسعار والباقات",
		servicesPlaceholderTermsLabel: "الشروط والوثائق المطلوبة",
		servicesPlaceholderContactLabel: "رقم التواصل للتجار",
		servicesPlaceholderNote: "تم ترك خانات الأسعار والعنوان ووسائل التواصل فارغة عمداً لتملأها إدارة المول بالبيانات الرسمية.",
		aboutEyebrow: "التعريف بالمول",
		aboutTitle: "من نحن",
		aboutIntro: "هذه الصفحة مخصصة للتعريف بالمول ورسالته وفريق إدارته.",
		aboutStoryLabel: "نبذة عن المول",
		aboutVisionLabel: "رؤيتنا وأهدافنا",
		aboutLocationLabel: "العنوان / المقر",
		aboutFoundedLabel: "تاريخ التأسيس / معلومات السجل",
		aboutPlaceholderHint: "أضف نبذة المول الرسمية والعنوان وبيانات التعريف في هذه الخانات عند جاهزيتها.",
		supportEyebrow: "خدمة العملاء والتجار",
		supportTitle: "الدعم",
		supportIntro: "قنوات التواصل الرسمية لطلب المساعدة أو الاستفسار عن الطلبات والمحلات.",
		supportPhoneLabel: "رقم الهاتف",
		supportWhatsappLabel: "رقم واتساب الدعم",
		supportEmailLabel: "البريد الإلكتروني للدعم",
		supportHoursLabel: "أوقات العمل",
		supportAddressLabel: "العنوان",
		supportHelpShortcutTitle: "هل لديك سؤال سريع؟",
		supportHelpShortcutDesc: "راجع صفحة المساعدة للعثور على إجابات حول الشراء والتوصيل والتسجيل.",
		supportGoHelpBtn: "الانتقال إلى المساعدة",
		helpEyebrow: "الأسئلة الشائعة",
		helpTitle: "المساعدة",
		helpIntro: "إجابات واضحة ومختصرة عن خطوات الشراء والتوصيل والتسجيل في المول.",
		helpCatBuying: "الشراء والطلبات",
		helpCatDelivery: "التوصيل والشحن",
		helpCatAccount: "التسجيل والحساب",
		helpQ1: "هل أحتاج إلى إنشاء حساب للتصفح أو الشراء؟",
		helpA1: "لا. يمكنك تصفح المحلات والمنتجات وإضافة اختياراتك إلى السلة وإتمام الطلب دون الحاجة إلى تسجيل الدخول.",
		helpQ2: "كيف أرسل طلبي؟",
		helpA2: "أضف المنتجات التي تريدها إلى السلة، ثم افتح السلة واضغط على إتمام معلومات الطلب لإدخال بياناتك.",
		helpQ3: "كيف أتواصل مع صاحب المحل قبل الشراء؟",
		helpA3: "اضغط على زر «تواصل مع البائع» من صفحة المحل أو تفاصيل المنتج. عندها يُطلب منك تسجيل الدخول أو إنشاء حساب سريع لفتح المحادثة وحفظ رسائلك.",
		helpQ4: "كيف أتتبع طلبي؟",
		helpA4: "افتح القائمة الجانبية ☰ واختر «تتبع الطلب»، ثم أدخل رقم الطلب أو رقم التتبع للاطلاع على حالته.",
		helpQ5: "ما هي تكلفة التوصيل ومدته؟",
		helpA5: "تُحتسب تفاصيل التوصيل المتاحة بحسب الوجهة والمنتجات داخل السلة. للسياسة الرسمية والمدد المعتمدة: [لم يُضف بعد — املأه هنا].",
		helpQ6: "كيف أستعيد كلمة السر إذا نسيتها؟",
		helpA6: "من نافذة تسجيل الدخول اضغط على «نسيت كلمة السر؟»، أدخل بريدك الإلكتروني وسيصلك رابط لإعادة التعيين.",
		helpQ7: "هل يظهر بريدي الإلكتروني لأصحاب المحلات؟",
		helpA7: "لا. يظهر اسمك فقط لصاحب المحل داخل المحادثة، ولا يظهر بريدك الإلكتروني له أبداً.",
		helpMoreSupportBtn: "تحتاج مساعدة إضافية؟ انتقل إلى الدعم",
		notFoundTitle: "هذه الصفحة غير موجودة",
		notFoundDesc: "ربما تم نقلها أو أن الرابط غير صحيح.",
		errorPageTitle: "حدث خلل أثناء تحميل الصفحة",
		errorPageDesc: "يمكنك المحاولة مرة أخرى أو العودة إلى المتجر.",
		retryBtn: "إعادة المحاولة",
		backHomeBtn: "العودة للرئيسية",
		rotatingHero1: "أناقة منزلكِ وإطلالتكِ في مكان واحد",
		rotatingHero2: "تشكيلة متكاملة من الأزياء، التجميل، والأواني",
		rotatingHero3: "جودة مختارة وأسعار جملة تخدم تجارتكِ",
		rotatingHeroPause: "إيقاف تبديل العنوان",
		rotatingHeroPlay: "تشغيل تبديل العنوان",
		micDenied: "يرجى السماح باستخدام الميكروفون من إعدادات المتصفح.",
		micCaptureFailed: "تعذر التقاط الصوت. تأكد من الميكروفون وأعد المحاولة.",
		micUnsupported: "متصفحك الحالي لا يدعم البحث الصوتي. اكتب اسم المنتج أو كوده مباشرة."
	},
	fr: {
		brandPart1: "Hadjer",
		brandPart2: "Global",
		brandPart3: "Mall",
		brandHomeAria: "Hadjer Global Mall — Accueil",
		offerBanner: "Hadjer Global Mall • 5 pavillons : Algérie, Chine, Turquie, France & Tunisie • Location de boutiques • 69 wilayas & livraison internationale • Ouvrez votre boutique sur Hadjer Mall et présentez vos produits au monde 🌍 • Votre boutique sans frontières • De l'Algérie vers le monde, lancez votre commerce aujourd'hui • 5 pavillons internationaux attendent vos produits • Boutique en ligne ouverte 24h/24 ✨",
		countryCurrency: "Pays & devise :",
		navMainAria: "Navigation principale",
		navShops: "Boutiques",
		navProducts: "Produits",
		navRent: "Louer un stand",
		trackShipment: "Suivre mon colis",
		openShopInMall: "Ouvrir ma boutique",
		browseShops: "Voir les boutiques",
		favorites: "Favoris",
		cart: "Panier",
		language: "Langue",
		chooseLanguage: "Choisir la langue",
		menuAria: "Menu",
		pauseStrip: "Mettre en pause le défilement",
		playStrip: "Activer le défilement automatique",
		pavilionsNavAria: "Pavillons Hadjer Global Mall",
		heroSectionAria: "Accueil Hadjer Global Mall",
		heroCarouselAria: "Vitrine Hadjer Global Mall",
		heroSlideNavAria: "Navigation des diapositives",
		heroSlide1Label: "Hadjer Global Mall",
		heroSlide1Title: "Le 1er centre commercial mondial en location de boutiques",
		heroSlide1Sub: "Achetez dans 5 pavillons internationaux et négociez vos commandes directement via le chat intelligent intégré au mall.",
		heroSlide2Label: "Beauté & Soins",
		heroSlide2Title: "Boutiques de cosmétiques et soins réunies en un lieu",
		heroSlide2Sub: "Marques et fournisseurs d'Algérie, de France et de Turquie en gros et détail.",
		heroSlide3Label: "Cuisine & Vaisselle",
		heroSlide3Title: "Vaisselle élégante et équipements de cuisine modernes",
		heroSlide3Sub: "Sélection pour commerces et maisons avec livraison dans les 69 wilayas et à l'international.",
		heroSlide4Label: "Maison & Décor",
		heroSlide4Title: "Des touches déco internationales pour chaque intérieur",
		heroSlide4Sub: "Découvrez les boutiques de décoration installées dans le mall.",
		motionPaused: "Animation désactivée",
		pause: "Pause",
		play: "Lecture",
		statsPavilions: "5 pavillons internationaux",
		statsShopsSuffix: "boutiques louées",
		statsProductsSuffix: "modèles disponibles",
		statsShipping: "Livraison locale & mondiale",
		heroPavilionsEyebrow: "Pavillons Hadjer Global Mall",
		heroChoosePavilionAria: "Choisir un pavillon",
		shopsCountUnit: "boutiques",
		pavilion_all: "Tous",
		pavilion_dz: "Pavillon Algérie",
		pavilion_cn: "Pavillon Chine",
		pavilion_tr: "Pavillon Turquie",
		pavilion_fr: "Pavillon France",
		pavilion_tn: "Pavillon Tunisie",
		searchPlaceholder: "Rechercher produit, boutique ou image...",
		searchInputAria: "Rechercher produit, boutique ou par image",
		searchClear: "Effacer la recherche",
		searchImagePreviewAlt: "Aperçu de recherche par image",
		searchRemoveImage: "Retirer l'image importée",
		searchCameraAria: "Rechercher par image ou caméra",
		searchCameraTitle: "Choisir une photo ou prendre une photo",
		searchResultsAria: "Résultats de recherche instantanés",
		searchImageMatchHeader: "Correspondances visuelles (Boutiques VIP prioritaires)",
		searchClose: "Fermer",
		searchMatchingShops: "Boutiques correspondantes",
		searchMatchingProducts: "Produits correspondants",
		enterShop: "Entrer",
		showAll: "Tout voir",
		vipBadge: "VIP",
		vipShopBadge: "Boutique VIP",
		rentedShopsTitle: "Boutiques louées dans le mall",
		pavilionShopsPrefix: "Boutiques —",
		showAllPavilionShops: "Toutes les boutiques du pavillon",
		rentShopIn: "Louer dans",
		modelsCountSuffix: "modèles",
		addingProductsSoon: "Ajout de produits en cours",
		newShopTag: "Nouvelle boutique",
		merchantLabel: "Marchand :",
		ordinaryDeliveryAlt: "Livraison standard",
		sharedDeliveryAlt: "Transport partagé",
		allPavilionProducts: "Produits de tous les pavillons",
		productsOfShop: "Produits —",
		productCollectionTitle: "Collection de produits",
		clearShopFilter: "Effacer filtre boutique",
		clearStoryFilter: "Effacer filtre sélection",
		availableModelsSuffix: "modèles disponibles",
		emptyNewShopTitle: "Cette nouvelle boutique ajoutera bientôt ses produits",
		emptyComingSoon: "Bientôt disponible",
		emptyNotFoundTitle: "Aucun modèle correspondant",
		emptyNotFoundSub: "Essayez un autre nom ou code, ou parcourez tous les pavillons.",
		showAllProductsAndPavilions: "Voir tous les produits et pavillons",
		loadMoreModels: "Afficher plus de modèles",
		remainingSuffix: "restants",
		outOfStock: "Rupture de stock",
		currentlyUnavailable: "Indisponible",
		remainingPiecesPrefix: "Plus que",
		pieceUnit: "pcs",
		kgUnit: "kg",
		deliveryLabel: "Livraison :",
		addShort: "Ajouter",
		soldOutShort: "Épuisé",
		addToCartAriaPrefix: "Ajouter",
		addToCartAriaSuffix: "au panier",
		favAddAria: "Ajouter aux favoris",
		favRemoveAria: "Retirer des favoris",
		value1Title: "5 pavillons internationaux",
		value1Text: "Algérie, Chine, Turquie, France et Tunisie",
		value2Title: "Location flexible",
		value2Text: "Présentez vos produits et vendez immédiatement",
		value3Title: "69 wilayas & international",
		value3Text: "Livraison nationale complète et expédition internationale",
		stepsEyebrow: "Système de location Hadjer Global Mall",
		stepsTitle: "Lancez votre boutique en 3 étapes",
		step1Badge: "Étape 1",
		step1Title: "Choisissez votre pavillon",
		step1Text: "Sélectionnez votre pays (Algérie, Chine, Turquie, France ou Tunisie) et la formule adaptée.",
		step2Badge: "Étape 2",
		step2Title: "Publiez vos produits",
		step2Text: "Votre boutique apparaît dans votre pavillon avec prix gros/détail et codes produits.",
		step3Badge: "Étape 3",
		step3Title: "Recevez vos commandes WhatsApp",
		step3Text: "Clients et revendeurs commandent directement avec suivi et facturation organisés.",
		bookShopNow: "Réserver ma boutique",
		footerDesc: "Centre commercial mondial réunissant marchands et fournisseurs d'Algérie, Chine, Turquie, France et Tunisie avec commandes directes via WhatsApp.",
		footerSections: "Sections du mall",
		allProducts: "Tous les produits",
		rentForMerchants: "Location marchands",
		mallWhatsapp: "WhatsApp Administration",
		footerHelpTitle: "Infos & location",
		footerDeliveryNote: "Livraison vers les 69 wilayas d'Algérie et à l'international (Tunisie, France, Turquie). Confirmations via WhatsApp.",
		rights: "© 2026 Hadjer Global Mall. Tous droits réservés.",
		admin: "Administration",
		openFavoritesAria: "Ouvrir les favoris",
		openCartAria: "Ouvrir le panier",
		cartDesc: "Le poids, les frais et le délai de livraison sont calculés selon la destination.",
		cartEmptyTitle: "Votre panier est vide",
		cartEmptySub: "Ajoutez des modèles en série ou à l'unité pour voir quantités, poids et livraison.",
		browseCollection: "Parcourir le catalogue",
		seriesWord: "série",
		seriesPluralWord: "Séries",
		piecesPluralWord: "Pièces",
		weightWord: "Poids",
		destinationCountryLabel: "Pays de livraison",
		selectDestinationPlaceholder: "Choisissez le pays de destination",
		noSharedShippingRoute: "Aucun itinéraire d'expédition commun pour ces articles.",
		smartLightParcelTitle: "Envoi malin colis légers",
		smartHeavyParcelTitle: "Fret international colis volumineux",
		estimatedDurationLabel: "Délai estimé :",
		carrierLabel: "Transporteur",
		shippingCostLabel: "Frais de port",
		estimatedTimeLabel: "Délai estimé",
		shippingUnavailableNow: "Expédition indisponible actuellement",
		intlPaymentOptionsTitle: "Options de paiement international",
		productsSubtotalLabel: "Sous-total produits",
		deliveryShortLabel: "Livraison",
		grandTotalLabel: "Total général",
		proceedCheckout: "Finaliser la commande",
		chooseAvailableCountryFirst: "Choisissez d'abord un pays disponible",
		myFavoritesTitle: "Mes modèles favoris",
		myFavoritesDesc: "Retrouvez vos coups de cœur à tout moment.",
		noFavoritesTitle: "Aucun favori enregistré",
		noFavoritesSub: "Appuyez sur le cœur d'un produit pour l'ajouter ici.",
		discoverCollection: "Découvrir le catalogue",
		addedPieceToast: "1 pièce ajoutée au panier",
		addedSeriesToast: "1 série ajoutée au panier",
		addOnePiece: "Ajouter 1 pièce",
		addOneSeries: "Ajouter 1 série",
		productDetailsPrefix: "Détails",
		quickViewIntro: "Modèle sélectionné chez Hadjer Global Mall, disponible selon les tailles et coloris indiqués.",
		availableStockPrefix: "En stock :",
		fabricTypeLabel: "Matière / Tissu",
		seriesPiecesLabel: "Pièces par série",
		piecesCountSuffix: "pièces",
		availableColorsLabel: "Coloris disponibles",
		seriesSizesLabel: "Tailles et détails de la série",
		originCountryLabel: "Pays d'expédition",
		weightPerPieceLabel: "Poids / pièce",
		shippingAvailableToLabel: "Livraison vers",
		algeriaDeliveryMethodLabel: "Mode de livraison en Algérie",
		chooseCountryForShippingCalc: "Sélectionnez un pays pour calculer les frais selon le poids et le délai.",
		piecePriceLabel: "Prix unitaire",
		seriesPriceLabel: "Prix de la série",
		piecesCountInputLabel: "Nombre de pièces",
		seriesCountInputLabel: "Nombre de séries",
		totalPiecesWeightLabel: "Total pièces / poids",
		chooseCountryFirst: "Choisissez d'abord le pays",
		addToOrderCart: "Ajouter au panier",
		canEditQtyBeforeOrder: "Quantités modifiables avant validation",
		addedModelToast: "Modèle ajouté au panier",
		trackShipmentTitle: "Suivre votre colis",
		trackShipmentDesc: "Entrez votre n° de commande (HH-...) ou de suivi (HJM-...) pour voir l'état d'expédition.",
		searchBtn: "Rechercher",
		shipmentNotFound: "Expédition introuvable",
		trackingNumberLabel: "N° de suivi",
		awaitingTravelerTitle: "En attente d'un voyageur / chauffeur",
		awaitingTravelerDesc: "Votre colis est publié sur le réseau collaboratif et sera confirmé dès prise en charge.",
		orderNumberLabel: "N° de commande",
		weightDurationLabel: "Poids / Délai",
		intlPaymentStatusTitle: "Statut de paiement (international)",
		orderInfoTitle: "Informations de commande",
		orderInfoDesc: "Renseignez les coordonnées et l'adresse. Les prix sont calculés côté serveur en",
		estimatedWeightLabel: "Poids estimé du colis",
		shippingPriceLabel: "Frais de livraison",
		customerOrShopNameLabel: "Nom du client ou boutique",
		phoneLabel: "Téléphone",
		intlPhoneLabel: "Téléphone international",
		blockedPhoneAlert: "Ce numéro est bloqué. Veuillez contacter l'administration du mall.",
		duplicateOrderAlert: "Alerte : une commande similaire a été passée dans les dernières 24h",
		wilayaDzLabel: "Wilaya (69 wilayas d'Algérie)",
		selectWilayaPlaceholder: "Choisissez parmi les 69 wilayas",
		communeLabel: "Commune",
		selectCommunePlaceholder: "Sélectionnez la commune ou saisissez-la",
		wilayaTnLabel: "Gouvernorat (24 gouvernorats)",
		selectTnWilayaPlaceholder: "Choisissez parmi les 24 gouvernorats",
		cityLabel: "Ville",
		districtLabel: "Quartier / Rue",
		postalCodeLabel: "Code postal",
		paymentMethodLabel: "Mode de paiement",
		codLabel: "Paiement à la livraison",
		manualConfirmPaymentLabel: "Confirmation manuelle",
		intlPaymentOrderLabel: "Mode de paiement international",
		abandonedCartConsent: "J'accepte de sauvegarder temporairement mon panier et téléphone pour reprendre ma commande plus tard.",
		abandonedCartSaved: "Panier sauvegardé avec votre consentement.",
		submittingOrder: "Enregistrement...",
		submitManualConfirmOrder: "Envoyer pour confirmation manuelle",
		confirmCodOrder: "Confirmer (Paiement à la livraison)",
		orderSecurityNote: "Vos informations sont transmises uniquement à Hadjer Global Mall.",
		orderSuccessTitle: "Commande enregistrée avec succès",
		trackShipmentNow: "Suivre le colis maintenant",
		sendOrderWhatsapp: "Envoyer la commande via WhatsApp",
		printReceipt: "Imprimer le reçu",
		openShopSuccessTitle: "Votre boutique a été réservée avec succès",
		merchantRentalSystemLabel: "Location de boutiques pour marchands",
		openShopModalTitle: "Ouvrir votre boutique sur Hadjer Global Mall",
		openShopModalDesc: "Choisissez votre pavillon et votre formule pour exposer vos produits immédiatement.",
		shopNameLabel: "Nom de la boutique",
		merchantFullNameLabel: "Nom du marchand / société",
		phoneWhatsappLabel: "Téléphone / WhatsApp",
		cityOrWilayaLabel: "Ville / Wilaya",
		requiredPavilionLabel: "Pavillon souhaité",
		mainCategoryLabel: "Catégorie principale",
		shopSpecialtyLabel: "Spécialité",
		chooseRentalPlanLabel: "Choisir la formule",
		shopShortDescLabel: "Description courte (optionnel)",
		confirmOpenShop: "Confirmer l'ouverture",
		cancel: "Annuler",
		sendRentalWhatsapp: "Confirmer via WhatsApp",
		viewShopInMall: "Voir la boutique dans le mall",
		openShopPendingSuccessTitle: "Votre demande a bien été reçue ; votre boutique sera activée après validation de l'administration",
		openShopUsernameLabel: "Nom d'utilisateur",
		openShopUsernamePlaceholder: "ex. boutique_noor",
		openShopPasswordLabel: "Mot de passe (8 caractères min.)",
		openShopPasswordHint: "Ces identifiants serviront à vous connecter via « Espace Marchand » après validation.",
		showPasswordAria: "Afficher le mot de passe",
		hidePasswordAria: "Masquer le mot de passe",
		openShopSubmittingLabel: "Enregistrement de la demande...",
		merchantLoginBtn: "Espace Marchand",
		merchantPortalTitle: "Portail Marchand — Hadjer Global Mall",
		merchantPortalSub: "Connectez-vous à l'espace de votre boutique pour gérer produits, commandes et factures.",
		pendingRequestsTitle: "Demandes de boutiques en attente",
		pendingRequestsEmpty: "Aucune demande de boutique en attente pour le moment.",
		pendingBadge: "En attente",
		approveShopBtn: "Activer",
		rejectShopBtn: "Refuser / Désactiver",
		registeredAtLabel: "Demandé le :",
		planWord: "Formule :",
		locationWord: "Lieu :",
		freePriceLabel: "Gratuit (0 DA)",
		welcomeGiftBadge: "Cadeau de bienvenue",
		freeBadge: "Gratuit",
		openShopSubmitBtn: "Envoyer la demande d'ouverture",
		trialEndsPrefix: "Essai — expire le",
		trialExpiredBadge: "Essai expiré",
		expiredTrialsTitle: "Boutiques à essai expiré",
		extendTrialBtn: "Prolonger",
		upgradePaidPlanBtn: "Passer à une formule payante",
		upgradeToMonthlyBtn: "Passer au mensuel",
		upgradeToLifetimeBtn: "Passer à l'offre fondatrice",
		deliveredSalesLabel: "Ventes livrées totales",
		trialExpiredBanner: "La période d'essai gratuite est terminée. Veuillez passer à une formule payante pour continuer.",
		trialReadOnlyNote: "Mode lecture seule — vos produits, images et données restent intactes.",
		freePlanLimitReached: "Vous avez atteint la limite de la formule gratuite. Passez à une formule supérieure pour ajouter plus de produits.",
		planLimitCounterPrefix: "Limite formule :",
		adminPortalTitle: "Portail d'administration — Hadjer Global Mall",
		adminPortalSub: "Le tableau du propriétaire est totalement isolé des données clients et commandes des boutiques.",
		previewModeBadge: "Mode Aperçu Démo",
		previewModeDesc: "Accès direct actif en aperçu uniquement ; protégé par mot de passe en production.",
		mallOwnerTab: "Propriétaire du Mall",
		shopDashboardTab: "Tableau Boutique",
		previewDirectEntryHint: "Entrez directement dans le tableau du propriétaire en mode aperçu.",
		enteringLoader: "Connexion...",
		enterMallOwnerDashboard: "Entrer dans le tableau du propriétaire",
		setupAdminPasswordHint: "Choisissez un mot de passe admin (min. 8 caractères) pour sécuriser l'accès.",
		newAdminPasswordLabel: "Nouveau mot de passe admin",
		confirmPasswordLabel: "Confirmer le mot de passe",
		savePasswordAndEnter: "Enregistrer et entrer",
		adminPasswordLabel: "Mot de passe administration",
		mallOwnerIsolationNote: "Le propriétaire voit uniquement les boutiques, leur statut et les commissions.",
		verifyingLoader: "Vérification...",
		enterAsMallOwner: "Connexion Propriétaire",
		staffUsernameLabel: "Identifiant boutique (gérant / agent / comptable)",
		passwordLabel: "Mot de passe",
		enterShopDashboard: "Accéder au tableau boutique",
		backToStore: "Retour au magasin",
		openingDashboardLoader: "Ouverture du tableau de bord...",
		mallOwnerHeaderBadge: "Propriétaire · Isolation totale",
		mallStorefrontLink: "Vitrine du mall",
		logout: "Déconnexion",
		ownerEyebrow: "Gestion des boutiques et commissions",
		ownerTitle: "Tableau du Propriétaire du Mall",
		ownerSubtitle: "Ajoutez des boutiques, créez les comptes gérants, fixez les commissions et suivez les montants dus, payés et restants.",
		refresh: "Actualiser",
		addNewShop: "Nouvelle boutique",
		totalDueCommissions: "Total commissions dues",
		totalDueCommissionsNote: "Calculées côté serveur sur les commandes livrées",
		totalPaidCommissions: "Total commissions payées",
		totalPaidCommissionsNote: "Total des encaissements enregistrés",
		totalRemainingCommissions: "Solde commissions restant",
		totalRemainingCommissionsNote: "Dû moins payé",
		shopsListTitle: "Liste des boutiques",
		loadingShops: "Chargement des boutiques...",
		noShopsYet: "Aucune boutique pour le moment. Cliquez sur « Nouvelle boutique » pour commencer.",
		activeStatus: "Active",
		suspendedStatus: "Suspendue",
		commissionLabel: "Commission :",
		percentOfDelivered: "% des livraisons",
		fixedPerDeliveredOrder: "par commande livrée",
		managerLabel: "Propriétaire :",
		noManagerYet: "Aucun propriétaire assigné",
		referralCodeLabel: "Code parrainage :",
		activeShortLabel: "actives",
		discount30ActiveLabel: "-30% actif",
		fullSubscriptionLabel: "Tarif plein",
		dueLabel: "Dû",
		paidLabel: "Payé",
		remainingLabel: "Restant",
		suspendAction: "Suspendre",
		activateAction: "Activer",
		vipEnabled: "VIP actif",
		enableVip: "Activer VIP",
		paidThisMonth: "Payé ce mois",
		unpaidThisMonth: "Impayé",
		commissionBtn: "Commission",
		updateManagerBtn: "Maj Propriétaire",
		createManagerBtn: "Créer Propriétaire",
		recordPaymentBtn: "Encaisser",
		paymentHistoryBtn: "Historique",
		addShopDialogTitle: "Ajouter une boutique & compte propriétaire",
		addShopDialogDesc: "Chaque boutique dispose de son espace isolé pour ses produits, commandes et finances.",
		shopPhoneLabel: "Téléphone boutique",
		pavilionFieldLabel: "Pavillon",
		cityOptionalLabel: "Ville (optionnel)",
		inviterReferralCodeLabel: "Code parrainage parrain (optionnel)",
		enableVipCheckbox: "Activer statut VIP",
		commissionTypeLabel: "Type de commission",
		commissionTypePercentage: "Pourcentage (%) sur livraisons",
		commissionTypeFixed: "Montant fixe par commande livrée",
		percentageLabel: "Pourcentage (%)",
		amountLabel: "Montant",
		shopManagerAccountHeading: "Compte propriétaire de boutique",
		managerDisplayNameLabel: "Nom du propriétaire",
		englishUsernameLabel: "Nom d'utilisateur",
		password8CharsLabel: "Mot de passe (8+ caractères)",
		createShopAndManagerBtn: "Créer la boutique et le propriétaire",
		editCommissionTitle: "Modifier commission",
		editCommissionDesc: "Calculée automatiquement lors de la livraison et annulée en cas de retour.",
		calculationMethodLabel: "Méthode de calcul",
		currencyLabel: "Devise",
		saveCommissionBtn: "Enregistrer commission",
		managerAccountTitle: "Compte propriétaire",
		managerAccountDesc: "Ce compte gère uniquement cette boutique sans accès aux autres stands.",
		newPassword8PlusLabel: "Nouveau mot de passe (8+ caractères)",
		saveManagerBtn: "Enregistrer propriétaire",
		recordCommissionPaymentTitle: "Enregistrer un versement commission",
		currentRemainingLabel: "Reste dû :",
		paidAmountLabel: "Montant versé",
		noteOptionalLabel: "Note (optionnel)",
		confirmPaymentBtn: "Confirmer le versement",
		paymentHistoryTitle: "Historique des paiements commission",
		paymentHistoryDesc: "Affiche uniquement les montants et dates sans données clients.",
		loadingGeneric: "Chargement...",
		noCommissionPaymentsYet: "Aucun paiement de commission enregistré.",
		mallShortLink: "Mall",
		shopDashboardEyebrow: "Tableau Boutique • Données isolées et sécurisées",
		shopAdminFallbackTitle: "Gestion Boutique",
		shopDashboardSubtitle: "Gérez vos produits, commandes, reçus 80mm, bordereaux QR, dettes clients et paramètres d'expédition.",
		newSaleBtn: "Vente directe",
		addModelBtn: "Ajouter modèle",
		tabProducts: "Produits",
		tabOrders: "Commandes",
		tabCustomers: "Clients & Dettes",
		tabShipping: "Expédition",
		tabReports: "Rapports & Stock",
		tabSecurity: "Sécurité & Paniers",
		tabPixels: "Pixels & Sheets",
		tabStaff: "Équipe",
		kpiShopModels: "Vos modèles",
		kpiVisibleInStore: "Visibles en boutique",
		kpiOutOfStock: "En rupture",
		visibleStatus: "Visible",
		hiddenStatus: "Masqué",
		copyLandingLink: "Copier lien page produit",
		editBtn: "Modifier",
		hideBtn: "Masquer",
		showBtn: "Afficher",
		advancedIntlShippingTools: "Outils avancés d'expédition et transport partagé",
		dailySummaryAria: "Résumé du jour",
		salesToday: "Ventes du jour",
		ordersTodaySuffix: "commandes",
		collectedToday: "Encaissé aujourd'hui",
		paymentsToday: "versements du jour",
		totalDebts: "Total des créances",
		onCustomers: "soldes clients",
		ordersSourceLabel: "Source commandes",
		sourceFacebook: "Facebook",
		sourceTiktok: "TikTok",
		sourceDirect: "Direct",
		referralCardAria: "Programme parrainage -30%",
		continuousReferralBadge: "Parrainage continu",
		referralMotivationalHeadline: "Parrainez 3 boutiques et profitez de -30% chaque mois tant qu'elles restent actives !",
		yourReferralCode: "Votre code parrain",
		copyCodeBtn: "Copier le code",
		referralCongratsPrefix: "Félicitations ! -30% appliqués sur votre facture de",
		insteadOf: "au lieu de",
		invitedShopSlotPrefix: "Boutique invitée #",
		referralSlotQualified: "Active / payée ce mois",
		referralSlotSuspended: "Suspendue",
		referralSlotUnpaid: "En attente de paiement mensuel",
		referralSlotEmpty: "En attente d'inscription avec votre code",
		activeBadge: "Actif",
		inactiveBadge: "Inactif",
		customersLedgerTitle: "Registre clients, créances et versements",
		customersLedgerDesc: "Suivez le solde, les bons de vente et versements calculés côté serveur.",
		searchNamePhonePlaceholder: "Rechercher nom ou téléphone...",
		loadingCustomers: "Chargement des comptes clients...",
		noCustomersYet: "Les fiches clients apparaîtront ici dès la première commande.",
		currentBalanceLabel: "Solde actuel",
		paymentAmountPlaceholder: "Montant du versement",
		recordVersementBtn: "Enregistrer versement",
		invoicesPaymentsLog: "Historique factures & versements",
		saleInvoiceLabel: "Facture de vente",
		versementLabel: "Versement",
		balanceAdjustmentLabel: "Ajustement solde",
		staffPanelTitle: "Comptes équipe et permissions",
		staffPanelDesc: "Créez des accès chiffrés par rôle : Gérant (complet), Agent commandes (commandes & impression), Comptable (soldes & résumé).",
		staffNameLabel: "Nom complet",
		rolePermissionLabel: "Rôle & accès",
		createAccountBtn: "Créer compte",
		noStaffYet: "Aucun membre d'équipe supplémentaire pour l'instant.",
		disableBtn: "Désactiver",
		enableBtn: "Activer",
		disabledStatus: "Désactivé",
		sheetsTitle: "Connexion Google Sheets (Webhook Apps Script)",
		sheetsDesc: "Enregistrez chaque commande automatiquement avec sa source marketing.",
		connectedBadge: "Connecté",
		saveLinkBtn: "Enregistrer lien",
		testConnectionBtn: "Tester connexion",
		ordersWorkbenchTitle: "Commandes, Tickets 80mm & Étiquettes Bordereau",
		ordersWorkbenchDesc: "Changez le statut en un clic et imprimez vos reçus 80mm ou bordereaux QR en lot.",
		printBatchBordereau: "Imprimer Bordereaux",
		loadingOrders: "Chargement des commandes...",
		noOrdersYet: "Aucune commande enregistrée",
		noOrdersSub: "Les nouvelles commandes de la boutique apparaîtront ici en direct.",
		sourcePrefix: "Source :",
		directPosBadge: "Vente directe · Sans commission mall",
		duplicate24hBadge: "Doublon 24h",
		receipt80mmBtn: "Ticket 80mm",
		bordereauLabelBtn: "Étiquette Bordereau",
		syncedSheets: "Synchronisé Sheets",
		resyncSheets: "Resynchroniser Sheets",
		sendToSheets: "Envoyer vers Sheets",
		intlOrdersTrackingTitle: "Commandes internationales & Suivi",
		intlOrdersTrackingDesc: "Gérez les numéros de suivi, transporteurs, statuts et paiements internationaux.",
		refreshListBtn: "Actualiser la liste",
		shippingRoutesTitle: "Grille des itinéraires de livraison",
		shippingRoutesDesc: "Configurez transporteurs, tarifs de base/kg, devises, délais, douanes et transport partagé.",
		intlRouteTag: "International (confirmation manuelle)",
		domesticDeliveryTag: "Livraison locale",
		customsIncludedBadge: "Douane incluse",
		customsExcludedBadge: "Douane non incluse",
		travelerEnabledBadge: "Voyageurs : actif",
		travelerDisabledBadge: "Voyageurs : inactif",
		basePriceLabel: "Prix de base",
		pricePerKgLabel: "Prix par kg",
		estimatedDeliveryDurationLabel: "Délai estimé",
		saveRouteBtn: "Enregistrer itinéraire",
		productShippingSettingsTitle: "Paramètres d'expédition par produit",
		productShippingSettingsDesc: "Définissez pays d'origine, destinations autorisées et poids unitaire (kg).",
		searchCodeNamePlaceholder: "Rechercher par code ou nom...",
		productOriginLabel: "Pays d'origine",
		allowedCountriesLabel: "Destinations autorisées",
		saveBtn: "Enregistrer",
		blockPhoneBtn: "Bloquer numéro",
		publishSharedBtn: "Publier en transport partagé",
		publishedSharedBtn: "Publié : en attente voyageur",
		saveUpdateBtn: "Enregistrer maj",
		reportsTitle: "Rapports Ventes, Marges & Stock",
		reportsDesc: "Synthèse des bénéfices par catégorie et devise avec export CSV Excel.",
		exportOrdersCsvBtn: "Exporter Commandes CSV",
		exportInventoryCsvBtn: "Exporter Stock & Marges CSV",
		activeOrdersKpi: "Commandes actives",
		netProfitKpi: "Bénéfice net estimé",
		outOfStockKpi: "Produits en rupture",
		abandonedBlockedKpi: "Paniers / Numéros bloqués",
		salesByCurrencyTitle: "Ventes totales par devise",
		salesByCategoryTitle: "Ventes & bénéfices par catégorie",
		stockByCategoryTitle: "État du stock par catégorie",
		inventoryMgmtTitle: "Gestion des stocks et coûts d'achat",
		blockedPhonesTitle: "Numéros bloqués",
		unblockBtn: "Débloquer",
		abandonedCartsTitle: "Paniers abandonnés (avec accord)",
		pixelsTitle: "Configuration Meta Pixel & TikTok Pixel",
		saveSettingsBtn: "Enregistrer",
		refreshBtn: "Actualiser",
		noteOptionalPlaceholder: "Note (optionnel)...",
		webhookUrlLabel: "URL Webhook (HTTPS · script.google.com)",
		staffNamePlaceholder: "Amine / Sara",
		currencyUnitDzd: "DZD",
		returnedShortBtn: "Retournée",
		selectOrderAriaPrefix: "Sélectionner commande",
		noIntlOrdersYet: "Aucune commande enregistrée pour le moment",
		noIntlOrdersSub: "Les nouvelles commandes apparaîtront ici avec leur numéro de suivi.",
		intlManualBadge: "International — Confirmation manuelle (sans paiement à la livraison)",
		domesticCodBadge: "Livraison locale — Paiement à la livraison",
		stockDeductedBadge: "Stock déduit",
		weightLabel: "Poids",
		trackingNumberFieldLabel: "Numéro de suivi",
		carrierFieldLabel: "Transporteur",
		shipmentStatusFieldLabel: "Statut d'expédition",
		paymentMethodNoteLabel: "Mode de paiement (note client)",
		paymentMethodPlaceholder: "Virement / BaridiMob / Wise...",
		enabledBadge: "Activé",
		disabledBadge: "Désactivé",
		autoPlaceholder: "Auto",
		showingFirst30Note: "30 premiers produits affichés — utilisez la recherche pour trouver un modèle.",
		pixelsDesc: "Saisissez uniquement les identifiants officiels. Les événements ViewContent, AddToCart, InitiateCheckout et Purchase sont suivis automatiquement.",
		metaPixelIdLabel: "Identifiant Meta Pixel (Facebook / Instagram)",
		tiktokPixelIdLabel: "Identifiant TikTok Pixel",
		pixelsSecurityNote: "Le format des identifiants est vérifié côté serveur.",
		blockedPhonesDesc: "Tout numéro dans cette liste est automatiquement bloqué côté serveur.",
		blockReasonPlaceholder: "Motif du blocage (ex. fausses commandes)",
		noBlockedPhones: "Aucun numéro bloqué pour le moment.",
		abandonedCartsDesc: "Affiche uniquement les paniers enregistrés avec le consentement explicite du client.",
		noAbandonedCarts: "Aucun panier abandonné enregistré.",
		estimatedValueLabel: "Valeur estimée",
		pieceUnitWord: "pièce(s)",
		noSalesYet: "Aucune vente enregistrée — les détails s'afficheront dès la première confirmation.",
		ordersCol: "Commandes",
		unitsCol: "Unités vendues",
		piecesShortCol: "Pièces",
		salesCol: "Ventes",
		profitCol: "Bénéfice",
		categoryCol: "Catégorie",
		currencyCol: "Devise",
		estCostCol: "Coût estimé (DZD)",
		netProfitCol: "Bénéfice net (DZD)",
		modelsCol: "Modèles",
		totalUnitsCol: "Total pièces",
		outOfStockCol: "En rupture",
		costValueCol: "Valeur stock (coût)",
		inventoryNote: "Le stock est déduit à la confirmation et restauré en cas d'annulation.",
		salePriceLabel: "Prix vente",
		marginLabel: "Marge",
		stockQtyCol: "Stock (pièces)",
		purchaseCostLabel: "Coût d'achat (DZD)",
		productFormEditTitle: "Modifier",
		productFormAddTitle: "Ajouter un modèle",
		productFormDesc: "Renseignez les détails du produit et de la série.",
		productCodeField: "Code modèle",
		productNameField: "Nom du modèle",
		mainCategoryField: "Catégorie principale",
		clothingSubcategoryField: "Sous-catégorie",
		materialTypeField: "Matière / Type",
		fabricTypeField: "Tissu",
		saleModeField: "Mode de vente",
		refUnitPriceField: "Prix unitaire réf. (DZD)",
		piecesPerSeriesField: "Pièces par série",
		retailPriceField: "Prix détail (DZD)",
		wholesalePriceField: "Prix série complète (DZD)",
		sizesDetailsField: "Tailles de la série",
		colorsField: "Couleurs",
		colorsHelpNote: "Saisissez les noms de couleurs, ou nom:#hex séparés par virgule.",
		availabilityStatusField: "Disponibilité",
		sortOrderField: "Ordre d'affichage",
		estWeightField: "Poids estimé (kg)",
		estWeightHelp: "Utilisé pour calculer la livraison internationale : <3 kg via voyageur, ≥3 kg via DHL / Aramex.",
		storyHighlightsField: "Mise en avant Stories",
		productImagesField: "Images du modèle",
		autoCompressHint: "Compression automatique avant envoi (max 1280px)",
		takeCameraPhotoBtn: "Prendre une photo",
		uploadFromDeviceBtn: "Importer depuis l'appareil",
		compressingLabel: "Compression...",
		uploadingLabel: "Envoi...",
		pasteImageLinksPlaceholder: "Ou collez une URL https://... (une par ligne)",
		saveModelBtn: "Enregistrer le modèle",
		savingLabel: "Enregistrement...",
		cancelBtn: "Annuler",
		bonDialogTitle: "Ticket thermique — Bon de Vente (80mm)",
		bonDialogDesc: "Aperçu et impression 80mm avec calcul du solde et partage PDF WhatsApp.",
		preparingInvoiceLabel: "Préparation de la facture...",
		recordCustomerVersementLabel: "Enregistrer un versement client",
		paymentNotePlaceholder: "Note de paiement (optionnel)...",
		print80mmBtn: "Imprimer 80mm",
		pdfShareBtn: "PDF / Partager",
		openCustomerWhatsappBtn: "Ouvrir WhatsApp client",
		bordereauDialogTitle: "Étiquette d'expédition (Bordereau)",
		bordereauDialogDesc: "Étiquette prête à imprimer avec expéditeur, destinataire, montant et code QR.",
		printAllPrefix: "Tout imprimer",
		printLabelBtn: "Imprimer l'étiquette",
		labelSingular: "étiquette",
		labelPlural: "étiquettes",
		directSaleDialogTitle: "Nouvelle vente directe (POS)",
		directSaleDialogDesc: "Sélectionnez les articles, encaissez ou notez le crédit client avec impression 80mm.",
		searchModelPlaceholder: "Rechercher par nom ou code (ex: HH-01)...",
		loadingProductsLabel: "Chargement des produits...",
		noMatchingProductsLabel: "Aucun produit correspondant.",
		selectedProductsLabel: "Articles sélectionnés",
		tapProductToAddNote: "Appuyez sur un produit ci-dessus pour l'ajouter.",
		customerNameField: "Nom du client",
		walkInCustomerPlaceholder: "Client direct",
		customerPhoneField: "Téléphone client",
		optionalTag: "(optionnel)",
		wilayaAddressOptionalField: "Wilaya / Adresse (optionnel)",
		posAddressPlaceholder: "Vente directe — Boutique",
		grandTotalPosLabel: "Total général",
		paidAmountPosLabel: "Montant versé (Versement)",
		paidFullBtn: "Payé",
		fullCreditBtn: "Crédit total",
		remainingDebtLabel: "Reste (enregistré en créance)",
		confirmSalePrintBtn: "Confirmer & Imprimer 80mm",
		recordingSaleLabel: "Enregistrement...",
		switchToWholesale: "Gros (basculer)",
		switchToRetail: "Détail (basculer)",
		availableShort: "Dispo :",
		outShort: "Épuisé",
		landingNotFoundTitle: "Produit indisponible",
		landingNotFoundDesc: "Vérifiez le lien ou retournez au mall.",
		backToStoreBtn: "Retour au mall",
		landingOrderRecorded: "Commande enregistrée avec succès",
		landingSubmitAnother: "Passer une autre commande",
		landingOrderNowTitle: "Commandez en moins d'une minute",
		landingFastDelivery: "Livraison rapide 69 wilayas",
		landingCodBadge: "Paiement à la livraison",
		landingConfirmOrderBtn: "Confirmer la commande",
		landingConfirmingBtn: "Confirmation...",
		landingOrderNowMobileBtn: "Commander",
		landingAvailableFast: "Disponible en livraison express",
		removeItem: "Supprimer",
		fullNameOrShop: "Client / Boutique",
		phoneNumber: "Téléphone",
		shippingCountry: "Pays",
		wilaya: "Wilaya",
		statusLabel: "Statut",
		dateLabel: "Date",
		statusOutOfStock: "Épuisé",
		statusAvailable: "Disponible",
		mallBrandName: "Hadjer Global Mall",
		address: "Adresse",
		decreaseQty: "Diminuer quantité",
		increaseQty: "Augmenter quantité",
		sendWhatsappOrder: "Confirmer via WhatsApp",
		perPiece: "par pièce",
		perSeriesLabel: "par série",
		piecesCount: "pièces",
		buyRetail: "Au détail",
		buyWholesale: "En gros (série)",
		fullName: "Nom complet",
		customerNamePlaceholder: "Ex. Amine Benali",
		governorate: "Gouvernorat (24)",
		commune: "Commune",
		districtOrAddress: "Quartier / Adresse",
		chooseCommune: "Choisir commune...",
		quantityLabel: "Quantité",
		estimatedSubtotal: "Total estimé",
		totalLabel: "Total",
		contactSeller: "Contacter le vendeur",
		demoBadge: "Modèle démo",
		directChatSeller: "Discussion directe avec le vendeur",
		chatInquiringProduct: "Vous vous renseignez sur ce produit :",
		chatStartWith: "Démarrer la conversation avec",
		chatPromptHint: "Écrivez votre message ou envoyez une photo ci-dessous, le propriétaire de la boutique vous répondra directement.",
		chatPlaceholder: "Écrivez votre message ici...",
		chatSendBtn: "Envoyer",
		customsNoticeText: "Les frais de douane ne sont pas inclus et peuvent s'appliquer à la livraison selon les lois du pays.",
		customsIncludedText: "Les frais de douane sont inclus dans cet itinéraire selon les paramètres de gestion.",
		internationalPaymentNotice: "Le paiement à la livraison n'est pas disponible pour l'international — choisissez le mode de paiement ci-dessous et la commande sera validée par la direction.",
		offlineModeBanner: "Mode hors ligne — version enregistrée affichée",
		backOnlineBanner: "Connexion Internet rétablie",
		installAppBtn: "Installer l'application (hors ligne)",
		installIosBtn: "Installer sur iPhone / iPad",
		installIosTitle: "Installer Hadjer Global Mall",
		installIosStep1: "Appuyez sur le bouton Partager dans Safari.",
		installIosStep2: "Choisissez Sur l'écran d'accueil.",
		closeBtn: "Fermer",
		authChatGateTitle: "Connectez-vous pour écrire au vendeur",
		authChatGateDesc: "La navigation et l'achat restent ouverts sans compte. Créez un compte rapide pour démarrer le chat.",
		authTabSignUp: "Nouveau compte",
		authTabSignIn: "Connexion",
		authNameLabel: "Nom complet",
		authNamePlaceholder: "Ex : Amina Benali",
		authEmailLabel: "Adresse e-mail",
		authEmailPlaceholder: "exemple@email.com",
		authPasswordLabel: "Mot de passe",
		authPasswordPlaceholder: "6 caractères minimum",
		authSignUpSubmitBtn: "Créer le compte et discuter",
		authSignInSubmitBtn: "Se connecter et discuter",
		authForgotPasswordLink: "Mot de passe oublié ?",
		authBackToSignIn: "Retour à la connexion",
		authForgotPasswordTitle: "Réinitialiser le mot de passe",
		authForgotPasswordDesc: "Entrez votre e-mail pour recevoir un lien de réinitialisation.",
		authSendResetLinkBtn: "Envoyer le lien",
		authResetLinkSent: "Un lien de réinitialisation a été envoyé à votre e-mail.",
		authResetNewPasswordTitle: "Nouveau mot de passe",
		authResetNewPasswordDesc: "Choisissez un nouveau mot de passe pour votre compte.",
		authNewPasswordPlaceholder: "Nouveau mot de passe (6 car.+)",
		authConfirmPasswordPlaceholder: "Confirmer le mot de passe",
		authSaveNewPasswordBtn: "Enregistrer",
		authPasswordUpdated: "Mot de passe mis à jour ✓",
		authPasswordMinError: "Le mot de passe doit contenir au moins 6 caractères.",
		authPasswordMismatch: "Les mots de passe ne correspondent pas.",
		authGenericError: "Une erreur s'est produite. Réessayez.",
		authSignOutBtn: "Déconnexion",
		authSignedOutToast: "Vous êtes déconnecté.",
		authSignedInAs: "Connecté :",
		authPrivacyNote: "Seul votre nom est visible par le vendeur, jamais votre e-mail.",
		authSupabaseNotConfiguredTitle: "Messagerie non encore configurée",
		authSupabaseNotConfiguredDesc: "Veuillez connecter vos clés Supabase et exécuter le script SQL pour activer les comptes et les messages.",
		inboxMerchantSignInTitle: "Connexion marchand à la messagerie",
		inboxMerchantSignInDesc: "Connectez-vous avec votre compte Supabase associé à cette boutique pour répondre aux clients.",
		inboxNotShopOwnerTitle: "Ce compte n'est pas associé à cette boutique",
		inboxNotShopOwnerDesc: "Ajoutez cet identifiant dans la table shop_owners sur Supabase pour autoriser l'accès à cette messagerie :",
		inboxCopyUserId: "Copier l'ID",
		inboxUserIdCopied: "ID copié",
		inboxAttachPhoto: "Envoyer une photo",
		inboxSendingPhoto: "Envoi de la photo...",
		menuMyAccount: "Mon compte / Connexion",
		menuMyAccountLabel: "Mon compte",
		menuShopsAndProducts: "Boutiques et produits",
		menuPavilionsSub: "Pavillons internationaux",
		menuTrackOrder: "Suivre la commande",
		menuShopServices: "Services boutiques",
		menuAboutUs: "À propos",
		menuSupport: "Support",
		menuHelp: "Aide",
		menuCurrentBadge: "Page actuelle",
		accountModalTitle: "Mon compte",
		accountModalSignedInDesc: "Vous pouvez vous déconnecter à tout moment. Seul votre nom est visible par les vendeurs.",
		infoBackToMall: "Retour au centre commercial",
		infoToBeFilled: "[À compléter]",
		servicesEyebrow: "Pour les commerçants",
		servicesTitle: "Services boutiques",
		servicesIntro: "Présentez votre boutique et vos produits dans les pavillons du centre commercial pour recevoir les questions et commandes des clients. Les tarifs et conditions sont définis par la direction.",
		servicesOpenShopBtn: "Ouvrir ma boutique",
		servicesCard1Title: "Vitrine dédiée à votre boutique",
		servicesCard1Desc: "Présentation de la boutique dans le pavillon choisi avec ses produits et photos.",
		servicesCard2Title: "Échange direct avec les clients",
		servicesCard2Desc: "Réception des messages et photos des clients dans un espace privé et protégé.",
		servicesCard3Title: "Formules et conditions",
		servicesCard3Desc: "Les tarifs, frais et conditions d'inscription sont renseignés par la direction.",
		servicesPlaceholderPricingLabel: "Tarifs et formules",
		servicesPlaceholderTermsLabel: "Conditions et documents requis",
		servicesPlaceholderContactLabel: "Contact commerçants",
		servicesPlaceholderNote: "Les tarifs, l'adresse et les coordonnées sont volontairement laissés vides afin que la direction les complète.",
		aboutEyebrow: "Présentation",
		aboutTitle: "À propos",
		aboutIntro: "Cette page est réservée à la présentation du centre commercial et de son équipe.",
		aboutStoryLabel: "Présentation générale",
		aboutVisionLabel: "Vision et objectifs",
		aboutLocationLabel: "Adresse / Siège",
		aboutFoundedLabel: "Création / Informations légales",
		aboutPlaceholderHint: "Complétez ces champs avec votre présentation officielle et vos informations légales.",
		supportEyebrow: "Assistance clients et vendeurs",
		supportTitle: "Support",
		supportIntro: "Coordonnées officielles pour toute demande d'aide concernant les commandes ou boutiques.",
		supportPhoneLabel: "Téléphone",
		supportWhatsappLabel: "WhatsApp support",
		supportEmailLabel: "E-mail du support",
		supportHoursLabel: "Horaires",
		supportAddressLabel: "Adresse",
		supportHelpShortcutTitle: "Une question rapide ?",
		supportHelpShortcutDesc: "Consultez la page Aide pour les questions fréquentes sur l'achat, la livraison et l'inscription.",
		supportGoHelpBtn: "Aller à l'aide",
		helpEyebrow: "Questions fréquentes",
		helpTitle: "Aide",
		helpIntro: "Réponses simples sur l'achat, la livraison et l'inscription.",
		helpCatBuying: "Achat et commandes",
		helpCatDelivery: "Livraison et expédition",
		helpCatAccount: "Inscription et compte",
		helpQ1: "Faut-il créer un compte pour parcourir ou acheter ?",
		helpA1: "Non. Vous pouvez parcourir les boutiques, ajouter au panier et commander sans créer de compte.",
		helpQ2: "Comment passer une commande ?",
		helpA2: "Ajoutez les produits souhaités au panier, ouvrez le panier puis validez les informations de commande.",
		helpQ3: "Comment contacter un vendeur avant d'acheter ?",
		helpA3: "Cliquez sur « Contacter le vendeur » depuis la boutique ou le produit. Une connexion ou inscription rapide ouvre alors la discussion privée.",
		helpQ4: "Comment suivre ma commande ?",
		helpA4: "Ouvrez le menu ☰, sélectionnez « Suivre la commande » puis saisissez votre numéro de commande ou de suivi.",
		helpQ5: "Quels sont les frais et délais de livraison ?",
		helpA5: "Les options disponibles s'affichent selon la destination et le panier. Politique officielle et délais : [À compléter].",
		helpQ6: "Comment réinitialiser mon mot de passe ?",
		helpA6: "Dans la fenêtre de connexion, cliquez sur « Mot de passe oublié ? » et saisissez votre e-mail pour recevoir un lien.",
		helpQ7: "Mon e-mail est-il visible par le vendeur ?",
		helpA7: "Non. Seul votre nom est affiché au vendeur dans la discussion, jamais votre adresse e-mail.",
		helpMoreSupportBtn: "Besoin d'aide supplémentaire ? Aller au support",
		notFoundTitle: "Page introuvable",
		notFoundDesc: "Cette page a peut-être été déplacée ou le lien est incorrect.",
		errorPageTitle: "Erreur lors du chargement",
		errorPageDesc: "Vous pouvez réessayer ou retourner à la boutique.",
		retryBtn: "Réessayer",
		backHomeBtn: "Retour à l'accueil",
		rotatingHero1: "L'élégance de votre maison et votre style au même endroit",
		rotatingHero2: "Collection complète : mode, beauté et arts de la table",
		rotatingHero3: "Qualité sélectionnée et prix de gros pour votre commerce",
		rotatingHeroPause: "Mettre en pause le titre",
		rotatingHeroPlay: "Activer le défilement du titre",
		micDenied: "Veuillez autoriser l'accès au microphone dans les paramètres du navigateur.",
		micCaptureFailed: "Impossible de capter l'audio. Vérifiez votre micro.",
		micUnsupported: "Recherche vocale non supportée sur ce navigateur."
	},
	en: {
		brandPart1: "Hadjer",
		brandPart2: "Global",
		brandPart3: "Mall",
		brandHomeAria: "Hadjer Global Mall — Home",
		offerBanner: "Hadjer Global Mall • 5 pavilions: Algeria, China, Turkey, France & Tunisia • Merchant shop rentals • All 69 provinces & worldwide shipping • Open your shop on Hadjer Mall and showcase your products to the world 🌍 • Your shop knows no borders • From Algeria to the world, start your business today • 5 international pavilions await your products • Online shop open 24 hours ✨",
		countryCurrency: "Country & currency:",
		navMainAria: "Main navigation",
		navShops: "Shops",
		navProducts: "Products",
		navRent: "Rent a shop",
		trackShipment: "Track order",
		openShopInMall: "Open your shop",
		browseShops: "Browse shops",
		favorites: "Favorites",
		cart: "Cart",
		language: "Language",
		chooseLanguage: "Select language",
		menuAria: "Menu",
		pauseStrip: "Pause strip scrolling",
		playStrip: "Play strip scrolling",
		pavilionsNavAria: "Hadjer Global Mall pavilions",
		heroSectionAria: "Hadjer Global Mall hero",
		heroCarouselAria: "Hadjer Global Mall showcase",
		heroSlideNavAria: "Slide navigation",
		heroSlide1Label: "Hadjer Global Mall",
		heroSlide1Title: "Global multi-pavilion marketplace for merchant shop rentals",
		heroSlide1Sub: "Shop across 5 international pavilions and negotiate and finalize orders directly via the built-in smart mall chat.",
		heroSlide2Label: "Beauty & Care",
		heroSlide2Title: "Cosmetics and skincare boutiques in one destination",
		heroSlide2Sub: "Brands and suppliers from Algeria, France, and Turkey in retail and wholesale.",
		heroSlide3Label: "Kitchen & Tableware",
		heroSlide3Title: "Modern tableware and kitchen essentials",
		heroSlide3Sub: "Curated collections for stores and homes with 69-province and international shipping.",
		heroSlide4Label: "Home & Decor",
		heroSlide4Title: "International decor pieces for every home and store",
		heroSlide4Sub: "Explore home decor boutiques hosted inside the mall.",
		motionPaused: "Motion paused",
		pause: "Pause",
		play: "Play",
		statsPavilions: "5 international pavilions",
		statsShopsSuffix: "rented shops",
		statsProductsSuffix: "available models",
		statsShipping: "Local & worldwide delivery",
		heroPavilionsEyebrow: "Hadjer Global Mall Pavilions",
		heroChoosePavilionAria: "Select a mall pavilion",
		shopsCountUnit: "shops",
		pavilion_all: "All",
		pavilion_dz: "Algeria Pavilion",
		pavilion_cn: "China Pavilion",
		pavilion_tr: "Turkey Pavilion",
		pavilion_fr: "France Pavilion",
		pavilion_tn: "Tunisia Pavilion",
		searchPlaceholder: "Search product, shop, or by image...",
		searchInputAria: "Search product, shop, or by image",
		searchClear: "Clear search",
		searchImagePreviewAlt: "Image search preview",
		searchRemoveImage: "Remove uploaded image",
		searchCameraAria: "Search by image or camera",
		searchCameraTitle: "Choose from gallery or take a photo",
		searchResultsAria: "Instant search results",
		searchImageMatchHeader: "Visual matches (VIP shops prioritized)",
		searchClose: "Close",
		searchMatchingShops: "Matching Shops",
		searchMatchingProducts: "Matching Products",
		enterShop: "Enter",
		showAll: "Show All",
		vipBadge: "VIP",
		vipShopBadge: "VIP Featured Shop",
		rentedShopsTitle: "Rented Shops in the Mall",
		pavilionShopsPrefix: "Shops in",
		showAllPavilionShops: "All pavilion shops",
		rentShopIn: "Rent a shop in",
		modelsCountSuffix: "models",
		addingProductsSoon: "Adding products soon",
		newShopTag: "New shop",
		merchantLabel: "Merchant:",
		ordinaryDeliveryAlt: "Standard delivery",
		sharedDeliveryAlt: "Shared delivery",
		allPavilionProducts: "All Pavilion Products",
		productsOfShop: "Products from",
		productCollectionTitle: "Product Collection",
		clearShopFilter: "Clear shop filter",
		clearStoryFilter: "Clear highlight filter",
		availableModelsSuffix: "models available",
		emptyNewShopTitle: "This new shop is preparing its product catalog",
		emptyComingSoon: "Coming Soon",
		emptyNotFoundTitle: "No matching products found",
		emptyNotFoundSub: "Try a different keyword or product code, or browse all pavilions.",
		showAllProductsAndPavilions: "View all products & pavilions",
		loadMoreModels: "Load more models",
		remainingSuffix: "remaining",
		outOfStock: "Out of stock",
		currentlyUnavailable: "Currently unavailable",
		remainingPiecesPrefix: "Only",
		pieceUnit: "pcs left",
		kgUnit: "kg",
		deliveryLabel: "Delivery:",
		addShort: "Add",
		soldOutShort: "Sold out",
		addToCartAriaPrefix: "Add",
		addToCartAriaSuffix: "to cart",
		favAddAria: "Add to favorites",
		favRemoveAria: "Remove from favorites",
		value1Title: "5 international pavilions",
		value1Text: "Algeria, China, Turkey, France & Tunisia",
		value2Title: "Flexible shop rentals",
		value2Text: "Showcase products and start selling immediately",
		value3Title: "69 provinces & global",
		value3Text: "Nationwide coverage and structured international shipping",
		stepsEyebrow: "Hadjer Global Mall merchant program",
		stepsTitle: "Start selling in three steps",
		step1Badge: "Step 1",
		step1Title: "Choose your pavilion",
		step1Text: "Select your country pavilion (Algeria, China, Turkey, France, or Tunisia) and rental plan.",
		step2Badge: "Step 2",
		step2Title: "Display your catalog",
		step2Text: "Your store appears inside its pavilion with retail/wholesale pricing and product codes.",
		step3Badge: "Step 3",
		step3Title: "Receive WhatsApp orders",
		step3Text: "Shoppers and resellers place formatted orders ready for confirmation and shipping.",
		bookShopNow: "Book your shop now",
		footerDesc: "Global marketplace uniting merchants and suppliers from Algeria, China, Turkey, France, and Tunisia under one roof with direct WhatsApp ordering.",
		footerSections: "Mall sections",
		allProducts: "All products",
		rentForMerchants: "Merchant rentals",
		mallWhatsapp: "Mall WhatsApp",
		footerHelpTitle: "Support & shop rentals",
		footerDeliveryNote: "Delivery across all 69 Algerian provinces plus international shipping to Tunisia, France, and Turkey.",
		rights: "© 2026 Hadjer Global Mall. All rights reserved.",
		admin: "Admin panel",
		openFavoritesAria: "Open favorites",
		openCartAria: "Open cart",
		cartDesc: "Shipment weight, delivery fees, and estimated time are calculated automatically.",
		cartEmptyTitle: "Your cart is waiting",
		cartEmptySub: "Add retail items or wholesale series to calculate shipping and weight automatically.",
		browseCollection: "Browse collection",
		seriesWord: "series",
		seriesPluralWord: "Series",
		piecesPluralWord: "Pieces",
		weightWord: "Weight",
		destinationCountryLabel: "Destination country",
		selectDestinationPlaceholder: "Select delivery country to calculate shipping",
		noSharedShippingRoute: "No common shipping destination is available for all items in cart.",
		smartLightParcelTitle: "Smart light-parcel shipping",
		smartHeavyParcelTitle: "International heavy-parcel cargo",
		estimatedDurationLabel: "Est. delivery:",
		carrierLabel: "Carrier",
		shippingCostLabel: "Shipping fee",
		estimatedTimeLabel: "Estimated time",
		shippingUnavailableNow: "Currently unavailable for shipping",
		intlPaymentOptionsTitle: "International payment options",
		productsSubtotalLabel: "Products subtotal",
		deliveryShortLabel: "Delivery",
		grandTotalLabel: "Grand total",
		proceedCheckout: "Proceed to checkout",
		chooseAvailableCountryFirst: "Select an available country first",
		myFavoritesTitle: "My Favorites",
		myFavoritesDesc: "Save your favorite models and return anytime.",
		noFavoritesTitle: "No saved items yet",
		noFavoritesSub: "Tap the heart icon on any product card to save it here.",
		discoverCollection: "Explore catalog",
		addedPieceToast: "1 piece added to cart",
		addedSeriesToast: "1 series added to cart",
		addOnePiece: "Add 1 piece",
		addOneSeries: "Add 1 series",
		productDetailsPrefix: "Details",
		quickViewIntro: "Curated item at Hadjer Global Mall, available in the listed sizes and colors.",
		availableStockPrefix: "In stock:",
		fabricTypeLabel: "Fabric / Material",
		seriesPiecesLabel: "Pieces per series",
		piecesCountSuffix: "pieces",
		availableColorsLabel: "Available colors",
		seriesSizesLabel: "Series sizes & breakdown",
		originCountryLabel: "Origin country",
		weightPerPieceLabel: "Weight / piece",
		shippingAvailableToLabel: "Ships to",
		algeriaDeliveryMethodLabel: "Delivery option in Algeria",
		chooseCountryForShippingCalc: "Select destination country to calculate shipping by weight and duration.",
		piecePriceLabel: "Unit price",
		seriesPriceLabel: "Series price",
		piecesCountInputLabel: "Pieces",
		seriesCountInputLabel: "Series quantity",
		totalPiecesWeightLabel: "Total pieces / weight",
		chooseCountryFirst: "Choose country first",
		addToOrderCart: "Add to cart",
		canEditQtyBeforeOrder: "You can adjust quantities before placing your order",
		addedModelToast: "Added to cart",
		trackShipmentTitle: "Track your shipment",
		trackShipmentDesc: "Enter your order number (HH-...) or tracking number (HJM-...) to check shipping progress.",
		searchBtn: "Search",
		shipmentNotFound: "Shipment not found",
		trackingNumberLabel: "Tracking number",
		awaitingTravelerTitle: "Awaiting traveler / driver",
		awaitingTravelerDesc: "Your shipment is posted on the shared transport network and will be confirmed soon.",
		orderNumberLabel: "Order number",
		weightDurationLabel: "Weight / Time",
		intlPaymentStatusTitle: "Payment status (international)",
		orderInfoTitle: "Order Information",
		orderInfoDesc: "Enter recipient and shipping details. Prices are computed server-side in",
		estimatedWeightLabel: "Estimated weight",
		shippingPriceLabel: "Shipping fee",
		customerOrShopNameLabel: "Customer or shop name",
		phoneLabel: "Phone number",
		intlPhoneLabel: "International phone number",
		blockedPhoneAlert: "This phone number is blocked from placing new orders. Please contact support.",
		duplicateOrderAlert: "Notice: a previous order was placed with this phone within the last 24 hours",
		wilayaDzLabel: "Province (69 Algerian wilayas)",
		selectWilayaPlaceholder: "Select from 69 provinces",
		communeLabel: "Municipality / Commune",
		selectCommunePlaceholder: "Select or enter municipality below",
		wilayaTnLabel: "Governorate (24 Tunisian governorates)",
		selectTnWilayaPlaceholder: "Select from 24 governorates",
		cityLabel: "City",
		districtLabel: "District / Street",
		postalCodeLabel: "Postal code",
		paymentMethodLabel: "Payment method",
		codLabel: "Cash on delivery",
		manualConfirmPaymentLabel: "Manual admin confirmation",
		intlPaymentOrderLabel: "International payment option",
		abandonedCartConsent: "I consent to temporarily save my cart and phone so I can complete this order later.",
		abandonedCartSaved: "Cart saved with your consent.",
		submittingOrder: "Placing order...",
		submitManualConfirmOrder: "Submit for manual confirmation",
		confirmCodOrder: "Confirm order (Cash on delivery)",
		orderSecurityNote: "Order details are sent securely to Hadjer Global Mall management only.",
		orderSuccessTitle: "Order placed successfully",
		trackShipmentNow: "Track shipment now",
		sendOrderWhatsapp: "Send complete order via WhatsApp",
		printReceipt: "Print receipt",
		openShopSuccessTitle: "Your mall shop is booked successfully",
		merchantRentalSystemLabel: "Merchant Shop Rental Program",
		openShopModalTitle: "Open your shop in Hadjer Global Mall",
		openShopModalDesc: "Choose your pavilion and rental plan to showcase products to buyers immediately.",
		shopNameLabel: "Shop name",
		merchantFullNameLabel: "Merchant / Company name",
		phoneWhatsappLabel: "Phone / WhatsApp",
		cityOrWilayaLabel: "City / Province",
		requiredPavilionLabel: "Target pavilion",
		mainCategoryLabel: "Main category",
		shopSpecialtyLabel: "Shop specialty",
		chooseRentalPlanLabel: "Choose rental plan",
		shopShortDescLabel: "Short description (optional)",
		confirmOpenShop: "Confirm shop booking",
		cancel: "Cancel",
		sendRentalWhatsapp: "Confirm rental via WhatsApp",
		viewShopInMall: "Browse shop in mall",
		openShopPendingSuccessTitle: "Your request has been received; your shop will be activated after admin approval",
		openShopUsernameLabel: "Login username",
		openShopUsernamePlaceholder: "e.g. boutique_noor",
		openShopPasswordLabel: "Password (8+ characters)",
		openShopPasswordHint: "You will use these credentials in Merchant Login once your shop is approved.",
		showPasswordAria: "Show password",
		hidePasswordAria: "Hide password",
		openShopSubmittingLabel: "Submitting shop request...",
		merchantLoginBtn: "Merchant Login",
		merchantPortalTitle: "Merchant Portal — Hadjer Global Mall",
		merchantPortalSub: "Sign in with your shop account to manage products, orders, and invoices.",
		pendingRequestsTitle: "Pending Shop Requests",
		pendingRequestsEmpty: "There are no pending shop requests right now.",
		pendingBadge: "Pending Approval",
		approveShopBtn: "Approve & Activate",
		rejectShopBtn: "Reject / Disable",
		registeredAtLabel: "Requested on:",
		planWord: "Plan:",
		locationWord: "Location:",
		freePriceLabel: "Free (0 DZD)",
		welcomeGiftBadge: "Welcome Gift",
		freeBadge: "Free",
		openShopSubmitBtn: "Submit Shop Request",
		trialEndsPrefix: "Trial — ends",
		trialExpiredBadge: "Trial Expired",
		expiredTrialsTitle: "Expired Free-Trial Shops",
		extendTrialBtn: "Extend",
		upgradePaidPlanBtn: "Upgrade to Paid Plan",
		upgradeToMonthlyBtn: "Upgrade to Monthly",
		upgradeToLifetimeBtn: "Upgrade to Founding Plan",
		deliveredSalesLabel: "Total Delivered Sales",
		trialExpiredBanner: "Your free trial period has ended. Please upgrade to a paid plan to continue.",
		trialReadOnlyNote: "Dashboard is in read-only mode — your shop, products, and images remain preserved.",
		freePlanLimitReached: "You reached the free plan limit. Upgrade your plan to add more products.",
		planLimitCounterPrefix: "Plan limit:",
		adminPortalTitle: "Management Portal — Hadjer Global Mall",
		adminPortalSub: "The mall owner dashboard is completely isolated from individual shop customers and orders.",
		previewModeBadge: "Preview Demo Mode",
		previewModeDesc: "Direct preview entry is enabled in development only; password-protected in production.",
		mallOwnerTab: "Mall Owner",
		shopDashboardTab: "Shop Dashboard",
		previewDirectEntryHint: "Enter the mall owner dashboard directly without a password in preview mode.",
		enteringLoader: "Signing in...",
		enterMallOwnerDashboard: "Enter Mall Owner Dashboard",
		setupAdminPasswordHint: "Choose an admin password (at least 8 characters) to secure the portal.",
		newAdminPasswordLabel: "New admin password",
		confirmPasswordLabel: "Confirm password",
		savePasswordAndEnter: "Save password & enter",
		adminPasswordLabel: "Admin password",
		mallOwnerIsolationNote: "The mall owner views shops, statuses, and commissions only — never private orders or customer data.",
		verifyingLoader: "Verifying...",
		enterAsMallOwner: "Sign in as Mall Owner",
		staffUsernameLabel: "Shop username (manager / agent / accountant)",
		passwordLabel: "Password",
		enterShopDashboard: "Sign in to Shop Dashboard",
		backToStore: "Back to storefront",
		openingDashboardLoader: "Opening dashboard...",
		mallOwnerHeaderBadge: "Mall Owner · Full Isolation Active",
		mallStorefrontLink: "Storefront",
		logout: "Sign out",
		ownerEyebrow: "Shop & Commission Management",
		ownerTitle: "Mall Owner Dashboard",
		ownerSubtitle: "Add shops, create manager accounts, configure commissions, and track due, paid, and remaining balances. Each shop's orders, customers, and products remain fully isolated.",
		refresh: "Refresh",
		addNewShop: "Add new shop",
		totalDueCommissions: "Total Commissions Due",
		totalDueCommissionsNote: "Computed server-side on delivered orders and reversed on returns",
		totalPaidCommissions: "Total Commissions Paid",
		totalPaidCommissionsNote: "Total payments recorded from shops",
		totalRemainingCommissions: "Remaining Commissions",
		totalRemainingCommissionsNote: "Due minus paid",
		shopsListTitle: "Shops Directory",
		loadingShops: "Loading shops...",
		noShopsYet: "No shops yet. Click \"Add new shop\" to create the first store and manager account.",
		activeStatus: "Active",
		suspendedStatus: "Suspended",
		commissionLabel: "Commission:",
		percentOfDelivered: "% on delivered",
		fixedPerDeliveredOrder: "per delivered order",
		managerLabel: "Shop Owner:",
		noManagerYet: "No shop owner assigned",
		referralCodeLabel: "Referral code:",
		activeShortLabel: "active",
		discount30ActiveLabel: "30% off active",
		fullSubscriptionLabel: "Standard fee",
		dueLabel: "Due",
		paidLabel: "Paid",
		remainingLabel: "Remaining",
		suspendAction: "Suspend",
		activateAction: "Activate",
		vipEnabled: "VIP Active",
		enableVip: "Enable VIP",
		paidThisMonth: "Paid this month",
		unpaidThisMonth: "Unpaid",
		commissionBtn: "Commission",
		updateManagerBtn: "Update Owner",
		createManagerBtn: "Create Owner",
		recordPaymentBtn: "Record Payment",
		paymentHistoryBtn: "Payment Log",
		addShopDialogTitle: "Add New Shop & Create Owner",
		addShopDialogDesc: "Each shop maintains isolated products, orders, and accounting inside its private dashboard.",
		shopPhoneLabel: "Shop phone",
		pavilionFieldLabel: "Pavilion",
		cityOptionalLabel: "City (optional)",
		inviterReferralCodeLabel: "Inviter referral code (optional)",
		enableVipCheckbox: "Enable VIP membership for shop",
		commissionTypeLabel: "Commission type",
		commissionTypePercentage: "Percentage (%) on delivered orders",
		commissionTypeFixed: "Fixed fee per delivered order",
		percentageLabel: "Percentage (%)",
		amountLabel: "Amount",
		shopManagerAccountHeading: "Shop owner account",
		managerDisplayNameLabel: "Owner name",
		englishUsernameLabel: "Username (ASCII)",
		password8CharsLabel: "Password (min 8 chars)",
		createShopAndManagerBtn: "Create Shop & Owner",
		editCommissionTitle: "Edit commission",
		editCommissionDesc: "Computed server-side on delivery and automatically reversed if returned.",
		calculationMethodLabel: "Calculation method",
		currencyLabel: "Currency",
		saveCommissionBtn: "Save commission",
		managerAccountTitle: "Shop Owner Account",
		managerAccountDesc: "This account accesses only this shop and cannot view any other store.",
		newPassword8PlusLabel: "New password (8+ chars)",
		saveManagerBtn: "Save owner account",
		recordCommissionPaymentTitle: "Record Commission Payment",
		currentRemainingLabel: "Current balance:",
		paidAmountLabel: "Paid amount",
		noteOptionalLabel: "Note (optional)",
		confirmPaymentBtn: "Confirm payment",
		paymentHistoryTitle: "Commission Payment Log",
		paymentHistoryDesc: "Displays recorded payment amounts and timestamps only.",
		loadingGeneric: "Loading...",
		noCommissionPaymentsYet: "No commission payments recorded for this shop yet.",
		mallShortLink: "Mall",
		shopDashboardEyebrow: "Shop Dashboard • Private & Protected Data",
		shopAdminFallbackTitle: "Shop Management",
		shopDashboardSubtitle: "Manage products, orders, 80mm thermal receipts, QR shipping labels, customer ledgers, and shipping settings.",
		newSaleBtn: "New Sale",
		addModelBtn: "Add Product",
		tabProducts: "Shop Products",
		tabOrders: "Orders & Invoices",
		tabCustomers: "Customers & Debts",
		tabShipping: "International Shipping",
		tabReports: "Reports & Stock",
		tabSecurity: "Blocked & Carts",
		tabPixels: "Tracking & Sheets",
		tabStaff: "Shop Staff",
		kpiShopModels: "Your models",
		kpiVisibleInStore: "Live in store",
		kpiOutOfStock: "Out of stock",
		visibleStatus: "Visible",
		hiddenStatus: "Hidden",
		copyLandingLink: "Copy landing page link",
		editBtn: "Edit",
		hideBtn: "Hide",
		showBtn: "Show",
		advancedIntlShippingTools: "Advanced international & shared transport tools",
		dailySummaryAria: "Daily summary",
		salesToday: "Today's sales",
		ordersTodaySuffix: "orders today",
		collectedToday: "Collected today",
		paymentsToday: "today's payments",
		totalDebts: "Total receivables",
		onCustomers: "customer balances",
		ordersSourceLabel: "Order sources",
		sourceFacebook: "Facebook",
		sourceTiktok: "TikTok",
		sourceDirect: "Direct",
		referralCardAria: "30% monthly referral program",
		continuousReferralBadge: "Ongoing Referral Program",
		referralMotivationalHeadline: "Invite 3 shops and get 30% off every month as long as they stay subscribed!",
		yourReferralCode: "Your referral code",
		copyCodeBtn: "Copy code",
		referralCongratsPrefix: "Congrats! 30% discount is active for",
		insteadOf: "instead of",
		invitedShopSlotPrefix: "Invited Shop #",
		referralSlotQualified: "Active / paid this month",
		referralSlotSuspended: "Suspended",
		referralSlotUnpaid: "Awaiting monthly payment",
		referralSlotEmpty: "Waiting for signup with your code",
		activeBadge: "Active",
		inactiveBadge: "Inactive",
		customersLedgerTitle: "Customer Ledgers, Debts & Payments",
		customersLedgerDesc: "Track customer balances, invoices, and versements calculated securely on the server.",
		searchNamePhonePlaceholder: "Search by name or phone...",
		loadingCustomers: "Loading customer ledgers...",
		noCustomersYet: "Customer ledgers will appear automatically after the first order or invoice.",
		currentBalanceLabel: "Current balance",
		paymentAmountPlaceholder: "Payment amount",
		recordVersementBtn: "Record payment",
		invoicesPaymentsLog: "Invoices & payments log",
		saleInvoiceLabel: "Sale invoice",
		versementLabel: "Payment",
		balanceAdjustmentLabel: "Balance adjustment",
		staffPanelTitle: "Staff Accounts & Permissions",
		staffPanelDesc: "Create encrypted role-based accounts: Shop Manager (full access), Order Agent (orders & printing), Accountant (balances & summary).",
		staffNameLabel: "Staff name",
		rolePermissionLabel: "Role & permission",
		createAccountBtn: "Create account",
		noStaffYet: "No additional staff accounts yet. Use the form above to add an agent or accountant.",
		disableBtn: "Disable",
		enableBtn: "Enable",
		disabledStatus: "Disabled",
		sheetsTitle: "Google Sheets Sync (Apps Script Webhook)",
		sheetsDesc: "Automatically sync each new order along with its attribution source (Facebook / TikTok / Direct).",
		connectedBadge: "Connected",
		saveLinkBtn: "Save webhook",
		testConnectionBtn: "Test connection",
		ordersWorkbenchTitle: "Orders, 80mm Thermal Receipts & Shipping Labels",
		ordersWorkbenchDesc: "Update order status in one click, print 80mm receipts, or batch print QR Bordereau labels.",
		printBatchBordereau: "Print Bordereau Labels",
		loadingOrders: "Loading orders...",
		noOrdersYet: "No orders recorded yet",
		noOrdersSub: "New orders from the storefront or product landing pages will appear here immediately.",
		sourcePrefix: "Source:",
		directPosBadge: "Direct POS · Zero mall commission",
		duplicate24hBadge: "Duplicate 24h",
		receipt80mmBtn: "80mm Receipt",
		bordereauLabelBtn: "Bordereau Label",
		syncedSheets: "Synced with Sheets",
		resyncSheets: "Resync Sheets",
		sendToSheets: "Send to Sheets",
		intlOrdersTrackingTitle: "International Orders & Tracking",
		intlOrdersTrackingDesc: "Manage tracking numbers, carriers, shipment status, and manual international payments.",
		refreshListBtn: "Refresh list",
		shippingRoutesTitle: "International & Domestic Shipping Routes",
		shippingRoutesDesc: "Configure carriers, base + per-kg pricing, currencies, durations, customs, and shared transport.",
		intlRouteTag: "International (manual confirmation)",
		domesticDeliveryTag: "Domestic delivery",
		customsIncludedBadge: "Customs included",
		customsExcludedBadge: "Customs excluded",
		travelerEnabledBadge: "Travelers: enabled",
		travelerDisabledBadge: "Travelers: disabled",
		basePriceLabel: "Base price",
		pricePerKgLabel: "Price per kg",
		estimatedDeliveryDurationLabel: "Estimated duration",
		saveRouteBtn: "Save route",
		productShippingSettingsTitle: "Per-Product Shipping Settings",
		productShippingSettingsDesc: "Configure origin country, allowed destinations, and piece weight (kg) per item.",
		searchCodeNamePlaceholder: "Search by code or name...",
		productOriginLabel: "Origin country",
		allowedCountriesLabel: "Allowed destinations",
		saveBtn: "Save",
		blockPhoneBtn: "Block number",
		publishSharedBtn: "Post to shared transport",
		publishedSharedBtn: "Posted: awaiting traveler",
		saveUpdateBtn: "Save update",
		reportsTitle: "Sales, Profit & Inventory Reports",
		reportsDesc: "Profit summary (sales minus purchase cost) by category and currency with CSV export.",
		exportOrdersCsvBtn: "Export Orders CSV",
		exportInventoryCsvBtn: "Export Inventory & Profit CSV",
		activeOrdersKpi: "Active orders",
		netProfitKpi: "Est. net profit",
		outOfStockKpi: "Out of stock items",
		abandonedBlockedKpi: "Abandoned carts / Blocked",
		salesByCurrencyTitle: "Total sales by currency",
		salesByCategoryTitle: "Sales & profit by category & currency",
		stockByCategoryTitle: "Inventory summary by category",
		inventoryMgmtTitle: "Inventory & purchase cost per product",
		blockedPhonesTitle: "Blocked phone numbers",
		unblockBtn: "Unblock",
		abandonedCartsTitle: "Consented abandoned carts",
		pixelsTitle: "Meta Pixel & TikTok Pixel Settings",
		saveSettingsBtn: "Save settings",
		refreshBtn: "Refresh",
		noteOptionalPlaceholder: "Note (optional)...",
		webhookUrlLabel: "Webhook URL (HTTPS · script.google.com)",
		staffNamePlaceholder: "Adam / Sarah",
		currencyUnitDzd: "DZD",
		returnedShortBtn: "Returned",
		selectOrderAriaPrefix: "Select order",
		noIntlOrdersYet: "No orders recorded yet",
		noIntlOrdersSub: "New orders placed in the store will appear here automatically with tracking numbers.",
		intlManualBadge: "International — Manual confirmation (no COD)",
		domesticCodBadge: "Domestic delivery — Cash on delivery",
		stockDeductedBadge: "Stock deducted",
		weightLabel: "Weight",
		trackingNumberFieldLabel: "Tracking number",
		carrierFieldLabel: "Carrier",
		shipmentStatusFieldLabel: "Shipment status",
		paymentMethodNoteLabel: "Payment method (customer note)",
		paymentMethodPlaceholder: "Bank transfer / BaridiMob / Wise...",
		enabledBadge: "Enabled",
		disabledBadge: "Disabled",
		autoPlaceholder: "Auto",
		showingFirst30Note: "Showing first 30 products — use search to quickly filter any item.",
		pixelsDesc: "Enter official tracking IDs only. ViewContent, AddToCart, InitiateCheckout, and Purchase events are tracked automatically.",
		metaPixelIdLabel: "Meta Pixel ID (Facebook / Instagram)",
		tiktokPixelIdLabel: "TikTok Pixel ID",
		pixelsSecurityNote: "Pixel ID formats are validated server-side to block unauthorized scripts.",
		blockedPhonesDesc: "Any phone number in this list is automatically blocked from placing orders.",
		blockReasonPlaceholder: "Block reason (e.g. repeated fake orders)",
		noBlockedPhones: "No blocked phone numbers right now.",
		abandonedCartsDesc: "Shows only carts where shoppers explicitly consented to save their cart.",
		noAbandonedCarts: "No saved abandoned carts yet.",
		estimatedValueLabel: "Estimated value",
		pieceUnitWord: "pcs",
		noSalesYet: "No recorded sales yet — breakdowns appear here automatically once an order is confirmed.",
		ordersCol: "Orders",
		unitsCol: "Units sold",
		piecesShortCol: "Units",
		salesCol: "Sales",
		profitCol: "Profit",
		categoryCol: "Category",
		currencyCol: "Currency",
		estCostCol: "Est. cost (DZD)",
		netProfitCol: "Net profit (DZD)",
		modelsCol: "Models",
		totalUnitsCol: "Total units",
		outOfStockCol: "Out of stock",
		costValueCol: "Stock cost value",
		inventoryNote: "Inventory decreases automatically on order confirmation and restores on cancellation.",
		salePriceLabel: "Sale price",
		marginLabel: "Margin",
		stockQtyCol: "Stock (pcs)",
		purchaseCostLabel: "Purchase cost (DZD)",
		productFormEditTitle: "Edit",
		productFormAddTitle: "Add New Product",
		productFormDesc: "Enter product and series details as displayed to shoppers.",
		productCodeField: "Model code",
		productNameField: "Product name",
		mainCategoryField: "Main category",
		clothingSubcategoryField: "Clothing subcategory",
		materialTypeField: "Material / Type",
		fabricTypeField: "Fabric type",
		saleModeField: "Sale mode",
		refUnitPriceField: "Reference unit price (DZD)",
		piecesPerSeriesField: "Pieces per series",
		retailPriceField: "Retail price (DZD)",
		wholesalePriceField: "Full series price (DZD)",
		sizesDetailsField: "Series sizes",
		colorsField: "Colors",
		colorsHelpNote: "Enter color names separated by commas, or name:#hex.",
		availabilityStatusField: "Availability",
		sortOrderField: "Sort order",
		estWeightField: "Estimated weight (kg)",
		estWeightHelp: "Used automatically for smart international shipping calculation (<3 kg traveler vs ≥3 kg DHL/Aramex).",
		storyHighlightsField: "Story highlights",
		productImagesField: "Product images",
		autoCompressHint: "Images are automatically compressed before upload (max 1280px)",
		takeCameraPhotoBtn: "Take camera photo",
		uploadFromDeviceBtn: "Upload from device",
		compressingLabel: "Compressing...",
		uploadingLabel: "Uploading...",
		pasteImageLinksPlaceholder: "Or paste image URLs https://... (one per line)",
		saveModelBtn: "Save Product",
		savingLabel: "Saving...",
		cancelBtn: "Cancel",
		bonDialogTitle: "80mm Thermal Receipt — Bon de Vente",
		bonDialogDesc: "Preview and print 80mm receipt with automatic balance calculation and WhatsApp PDF sharing.",
		preparingInvoiceLabel: "Preparing invoice...",
		recordCustomerVersementLabel: "Record customer payment (Versement)",
		paymentNotePlaceholder: "Payment note (optional)...",
		print80mmBtn: "Print 80mm",
		pdfShareBtn: "PDF / Share",
		openCustomerWhatsappBtn: "Open Customer WhatsApp",
		bordereauDialogTitle: "Shipping Label (Bordereau)",
		bordereauDialogDesc: "Print-ready parcel label showing sender, recipient, phone, address, COD amount, and QR code.",
		printAllPrefix: "Print all",
		printLabelBtn: "Print label",
		labelSingular: "label",
		labelPlural: "labels",
		directSaleDialogTitle: "New Direct Sale (POS)",
		directSaleDialogDesc: "Pick items, enter paid amount, record credit if needed, print 80mm receipt, and deduct stock automatically.",
		searchModelPlaceholder: "Search by product name or code (e.g. HH-01)...",
		loadingProductsLabel: "Loading products...",
		noMatchingProductsLabel: "No matching products.",
		selectedProductsLabel: "Selected items",
		tapProductToAddNote: "Tap any product above to add it to the invoice.",
		customerNameField: "Customer name",
		walkInCustomerPlaceholder: "Walk-in customer",
		customerPhoneField: "Customer phone",
		optionalTag: "(optional)",
		wilayaAddressOptionalField: "Province / Address (optional)",
		posAddressPlaceholder: "Direct POS — Store",
		grandTotalPosLabel: "Grand Total",
		paidAmountPosLabel: "Paid amount (Versement)",
		paidFullBtn: "Paid in full",
		fullCreditBtn: "Full credit",
		remainingDebtLabel: "Balance due (customer debt)",
		confirmSalePrintBtn: "Confirm Sale & Print 80mm",
		recordingSaleLabel: "Recording sale...",
		switchToWholesale: "Wholesale (switch)",
		switchToRetail: "Retail (switch)",
		availableShort: "Stock:",
		outShort: "Out",
		landingNotFoundTitle: "Product currently unavailable",
		landingNotFoundDesc: "Check the campaign link or return to the mall.",
		backToStoreBtn: "Back to Mall",
		landingOrderRecorded: "Order placed successfully",
		landingSubmitAnother: "Place another order",
		landingOrderNowTitle: "Order now in under a minute",
		landingFastDelivery: "Fast delivery across 69 provinces",
		landingCodBadge: "Cash on delivery",
		landingConfirmOrderBtn: "Confirm Order Now",
		landingConfirmingBtn: "Confirming order...",
		landingOrderNowMobileBtn: "Order Now",
		landingAvailableFast: "In stock for express dispatch",
		removeItem: "Remove",
		fullNameOrShop: "Customer / Shop",
		phoneNumber: "Phone number",
		shippingCountry: "Country",
		wilaya: "Province",
		statusLabel: "Status",
		dateLabel: "Date",
		statusOutOfStock: "Out of stock",
		statusAvailable: "Available",
		mallBrandName: "Hadjer Global Mall",
		address: "Address",
		decreaseQty: "Decrease quantity",
		increaseQty: "Increase quantity",
		sendWhatsappOrder: "Confirm order on WhatsApp",
		perPiece: "per piece",
		perSeriesLabel: "per series",
		piecesCount: "pcs",
		buyRetail: "Retail",
		buyWholesale: "Wholesale (series)",
		fullName: "Full name",
		customerNamePlaceholder: "e.g. Amina Benali",
		governorate: "Governorate (24)",
		commune: "Municipality",
		districtOrAddress: "District / Address",
		chooseCommune: "Choose municipality...",
		quantityLabel: "Quantity",
		estimatedSubtotal: "Estimated total",
		totalLabel: "Total",
		contactSeller: "Contact seller",
		demoBadge: "Demo model",
		directChatSeller: "Direct chat with seller",
		chatInquiringProduct: "Inquiring about this product:",
		chatStartWith: "Start conversation with",
		chatPromptHint: "Write your message or send a photo below and the shop owner will respond directly.",
		chatPlaceholder: "Type your message here...",
		chatSendBtn: "Send",
		customsNoticeText: "Customs fees are not included in the price and may apply upon delivery depending on local laws.",
		customsIncludedText: "Customs fees are included for this route according to management settings.",
		internationalPaymentNotice: "Cash on delivery is not available for international shipping — choose an international payment method below to confirm your order.",
		offlineModeBanner: "Offline mode — showing saved version",
		backOnlineBanner: "Internet connection restored",
		installAppBtn: "Install app (works offline)",
		installIosBtn: "Install on iPhone / iPad",
		installIosTitle: "Install Hadjer Global Mall",
		installIosStep1: "Tap the Share button in Safari.",
		installIosStep2: "Choose Add to Home Screen.",
		closeBtn: "Close",
		authChatGateTitle: "Sign in to message the seller",
		authChatGateDesc: "Browsing and buying stay open without an account. Create a quick account to start chatting.",
		authTabSignUp: "Sign up",
		authTabSignIn: "Sign in",
		authNameLabel: "Full name",
		authNamePlaceholder: "e.g. Amina Benali",
		authEmailLabel: "Email address",
		authEmailPlaceholder: "example@email.com",
		authPasswordLabel: "Password",
		authPasswordPlaceholder: "At least 6 characters",
		authSignUpSubmitBtn: "Create account & chat",
		authSignInSubmitBtn: "Sign in & chat",
		authForgotPasswordLink: "Forgot password?",
		authBackToSignIn: "Back to sign in",
		authForgotPasswordTitle: "Reset password",
		authForgotPasswordDesc: "Enter your email and we will send you a password reset link.",
		authSendResetLinkBtn: "Send reset link",
		authResetLinkSent: "A password reset link has been sent to your email.",
		authResetNewPasswordTitle: "Set a new password",
		authResetNewPasswordDesc: "Enter a new password for your account.",
		authNewPasswordPlaceholder: "New password (6+ chars)",
		authConfirmPasswordPlaceholder: "Confirm new password",
		authSaveNewPasswordBtn: "Save password",
		authPasswordUpdated: "Password updated ✓",
		authPasswordMinError: "Password must be at least 6 characters long.",
		authPasswordMismatch: "Passwords do not match.",
		authGenericError: "Something went wrong. Please try again.",
		authSignOutBtn: "Sign out",
		authSignedOutToast: "You have been signed out.",
		authSignedInAs: "Signed in as:",
		authPrivacyNote: "Only your name is shown to the shop owner—never your email.",
		authSupabaseNotConfiguredTitle: "Messaging is not configured yet",
		authSupabaseNotConfiguredDesc: "Please connect real Supabase credentials and run the SQL script to enable accounts and messages.",
		inboxMerchantSignInTitle: "Merchant inbox sign in",
		inboxMerchantSignInDesc: "Sign in with your Supabase account linked to this shop to reply to customers.",
		inboxNotShopOwnerTitle: "This account is not linked to this shop",
		inboxNotShopOwnerDesc: "Add this user ID to the shop_owners table in Supabase to grant access to this shop's inbox:",
		inboxCopyUserId: "Copy ID",
		inboxUserIdCopied: "ID copied",
		inboxAttachPhoto: "Send photo",
		inboxSendingPhoto: "Uploading photo...",
		menuMyAccount: "My account / Sign in",
		menuMyAccountLabel: "My account",
		menuShopsAndProducts: "Shops & Products",
		menuPavilionsSub: "International Pavilions",
		menuTrackOrder: "Track Order",
		menuShopServices: "Shop Services",
		menuAboutUs: "About Us",
		menuSupport: "Support",
		menuHelp: "Help",
		menuCurrentBadge: "Current page",
		accountModalTitle: "My Account",
		accountModalSignedInDesc: "You can sign out at any time. Only your name is visible to shop owners when messaging.",
		infoBackToMall: "Back to the mall",
		infoToBeFilled: "[To be filled]",
		servicesEyebrow: "For Merchants",
		servicesTitle: "Shop Services",
		servicesIntro: "Showcase your shop and products inside the mall pavilions to reach shoppers and receive inquiries and orders. Pricing and terms are set by mall management.",
		servicesOpenShopBtn: "Open your shop",
		servicesCard1Title: "Dedicated shop showcase",
		servicesCard1Desc: "Display your shop inside its pavilion with its products and photos.",
		servicesCard2Title: "Direct customer messaging",
		servicesCard2Desc: "Receive customer messages and photos inside a private, protected inbox.",
		servicesCard3Title: "Plans & terms",
		servicesCard3Desc: "Subscription rates, fees, and onboarding terms are filled in by management.",
		servicesPlaceholderPricingLabel: "Pricing & plans",
		servicesPlaceholderTermsLabel: "Terms & required documents",
		servicesPlaceholderContactLabel: "Merchant contact",
		servicesPlaceholderNote: "Pricing, address, and contact fields are intentionally left blank for management to complete.",
		aboutEyebrow: "About the Mall",
		aboutTitle: "About Us",
		aboutIntro: "This page is reserved for the mall overview, mission, and team details.",
		aboutStoryLabel: "Mall overview",
		aboutVisionLabel: "Vision & goals",
		aboutLocationLabel: "Address / Location",
		aboutFoundedLabel: "Founded / Registration info",
		aboutPlaceholderHint: "Fill in these fields with your official story, address, and legal details when ready.",
		supportEyebrow: "Customer & Merchant Care",
		supportTitle: "Support",
		supportIntro: "Official contact channels for help with orders or shops.",
		supportPhoneLabel: "Phone number",
		supportWhatsappLabel: "Support WhatsApp",
		supportEmailLabel: "Support email",
		supportHoursLabel: "Working hours",
		supportAddressLabel: "Address",
		supportHelpShortcutTitle: "Have a quick question?",
		supportHelpShortcutDesc: "Visit the Help page for common questions about buying, delivery, and registration.",
		supportGoHelpBtn: "Go to Help",
		helpEyebrow: "FAQ",
		helpTitle: "Help",
		helpIntro: "Clear answers about buying, delivery, and registering an account.",
		helpCatBuying: "Buying & Orders",
		helpCatDelivery: "Delivery & Shipping",
		helpCatAccount: "Registration & Account",
		helpQ1: "Do I need an account to browse or buy?",
		helpA1: "No. You can browse shops, add items to your cart, and place orders without signing in.",
		helpQ2: "How do I place an order?",
		helpA2: "Add the items you want to your cart, open the cart, and submit your order details.",
		helpQ3: "How can I contact a seller before buying?",
		helpA3: "Tap 'Contact seller' on a shop card or product page. You will be asked to sign in or create a quick account to open the private chat.",
		helpQ4: "How do I track my order?",
		helpA4: "Open the ☰ side menu, select 'Track Order', and enter your order or tracking number.",
		helpQ5: "What are the delivery fees and times?",
		helpA5: "Available shipping details appear based on destination and cart contents. Official policy and lead times: [To be filled].",
		helpQ6: "How do I reset my password?",
		helpA6: "In the sign-in form, tap 'Forgot password?', enter your email, and follow the reset link sent to you.",
		helpQ7: "Can shop owners see my email address?",
		helpA7: "No. Only your name is shown to the shop owner inside chat—never your email address.",
		helpMoreSupportBtn: "Need more help? Go to Support",
		notFoundTitle: "Page not found",
		notFoundDesc: "This page may have been moved or the link is incorrect.",
		errorPageTitle: "Something went wrong",
		errorPageDesc: "You can try again or return to the store.",
		retryBtn: "Try again",
		backHomeBtn: "Back to home",
		rotatingHero1: "Your home elegance and style in one place",
		rotatingHero2: "Complete collection of fashion, beauty, and kitchenware",
		rotatingHero3: "Curated quality and wholesale prices for your business",
		rotatingHeroPause: "Pause headline rotation",
		rotatingHeroPlay: "Resume headline rotation",
		micDenied: "Please allow microphone access in your browser settings.",
		micCaptureFailed: "Could not capture audio. Check your microphone and retry.",
		micUnsupported: "Voice search is not supported in this browser."
	},
	tr: {
		brandPart1: "Hadjer",
		brandPart2: "Global",
		brandPart3: "Mall",
		brandHomeAria: "Hadjer Global Mall — Ana Sayfa",
		offerBanner: "Hadjer Global Mall • 5 uluslararası pavilyon: Cezayir, Çin, Türkiye, Fransa ve Tunus • Tüccarlar için mağaza kiralama • 69 vilayet ve uluslararası teslimat • Mağazanızı Hadjer Mall'da açın ve ürünlerinizi dünyaya sergileyin 🌍 • Sınır tanımayan mağazanız • Cezayir'den dünyaya ticaretinizi bugün başlatın • 5 uluslararası pavilyon ürünlerinizi bekliyor • 24 saat açık çevrimiçi mağaza ✨",
		countryCurrency: "Ülke ve para birimi:",
		navMainAria: "Ana gezinme",
		navShops: "Mağazalar",
		navProducts: "Ürünler",
		navRent: "Mağaza Kirala",
		trackShipment: "Sipariş Takibi",
		openShopInMall: "Mağazanızı Açın",
		browseShops: "Mağazaları Gez",
		favorites: "Favoriler",
		cart: "Sepet",
		language: "Dil",
		chooseLanguage: "Dil seçin",
		menuAria: "Menü",
		pauseStrip: "Kaydırmayı duraklat",
		playStrip: "Otomatik kaydırmayı başlat",
		pavilionsNavAria: "Hadjer Global Mall Pavilyonları",
		heroSectionAria: "Hadjer Global Mall Karşılama",
		heroCarouselAria: "Hadjer Global Mall Vitrini",
		heroSlideNavAria: "Slayt gezinme",
		heroSlide1Label: "Hadjer Global Mall",
		heroSlide1Title: "Tüccarlar için mağaza kiralama sistemli ilk küresel alışveriş merkezi",
		heroSlide1Sub: "5 uluslararası pavilyondan dakikalar içinde alışveriş yapın, pazarlık yapın ve yerleşik akıllı sohbet üzerinden siparişinizi doğrudan tamamlayın.",
		heroSlide2Label: "Güzellik & Bakım",
		heroSlide2Title: "Kozmetik ve kişisel bakım mağazaları tek çatı altında",
		heroSlide2Sub: "Cezayir, Fransa ve Türkiye'den toptan ve perakende fiyatlarla markalar ve tedarikçiler.",
		heroSlide3Label: "Mutfak & Sofra",
		heroSlide3Title: "Seçkin sofra ve modern mutfak gereçleri",
		heroSlide3Sub: "69 Cezayir vilayetine ve uluslararası adreslere düzenli teslimatla mağazalar ve evler için özenle seçilmiş koleksiyonlar.",
		heroSlide4Label: "Ev & Dekorasyon",
		heroSlide4Title: "Her evi ve mağazayı süsleyen küresel dekorasyon dokunuşları",
		heroSlide4Sub: "AVM içindeki kiralık ev ve dekorasyon mağazalarını keşfedin.",
		motionPaused: "Hareket duraklatıldı",
		pause: "Duraklat",
		play: "Oynat",
		statsPavilions: "5 uluslararası pavilyon",
		statsShopsSuffix: "kiralık mağaza",
		statsProductsSuffix: "mevcut model",
		statsShipping: "Yurt içi ve uluslararası teslimat",
		heroPavilionsEyebrow: "Hadjer Global Mall Pavilyonları",
		heroChoosePavilionAria: "Pavilyon seçin",
		shopsCountUnit: "mağaza",
		pavilion_all: "Tümü",
		pavilion_dz: "Cezayir Pavilyonu",
		pavilion_cn: "Çin Pavilyonu",
		pavilion_tr: "Türkiye Pavilyonu",
		pavilion_fr: "Fransa Pavilyonu",
		pavilion_tn: "Tunus Pavilyonu",
		searchPlaceholder: "Ürün, mağaza veya görselle ara...",
		searchInputAria: "Ürün, mağaza veya görselle ara",
		searchClear: "Aramayı temizle",
		searchImagePreviewAlt: "Görsel arama önizlemesi",
		searchRemoveImage: "Yüklenen görseli kaldır",
		searchCameraAria: "Görsel veya kamera ile ara",
		searchCameraTitle: "Telefondan fotoğraf seçin veya çekin",
		searchResultsAria: "Anlık arama sonuçları",
		searchImageMatchHeader: "Görselle eşleşen sonuçlar (VIP mağazalar öncelikli)",
		searchClose: "Kapat",
		searchMatchingShops: "Eşleşen mağazalar",
		searchMatchingProducts: "Eşleşen ürünler",
		enterShop: "Mağazaya gir",
		showAll: "Tümünü göster",
		vipBadge: "VIP",
		vipShopBadge: "Öne çıkan VIP mağaza",
		rentedShopsTitle: "AVM'deki Kiralık Mağazalar",
		pavilionShopsPrefix: "Mağazalar:",
		showAllPavilionShops: "Pavilyondaki tüm mağazaları göster",
		rentShopIn: "Mağaza kirala:",
		modelsCountSuffix: "model",
		addingProductsSoon: "Ürünler yakında ekleniyor",
		newShopTag: "Yeni Mağaza",
		merchantLabel: "Satıcı:",
		ordinaryDeliveryAlt: "Standart teslimat",
		sharedDeliveryAlt: "Paylaşımlı teslimat",
		allPavilionProducts: "Tüm Pavilyon Ürünleri",
		productsOfShop: "Ürünler:",
		productCollectionTitle: "Ürün Koleksiyonu",
		clearShopFilter: "Mağaza filtresini temizle",
		clearStoryFilter: "Öne çıkan filtresini temizle",
		availableModelsSuffix: "model listeleniyor",
		emptyNewShopTitle: "Bu yeni mağaza ürünlerini eklemeye hazırlanıyor",
		emptyComingSoon: "Yakında",
		emptyNotFoundTitle: "Eşleşen model bulunamadı",
		emptyNotFoundSub: "Başka bir ad veya kod deneyin ya da tüm pavilyonları gezin.",
		showAllProductsAndPavilions: "Tüm ürünleri ve pavilyonları göster",
		loadMoreModels: "Daha fazla model göster",
		remainingSuffix: "kaldı",
		outOfStock: "Stokta yok",
		currentlyUnavailable: "Şu anda mevcut değil",
		remainingPiecesPrefix: "Kalan",
		pieceUnit: "adet",
		kgUnit: "kg",
		deliveryLabel: "Teslimat:",
		addShort: "Ekle",
		soldOutShort: "Tükendi",
		addToCartAriaPrefix: "Sepete:",
		addToCartAriaSuffix: "ekle",
		favAddAria: "Favorilere ekle",
		favRemoveAria: "Favorilerden çıkar",
		value1Title: "5 Uluslararası Pavilyon",
		value1Text: "Cezayir, Çin, Türkiye, Fransa ve Tunus",
		value2Title: "Esnek Mağaza Kiralama",
		value2Text: "Ürünlerinizi sergileyin ve anında sipariş alın",
		value3Title: "Tüm Vilayetler & Küresel Kargo",
		value3Text: "69 Cezayir vilayeti ve düzenli uluslararası kargo",
		stepsEyebrow: "Hadjer Global Mall Mağaza Kiralama Sistemi",
		stepsTitle: "Ticaretinizi 3 Adımda Başlatın",
		step1Badge: "1. Adım",
		step1Title: "Pavilyonunuzu ve planınızı seçin",
		step1Text: "İşletmeniz için uygun pavilyonu (Cezayir, Çin, Türkiye, Fransa veya Tunus) ve planı seçin.",
		step2Badge: "2. Adım",
		step2Title: "Ürünlerinizi müşterilere sergileyin",
		step2Text: "Mağazanız ürün kodları, toptan ve perakende fiyatlarıyla ülke pavilyonunda görünür.",
		step3Badge: "3. Adım",
		step3Title: "Siparişleri WhatsApp üzerinden alın",
		step3Text: "Müşteriler ve tüccarlar mağazanızdan alışveriş yapar, siparişler onaya ve kargoya hazır gelir.",
		bookShopNow: "Mağazanızı Şimdi Ayırtın",
		footerDesc: "Esnek mağaza kiralama ve doğrudan WhatsApp siparişleriyle Cezayir, Çin, Türkiye, Fransa ve Tunus'tan tüccarları ve tedarikçileri bir araya getiren küresel ticaret merkezi.",
		footerSections: "AVM Bölümleri",
		allProducts: "Tüm ürünler",
		rentForMerchants: "Tüccarlar için mağaza kirala",
		mallWhatsapp: "Yönetim WhatsApp",
		footerHelpTitle: "Sorular ve Mağaza Kiralama",
		footerDeliveryNote: "69 Cezayir vilayetinin tamamına teslimat ile Tunus, Fransa ve Türkiye'ye uluslararası kargo mevcuttur. Rezervasyonlar ve siparişler WhatsApp ile onaylanır.",
		rights: "© 2026 Hadjer Global Mall. Tüm hakları saklıdır.",
		admin: "AVM Yönetimi",
		openFavoritesAria: "Favorileri aç",
		openCartAria: "Sepeti aç",
		cartDesc: "Kargo ağırlığı, ücreti ve süresi teslimat ülkesine göre otomatik hesaplanır.",
		cartEmptyTitle: "Sepetiniz seçimlerinizi bekliyor",
		cartEmptySub: "Modelleri seri veya adet olarak ekleyin; miktar, ağırlık ve kargo otomatik hesaplansın.",
		browseCollection: "Koleksiyonu Gez",
		seriesWord: "seri",
		seriesPluralWord: "Seri",
		piecesPluralWord: "Adet",
		weightWord: "Ağırlık",
		destinationCountryLabel: "Teslimat Ülkesi",
		selectDestinationPlaceholder: "Kargo hesabı için ülke seçin",
		noSharedShippingRoute: "Sepetteki tüm ürünler için ortak bir kargo ülkesi yok.",
		smartLightParcelTitle: "Hafif Paket Akıllı Kargo",
		smartHeavyParcelTitle: "Büyük Paket Uluslararası Kargo",
		estimatedDurationLabel: "Tahmini süre:",
		carrierLabel: "Kargo Firması",
		shippingCostLabel: "Kargo Ücreti",
		estimatedTimeLabel: "Tahmini Süre",
		shippingUnavailableNow: "Şu anda kargoya kapalı",
		intlPaymentOptionsTitle: "Uluslararası Ödeme Seçenekleri",
		productsSubtotalLabel: "Ürün ara toplamı",
		deliveryShortLabel: "Teslimat",
		grandTotalLabel: "Genel Toplam",
		proceedCheckout: "Siparişi Tamamla",
		chooseAvailableCountryFirst: "Önce uygun bir teslimat ülkesi seçin",
		myFavoritesTitle: "Favori Modellerim",
		myFavoritesDesc: "Seçimlerinizi kaydedin ve istediğiniz zaman geri dönün.",
		noFavoritesTitle: "Kayıtlı model yok",
		noFavoritesSub: "Buraya eklemek için herhangi bir model kartındaki kalbe dokunun.",
		discoverCollection: "Koleksiyonu Keşfet",
		addedPieceToast: "Sepete 1 adet eklendi",
		addedSeriesToast: "Sepete 1 seri eklendi",
		addOnePiece: "1 adet ekle",
		addOneSeries: "1 seri ekle",
		productDetailsPrefix: "Detaylar",
		quickViewIntro: "Hadjer Global Mall bünyesinde belirtilen beden ve renklerde doğrudan siparişe uygun seçkin model.",
		availableStockPrefix: "Stok:",
		fabricTypeLabel: "Kumaş Türü",
		seriesPiecesLabel: "Seri İçi Adet",
		piecesCountSuffix: "adet",
		availableColorsLabel: "Mevcut Renkler",
		seriesSizesLabel: "Seri & Beden Detayları",
		originCountryLabel: "Çıkış Ülkesi",
		weightPerPieceLabel: "Ağırlık / adet",
		shippingAvailableToLabel: "Kargo Destinasyonları",
		algeriaDeliveryMethodLabel: "Cezayir İçi Teslimat Yöntemi",
		chooseCountryForShippingCalc: "Ağırlığa göre kargo ücretini ve süreyi görmek için ülke seçin.",
		piecePriceLabel: "Adet Fiyatı",
		seriesPriceLabel: "Seri Fiyatı",
		piecesCountInputLabel: "Adet Sayısı",
		seriesCountInputLabel: "Seri Sayısı",
		totalPiecesWeightLabel: "Toplam Adet / Ağırlık",
		chooseCountryFirst: "Önce teslimat ülkesini seçin",
		addToOrderCart: "Sepete Ekle",
		canEditQtyBeforeOrder: "Siparişi göndermeden önce miktarları düzenleyebilirsiniz",
		addedModelToast: "Model sepete eklendi",
		trackShipmentTitle: "Kargonu Takip Et",
		trackShipmentDesc: "Durumu ve kargo firmasını görmek için sipariş numarasını (HH-...) veya takip kodunu (HJM-...) girin.",
		searchBtn: "Ara",
		shipmentNotFound: "Gönderi bulunamadı",
		trackingNumberLabel: "Takip Numarası",
		awaitingTravelerTitle: "Yolcu / Sürücü Bekleniyor",
		awaitingTravelerDesc: "Siparişiniz paylaşımlı ağda yayınlandı ve hatta uygun bir yolcu veya sürücü bağlandığında onaylanacaktır.",
		orderNumberLabel: "Sipariş No",
		weightDurationLabel: "Ağırlık / Süre",
		intlPaymentStatusTitle: "Ödeme Durumu (Uluslararası)",
		orderInfoTitle: "Sipariş Bilgileri",
		orderInfoDesc: "Ülkenize göre müşteri ve teslimat bilgilerini girin. Fiyatlar sunucuda otomatik hesaplanır:",
		estimatedWeightLabel: "Tahmini gönderi ağırlığı",
		shippingPriceLabel: "Teslimat ücreti",
		customerOrShopNameLabel: "Müşteri veya Mağaza Adı",
		phoneLabel: "Telefon Numarası",
		intlPhoneLabel: "Uluslararası Telefon Numarası",
		blockedPhoneAlert: "Bu numara yeni sipariş vermekten engellenmiştir. Bilgi için yönetimle iletişime geçin.",
		duplicateOrderAlert: "Uyarı: Bu numarayla son 24 saat içinde başka bir sipariş kaydedildi",
		wilayaDzLabel: "Vilayet (69 Cezayir Vilayeti)",
		selectWilayaPlaceholder: "69 vilayetten birini seçin",
		communeLabel: "İlçe / Belediye",
		selectCommunePlaceholder: "Belediye seçin veya aşağıya yazın",
		wilayaTnLabel: "Vilayet (24 Tunus Vilayeti)",
		selectTnWilayaPlaceholder: "24 vilayetten birini seçin",
		cityLabel: "Şehir",
		districtLabel: "Semt / Bölge",
		postalCodeLabel: "Posta Kodu",
		paymentMethodLabel: "Ödeme Yöntemi",
		codLabel: "Kapıda Ödeme",
		manualConfirmPaymentLabel: "Manuel Yönetici Onayı",
		intlPaymentOrderLabel: "Uluslararası Sipariş Ödeme Yöntemi",
		abandonedCartConsent: "Şimdi tamamlamazsam siparişimi sürdürebilmem için sepet ve telefon bilgilerimin geçici olarak kaydedilmesini onaylıyorum (yönetim dilediği zaman silebilir).",
		abandonedCartSaved: "Sepet takibi için onayınızla kaydedildi.",
		submittingOrder: "Sipariş kaydediliyor...",
		submitManualConfirmOrder: "Siparişi Manuel Onaya Gönder",
		confirmCodOrder: "Siparişi Onayla (Kapıda Ödeme)",
		orderSecurityNote: "Sipariş detayları yalnızca Hadjer Global Mall yönetimine gönderilir.",
		orderSuccessTitle: "Siparişiniz başarıyla kaydedildi",
		trackShipmentNow: "Gönderiyi şimdi takip et",
		sendOrderWhatsapp: "Siparişin tamamını WhatsApp'tan gönder",
		printReceipt: "Fişi Yazdır",
		openShopSuccessTitle: "Mağazanız AVM'de başarıyla ayrıldı",
		merchantRentalSystemLabel: "Tüccar Mağaza Kiralama Sistemi",
		openShopModalTitle: "Hadjer Global Mall'da Mağazanızı Açın",
		openShopModalDesc: "Ülke pavilyonunuzu ve uygun kiralama planını seçin; mağazanız binlerce müşteriye anında görünsün.",
		shopNameLabel: "Mağaza Adı",
		merchantFullNameLabel: "Satıcı / Şirket Adı",
		phoneWhatsappLabel: "Telefon / WhatsApp",
		cityOrWilayaLabel: "Şehir / Vilayet",
		requiredPavilionLabel: "İstenen Pavilyon",
		mainCategoryLabel: "Ana Kategori",
		shopSpecialtyLabel: "Mağaza Uzmanlığı",
		chooseRentalPlanLabel: "Kiralama Planı Seçin",
		shopShortDescLabel: "Kısa mağaza açıklaması (isteğe bağlı)",
		confirmOpenShop: "Mağaza Açılışını Onayla",
		cancel: "İptal",
		sendRentalWhatsapp: "Kiralama onayı WhatsApp'tan gönder",
		viewShopInMall: "Mağazayı AVM'de Görüntüle",
		openShopPendingSuccessTitle: "Başvurunuz başarıyla alındı; mağazanız yönetim onayından sonra aktif edilecektir",
		openShopUsernameLabel: "Giriş kullanıcı adı",
		openShopUsernamePlaceholder: "örn. nur_butik",
		openShopPasswordLabel: "Şifre (en az 8 karakter)",
		openShopPasswordHint: "Mağazanız onaylandıktan sonra Satıcı Girişi bölümünden bu bilgilerle giriş yapacaksınız.",
		showPasswordAria: "Şifreyi göster",
		hidePasswordAria: "Şifreyi gizle",
		openShopSubmittingLabel: "Başvuru kaydediliyor...",
		merchantLoginBtn: "Satıcı Girişi",
		merchantPortalTitle: "Satıcı Portalı — Hadjer Global Mall",
		merchantPortalSub: "Ürünlerinizi, siparişlerinizi ve faturalarınızı yönetmek için mağaza hesabınızla giriş yapın.",
		pendingRequestsTitle: "Bekleyen Mağaza Başvuruları",
		pendingRequestsEmpty: "Şu anda bekleyen mağaza başvurusu yok.",
		pendingBadge: "Onay Bekliyor",
		approveShopBtn: "Onayla ve Aktif Et",
		rejectShopBtn: "Reddet / Devre Dışı",
		registeredAtLabel: "Başvuru tarihi:",
		planWord: "Plan:",
		locationWord: "Konum:",
		freePriceLabel: "Ücretsiz (0 DZD)",
		welcomeGiftBadge: "Hoş Geldiniz Hediyesi",
		freeBadge: "Ücretsiz",
		openShopSubmitBtn: "Mağaza Açılış Talebini Gönder",
		trialEndsPrefix: "Deneme — bitiş",
		trialExpiredBadge: "Deneme Süresi Doldu",
		expiredTrialsTitle: "Deneme Süresi Biten Mağazalar",
		extendTrialBtn: "Uzat",
		upgradePaidPlanBtn: "Ücretli Plana Yükselt",
		upgradeToMonthlyBtn: "Aylık Plana Yükselt",
		upgradeToLifetimeBtn: "Kurucu Plana Yükselt",
		deliveredSalesLabel: "Teslim Edilen Satış",
		trialExpiredBanner: "Ücretsiz deneme süreniz sona erdi. Devam etmek için lütfen ücretli bir plana geçin.",
		trialReadOnlyNote: "Panel salt okunur moddadır — mağazanız, ürünleriniz ve görselleriniz korunur.",
		freePlanLimitReached: "Ücretsiz plan sınırına ulaştınız, daha fazla ürün eklemek için planınızı yükseltin.",
		planLimitCounterPrefix: "Plan limiti:",
		adminPortalTitle: "Yönetim Portalı — Hadjer Global Mall",
		adminPortalSub: "AVM sahibi paneli, mağaza panellerinden ve müşteri/sipariş verilerinden tamamen izoledir.",
		previewModeBadge: "Önizleme Modu",
		previewModeDesc: "Yalnızca önizlemede örnek verilerle doğrudan giriş açıktır; yayındaki sitede yönetici şifresi gereklidir.",
		mallOwnerTab: "AVM Sahibi",
		shopDashboardTab: "Mağaza Paneli",
		previewDirectEntryHint: "Önizleme modunda şifre olmadan AVM Sahibi Paneline doğrudan girebilirsiniz.",
		enteringLoader: "Giriş yapılıyor...",
		enterMallOwnerDashboard: "AVM Sahibi Paneline Doğrudan Gir",
		setupAdminPasswordHint: "Yayınlanan sürümde paneli korumak için bir yönetici şifresi belirleyin (en az 8 karakter).",
		newAdminPasswordLabel: "Yeni Yönetici Şifresi",
		confirmPasswordLabel: "Şifreyi Onayla",
		savePasswordAndEnter: "Şifreyi Kaydet ve Gir",
		adminPasswordLabel: "Yönetici Şifresi",
		mallOwnerIsolationNote: "AVM sahibi yalnızca mağaza listesini, yönetimini ve komisyonları görür; müşteri, ürün veya sipariş verilerine erişmez.",
		verifyingLoader: "Doğrulanıyor...",
		enterAsMallOwner: "AVM Sahibi Olarak Gir",
		staffUsernameLabel: "Mağaza Kullanıcı Adı (Yönetici / Personel / Muhasebe)",
		passwordLabel: "Şifre",
		enterShopDashboard: "Mağaza Paneline Gir",
		backToStore: "Mağazaya Dön",
		openingDashboardLoader: "Yönetim paneli açılıyor...",
		mallOwnerHeaderBadge: "AVM Sahibi · Tam İzolasyon Aktif",
		mallStorefrontLink: "AVM Vitrini",
		logout: "Çıkış Yap",
		ownerEyebrow: "Mağaza & Komisyon Yönetimi",
		ownerTitle: "AVM Sahibi Paneli",
		ownerSubtitle: "Mağazalar ekleyin, yönetici hesapları oluşturun, komisyonları belirleyin ve tahsilatları takip edin. Her mağazanın verisi kendi panelinde tamamen izoledir.",
		refresh: "Yenile",
		addNewShop: "Yeni Mağaza Ekle",
		totalDueCommissions: "Toplam Hak Edilen Komisyon",
		totalDueCommissionsNote: "Teslim edilenlerden sunucuda otomatik hesaplanır, iadede düşülür",
		totalPaidCommissions: "Toplam Ödenen Komisyon",
		totalPaidCommissionsNote: "Mağazalardan kaydedilen toplam tahsilat",
		totalRemainingCommissions: "Kalan Komisyon Bakiyesi",
		totalRemainingCommissionsNote: "Hak edilen eksi ödenen tutar",
		shopsListTitle: "Mağaza Listesi",
		loadingShops: "Mağaza listesi yükleniyor...",
		noShopsYet: "Henüz mağaza yok. İlk mağazayı oluşturmak için «Yeni Mağaza Ekle» butonuna dokunun.",
		activeStatus: "Aktif",
		suspendedStatus: "Askıda",
		commissionLabel: "Komisyon:",
		percentOfDelivered: "% teslimattan",
		fixedPerDeliveredOrder: "teslimat başına sabit",
		managerLabel: "Mağaza Sahibi:",
		noManagerYet: "Henüz mağaza sahibi yok",
		referralCodeLabel: "Davet Kodu:",
		activeShortLabel: "aktif",
		discount30ActiveLabel: "%30 İndirim Aktif",
		fullSubscriptionLabel: "Tam abonelik",
		dueLabel: "Hak Edilen",
		paidLabel: "Ödenen",
		remainingLabel: "Kalan",
		suspendAction: "Askıya Al",
		activateAction: "Etkinleştir",
		vipEnabled: "VIP Aktif",
		enableVip: "VIP Etkinleştir",
		paidThisMonth: "Bu ay ödendi",
		unpaidThisMonth: "Ödenmedi",
		commissionBtn: "Komisyon",
		updateManagerBtn: "Mağaza Sahibini Güncelle",
		createManagerBtn: "Mağaza Sahibi Oluştur",
		recordPaymentBtn: "Ödeme Kaydet",
		paymentHistoryBtn: "Ödeme Geçmişi",
		addShopDialogTitle: "Yeni Mağaza ve Sahip Hesabı Ekle",
		addShopDialogDesc: "Her mağazanın kendi ürün, sipariş ve ayar verileri tamamen ayrı tutulur.",
		shopPhoneLabel: "Mağaza Telefonu",
		pavilionFieldLabel: "Pavilyon",
		cityOptionalLabel: "Şehir (isteğe bağlı)",
		inviterReferralCodeLabel: "Davet Eden Kod (isteğe bağlı)",
		enableVipCheckbox: "Mağaza için VIP üyeliği etkinleştir",
		commissionTypeLabel: "Komisyon Türü",
		commissionTypePercentage: "Teslim edilen tutardan yüzde (%)",
		commissionTypeFixed: "Teslim edilen sipariş başına sabit tutar",
		percentageLabel: "Yüzde (%)",
		amountLabel: "Tutar",
		shopManagerAccountHeading: "Mağaza Sahibi Hesabı",
		managerDisplayNameLabel: "Mağaza Sahibi Adı",
		englishUsernameLabel: "Kullanıcı Adı (Latin harfli)",
		password8CharsLabel: "Şifre (en az 8 karakter)",
		createShopAndManagerBtn: "Mağaza ve Sahibi Oluştur",
		editCommissionTitle: "Komisyonu Düzenle",
		editCommissionDesc: "Komisyon teslimatta sunucuda otomatik hesaplanır ve iadede iptal edilir.",
		calculationMethodLabel: "Hesaplama Yöntemi",
		currencyLabel: "Para Birimi",
		saveCommissionBtn: "Komisyonu Kaydet",
		managerAccountTitle: "Mağaza Sahibi Hesabı",
		managerAccountDesc: "Bu hesap yalnızca bu mağazanın verilerini görüntüler ve yönetir.",
		newPassword8PlusLabel: "Yeni şifre (8+ karakter)",
		saveManagerBtn: "Mağaza Sahibi Bilgilerini Kaydet",
		recordCommissionPaymentTitle: "Komisyon Ödemesi Kaydet",
		currentRemainingLabel: "Mevcut kalan:",
		paidAmountLabel: "Ödenen Tutar",
		noteOptionalLabel: "Not (isteğe bağlı)",
		confirmPaymentBtn: "Ödemeyi Onayla",
		paymentHistoryTitle: "Komisyon Ödeme Geçmişi",
		paymentHistoryDesc: "Yalnızca ödenen tutarlar ve tarihleri gösterilir.",
		loadingGeneric: "Yükleniyor...",
		noCommissionPaymentsYet: "Bu mağaza için henüz komisyon ödemesi kaydedilmedi.",
		mallShortLink: "AVM",
		shopDashboardEyebrow: "Mağaza Paneli • Verileriniz Gizli ve Korumalı",
		shopAdminFallbackTitle: "Mağaza Yönetimi",
		shopDashboardSubtitle: "Yalnızca kendi mağazanıza ait ürünleri, siparişleri, 80mm satış fişlerini, Bordereau etiketlerini, müşteri borçlarını ve kargo ayarlarını yönetin.",
		newSaleBtn: "Yeni Satış",
		addModelBtn: "Model Ekle",
		tabProducts: "Mağaza Modelleri",
		tabOrders: "Sipariş & Faturalar",
		tabCustomers: "Müşteri & Borçlar",
		tabShipping: "Uluslararası Kargo",
		tabReports: "Rapor & Stok",
		tabSecurity: "Engel & Sepetler",
		tabPixels: "Takip & İstatistik",
		tabStaff: "Mağaza Personeli",
		kpiShopModels: "Mağaza Modelleri",
		kpiVisibleInStore: "Vitrinde Görünür",
		kpiOutOfStock: "Stokta Yok",
		visibleStatus: "Görünür",
		hiddenStatus: "Gizli",
		copyLandingLink: "Açılış Sayfası Linkini Kopyala",
		editBtn: "Düzenle",
		hideBtn: "Gizle",
		showBtn: "Göster",
		advancedIntlShippingTools: "Gelişmiş Uluslararası ve Paylaşımlı Kargo Araçları",
		dailySummaryAria: "Günlük Özet",
		salesToday: "Bugünkü Satış",
		ordersTodaySuffix: "sipariş bugün",
		collectedToday: "Bugün Tahsil Edilen",
		paymentsToday: "bugünkü ödemeler",
		totalDebts: "Toplam Alacak",
		onCustomers: "Müşteri bakiyeleri",
		ordersSourceLabel: "Sipariş Kaynağı",
		sourceFacebook: "Facebook",
		sourceTiktok: "TikTok",
		sourceDirect: "Doğrudan",
		referralCardAria: "Aylık %30 Davet İndirimi",
		continuousReferralBadge: "Sürekli Davet Sistemi",
		referralMotivationalHeadline: "3 mağaza davet edin, aktif oldukları sürece aylık %30 indirim kazanın!",
		yourReferralCode: "Davet kodunuz",
		copyCodeBtn: "Kodu kopyala",
		referralCongratsPrefix: "Tebrikler! %30 indirim faturanıza uygulandı:",
		insteadOf: "yerine",
		invitedShopSlotPrefix: "Davet edilen mağaza #",
		referralSlotQualified: "Bu ay aktif / ödendi",
		referralSlotSuspended: "Şu anda askıda",
		referralSlotUnpaid: "Aylık abonelik ödemesi bekleniyor",
		referralSlotEmpty: "Kodunuzla mağaza kaydı bekleniyor",
		activeBadge: "Aktif",
		inactiveBadge: "Pasif",
		customersLedgerTitle: "Müşteriler, Borçlar ve Ödemeler",
		customersLedgerDesc: "Her müşterinin bakiyesini (Solde), faturalarını ve ödemelerini (Versements) sunucudan takip edin.",
		searchNamePhonePlaceholder: "Ad veya telefonla ara...",
		loadingCustomers: "Müşteri kayıtları yükleniyor...",
		noCustomersYet: "İlk sipariş veya satış kaydedildiğinde müşteri kayıtları burada görünür.",
		currentBalanceLabel: "Mevcut Bakiye (Solde)",
		paymentAmountPlaceholder: "Ödeme tutarı (Versement)",
		recordVersementBtn: "Ödeme Kaydet",
		invoicesPaymentsLog: "Fatura ve Ödeme Geçmişi",
		saleInvoiceLabel: "Satış faturası",
		versementLabel: "Ödeme (Versement)",
		balanceAdjustmentLabel: "Bakiye düzeltmesi",
		staffPanelTitle: "Personel Hesapları ve Yetkiler",
		staffPanelDesc: "Ayrı personel hesapları oluşturun: Tam yetkili Mağaza Yöneticisi, Sipariş Personeli ve Muhasebeci.",
		staffNameLabel: "Personel Adı",
		rolePermissionLabel: "Rol ve Yetki",
		createAccountBtn: "Hesap Oluştur",
		noStaffYet: "Henüz personel hesabı yok.",
		disableBtn: "Devre Dışı Bırak",
		enableBtn: "Etkinleştir",
		disabledStatus: "Devre dışı",
		sheetsTitle: "Google Sheets Bağlantısı (Webhook)",
		sheetsDesc: "Yeni siparişleri kaynaklarıyla otomatik kaydetmek için resmi Google Apps Script webhook URL'nizi ekleyin.",
		connectedBadge: "Bağlı",
		saveLinkBtn: "Bağlantıyı Kaydet",
		testConnectionBtn: "Bağlantıyı Test Et",
		ordersWorkbenchTitle: "Sipariş Yönetimi, 80mm Termal Fiş & Kargo Etiketleri",
		ordersWorkbenchDesc: "Sipariş durumunu tek tıkla güncelleyin, 80mm satış fişi yazdırın veya toplu QR Bordereau etiketleri basın.",
		printBatchBordereau: "Bordereau Etiketlerini Yazdır",
		loadingOrders: "Siparişler yükleniyor...",
		noOrdersYet: "Kayıtlı sipariş yok",
		noOrdersSub: "Mağazadan veya ürün sayfasından sipariş geldiğinde burada görünür.",
		sourcePrefix: "Kaynak:",
		directPosBadge: "Doğrudan POS · Komisyonsuz",
		duplicate24hBadge: "24s mükerrer",
		receipt80mmBtn: "80mm Fiş",
		bordereauLabelBtn: "Bordereau Etiketi",
		syncedSheets: "Sheets'e aktarıldı",
		resyncSheets: "Sheets'i yenile",
		sendToSheets: "Sheets'e gönder",
		intlOrdersTrackingTitle: "Uluslararası Siparişler & Gönderi Takibi",
		intlOrdersTrackingDesc: "Takip numarasını, kargo firmasını, gönderi durumunu ve ödeme notunu yönetin.",
		refreshListBtn: "Listeyi Yenile",
		shippingRoutesTitle: "Yurt İçi & Uluslararası Kargo Hatları",
		shippingRoutesDesc: "Kargo firması, taban ücret + kg başı ücret, para birimi, süre, gümrük ve yolcu ayarlarını düzenleyin.",
		intlRouteTag: "Uluslararası Hat (Manuel Onay)",
		domesticDeliveryTag: "Yurt İçi Teslimat",
		customsIncludedBadge: "Gümrük dahil",
		customsExcludedBadge: "Gümrük hariç",
		travelerEnabledBadge: "Yolcu teslimatı: Açık",
		travelerDisabledBadge: "Yolcu teslimatı: Kapalı",
		basePriceLabel: "Taban Fiyat",
		pricePerKgLabel: "Kg Başı Fiyat",
		estimatedDeliveryDurationLabel: "Tahmini Teslimat Süresi",
		saveRouteBtn: "Hattı Kaydet",
		productShippingSettingsTitle: "Ürün Bazlı Kargo Ayarları",
		productShippingSettingsDesc: "Her ürün için çıkış ülkesini, izin verilen ülkeleri ve birim ağırlığı (kg) belirleyin.",
		searchCodeNamePlaceholder: "Kod veya adla ara...",
		productOriginLabel: "Çıkış Ülkesi",
		allowedCountriesLabel: "İzin Verilen Ülkeler",
		saveBtn: "Kaydet",
		blockPhoneBtn: "Numarayı Engelle",
		publishSharedBtn: "Paylaşımlı Ağa Yayınla",
		publishedSharedBtn: "Yayınlandı: Yolcu / Sürücü Bekleniyor",
		saveUpdateBtn: "Güncellemeyi Kaydet",
		reportsTitle: "Satış, Kâr ve Stok Raporları",
		reportsDesc: "Kategori ve para birimine göre kâr özeti ve Excel uyumlu CSV dışa aktarımı.",
		exportOrdersCsvBtn: "Siparişleri CSV İndir",
		exportInventoryCsvBtn: "Stok & Kâr CSV İndir",
		activeOrdersKpi: "Aktif Siparişler",
		netProfitKpi: "Tahmini Net Kâr",
		outOfStockKpi: "Stokta Tükenenler",
		abandonedBlockedKpi: "Terk Edilen Sepet / Engelli No",
		salesByCurrencyTitle: "Para Birimine Göre Toplam Satış",
		salesByCategoryTitle: "Kategori & Para Birimine Göre Satış ve Kâr",
		stockByCategoryTitle: "Kategoriye Göre Stok Özeti",
		inventoryMgmtTitle: "Ürün Bazlı Stok & Alış Maliyeti Yönetimi",
		blockedPhonesTitle: "Engellenen Numaralar",
		unblockBtn: "Engeli Kaldır",
		abandonedCartsTitle: "Müşteri Onaylı Terk Edilmiş Sepetler",
		pixelsTitle: "Meta Pixel & TikTok Pixel Ayarları",
		saveSettingsBtn: "Ayarları Kaydet",
		refreshBtn: "Yenile",
		noteOptionalPlaceholder: "Not (isteğe bağlı)...",
		webhookUrlLabel: "Webhook URL (HTTPS · script.google.com)",
		staffNamePlaceholder: "Ahmet / Zeynep",
		currencyUnitDzd: "DZD",
		returnedShortBtn: "İade",
		selectOrderAriaPrefix: "Siparişi seç",
		noIntlOrdersYet: "Şu anda kayıtlı uluslararası sipariş yok",
		noIntlOrdersSub: "Mağazadan yeni sipariş geldiğinde takip numarasıyla burada listelenir.",
		intlManualBadge: "Uluslararası Kargo — Manuel Onay",
		domesticCodBadge: "Yurt İçi Teslimat — Kapıda Ödeme",
		stockDeductedBadge: "Stoktan düşüldü",
		weightLabel: "Ağırlık",
		trackingNumberFieldLabel: "Takip Numarası",
		carrierFieldLabel: "Kargo Firması",
		shipmentStatusFieldLabel: "Gönderi Durumu",
		paymentMethodNoteLabel: "Ödeme Yöntemi (müşteri notu)",
		paymentMethodPlaceholder: "Banka havalesi / BaridiMob / Wise...",
		enabledBadge: "Aktif",
		disabledBadge: "Devre dışı",
		autoPlaceholder: "Otomatik",
		showingFirst30Note: "İlk 30 ürün gösteriliyor — hızlı ulaşmak için aramayı kullanın.",
		pixelsDesc: "Yalnızca resmi takip kimliklerini girin. Ürün görüntüleme, sepet ve satın alma olayları otomatik izlenir.",
		metaPixelIdLabel: "Meta Pixel ID (Facebook / Instagram)",
		tiktokPixelIdLabel: "TikTok Pixel ID",
		pixelsSecurityNote: "Yetkisiz kodları önlemek için kimlik biçimleri sunucuda doğrulanır.",
		blockedPhonesDesc: "Bu listedeki numaraların yeni sipariş göndermesi sunucuda otomatik engellenir.",
		blockReasonPlaceholder: "Engelleme nedeni (ör. sahte siparişler)",
		noBlockedPhones: "Engellenen numara yok.",
		abandonedCartsDesc: "Yalnızca müşterinin açıkça onay verdiği yarım kalan sepetler gösterilir.",
		noAbandonedCarts: "Kayıtlı yarım kalan sepet yok.",
		estimatedValueLabel: "Tahmini Değer",
		pieceUnitWord: "adet",
		noSalesYet: "Henüz satış kaydedilmedi — ilk sipariş onaylandığında detaylar burada görünür.",
		ordersCol: "Sipariş",
		unitsCol: "Satılan Adet",
		piecesShortCol: "Adet",
		salesCol: "Satış",
		profitCol: "Kâr",
		categoryCol: "Kategori",
		currencyCol: "Para Birimi",
		estCostCol: "Tahmini Maliyet (DZD)",
		netProfitCol: "Net Kâr (DZD)",
		modelsCol: "Modeller",
		totalUnitsCol: "Toplam Adet",
		outOfStockCol: "Tükenen",
		costValueCol: "Maliyet Değeri",
		inventoryNote: "Stok sipariş onayında düşer, iade veya iptalde geri yüklenir.",
		salePriceLabel: "Satış Fiyatı",
		marginLabel: "Kâr Marjı",
		stockQtyCol: "Stok (adet)",
		purchaseCostLabel: "Alış Maliyeti (DZD)",
		productFormEditTitle: "Düzenle",
		productFormAddTitle: "Yeni Model Ekle",
		productFormDesc: "Ziyaretçilere görünecek model ve seri detaylarını girin.",
		productCodeField: "Model Kodu",
		productNameField: "Model Adı",
		mainCategoryField: "Ana Kategori",
		clothingSubcategoryField: "Giyim Alt Kategorisi",
		materialTypeField: "Malzeme / Tür",
		fabricTypeField: "Kumaş Türü",
		saleModeField: "Satış Şekli",
		refUnitPriceField: "Referans Birim Fiyat (DZD)",
		piecesPerSeriesField: "Serideki Adet",
		retailPriceField: "Perakende Fiyatı (DZD)",
		wholesalePriceField: "Seri Fiyatı (DZD)",
		sizesDetailsField: "Seri & Beden Detayları",
		colorsField: "Renkler",
		colorsHelpNote: "Sadece renk adlarını yazın veya iki noktadan sonra hex kodu ekleyin.",
		availabilityStatusField: "Stok Durumu",
		sortOrderField: "Sıralama",
		estWeightField: "Tahmini Ağırlık (kg)",
		estWeightHelp: "Akıllı uluslararası kargo hesabı için kullanılır (<3 kg yolcu, ≥3 kg DHL/Aramex).",
		storyHighlightsField: "Hikaye Vurguları",
		productImagesField: "Model Görselleri",
		autoCompressHint: "Görseller yüklemeden önce otomatik sıkıştırılır (maks. 1280px)",
		takeCameraPhotoBtn: "Kamerayla Çek",
		uploadFromDeviceBtn: "Cihazdan Yükle",
		compressingLabel: "Sıkıştırılıyor...",
		uploadingLabel: "Yükleniyor...",
		pasteImageLinksPlaceholder: "Veya https://... görsel bağlantısı yapıştırın (her satıra bir tane)",
		saveModelBtn: "Modeli Kaydet",
		savingLabel: "Kaydediliyor...",
		cancelBtn: "İptal",
		bonDialogTitle: "Termal Satış Fişi — Bon de Vente (80mm)",
		bonDialogDesc: "80mm fişi önizleyin, yazdırın, bakiye hesaplayın ve WhatsApp'tan PDF paylaşın.",
		preparingInvoiceLabel: "Fatura hazırlanıyor...",
		recordCustomerVersementLabel: "Müşteri Ödemesi Kaydet",
		paymentNotePlaceholder: "Ödeme notu (isteğe bağlı)...",
		print80mmBtn: "80mm Yazdır",
		pdfShareBtn: "PDF / Paylaş",
		openCustomerWhatsappBtn: "Müşteri WhatsApp Sohbetini Aç",
		bordereauDialogTitle: "Kargo Etiketi (Bordereau)",
		bordereauDialogDesc: "Gönderici, alıcı, telefon, adres, kapıda ödeme tutarı ve QR kodlu baskıya hazır etiket.",
		printAllPrefix: "Tümünü Yazdır",
		printLabelBtn: "Etiketi Yazdır",
		labelSingular: "etiket",
		labelPlural: "etiket",
		directSaleDialogTitle: "Yeni Satış (Doğrudan POS)",
		directSaleDialogDesc: "Ürünleri ve miktarları seçin, ödenen tutarı girin, kalan borcu kaydedin ve 80mm fiş yazdırın.",
		searchModelPlaceholder: "Model adı veya koduyla ara (ör. HH-01)...",
		loadingProductsLabel: "Ürünler yükleniyor...",
		noMatchingProductsLabel: "Eşleşen ürün yok.",
		selectedProductsLabel: "Seçilen Ürünler",
		tapProductToAddNote: "Faturaya eklemek için yukarıdaki bir ürüne dokunun.",
		customerNameField: "Müşteri Adı",
		walkInCustomerPlaceholder: "Mağaza Müşterisi",
		customerPhoneField: "Müşteri Telefonu",
		optionalTag: "(isteğe bağlı)",
		wilayaAddressOptionalField: "İl / Adres (isteğe bağlı)",
		posAddressPlaceholder: "Doğrudan Satış — Mağaza",
		grandTotalPosLabel: "Genel Toplam",
		paidAmountPosLabel: "Ödenen Tutar",
		paidFullBtn: "Tam Ödendi",
		fullCreditBtn: "Tam Veresiye",
		remainingDebtLabel: "Kalan (müşteriye borç yazılır)",
		confirmSalePrintBtn: "Satışı Onayla & 80mm Fiş Yazdır",
		recordingSaleLabel: "Satış kaydediliyor...",
		switchToWholesale: "Toptan (Değiştir)",
		switchToRetail: "Perakende (Değiştir)",
		availableShort: "Mevcut:",
		outShort: "Yok",
		landingNotFoundTitle: "Ürün şu anda mevcut değil",
		landingNotFoundDesc: "Bağlantıyı kontrol edin veya mağazaya dönün.",
		backToStoreBtn: "Mağazaya Dön",
		landingOrderRecorded: "Siparişiniz başarıyla kaydedildi",
		landingSubmitAnother: "Başka sipariş ver",
		landingOrderNowTitle: "1 dakikadan kısa sürede sipariş verin",
		landingFastDelivery: "69 vilayete hızlı teslimat",
		landingCodBadge: "Kapıda ödeme",
		landingConfirmOrderBtn: "Siparişi Şimdi Onayla",
		landingConfirmingBtn: "Sipariş onaylanıyor...",
		landingOrderNowMobileBtn: "Şimdi Sipariş Ver",
		landingAvailableFast: "Hızlı kargoya hazır",
		removeItem: "Kaldır",
		fullNameOrShop: "Müşteri / Mağaza",
		phoneNumber: "Telefon Numarası",
		shippingCountry: "Ülke",
		wilaya: "Vilayet",
		statusLabel: "Durum",
		dateLabel: "Sipariş Tarihi",
		statusOutOfStock: "Stokta yok",
		statusAvailable: "Mevcut",
		mallBrandName: "Hadjer Global Mall",
		address: "Adres",
		decreaseQty: "Miktarı azalt",
		increaseQty: "Miktarı artır",
		sendWhatsappOrder: "Siparişi WhatsApp'tan Onayla",
		perPiece: "adet başına",
		perSeriesLabel: "seri başına",
		piecesCount: "adet",
		buyRetail: "Perakende",
		buyWholesale: "Toptan (Seri)",
		fullName: "Ad Soyad",
		customerNamePlaceholder: "Örn. Ayşe Yılmaz",
		governorate: "Vilayet (24)",
		commune: "İlçe",
		districtOrAddress: "Mahalle / Adres",
		chooseCommune: "İlçe seçin...",
		quantityLabel: "Miktar",
		estimatedSubtotal: "Tahmini Ara Toplam",
		totalLabel: "Toplam",
		contactSeller: "Satıcıyla İletişime Geç",
		demoBadge: "Demo Model",
		directChatSeller: "Satıcıyla Doğrudan Sohbet",
		chatInquiringProduct: "Bu ürün hakkında soruyorsunuz:",
		chatStartWith: "Sohbet başlat:",
		chatPromptHint: "Mesajınızı yazın veya aşağıdan fotoğraf gönderin; mağaza sahibi doğrudan yanıtlayacaktır.",
		chatPlaceholder: "Mesajınızı buraya yazın...",
		chatSendBtn: "Gönder",
		customsNoticeText: "Gümrük vergileri fiyata dahil değildir; teslimat ülkesine göre teslimatta uygulanabilir.",
		customsIncludedText: "Yönetim ayarlarına göre bu hatta gümrük vergileri dahildir.",
		internationalPaymentNotice: "Uluslararası kargoda kapıda ödeme yoktur — aşağıdan uluslararası ödeme yöntemini seçin; yönetici onaylayacaktır.",
		offlineModeBanner: "Çevrimdışı önbellek sürümünü görüntülüyorsunuz",
		backOnlineBanner: "İnternet bağlantısı geri geldi",
		installAppBtn: "Uygulamayı Yükle",
		installIosBtn: "iPhone / iPad'e Yükle",
		installIosTitle: "Hadjer Global Mall'u telefonunuza yükleyin",
		installIosStep1: "Safari'de Paylaş simgesine dokunun.",
		installIosStep2: "Ana Ekrana Ekle (Add to Home Screen) seçeneğini seçin.",
		closeBtn: "Kapat",
		authChatGateTitle: "Satıcıya mesaj atmak için giriş yapın",
		authChatGateDesc: "Gezinti ve sipariş için hesap gerekmez. Sohbeti başlatmak ve mesajlarınızı saklamak için hızlıca giriş yapın.",
		authTabSignUp: "Yeni Hesap",
		authTabSignIn: "Giriş Yap",
		authNameLabel: "Ad Soyad",
		authNamePlaceholder: "Örn. Ayşe Yılmaz",
		authEmailLabel: "E-posta",
		authEmailPlaceholder: "ornek@email.com",
		authPasswordLabel: "Şifre",
		authPasswordPlaceholder: "En az 6 karakter",
		authSignUpSubmitBtn: "Hesap Oluştur ve Sohbeti Aç",
		authSignInSubmitBtn: "Giriş Yap ve Sohbeti Aç",
		authForgotPasswordLink: "Şifremi unuttum",
		authBackToSignIn: "Girişe dön",
		authForgotPasswordTitle: "Şifre Sıfırlama",
		authForgotPasswordDesc: "E-postanızı girin; şifre sıfırlama bağlantısı gönderelim.",
		authSendResetLinkBtn: "Sıfırlama Bağlantısı Gönder",
		authResetLinkSent: "Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.",
		authResetNewPasswordTitle: "Yeni Şifre Belirle",
		authResetNewPasswordDesc: "Hesabınız için yeni bir şifre girin.",
		authNewPasswordPlaceholder: "Yeni şifre (6+ karakter)",
		authConfirmPasswordPlaceholder: "Yeni şifreyi onayla",
		authSaveNewPasswordBtn: "Yeni Şifreyi Kaydet",
		authPasswordUpdated: "Şifre başarıyla güncellendi ✓",
		authPasswordMinError: "Şifre en az 6 karakter olmalıdır.",
		authPasswordMismatch: "Şifreler eşleşmiyor.",
		authGenericError: "Beklenmeyen bir hata oluştu, lütfen tekrar deneyin.",
		authSignOutBtn: "Çıkış Yap",
		authSignedOutToast: "Başarıyla çıkış yapıldı.",
		authSignedInAs: "Giriş yapan:",
		authPrivacyNote: "Mağaza sahibine yalnızca adınız görünür, e-postanız asla paylaşılmaz.",
		authSupabaseNotConfiguredTitle: "Mesajlaşma hizmeti henüz etkin değil",
		authSupabaseNotConfiguredDesc: "Hesapları ve sohbeti etkinleştirmek için Supabase yapılandırmasını tamamlayın.",
		inboxMerchantSignInTitle: "Satıcı Gelen Kutusu Girişi",
		inboxMerchantSignInDesc: "Müşteri mesajlarını yanıtlamak için bu mağazaya bağlı Supabase hesabınızla giriş yapın.",
		inboxNotShopOwnerTitle: "Bu hesap bu mağazaya bağlı değil",
		inboxNotShopOwnerDesc: "Sohbet erişimi vermek için Supabase'deki shop_owners tablosuna bu kullanıcı kimliğini ekleyin:",
		inboxCopyUserId: "Kimliği Kopyala",
		inboxUserIdCopied: "Kullanıcı kimliği kopyalandı",
		inboxAttachPhoto: "Fotoğraf gönder",
		inboxSendingPhoto: "Fotoğraf gönderiliyor...",
		menuMyAccount: "Hesabım / Giriş Yap",
		menuMyAccountLabel: "Hesabım",
		menuShopsAndProducts: "Mağazalar & Ürünler",
		menuPavilionsSub: "Uluslararası Pavilyonlar",
		menuTrackOrder: "Sipariş Takibi",
		menuShopServices: "Mağaza Hizmetleri",
		menuAboutUs: "Hakkımızda",
		menuSupport: "Destek",
		menuHelp: "Yardım",
		menuCurrentBadge: "Mevcut Sayfa",
		accountModalTitle: "Hesabım",
		accountModalSignedInDesc: "İstediğiniz zaman çıkış yapabilirsiniz. Sohbette satıcılar yalnızca adınızı görür.",
		infoBackToMall: "AVM'ye Dön",
		infoToBeFilled: "[Henüz eklenmedi]",
		servicesEyebrow: "Tüccarlar ve İşletmeler İçin",
		servicesTitle: "Mağaza Hizmetleri",
		servicesIntro: "Alışveriş yapanlara ulaşmak ve soruları kolayca almak için mağazanızı pavilyonlarda sergileyin. Ücretler ve koşullar yönetim tarafından belirlenir.",
		servicesOpenShopBtn: "Mağazanızı açın",
		servicesCard1Title: "Özel mağaza vitrini",
		servicesCard1Desc: "Mağazanızı ürün ve görselleriyle kendi ülke pavilyonunda sergileyin.",
		servicesCard2Title: "Doğrudan müşteri mesajlaşması",
		servicesCard2Desc: "Özel ve korumalı gelen kutusunda müşteri mesajlarını ve fotoğraflarını alın.",
		servicesCard3Title: "Planlar & koşullar",
		servicesCard3Desc: "Abonelik ücretleri ve sözleşme koşulları yönetim tarafından doldurulur.",
		servicesPlaceholderPricingLabel: "Fiyatlar ve planlar",
		servicesPlaceholderTermsLabel: "Koşullar ve gerekli belgeler",
		servicesPlaceholderContactLabel: "Satıcı iletişim numarası",
		servicesPlaceholderNote: "Fiyat, adres ve iletişim alanları yönetimin doldurması için boş bırakılmıştır.",
		aboutEyebrow: "AVM Hakkında",
		aboutTitle: "Hakkımızda",
		aboutIntro: "Bu sayfa AVM'nin tanıtımı, misyonu ve yönetim ekibi için ayrılmıştır.",
		aboutStoryLabel: "AVM Özeti",
		aboutVisionLabel: "Vizyon ve Hedefler",
		aboutLocationLabel: "Adres / Konum",
		aboutFoundedLabel: "Kuruluş / Sicil Bilgileri",
		aboutPlaceholderHint: "Hazır olduğunda resmi hikayeyi, adresi ve sicil bilgilerini ekleyin.",
		supportEyebrow: "Müşteri ve Satıcı Desteği",
		supportTitle: "Destek",
		supportIntro: "Siparişler veya mağazalarla ilgili yardım için resmi iletişim kanalları.",
		supportPhoneLabel: "Telefon numarası",
		supportWhatsappLabel: "Destek WhatsApp",
		supportEmailLabel: "Destek e-postası",
		supportHoursLabel: "Çalışma saatleri",
		supportAddressLabel: "Adres",
		supportHelpShortcutTitle: "Hızlı bir sorunuz mu var?",
		supportHelpShortcutDesc: "Satın alma, teslimat ve kayıtla ilgili sık sorulan sorular için Yardım sayfasını ziyaret edin.",
		supportGoHelpBtn: "Yardıma Git",
		helpEyebrow: "SSS",
		helpTitle: "Yardım",
		helpIntro: "Satın alma, teslimat ve kayıt adımları hakkında net yanıtlar.",
		helpCatBuying: "Satın Alma & Siparişler",
		helpCatDelivery: "Teslimat & Kargo",
		helpCatAccount: "Kayıt & Hesap",
		helpQ1: "Gezmek veya satın almak için hesap oluşturmam gerekiyor mu?",
		helpA1: "Hayır. Giriş yapmadan mağazaları gezebilir, sepete ürün ekleyebilir ve sipariş verebilirsiniz.",
		helpQ2: "Nasıl sipariş veririm?",
		helpA2: "İstediğiniz ürünleri sepete ekleyin, sepeti açın ve sipariş bilgilerinizi gönderin.",
		helpQ3: "Satın almadan önce satıcıyla nasıl iletişim kurarım?",
		helpA3: "Mağaza kartında veya ürün sayfasında «Satıcıyla İletişime Geç»e dokunun. Özel sohbet için hızlıca giriş yapmanız istenir.",
		helpQ4: "Siparişimi nasıl takip ederim?",
		helpA4: "☰ yan menüsünü açın, «Sipariş Takibi»ni seçin ve sipariş veya takip numaranızı girin.",
		helpQ5: "Teslimat ücretleri ve süreleri nedir?",
		helpA5: "Mevcut kargo detayları teslimat ülkesine ve sepet içeriğine göre gösterilir.",
		helpQ6: "Şifremi unutursam nasıl sıfırlarım?",
		helpA6: "Giriş ekranında «Şifremi unuttum»a dokunun, e-postanızı girin ve gelen bağlantıyı izleyin.",
		helpQ7: "Mağaza sahipleri e-posta adresimi görebilir mi?",
		helpA7: "Hayır. Sohbette mağaza sahibine yalnızca adınız gösterilir; e-postanız asla görünmez.",
		helpMoreSupportBtn: "Daha fazla yardıma mı ihtiyacınız var? Desteğe gidin",
		notFoundTitle: "Sayfa bulunamadı",
		notFoundDesc: "Bu sayfa taşınmış veya bağlantı hatalı olabilir.",
		errorPageTitle: "Sayfa yüklenirken bir hata oluştu",
		errorPageDesc: "Tekrar deneyebilir veya mağazaya dönebilirsiniz.",
		retryBtn: "Tekrar Dene",
		backHomeBtn: "Ana Sayfaya Dön",
		rotatingHero1: "Evinizin şıklığı ve tarzınız tek bir yerde",
		rotatingHero2: "Moda, kozmetik ve mutfak gereçlerinden eksiksiz koleksiyon",
		rotatingHero3: "İşletmeniz için seçkin kalite ve toptan fiyatlar",
		rotatingHeroPause: "Başlık geçişini duraklat",
		rotatingHeroPlay: "Başlık geçişini başlat",
		micDenied: "Lütfen tarayıcı ayarlarından mikrofon erişimine izin verin.",
		micCaptureFailed: "Ses alınamadı. Mikrofonunuzu kontrol edip tekrar deneyin.",
		micUnsupported: "Bu tarayıcı sesli aramayı desteklemiyor. Ürün adı veya kodunu yazın."
	},
	zh: {
		brandPart1: "哈杰尔",
		brandPart2: "全球",
		brandPart3: "商城",
		brandHomeAria: "哈杰尔全球商城 — 首页",
		offerBanner: "哈杰尔全球商城 • 5大国际展馆：阿尔及利亚、中国、土耳其、法国和突尼斯 • 商户店铺租赁系统 • 覆盖全部69个省及国际配送 • 在哈杰尔商城开设店铺，向世界展示您的产品 🌍 • 商铺无国界 • 从阿尔及利亚走向世界，今日开启您的生意 • 5大国际展馆期待您的商品 • 线上商城24小时营业 ✨",
		countryCurrency: "国家与货币：",
		navMainAria: "主导航",
		navShops: "入驻商铺",
		navProducts: "全部商品",
		navRent: "租赁商铺",
		trackShipment: "物流追踪",
		openShopInMall: "在商城开店",
		browseShops: "浏览商铺",
		favorites: "收藏夹",
		cart: "购物车",
		language: "语言",
		chooseLanguage: "选择语言",
		menuAria: "菜单",
		pauseStrip: "暂停滚动",
		playStrip: "恢复自动滚动",
		pavilionsNavAria: "哈杰尔全球商城展馆",
		heroSectionAria: "哈杰尔全球商城欢迎区",
		heroCarouselAria: "哈杰尔全球商城轮播展示",
		heroSlideNavAria: "轮播切换",
		heroSlide1Label: "哈杰尔全球商城",
		heroSlide1Title: "首家面向商户的全球商铺租赁商业商城",
		heroSlide1Sub: "几分钟内畅购5大国际展馆商品，通过商城内置智能聊天直接沟通议价并完成下单。",
		heroSlide2Label: "美妆与个护",
		heroSlide2Title: "美妆与个人护理品牌商铺汇聚一堂",
		heroSlide2Sub: "来自阿尔及利亚、法国和土耳其的品牌与供应商，支持批发与零售价。",
		heroSlide3Label: "厨具与餐具",
		heroSlide3Title: "精致餐具与现代厨房用品",
		heroSlide3Sub: "精选商铺及家用系列，支持阿尔及利亚全境69省及国际规范配送。",
		heroSlide4Label: "家居与装饰",
		heroSlide4Title: "装点每个家庭与门店的全球家居美学",
		heroSlide4Sub: "探索商城内已入驻的家居与装饰商铺。",
		motionPaused: "动画已暂停",
		pause: "暂停",
		play: "播放",
		statsPavilions: "5个国际展馆",
		statsShopsSuffix: "家入驻商铺",
		statsProductsSuffix: "款在售商品",
		statsShipping: "国内与国际配送",
		heroPavilionsEyebrow: "哈杰尔全球商城国际展馆",
		heroChoosePavilionAria: "选择商城展馆",
		shopsCountUnit: "家商铺",
		pavilion_all: "全部",
		pavilion_dz: "阿尔及利亚馆",
		pavilion_cn: "中国馆",
		pavilion_tr: "土耳其馆",
		pavilion_fr: "法国馆",
		pavilion_tn: "突尼斯馆",
		searchPlaceholder: "搜索商品、商铺或拍照找款...",
		searchInputAria: "搜索商品、商铺或以图搜款",
		searchClear: "清除搜索",
		searchImagePreviewAlt: "以图搜款预览",
		searchRemoveImage: "移除已上传图片",
		searchCameraAria: "拍照或图片搜索",
		searchCameraTitle: "从手机选择或拍摄商品照片",
		searchResultsAria: "实时搜索结果",
		searchImageMatchHeader: "图片匹配结果（VIP商铺优先）",
		searchClose: "关闭",
		searchMatchingShops: "匹配商铺",
		searchMatchingProducts: "匹配商品",
		enterShop: "进入商铺",
		showAll: "查看全部",
		vipBadge: "VIP",
		vipShopBadge: "VIP 优选商铺",
		rentedShopsTitle: "商城入驻商铺",
		pavilionShopsPrefix: "展馆商铺：",
		showAllPavilionShops: "显示本馆全部商铺",
		rentShopIn: "在此开店：",
		modelsCountSuffix: "款",
		addingProductsSoon: "商品即将上架",
		newShopTag: "新店",
		merchantLabel: "店主：",
		ordinaryDeliveryAlt: "标准配送",
		sharedDeliveryAlt: "拼单配送",
		allPavilionProducts: "全部展馆商品",
		productsOfShop: "商铺商品：",
		productCollectionTitle: "商品系列",
		clearShopFilter: "清除商铺筛选",
		clearStoryFilter: "清除标签筛选",
		availableModelsSuffix: "款商品展示中",
		emptyNewShopTitle: "该新店即将上架商品",
		emptyComingSoon: "敬请期待",
		emptyNotFoundTitle: "未找到匹配商品",
		emptyNotFoundSub: "请尝试其他名称或编号，或浏览商城全部展馆。",
		showAllProductsAndPavilions: "显示全部商品与展馆",
		loadMoreModels: "加载更多款式",
		remainingSuffix: "件剩余",
		outOfStock: "已售罄",
		currentlyUnavailable: "暂缺货",
		remainingPiecesPrefix: "仅剩",
		pieceUnit: "件",
		kgUnit: "kg",
		deliveryLabel: "配送：",
		addShort: "加入",
		soldOutShort: "售罄",
		addToCartAriaPrefix: "将",
		addToCartAriaSuffix: "加入购物车",
		favAddAria: "加入收藏",
		favRemoveAria: "取消收藏",
		value1Title: "5大国际展馆",
		value1Text: "阿尔及利亚、中国、土耳其、法国和突尼斯",
		value2Title: "灵活商铺租赁",
		value2Text: "即时展示商品并接收客户订单",
		value3Title: "全国69省与国际配送",
		value3Text: "覆盖阿尔及利亚69省及规范国际物流",
		stepsEyebrow: "哈杰尔全球商城商铺租赁系统",
		stepsTitle: "三步开启您的全球生意",
		step1Badge: "第一步",
		step1Title: "选择展馆与租赁方案",
		step1Text: "选择适合您业务的展馆（阿尔及利亚、中国、土耳其、法国或突尼斯）及套餐。",
		step2Badge: "第二步",
		step2Title: "向买家展示商品",
		step2Text: "您的店铺将携商品编号、批发价及零售价直接呈现在所属国家展馆内。",
		step3Badge: "第三步",
		step3Title: "通过 WhatsApp 接收订单",
		step3Text: "消费者和采购商下单后，您将收到排版清晰的订单以便确认与发货。",
		bookShopNow: "立即预订商城商铺",
		footerDesc: "哈杰尔全球商城汇聚来自阿尔及利亚、中国、土耳其、法国与突尼斯的商户与供应商，提供灵活租店及 WhatsApp 直连下单服务。",
		footerSections: "商城导航",
		allProducts: "全部商品",
		rentForMerchants: "商户租店服务",
		mallWhatsapp: "商城客服 WhatsApp",
		footerHelpTitle: "咨询与开店合作",
		footerDeliveryNote: "支持阿尔及利亚全境69省配送，以及突尼斯、法国和土耳其国际货运。预订及订单通过 WhatsApp 确认。",
		rights: "© 2026 哈杰尔全球商城 (Hadjer Global Mall). 保留所有权利。",
		admin: "商城管理",
		openFavoritesAria: "打开收藏夹",
		openCartAria: "打开购物车",
		cartDesc: "系统将根据收货国家自动计算包裹重量、运费及预计送达时间。",
		cartEmptyTitle: "购物车空空如也",
		cartEmptySub: "按手/批或单件添加商品，系统将自动统计数量、重量与运费。",
		browseCollection: "浏览商品系列",
		seriesWord: "手(批)",
		seriesPluralWord: "手数",
		piecesPluralWord: "总件数",
		weightWord: "重量",
		destinationCountryLabel: "收货国家",
		selectDestinationPlaceholder: "选择收货国家以计算运费",
		noSharedShippingRoute: "购物车内商品暂无共同支持配送的国家。",
		smartLightParcelTitle: "轻小件智能直邮",
		smartHeavyParcelTitle: "大件国际货运专线",
		estimatedDurationLabel: "预计时效：",
		carrierLabel: "承运物流",
		shippingCostLabel: "运费",
		estimatedTimeLabel: "预计送达时间",
		shippingUnavailableNow: "当前暂不支持配送",
		intlPaymentOptionsTitle: "国际订单支付方式",
		productsSubtotalLabel: "商品小计",
		deliveryShortLabel: "配送费",
		grandTotalLabel: "应付总额",
		proceedCheckout: "填写订单信息",
		chooseAvailableCountryFirst: "请先选择可配送的国家",
		myFavoritesTitle: "我的收藏",
		myFavoritesDesc: "保存心仪款式，随时查看下单。",
		noFavoritesTitle: "暂无收藏商品",
		noFavoritesSub: "点击任意商品卡片上的心形图标即可收藏。",
		discoverCollection: "探索全部款式",
		addedPieceToast: "已加入1件到购物车",
		addedSeriesToast: "已加入1手到购物车",
		addOnePiece: "加入1件",
		addOneSeries: "加入1手",
		productDetailsPrefix: "商品详情",
		quickViewIntro: "哈杰尔全球商城严选款式，支持按展示尺码与颜色直接下单。",
		availableStockPrefix: "库存：",
		fabricTypeLabel: "面料材质",
		seriesPiecesLabel: "每手件数",
		piecesCountSuffix: "件",
		availableColorsLabel: "可选颜色",
		seriesSizesLabel: "尺码与规格说明",
		originCountryLabel: "发货国家",
		weightPerPieceLabel: "单件重量",
		shippingAvailableToLabel: "可配送国家",
		algeriaDeliveryMethodLabel: "阿尔及利亚境内配送方式",
		chooseCountryForShippingCalc: "请选择收货国家以按重量计算运费与时效。",
		piecePriceLabel: "单件价",
		seriesPriceLabel: "整手价",
		piecesCountInputLabel: "购买件数",
		seriesCountInputLabel: "购买手数",
		totalPiecesWeightLabel: "总件数 / 总重量",
		chooseCountryFirst: "请先选择收货国家",
		addToOrderCart: "加入购物车",
		canEditQtyBeforeOrder: "提交订单前可随时修改数量",
		addedModelToast: "已将商品加入购物车",
		trackShipmentTitle: "物流追踪",
		trackShipmentDesc: "输入订单号 (HH-...) 或物流单号 (HJM-...) 查询包裹状态与承运商。",
		searchBtn: "查询",
		shipmentNotFound: "未找到该物流信息",
		trackingNumberLabel: "物流单号",
		awaitingTravelerTitle: "等待带货人/司机接单",
		awaitingTravelerDesc: "您的订单已发布至共享顺风物流网络，一旦有认证带货人或司机接单将立即确认发车。",
		orderNumberLabel: "订单号",
		weightDurationLabel: "重量 / 时效",
		intlPaymentStatusTitle: "支付状态（国际物流）",
		orderInfoTitle: "订单信息",
		orderInfoDesc: "请根据您所在国家填写客户与收货地址。价格由服务器按以下货币自动结算：",
		estimatedWeightLabel: "预估包裹重量",
		shippingPriceLabel: "运费",
		customerOrShopNameLabel: "客户或商铺名称",
		phoneLabel: "联系电话",
		intlPhoneLabel: "国际联系电话",
		blockedPhoneAlert: "该号码已被禁止提交新订单，如有疑问请联系商城客服。",
		duplicateOrderAlert: "提示：过去24小时内该号码已提交过订单",
		wilayaDzLabel: "省份（阿尔及利亚69省）",
		selectWilayaPlaceholder: "从69个省中选择",
		communeLabel: "市/镇 (Commune)",
		selectCommunePlaceholder: "选择市镇或在下方输入",
		wilayaTnLabel: "省份（突尼斯24省）",
		selectTnWilayaPlaceholder: "从24个省中选择",
		cityLabel: "城市",
		districtLabel: "区 / 街道",
		postalCodeLabel: "邮政编码",
		paymentMethodLabel: "付款方式",
		codLabel: "货到付款",
		manualConfirmPaymentLabel: "管理员人工确认",
		intlPaymentOrderLabel: "国际订单支付方式",
		abandonedCartConsent: "我同意临时保存我的购物车和电话信息，以便未完成下单时继续处理（管理方可随时删除）。",
		abandonedCartSaved: "已征得您的同意保存购物车以便跟进。",
		submittingOrder: "正在提交订单...",
		submitManualConfirmOrder: "提交订单等待人工确认",
		confirmCodOrder: "确认下单（货到付款）",
		orderSecurityNote: "订单详情仅发送至哈杰尔全球商城管理后台。",
		orderSuccessTitle: "订单提交成功",
		trackShipmentNow: "立即追踪物流",
		sendOrderWhatsapp: "通过 WhatsApp 发送完整订单",
		printReceipt: "打印小票",
		openShopSuccessTitle: "您的商铺已在商城成功预订",
		merchantRentalSystemLabel: "商户入驻租赁系统",
		openShopModalTitle: "在哈杰尔全球商城开店",
		openShopModalDesc: "选择所属国家展馆及租赁方案，您的商铺将立即向万千买家展示。",
		shopNameLabel: "商铺名称",
		merchantFullNameLabel: "店主 / 企业名称",
		phoneWhatsappLabel: "电话 / WhatsApp",
		cityOrWilayaLabel: "城市 / 省份",
		requiredPavilionLabel: "申请展馆",
		mainCategoryLabel: "主营类目",
		shopSpecialtyLabel: "主营特色",
		chooseRentalPlanLabel: "选择租赁方案",
		shopShortDescLabel: "商铺简介（选填）",
		confirmOpenShop: "确认开设商铺",
		cancel: "取消",
		sendRentalWhatsapp: "通过 WhatsApp 发送租店确认",
		viewShopInMall: "在商城查看商铺",
		openShopPendingSuccessTitle: "您的开店申请已收到，经管理员审核批准后即可激活使用",
		openShopUsernameLabel: "登录用户名",
		openShopUsernamePlaceholder: "例如：boutique_noor",
		openShopPasswordLabel: "登录密码（至少8位字符）",
		openShopPasswordHint: "审核通过后，您可使用此账号在「商家登录」入口登录管理店铺。",
		showPasswordAria: "显示密码",
		hidePasswordAria: "隐藏密码",
		openShopSubmittingLabel: "正在提交开店申请...",
		merchantLoginBtn: "商家登录",
		merchantPortalTitle: "商家登录中心 — 哈杰尔全球商城",
		merchantPortalSub: "请使用您的店铺账号登录，管理商品、订单与账单。",
		pendingRequestsTitle: "待审核商铺申请",
		pendingRequestsEmpty: "目前暂无待审核的商铺申请。",
		pendingBadge: "待审核",
		approveShopBtn: "批准激活",
		rejectShopBtn: "拒绝 / 停用",
		registeredAtLabel: "申请时间：",
		planWord: "方案：",
		locationWord: "地点：",
		freePriceLabel: "免费（0 DZD）",
		welcomeGiftBadge: "新人礼遇",
		freeBadge: "免费",
		openShopSubmitBtn: "提交开店申请",
		trialEndsPrefix: "试用 — 到期日",
		trialExpiredBadge: "试用已到期",
		expiredTrialsTitle: "试用到期店铺",
		extendTrialBtn: "延长",
		upgradePaidPlanBtn: "升级为付费套餐",
		upgradeToMonthlyBtn: "升级至月度套餐",
		upgradeToLifetimeBtn: "升级至终身套餐",
		deliveredSalesLabel: "已交付销售总额",
		trialExpiredBanner: "免费试用期已结束，请升级至付费套餐以继续使用。",
		trialReadOnlyNote: "控制台处于只读模式 — 您的店铺、商品与图片均完整保留。",
		freePlanLimitReached: "已达到免费套餐商品数量上限，请升级套餐以添加更多商品。",
		planLimitCounterPrefix: "套餐上限：",
		adminPortalTitle: "管理后台 — 哈杰尔全球商城",
		adminPortalSub: "商城总管理后台与各入驻商铺数据、客户及订单完全隔离。",
		previewModeBadge: "演示预览模式",
		previewModeDesc: "仅预览环境支持使用演示数据免密进入，正式发布后需验证管理员密码。",
		mallOwnerTab: "商城所有者",
		shopDashboardTab: "商铺后台",
		previewDirectEntryHint: "在预览环境中，您可以免密直接进入商城所有者后台。",
		enteringLoader: "正在进入...",
		enterMallOwnerDashboard: "直接进入商城所有者后台",
		setupAdminPasswordHint: "请设置管理密码（至少8位字符）以保护正式环境后台。",
		newAdminPasswordLabel: "新管理密码",
		confirmPasswordLabel: "确认密码",
		savePasswordAndEnter: "保存密码并进入",
		adminPasswordLabel: "管理员密码",
		mallOwnerIsolationNote: "商城所有者仅查看商铺列表、权限状态与佣金结算，无法访问具体商品、客户或订单隐私。",
		verifyingLoader: "正在验证...",
		enterAsMallOwner: "以商城所有者身份登录",
		staffUsernameLabel: "商铺账号用户名（店长 / 订单员 / 会计）",
		passwordLabel: "密码",
		enterShopDashboard: "进入商铺后台",
		backToStore: "返回商城",
		openingDashboardLoader: "正在打开后台...",
		mallOwnerHeaderBadge: "商城所有者 · 数据完全隔离已启用",
		mallStorefrontLink: "商城首页",
		logout: "退出登录",
		ownerEyebrow: "商铺与佣金管理",
		ownerTitle: "商城所有者后台",
		ownerSubtitle: "新增商铺、创建店长账号、设置佣金比例并追踪应结、已结和待结金额。各店数据完全独立隔离。",
		refresh: "刷新",
		addNewShop: "新增商铺",
		totalDueCommissions: "累计应结佣金",
		totalDueCommissionsNote: "由服务器按已签收订单自动累计，退货自动扣减",
		totalPaidCommissions: "累计已收佣金",
		totalPaidCommissionsNote: "各商铺已登记缴纳的佣金总额",
		totalRemainingCommissions: "剩余待结佣金",
		totalRemainingCommissionsNote: "应结金额减去已收金额",
		shopsListTitle: "商铺列表",
		loadingShops: "正在加载商铺列表...",
		noShopsYet: "暂无商铺。点击「新增商铺」添加第一家商铺并创建店长账号。",
		activeStatus: "营业中",
		suspendedStatus: "已停用",
		commissionLabel: "佣金：",
		percentOfDelivered: "%（按签收额）",
		fixedPerDeliveredOrder: "每笔签收订单固定",
		managerLabel: "店主：",
		noManagerYet: "尚未设置店主",
		referralCodeLabel: "邀请码：",
		activeShortLabel: "活跃",
		discount30ActiveLabel: "7折优惠已生效",
		fullSubscriptionLabel: "全额订阅",
		dueLabel: "应结",
		paidLabel: "已结",
		remainingLabel: "待结",
		suspendAction: "停用",
		activateAction: "启用",
		vipEnabled: "VIP 已启用",
		enableVip: "开启 VIP",
		paidThisMonth: "本月已付款",
		unpaidThisMonth: "未付款",
		commissionBtn: "佣金设置",
		updateManagerBtn: "更新店主",
		createManagerBtn: "创建店主",
		recordPaymentBtn: "登记收款",
		paymentHistoryBtn: "收款记录",
		addShopDialogTitle: "新增商铺并创建店主账号",
		addShopDialogDesc: "每家商铺的商品、订单、客户与设置均在独立后台隔离管理。",
		shopPhoneLabel: "商铺电话",
		pavilionFieldLabel: "所属展馆",
		cityOptionalLabel: "城市（选填）",
		inviterReferralCodeLabel: "邀请人推荐码（选填）",
		enableVipCheckbox: "为该商铺开启 VIP 会员标识",
		commissionTypeLabel: "佣金模式",
		commissionTypePercentage: "按签收金额百分比 (%)",
		commissionTypeFixed: "每笔已签收订单固定金额",
		percentageLabel: "百分比 (%)",
		amountLabel: "金额",
		shopManagerAccountHeading: "店主账号设置",
		managerDisplayNameLabel: "店主姓名",
		englishUsernameLabel: "用户名（英文/数字）",
		password8CharsLabel: "密码（至少8位）",
		createShopAndManagerBtn: "创建商铺与店主账号",
		editCommissionTitle: "调整佣金规则",
		editCommissionDesc: "佣金在订单签收时由服务端自动计入，退货时自动撤销。",
		calculationMethodLabel: "计算方式",
		currencyLabel: "结算货币",
		saveCommissionBtn: "保存佣金设置",
		managerAccountTitle: "店主账号信息",
		managerAccountDesc: "该账号仅可查看和管理本店数据，无权访问其他商铺。",
		newPassword8PlusLabel: "新密码（至少8位）",
		saveManagerBtn: "保存店主信息",
		recordCommissionPaymentTitle: "登记佣金收款",
		currentRemainingLabel: "当前待结余额：",
		paidAmountLabel: "本次实收金额",
		noteOptionalLabel: "备注（选填）",
		confirmPaymentBtn: "确认登记收款",
		paymentHistoryTitle: "佣金收款记录",
		paymentHistoryDesc: "仅展示已收款项与日期，不含具体订单或客户明细。",
		loadingGeneric: "加载中...",
		noCommissionPaymentsYet: "该商铺暂无佣金收款记录。",
		mallShortLink: "商城",
		shopDashboardEyebrow: "商铺管理后台 • 本店数据严格保密隔离",
		shopAdminFallbackTitle: "商铺管理",
		shopDashboardSubtitle: "管理本店商品、订单、80mm热敏小票、Bordereau面单、客户账目及运费配置。",
		newSaleBtn: "新增销售",
		addModelBtn: "添加款式",
		tabProducts: "本店商品",
		tabOrders: "订单与发票",
		tabCustomers: "客户与账款",
		tabShipping: "国际物流",
		tabReports: "报表与库存",
		tabSecurity: "黑名单与挽回",
		tabPixels: "像素统计",
		tabStaff: "店员管理",
		kpiShopModels: "本店款式数",
		kpiVisibleInStore: "已上架展示",
		kpiOutOfStock: "已售罄",
		visibleStatus: "已上架",
		hiddenStatus: "已隐藏",
		copyLandingLink: "复制推广落地页链接",
		editBtn: "编辑",
		hideBtn: "下架",
		showBtn: "上架",
		advancedIntlShippingTools: "国际货运与共享物流高级工具",
		dailySummaryAria: "今日经营概览",
		salesToday: "今日销售额",
		ordersTodaySuffix: "笔订单",
		collectedToday: "今日实收",
		paymentsToday: "今日回款笔数",
		totalDebts: "应收总欠款",
		onCustomers: "客户累计欠款",
		ordersSourceLabel: "订单来源",
		sourceFacebook: "Facebook",
		sourceTiktok: "TikTok",
		sourceDirect: "直接下单",
		referralCardAria: "每月7折推荐返利计划",
		continuousReferralBadge: "长期推荐计划",
		referralMotivationalHeadline: "邀请3家商铺入驻，在对方有效订阅期间您可享每月立减30%！",
		yourReferralCode: "您的专属邀请码",
		copyCodeBtn: "复制邀请码",
		referralCongratsPrefix: "恭喜！7折优惠已生效于账单月份：",
		insteadOf: "原价",
		invitedShopSlotPrefix: "已邀请商铺 #",
		referralSlotQualified: "本月正常活跃 / 已付费",
		referralSlotSuspended: "当前已暂停",
		referralSlotUnpaid: "待支付本月订阅",
		referralSlotEmpty: "等待通过您的邀请码注册",
		activeBadge: "有效",
		inactiveBadge: "未激活",
		customersLedgerTitle: "客户往来账与回款记录",
		customersLedgerDesc: "在服务端精确追踪每位客户的欠款余额 (Solde)、销售单据及回款记录 (Versements)。",
		searchNamePhonePlaceholder: "按姓名或电话搜索...",
		loadingCustomers: "正在加载客户账目...",
		noCustomersYet: "当生成首笔订单或发票后，客户账目将自动显示在这里。",
		currentBalanceLabel: "当前余额 (Solde)",
		paymentAmountPlaceholder: "收款金额 (Versement)",
		recordVersementBtn: "登记收款",
		invoicesPaymentsLog: "发票与收款明细",
		saleInvoiceLabel: "销售发票",
		versementLabel: "回款 (Versement)",
		balanceAdjustmentLabel: "余额调整",
		staffPanelTitle: "店员账号与权限",
		staffPanelDesc: "为员工分配独立加密账号：全权店长、订单员或财务会计。",
		staffNameLabel: "员工姓名",
		rolePermissionLabel: "角色权限",
		createAccountBtn: "创建账号",
		noStaffYet: "暂无附加员工账号。",
		disableBtn: "停用",
		enableBtn: "启用",
		disabledStatus: "已停用",
		sheetsTitle: "Google Sheets 同步 (Webhook)",
		sheetsDesc: "填入 Google Apps Script Webhook 链接，自动同步每笔订单及其流量来源。",
		connectedBadge: "已连接",
		saveLinkBtn: "保存链接",
		testConnectionBtn: "测试连接",
		ordersWorkbenchTitle: "订单管理、80mm热敏小票与快递面单",
		ordersWorkbenchDesc: "一键更新订单状态、打印80mm销售单，或批量勾选订单打印含二维码的 Bordereau 面单。",
		printBatchBordereau: "批量打印面单",
		loadingOrders: "正在加载订单...",
		noOrdersYet: "暂无订单记录",
		noOrdersSub: "当买家从商城或商品页下单后，订单将立即在此显示。",
		sourcePrefix: "来源：",
		directPosBadge: "门店直售 · 免商城佣金",
		duplicate24hBadge: "24小时内重复",
		receipt80mmBtn: "80mm 小票",
		bordereauLabelBtn: "打印面单",
		syncedSheets: "已同步至 Sheets",
		resyncSheets: "重新同步 Sheets",
		sendToSheets: "发送至 Sheets",
		intlOrdersTrackingTitle: "国际订单与物流追踪",
		intlOrdersTrackingDesc: "维护国际订单的物流单号、承运公司、发货状态与付款方式备注。",
		refreshListBtn: "刷新列表",
		shippingRoutesTitle: "国内与国际物流线路表",
		shippingRoutesDesc: "编辑各线路承运商、首重/续重运费、货币、时效、清关包税及带货人配送开关。",
		intlRouteTag: "国际线路（需人工确认）",
		domesticDeliveryTag: "国内配送",
		customsIncludedBadge: "已含关税",
		customsExcludedBadge: "不含关税",
		travelerEnabledBadge: "带货拼单：开启",
		travelerDisabledBadge: "带货拼单：关闭",
		basePriceLabel: "起步运费",
		pricePerKgLabel: "每公斤运费",
		estimatedDeliveryDurationLabel: "预计配送时效",
		saveRouteBtn: "保存线路",
		productShippingSettingsTitle: "单品物流参数设置",
		productShippingSettingsDesc: "设置每件商品的发货国、允许配送的目的国及单件预估重量 (kg)。",
		searchCodeNamePlaceholder: "按编号或名称搜索...",
		productOriginLabel: "商品发货国",
		allowedCountriesLabel: "允许配送的国家",
		saveBtn: "保存",
		blockPhoneBtn: "拉黑号码",
		publishSharedBtn: "发布至共享顺风物流",
		publishedSharedBtn: "已发布：等待带货人/司机",
		saveUpdateBtn: "保存更新",
		reportsTitle: "销售、利润与库存报表",
		reportsDesc: "按类目与币种统计毛利（销售额减采购成本），支持导出 Excel 兼容 CSV。",
		exportOrdersCsvBtn: "导出订单 CSV",
		exportInventoryCsvBtn: "导出库存利润 CSV",
		activeOrdersKpi: "有效订单数",
		netProfitKpi: "预估净利润",
		outOfStockKpi: "缺货商品数",
		abandonedBlockedKpi: "待挽回购物车 / 黑名单",
		salesByCurrencyTitle: "各币种销售总额",
		salesByCategoryTitle: "各类目与币种销售及利润",
		stockByCategoryTitle: "各类目库存汇总",
		inventoryMgmtTitle: "单品库存与采购成本管理",
		blockedPhonesTitle: "黑名单号码列表",
		unblockBtn: "解除拉黑",
		abandonedCartsTitle: "经客户授权保存的未完成订单",
		pixelsTitle: "Meta Pixel 与 TikTok Pixel 配置",
		saveSettingsBtn: "保存设置",
		refreshBtn: "刷新",
		noteOptionalPlaceholder: "备注（选填）...",
		webhookUrlLabel: "Webhook 地址 (HTTPS · script.google.com)",
		staffNamePlaceholder: "张敏 / 李明",
		currencyUnitDzd: "DZD",
		returnedShortBtn: "已退货",
		selectOrderAriaPrefix: "选择订单",
		noIntlOrdersYet: "当前暂无相关订单记录",
		noIntlOrdersSub: "有新订单提交后将自动分配物流单号并显示于此。",
		intlManualBadge: "国际物流 — 需人工确认",
		domesticCodBadge: "国内配送 — 货到付款",
		stockDeductedBadge: "已扣减库存",
		weightLabel: "重量",
		trackingNumberFieldLabel: "物流单号",
		carrierFieldLabel: "物流公司",
		shipmentStatusFieldLabel: "物流状态",
		paymentMethodNoteLabel: "支付方式（客户可见备注）",
		paymentMethodPlaceholder: "银行转账 / BaridiMob / Wise...",
		enabledBadge: "已启用",
		disabledBadge: "已禁用",
		autoPlaceholder: "自动",
		showingFirst30Note: "当前显示前30款商品 — 请使用搜索框快速定位。",
		pixelsDesc: "请仅填写官方像素ID，系统将自动追踪浏览、加购、结账与成交事件。",
		metaPixelIdLabel: "Meta Pixel ID (Facebook / Instagram)",
		tiktokPixelIdLabel: "TikTok Pixel ID",
		pixelsSecurityNote: "系统会在服务端校验像素ID格式以确保安全。",
		blockedPhonesDesc: "此列表中的手机号将在服务端被自动拦截下单。",
		blockReasonPlaceholder: "拉黑原因（如：恶意虚假下单）",
		noBlockedPhones: "当前无黑名单号码。",
		abandonedCartsDesc: "仅展示获得客户明确授权保存的待跟进购物车。",
		noAbandonedCarts: "暂无已保存的未完成购物车。",
		estimatedValueLabel: "预估金额",
		pieceUnitWord: "件",
		noSalesYet: "暂无销售记录 — 首笔订单确认后将在此显示明细。",
		ordersCol: "订单数",
		unitsCol: "销量(件)",
		piecesShortCol: "件数",
		salesCol: "销售额",
		profitCol: "利润",
		categoryCol: "类目",
		currencyCol: "币种",
		estCostCol: "预估成本 (DZD)",
		netProfitCol: "净利润 (DZD)",
		modelsCol: "款式数",
		totalUnitsCol: "总库存件数",
		outOfStockCol: "已售罄",
		costValueCol: "库存成本货值",
		inventoryNote: "订单确认时自动扣减库存，取消或退货时自动恢复库存。",
		salePriceLabel: "售价",
		marginLabel: "毛利",
		stockQtyCol: "库存(件)",
		purchaseCostLabel: "进货成本 (DZD)",
		productFormEditTitle: "编辑商品",
		productFormAddTitle: "添加新款式",
		productFormDesc: "填写将向买家展示的款式与一手批发规格信息。",
		productCodeField: "商品款号",
		productNameField: "商品名称",
		mainCategoryField: "主类目",
		clothingSubcategoryField: "服装子类目",
		materialTypeField: "材质 / 类别",
		fabricTypeField: "面料材质",
		saleModeField: "销售模式",
		refUnitPriceField: "参考单件价 (DZD)",
		piecesPerSeriesField: "每手包含件数",
		retailPriceField: "零售单价 (DZD)",
		wholesalePriceField: "整手批发价 (DZD)",
		sizesDetailsField: "尺码配比详情",
		colorsField: "可选颜色",
		colorsHelpNote: "可直接填写颜色名称，或在冒号后附带十六进制色值。",
		availabilityStatusField: "库存状态",
		sortOrderField: "展示排序",
		estWeightField: "预估重量 (kg)",
		estWeightHelp: "用于智能计算国际运费：<3 kg 走认证带货人，≥3 kg 走 DHL / Aramex。",
		storyHighlightsField: "精选推荐标签",
		productImagesField: "商品图片",
		autoCompressHint: "上传前自动高清压缩（最大 1280px）",
		takeCameraPhotoBtn: "相机拍照",
		uploadFromDeviceBtn: "本地上传图片",
		compressingLabel: "正在压缩...",
		uploadingLabel: "正在上传...",
		pasteImageLinksPlaceholder: "或粘贴 https://... 图片链接（每行一条）",
		saveModelBtn: "保存款式",
		savingLabel: "正在保存...",
		cancelBtn: "取消",
		bonDialogTitle: "80mm 热敏销售单 (Bon de Vente)",
		bonDialogDesc: "预览并打印 80mm 法语标准销售小票，自动核算余款并支持 WhatsApp 分享 PDF。",
		preparingInvoiceLabel: "正在生成发票...",
		recordCustomerVersementLabel: "登记客户收款",
		paymentNotePlaceholder: "付款备注（选填）...",
		print80mmBtn: "打印 80mm",
		pdfShareBtn: "PDF / 分享",
		openCustomerWhatsappBtn: "打开客户 WhatsApp 对话",
		bordereauDialogTitle: "快递面单 (Bordereau)",
		bordereauDialogDesc: "含寄件人、收件人、电话、地址、代收款及二维码的打印级包裹面单。",
		printAllPrefix: "全部打印",
		printLabelBtn: "打印面单",
		labelSingular: "张面单",
		labelPlural: "张面单",
		directSaleDialogTitle: "新建销售（门店开单）",
		directSaleDialogDesc: "挑选商品与数量、录入实付金额、记录挂账欠款，并打印 80mm 小票且自动扣减库存。",
		searchModelPlaceholder: "按商品名或款号搜索（如：HH-01）...",
		loadingProductsLabel: "正在加载商品...",
		noMatchingProductsLabel: "没有匹配的商品。",
		selectedProductsLabel: "已选商品",
		tapProductToAddNote: "点击上方任意商品即可添加到本单。",
		customerNameField: "客户姓名",
		walkInCustomerPlaceholder: "散客",
		customerPhoneField: "客户电话",
		optionalTag: "（选填）",
		wilayaAddressOptionalField: "省份 / 地址（选填）",
		posAddressPlaceholder: "门店现购",
		grandTotalPosLabel: "订单总额",
		paidAmountPosLabel: "实付金额",
		paidFullBtn: "全额付清",
		fullCreditBtn: "全部挂账",
		remainingDebtLabel: "未付尾款（计入客户欠款）",
		confirmSalePrintBtn: "确认开单并打印 80mm 小票",
		recordingSaleLabel: "正在记录销售...",
		switchToWholesale: "切换为批发",
		switchToRetail: "切换为零售",
		availableShort: "库存：",
		outShort: "无货",
		landingNotFoundTitle: "该商品暂未上架",
		landingNotFoundDesc: "请检查链接或返回商城首页。",
		backToStoreBtn: "返回商城",
		landingOrderRecorded: "订单已成功记录",
		landingSubmitAnother: "再下一单",
		landingOrderNowTitle: "1分钟内快速下单",
		landingFastDelivery: "69省极速配送",
		landingCodBadge: "支持货到付款",
		landingConfirmOrderBtn: "立即确认订单",
		landingConfirmingBtn: "正在提交订单...",
		landingOrderNowMobileBtn: "立即购买",
		landingAvailableFast: "现货极速发出",
		removeItem: "删除",
		fullNameOrShop: "客户 / 商铺",
		phoneNumber: "联系电话",
		shippingCountry: "国家",
		wilaya: "省份",
		statusLabel: "状态",
		dateLabel: "下单日期",
		statusOutOfStock: "已售罄",
		statusAvailable: "有货",
		mallBrandName: "哈杰尔全球商城",
		address: "地址",
		decreaseQty: "减少数量",
		increaseQty: "增加数量",
		sendWhatsappOrder: "通过 WhatsApp 确认订单",
		perPiece: "每件",
		perSeriesLabel: "每手",
		piecesCount: "件",
		buyRetail: "单件购买",
		buyWholesale: "整手批发",
		fullName: "姓名",
		customerNamePlaceholder: "例如：李雪梅",
		governorate: "省份 (24)",
		commune: "市/区",
		districtOrAddress: "街道 / 详细地址",
		chooseCommune: "选择市/镇...",
		quantityLabel: "数量",
		estimatedSubtotal: "预计小计",
		totalLabel: "合计",
		contactSeller: "联系卖家",
		demoBadge: "演示样本",
		directChatSeller: "与卖家直接聊天",
		chatInquiringProduct: "正在咨询该商品：",
		chatStartWith: "开启对话：",
		chatPromptHint: "在下方输入消息或发送照片，店主将直接为您回复。",
		chatPlaceholder: "请输入您的消息...",
		chatSendBtn: "发送",
		customsNoticeText: "价格不含关税，清关费用将按收货国家法规于签收时另计。",
		customsIncludedText: "根据商城设置，此线路运费已包含关税。",
		internationalPaymentNotice: "国际货运不支持货到付款 — 请在下方选择国际支付方式，管理员将核实确认订单。",
		offlineModeBanner: "您正在离线浏览已缓存版本",
		backOnlineBanner: "网络连接已恢复",
		installAppBtn: "安装应用，支持离线浏览",
		installIosBtn: "安装到 iPhone / iPad",
		installIosTitle: "将哈杰尔全球商城安装到您的手机",
		installIosStep1: "轻点 Safari 底部的分享按钮。",
		installIosStep2: "选择「添加到主屏幕」(Add to Home Screen)。",
		closeBtn: "关闭",
		authChatGateTitle: "登录后即可私信卖家",
		authChatGateDesc: "浏览与下单无需登录。快速登录或注册后即可发起对话并保存聊天记录。",
		authTabSignUp: "新用户注册",
		authTabSignIn: "账号登录",
		authNameLabel: "您的姓名",
		authNamePlaceholder: "例如：李雪梅",
		authEmailLabel: "电子邮箱",
		authEmailPlaceholder: "example@email.com",
		authPasswordLabel: "密码",
		authPasswordPlaceholder: "至少 6 位字符",
		authSignUpSubmitBtn: "注册并开启对话",
		authSignInSubmitBtn: "登录并开启对话",
		authForgotPasswordLink: "忘记密码？",
		authBackToSignIn: "返回登录",
		authForgotPasswordTitle: "找回密码",
		authForgotPasswordDesc: "请输入您的电子邮箱，我们将发送密码重置链接。",
		authSendResetLinkBtn: "发送重置链接",
		authResetLinkSent: "密码重置链接已发送至您的邮箱。",
		authResetNewPasswordTitle: "设置新密码",
		authResetNewPasswordDesc: "请为您的账号输入新密码。",
		authNewPasswordPlaceholder: "新密码（6位及以上）",
		authConfirmPasswordPlaceholder: "确认新密码",
		authSaveNewPasswordBtn: "保存新密码",
		authPasswordUpdated: "密码更新成功 ✓",
		authPasswordMinError: "密码长度至少需要 6 位字符。",
		authPasswordMismatch: "两次输入的密码不一致。",
		authGenericError: "发生未知错误，请重试。",
		authSignOutBtn: "退出登录",
		authSignedOutToast: "已成功退出登录。",
		authSignedInAs: "当前登录：",
		authPrivacyNote: "聊天中卖家仅能看到您的名字，您的电子邮箱绝不会对外展示。",
		authSupabaseNotConfiguredTitle: "即时聊天服务尚未启用",
		authSupabaseNotConfiguredDesc: "请配置 Supabase 凭据以启用账号与实时消息。",
		inboxMerchantSignInTitle: "商家消息收件箱登录",
		inboxMerchantSignInDesc: "请使用绑定本商铺的 Supabase 账号登录以回复客户消息。",
		inboxNotShopOwnerTitle: "此账号未关联该商铺",
		inboxNotShopOwnerDesc: "请将以下用户 ID 添加到 Supabase 的 shop_owners 表中以授予管理权限：",
		inboxCopyUserId: "复制 ID",
		inboxUserIdCopied: "已复制用户 ID",
		inboxAttachPhoto: "发送图片",
		inboxSendingPhoto: "正在上传图片...",
		menuMyAccount: "我的账号 / 登录",
		menuMyAccountLabel: "我的账号",
		menuShopsAndProducts: "商铺与商品",
		menuPavilionsSub: "国际展馆",
		menuTrackOrder: "物流追踪",
		menuShopServices: "商铺服务",
		menuAboutUs: "关于我们",
		menuSupport: "客户支持",
		menuHelp: "帮助中心",
		menuCurrentBadge: "当前页面",
		accountModalTitle: "我的账号",
		accountModalSignedInDesc: "您可随时退出登录。与卖家聊天时仅显示您的姓名。",
		infoBackToMall: "返回商城",
		infoToBeFilled: "[暂未填写]",
		servicesEyebrow: "面向商户与品牌",
		servicesTitle: "商铺服务",
		servicesIntro: "在商城国家展馆中展示您的店铺与商品，轻松触达买家并接收咨询订单。价格与条款由管理方制定。",
		servicesOpenShopBtn: "我要开店",
		servicesCard1Title: "专属商铺橱窗",
		servicesCard1Desc: "在对应国家馆中集中展示商铺简介、商品与高清图集。",
		servicesCard2Title: "买家直连私信",
		servicesCard2Desc: "在专属安全收件箱内直接接收买家的咨询与图片。",
		servicesCard3Title: "入驻套餐与条款",
		servicesCard3Desc: "订阅费率、押金与合作条款由商城管理方正式发布。",
		servicesPlaceholderPricingLabel: "收费与套餐",
		servicesPlaceholderTermsLabel: "入驻条件与所需资料",
		servicesPlaceholderContactLabel: "招商联系电话",
		servicesPlaceholderNote: "价格、地址及联系方式留空，供商城管理团队后续填入。",
		aboutEyebrow: "商城简介",
		aboutTitle: "关于我们",
		aboutIntro: "本页面用于介绍哈杰尔全球商城的品牌故事、愿景及运营团队。",
		aboutStoryLabel: "商城概述",
		aboutVisionLabel: "愿景与目标",
		aboutLocationLabel: "办公地址",
		aboutFoundedLabel: "成立时间 / 备案信息",
		aboutPlaceholderHint: "准备好后即可在此处完善官方简介、地址与工商信息。",
		supportEyebrow: "买家与商户服务",
		supportTitle: "客户支持",
		supportIntro: "处理订单与开店咨询的官方联系渠道。",
		supportPhoneLabel: "服务热线",
		supportWhatsappLabel: "客服 WhatsApp",
		supportEmailLabel: "客服邮箱",
		supportHoursLabel: "服务时间",
		supportAddressLabel: "办公地址",
		supportHelpShortcutTitle: "有常见疑问？",
		supportHelpShortcutDesc: "前往帮助中心查看下单、配送与注册的详细解答。",
		supportGoHelpBtn: "前往帮助中心",
		helpEyebrow: "常见问题",
		helpTitle: "帮助中心",
		helpIntro: "关于在哈杰尔全球商城购物、物流配送及账号登录的清晰解答。",
		helpCatBuying: "购买与下单",
		helpCatDelivery: "配送与物流",
		helpCatAccount: "注册与账号",
		helpQ1: "浏览商品或下单必须先注册账号吗？",
		helpA1: "不需要。无需登录即可浏览各馆商铺、加入购物车并直接提交订单。",
		helpQ2: "如何提交订单？",
		helpA2: "将所需商品加入购物车，打开购物车点击「填写订单信息」提交收货资料即可。",
		helpQ3: "下单前如何联系卖家咨询？",
		helpA3: "点击商铺卡片或商品详情页的「联系卖家」按钮，按提示快速登录即可开启私信。",
		helpQ4: "如何追踪我的订单进度？",
		helpA4: "打开侧边菜单 ☰，选择「物流追踪」，输入您的订单号或运单号即可查看。",
		helpQ5: "运费与送达时间如何计算？",
		helpA5: "系统会根据收货国家与购物车商品重量自动显示可用方案与预估时间。",
		helpQ6: "忘记密码怎么办？",
		helpA6: "在登录窗口点击「忘记密码？」，输入注册邮箱后按邮件链接重设密码。",
		helpQ7: "商家能看到我的邮箱吗？",
		helpA7: "不会。聊天中商家仅可看到您的姓名，您的电子邮箱绝不会被展示。",
		helpMoreSupportBtn: "需要进一步协助？前往客户支持",
		notFoundTitle: "页面不存在",
		notFoundDesc: "该页面可能已被移动，或链接地址有误。",
		errorPageTitle: "加载页面时出现错误",
		errorPageDesc: "您可以重试刷新或返回商城首页。",
		retryBtn: "重试",
		backHomeBtn: "返回首页",
		rotatingHero1: "家居质感与时尚穿搭一站尽享",
		rotatingHero2: "汇聚服装、美妆与家居厨具全品类好物",
		rotatingHero3: "严选品质与批发优价，助力您的生意腾飞",
		rotatingHeroPause: "暂停标题轮播",
		rotatingHeroPlay: "恢复标题轮播",
		micDenied: "请在浏览器设置中允许访问麦克风。",
		micCaptureFailed: "无法采集语音，请检查麦克风后重试。",
		micUnsupported: "当前浏览器不支持语音搜索，请直接输入商品名称或编号。"
	}
};
var PAVILION_TRANSLATIONS = {
	ar: {
		all: {
			label: "الكل",
			shortLabel: "الكل",
			country: "كل الأجنحة",
			description: "تصفّح جميع الأجنحة الدولية والمحلات المؤجرة داخل هاجر مول العالمي.",
			accentLabel: "5 أجنحة دولية"
		},
		dz: {
			label: "الجناح الجزائري",
			shortLabel: "الجزائري",
			country: "الجزائر",
			description: "أزياء جزائرية فاخرة وورشات محلية موثوقة بالجملة والتجزئة.",
			accentLabel: "إنتاج وتوزيع محلي"
		},
		cn: {
			label: "الجناح الصيني",
			shortLabel: "الصيني",
			country: "الصين",
			description: "استيراد مباشر من غوانغتشو وإيوو بأسعار جملة تنافسية للتجار.",
			accentLabel: "استيراد مباشر"
		},
		tr: {
			label: "الجناح التركي",
			shortLabel: "التركي",
			country: "تركيا",
			description: "موديلات تركية راقية من إسطنبول وبورصة بأقمشة عالية الجودة.",
			accentLabel: "أناقة وجودة تركية"
		},
		fr: {
			label: "الجناح الفرنسي",
			shortLabel: "الفرنسي",
			country: "فرنسا",
			description: "لمسات باريسية وأقمشة ناعمة مختارة بعناية من باريس وليون.",
			accentLabel: "ذوق فرنسي راقٍ"
		},
		tn: {
			label: "الجناح التونسي",
			shortLabel: "التونسي",
			country: "تونس",
			description: "أقطان تونسية طبيعية وتشكيلات أطفال متقنة من سوسة والمنستير.",
			accentLabel: "قطن تونسي أصيل"
		}
	},
	fr: {
		all: {
			label: "Tous",
			shortLabel: "Tous",
			country: "Tous les pavillons",
			description: "Parcourez tous les pavillons internationaux et boutiques de Hadjer Global Mall.",
			accentLabel: "5 pavillons internationaux"
		},
		dz: {
			label: "Pavillon Algérie",
			shortLabel: "Algérie",
			country: "Algérie",
			description: "Mode algérienne raffinée et ateliers locaux fiables en gros et détail.",
			accentLabel: "Production & distribution locale"
		},
		cn: {
			label: "Pavillon Chine",
			shortLabel: "Chine",
			country: "Chine",
			description: "Import direct de Guangzhou et Yiwu à prix de gros compétitifs.",
			accentLabel: "Import direct"
		},
		tr: {
			label: "Pavillon Turquie",
			shortLabel: "Turquie",
			country: "Turquie",
			description: "Modèles élégants d'Istanbul et Bursa avec tissus de haute qualité.",
			accentLabel: "Élégance & qualité turque"
		},
		fr: {
			label: "Pavillon France",
			shortLabel: "France",
			country: "France",
			description: "Touches parisiennes et textiles doux sélectionnés à Paris et Lyon.",
			accentLabel: "Savoir-faire français"
		},
		tn: {
			label: "Pavillon Tunisie",
			shortLabel: "Tunisie",
			country: "Tunisie",
			description: "Cotons naturels tunisiens et collections enfants de Sousse et Monastir.",
			accentLabel: "Coton tunisien authentique"
		}
	},
	en: {
		all: {
			label: "All",
			shortLabel: "All",
			country: "All Pavilions",
			description: "Explore all international pavilions and rented shops inside Hadjer Global Mall.",
			accentLabel: "5 international pavilions"
		},
		dz: {
			label: "Algeria Pavilion",
			shortLabel: "Algeria",
			country: "Algeria",
			description: "Luxury Algerian fashion and trusted local workshops in retail & wholesale.",
			accentLabel: "Local manufacturing & trade"
		},
		cn: {
			label: "China Pavilion",
			shortLabel: "China",
			country: "China",
			description: "Direct imports from Guangzhou and Yiwu at competitive wholesale prices.",
			accentLabel: "Direct factory imports"
		},
		tr: {
			label: "Turkey Pavilion",
			shortLabel: "Turkey",
			country: "Turkey",
			description: "Refined Turkish styles from Istanbul and Bursa crafted with premium fabrics.",
			accentLabel: "Turkish style & quality"
		},
		fr: {
			label: "France Pavilion",
			shortLabel: "France",
			country: "France",
			description: "Parisian silhouettes and fine textiles curated from Paris and Lyon.",
			accentLabel: "French elegance"
		},
		tn: {
			label: "Tunisia Pavilion",
			shortLabel: "Tunisia",
			country: "Tunisia",
			description: "Natural Tunisian cottons and kids apparel from Sousse and Monastir.",
			accentLabel: "Authentic Tunisian cotton"
		}
	},
	tr: {
		all: {
			label: "Tümü",
			shortLabel: "Tümü",
			country: "Tüm Pavilyonlar",
			description: "Hadjer Global Mall içindeki tüm uluslararası pavilyonları ve kiralık mağazaları keşfedin.",
			accentLabel: "5 uluslararası pavilyon"
		},
		dz: {
			label: "Cezayir Pavilyonu",
			shortLabel: "Cezayir",
			country: "Cezayir",
			description: "Toptan ve perakende satışta seçkin Cezayir modası ve güvenilir yerel atölyeler.",
			accentLabel: "Yerel üretim ve ticaret"
		},
		cn: {
			label: "Çin Pavilyonu",
			shortLabel: "Çin",
			country: "Çin",
			description: "Guangzhou ve Yiwu'dan rekabetçi toptan fiyatlarla doğrudan fabrika ithalatı.",
			accentLabel: "Doğrudan fabrika ithalatı"
		},
		tr: {
			label: "Türkiye Pavilyonu",
			shortLabel: "Türkiye",
			country: "Türkiye",
			description: "İstanbul ve Bursa'dan yüksek kaliteli kumaşlarla özenle üretilmiş şık Türk tasarımları.",
			accentLabel: "Türk şıklığı ve kalitesi"
		},
		fr: {
			label: "Fransa Pavilyonu",
			shortLabel: "Fransa",
			country: "Fransa",
			description: "Paris ve Lyon'dan özenle seçilmiş zarif kesimler ve kaliteli tekstiller.",
			accentLabel: "Fransız zarafeti"
		},
		tn: {
			label: "Tunus Pavilyonu",
			shortLabel: "Tunus",
			country: "Tunus",
			description: "Sousse ve Monastir'den doğal Tunus pamuğu ve çocuk giyim koleksiyonları.",
			accentLabel: "Otantik Tunus pamuğu"
		}
	},
	zh: {
		all: {
			label: "全部",
			shortLabel: "全部",
			country: "全部展馆",
			description: "浏览哈杰尔全球商城内所有国际展馆与入驻商铺。",
			accentLabel: "5大国际展馆"
		},
		dz: {
			label: "阿尔及利亚馆",
			shortLabel: "阿尔及利亚",
			country: "阿尔及利亚",
			description: "甄选阿尔及利亚精品服饰与可靠本土工坊，支持批发与零售。",
			accentLabel: "本土制造与直供"
		},
		cn: {
			label: "中国馆",
			shortLabel: "中国",
			country: "中国",
			description: "来自广州与义乌的源头工厂直采，提供极具竞争力的批发价。",
			accentLabel: "源头直采供货"
		},
		tr: {
			label: "土耳其馆",
			shortLabel: "土耳其",
			country: "土耳其",
			description: "来自伊斯坦布尔与布尔萨的精致女装及优质面料工艺。",
			accentLabel: "土耳其格调与品质"
		},
		fr: {
			label: "法国馆",
			shortLabel: "法国",
			country: "法国",
			description: "精选来自巴黎与里昂的优雅廓形与细腻高端面料。",
			accentLabel: "法式优雅工艺"
		},
		tn: {
			label: "突尼斯馆",
			shortLabel: "突尼斯",
			country: "突尼斯",
			description: "来自苏塞与莫纳斯提尔的天然突尼斯纯棉童装系列。",
			accentLabel: "地道突尼斯纯棉"
		}
	}
};
function localizePavilion(id, locale, flagFallback = "🌍") {
	const flags = {
		all: "🌍",
		dz: "🇩🇿",
		cn: "🇨🇳",
		tr: "🇹🇷",
		fr: "🇫🇷",
		tn: "🇹🇳"
	};
	const info = PAVILION_TRANSLATIONS[locale][id] ?? PAVILION_TRANSLATIONS.ar[id] ?? PAVILION_TRANSLATIONS.ar.all;
	return {
		id,
		flag: flags[id] ?? flagFallback,
		...info
	};
}
var SHOP_TRANSLATIONS = {
	fr: {
		"dar-hadjer-dz": {
			name: "Maison Hadjer Couture",
			owner: "Hadjer Benali",
			city: "Oran — Algérie",
			specialty: "Robes de soirée & tenues habillées",
			description: "Sélection féminine raffinée en satin et crêpe de luxe pour boutiques et clientes."
		},
		"atelier-djurdjura-dz": {
			name: "Atelier Djurdjura Pro",
			owner: "Karim Aït Ahmed",
			city: "Alger — Algérie",
			specialty: "Tabliers coton pour cafés & ateliers",
			description: "Confection locale robuste en coton et toile épaisse pour restaurants et ateliers."
		},
		"guangzhou-kids-cn": {
			name: "Guangzhou Kids Market",
			owner: "Li Chen Import SARL",
			city: "Guangzhou — Chine",
			specialty: "Ensembles enfants modernes en gros",
			description: "Séries enfants complètes directement d'usine à prix grossiste compétitifs."
		},
		"yiwu-workwear-cn": {
			name: "Maison Yiwu Textile & Pro",
			owner: "Yiwu Distribution Co.",
			city: "Yiwu — Chine",
			specialty: "Tabliers barista & toile résistante",
			description: "Équipements professionnels et tabliers épais disponibles en gros volumes."
		},
		"istanbul-couture-tr": {
			name: "Boutique Istanbul Prestige",
			owner: "Yusuf Demir",
			city: "Istanbul — Turquie",
			specialty: "Ensembles blazer & maille turque",
			description: "Coupes élégantes et finitions soignées issues des meilleurs ateliers de Laleli."
		},
		"bursa-sleepwear-tr": {
			name: "Maison Bursa Nuit & Satin",
			owner: "Emine Arslan",
			city: "Bursa — Turquie",
			specialty: "Pyjamas satin & 100% coton",
			description: "Tissus d'intérieur doux aux tons apaisants, toutes tailles disponibles."
		},
		"maison-lumiere-fr": {
			name: "Maison Lumière Paris",
			owner: "Nadia Mansouri",
			city: "Paris — France",
			specialty: "Pyjamas velours & coton de luxe",
			description: "Créations délicates à l'allure parisienne et matières soigneusement choisies."
		},
		"atelier-lyon-fr": {
			name: "Atelier Lyon Tissus Doux",
			owner: "Claire Benoît",
			city: "Lyon — France",
			specialty: "Satin & coton gaufré classique",
			description: "Savoir-faire textile lyonnais de qualité européenne avec emballage soigné."
		},
		"carthage-kids-tn": {
			name: "Maison Carthage Enfants",
			owner: "Salma Ben Salem",
			city: "Sousse — Tunisie",
			specialty: "Robes fillette & coton imprimé",
			description: "Détails soignés et coton respirant confortable pour les enfants en toute occasion."
		},
		"el-jem-coton-tn": {
			name: "Atelier El Jem Coton",
			owner: "Mehdi Ayari",
			city: "Monastir — Tunisie",
			specialty: "Maille douce & denim enfants",
			description: "Vêtements enfants pratiques et soignés des meilleurs ateliers du Sahel tunisien."
		}
	},
	en: {
		"dar-hadjer-dz": {
			name: "Dar Hadjer Fashion House",
			owner: "Hadjer Benali",
			city: "Oran — Algeria",
			specialty: "Evening gowns & formal wear",
			description: "Curated women's collection in luxury satin and crepe for boutiques and retail shoppers."
		},
		"atelier-djurdjura-dz": {
			name: "Djurdjura Workwear Atelier",
			owner: "Karim Ait Ahmed",
			city: "Algiers — Algeria",
			specialty: "Cotton aprons for cafes & studios",
			description: "Durable local manufacturing in heavy cotton and canvas for restaurants and workshops."
		},
		"guangzhou-kids-cn": {
			name: "Guangzhou Kids Wholesale",
			owner: "Li Chen Import Co.",
			city: "Guangzhou — China",
			specialty: "Modern kids sets in wholesale",
			description: "Factory-direct full kids series in seasonal colors at competitive wholesale pricing."
		},
		"yiwu-workwear-cn": {
			name: "Yiwu Fabrics & Workwear",
			owner: "Yiwu Distribution Co.",
			city: "Yiwu — China",
			specialty: "Barista aprons & heavy canvas",
			description: "Professional heavy-duty aprons and workwear available in bulk quantities."
		},
		"istanbul-couture-tr": {
			name: "Istanbul Prestige Boutique",
			owner: "Yusuf Demir",
			city: "Istanbul — Turkey",
			specialty: "Blazer sets & Turkish knitwear",
			description: "Tailored Turkish cuts and precision stitching straight from top Laleli workshops."
		},
		"bursa-sleepwear-tr": {
			name: "Bursa Satin & Sleepwear",
			owner: "Emine Arslan",
			city: "Bursa — Turkey",
			specialty: "Satin & 100% cotton pajamas",
			description: "Soft loungewear fabrics in serene tones across complete size ranges."
		},
		"maison-lumiere-fr": {
			name: "Maison Lumière Paris",
			owner: "Nadia Mansouri",
			city: "Paris — France",
			specialty: "Velvet & luxury cotton sleepwear",
			description: "Delicate Parisian loungewear designs crafted with handpicked premium materials."
		},
		"atelier-lyon-fr": {
			name: "Atelier Lyon Fine Fabrics",
			owner: "Claire Benoit",
			city: "Lyon — France",
			specialty: "Classic satin & waffle cotton",
			description: "European-grade textile craftsmanship from Lyon with boutique-ready packaging."
		},
		"carthage-kids-tn": {
			name: "Carthage Kids House",
			owner: "Salma Ben Salem",
			city: "Sousse — Tunisia",
			specialty: "Girls dresses & printed cotton",
			description: "Breathable Tunisian cotton garments tailored for children's everyday comfort."
		},
		"el-jem-coton-tn": {
			name: "El Jem Cotton Workshop",
			owner: "Mehdi Ayari",
			city: "Monastir — Tunisia",
			specialty: "Soft knitwear & kids denim",
			description: "Practical, finely finished children's apparel from Tunisia's coastal ateliers."
		}
	},
	tr: {
		"dar-hadjer-dz": {
			name: "Dar Hadjer Moda Evi",
			owner: "Hadjer Benali",
			city: "Oran — Cezayir",
			specialty: "Abiye elbiseler ve şık takımlar",
			description: "Butikler ve bireysel müşteriler için lüks saten ve krepten seçkin kadın koleksiyonu."
		},
		"atelier-djurdjura-dz": {
			name: "Djurdjura Atölye & İş Giyimi",
			owner: "Karim Ait Ahmed",
			city: "Cezayir — Cezayir",
			specialty: "Kafe ve atölyeler için pamuk önlükler",
			description: "Restoran ve atölyeler için kalın pamuk ve kanvastan dayanıklı yerel üretim."
		},
		"guangzhou-kids-cn": {
			name: "Guangzhou Çocuk Toptan",
			owner: "Li Chen İthalat Şti.",
			city: "Guangzhou — Çin",
			specialty: "Toptan modern çocuk takımları",
			description: "Rekabetçi toptan fiyatlarla sezon renklerinde doğrudan fabrikadan tam çocuk serileri."
		},
		"yiwu-workwear-cn": {
			name: "Yiwu Kumaş & İş Giyimi",
			owner: "Yiwu Dağıtım Şti.",
			city: "Yiwu — Çin",
			specialty: "Barista önlükleri ve ağır kanvas",
			description: "Tüccarlar için yüksek stoklu profesyonel önlük ve dayanıklı iş kıyafetleri."
		},
		"istanbul-couture-tr": {
			name: "İstanbul Prestij Butik",
			owner: "Yusuf Demir",
			city: "İstanbul — Türkiye",
			specialty: "Blazer takımlar ve Türk trikosu",
			description: "Laleli'nin önde gelen atölyelerinden ince işçilikli, şık Türk kesimleri."
		},
		"bursa-sleepwear-tr": {
			name: "Bursa Saten & Pijama Evi",
			owner: "Emine Arslan",
			city: "Bursa — Türkiye",
			specialty: "Saten ve %100 pamuk pijamalar",
			description: "Her mevsime uygun yumuşak ev giyim kumaşları, sakin tonlar ve tam beden aralığı."
		},
		"maison-lumiere-fr": {
			name: "Maison Lumière Paris",
			owner: "Nadia Mansouri",
			city: "Paris — Fransa",
			specialty: "Kadife ve lüks pamuk ev giyimi",
			description: "Seçkin malzemelerle tasarlanmış Paris zarafetinde konforlu ev giyim modelleri."
		},
		"atelier-lyon-fr": {
			name: "Atelier Lyon İnce Kumaşlar",
			owner: "Claire Benoit",
			city: "Lyon — Fransa",
			specialty: "Klasik saten ve waffle pamuk",
			description: "Lyon'dan Avrupa kalitesinde özenli paketlenmiş tekstil ürünleri."
		},
		"carthage-kids-tn": {
			name: "Kartaca Çocuk Evi",
			owner: "Salma Ben Salem",
			city: "Sousse — Tunus",
			specialty: "Kız çocuk elbiseleri ve baskılı pamuk",
			description: "Çocukların günlük konforu için nefes alan Tunus pamuğundan özenli tasarımlar."
		},
		"el-jem-coton-tn": {
			name: "El Jem Pamuk Atölyesi",
			owner: "Mehdi Ayari",
			city: "Monastir — Tunus",
			specialty: "Yumuşak triko ve çocuk kotu",
			description: "Tunus sahil atölyelerinden pratik ve temiz işçilikli çocuk giyim modelleri."
		}
	},
	zh: {
		"dar-hadjer-dz": {
			name: "哈杰尔高级女装店",
			owner: "哈杰尔·本阿里",
			city: "奥兰 — 阿尔及利亚",
			specialty: "礼服裙与正装优雅系列",
			description: "精选奢华缎面与绉纱女装，专为精品门店与个人买家打造。"
		},
		"atelier-djurdjura-dz": {
			name: "朱尔朱拉工装工坊",
			owner: "卡里姆·艾特·艾哈迈德",
			city: "阿尔及尔 — 阿尔及利亚",
			specialty: "咖啡馆与工坊纯棉围裙",
			description: "采用厚实纯棉与帆布本地精工制作，专为餐厅、咖啡馆与工作室设计。"
		},
		"guangzhou-kids-cn": {
			name: "广州童装批发馆",
			owner: "李晨进出口公司",
			city: "广州 — 中国",
			specialty: "时尚儿童套装整手批发",
			description: "工厂直供整手齐全尺码童装系列，紧跟当季色系，批发价格更具优势。"
		},
		"yiwu-workwear-cn": {
			name: "义乌面料与工装之家",
			owner: "义乌经销有限公司",
			city: "义乌 — 中国",
			specialty: "咖啡师围裙与耐磨厚帆布",
			description: "专业级厚实围裙与工作服，现货充足，支持商户大批量采购。"
		},
		"istanbul-couture-tr": {
			name: "伊斯坦布尔奢雅精品店",
			owner: "优素福·德米尔",
			city: "伊斯坦布尔 — 土耳其",
			specialty: "西装套装与土耳其针织",
			description: "源自伊斯坦布尔拉莱利知名工坊，剪裁利落、车工细腻。"
		},
		"bursa-sleepwear-tr": {
			name: "布尔萨真丝与纯棉家居馆",
			owner: "艾米内·阿尔斯兰",
			city: "布尔萨 — 土耳其",
			specialty: "缎面与100%纯棉睡衣",
			description: "柔软亲肤的家居面料，柔和色调搭配齐全尺码，适合四季穿着。"
		},
		"maison-lumiere-fr": {
			name: "巴黎光影时尚屋",
			owner: "娜迪亚·曼苏里",
			city: "巴黎 — 法国",
			specialty: "丝绒与奢华纯棉睡衣",
			description: "秉承巴黎轻奢格调，精选高品质舒适面料打造的居家优雅款式。"
		},
		"atelier-lyon-fr": {
			name: "里昂细腻织物工坊",
			owner: "克莱尔·贝努瓦",
			city: "里昂 — 法国",
			specialty: "经典缎面与华夫格纯棉",
			description: "来自里昂的欧标品质纺织精品，包装工整适合门店直接陈列销售。"
		},
		"carthage-kids-tn": {
			name: "迦太基童装之家",
			owner: "萨尔玛·本·萨勒姆",
			city: "苏塞 — 突尼斯",
			specialty: "女童连衣裙与印花纯棉",
			description: "采用透气舒适的突尼斯纯棉精制，兼顾儿童日常活动与优雅细节。"
		},
		"el-jem-coton-tn": {
			name: "埃尔杰姆纯棉工坊",
			owner: "迈赫迪·阿亚里",
			city: "莫纳斯提尔 — 突尼斯",
			specialty: "柔软针织与儿童牛仔",
			description: "源自突尼斯沿海知名制衣工坊，款式实用耐穿、做工精致。"
		}
	}
};
function localizeShop(shop, locale) {
	if (locale === "ar") return shop;
	const translated = SHOP_TRANSLATIONS[locale]?.[shop.id];
	return translated ? {
		...shop,
		...translated
	} : shop;
}
var CATEGORY_LABELS = {
	ar: {
		all: "الكل",
		clothing: "ملابس",
		cosmetics: "مستحضرات تجميل",
		kitchenware: "أدوات المطبخ",
		home_decor: "المنزل والديكور",
		women: "ملابس نسائية",
		kids: "أطفال",
		pajamas: "بيجامات",
		aprons: "مآزر"
	},
	fr: {
		all: "Tous",
		clothing: "Vêtements",
		cosmetics: "Cosmétiques",
		kitchenware: "Cuisine & Vaisselle",
		home_decor: "Maison & Décor",
		women: "Mode femme",
		kids: "Enfants",
		pajamas: "Pyjamas",
		aprons: "Tabliers"
	},
	en: {
		all: "All",
		clothing: "Clothing",
		cosmetics: "Cosmetics",
		kitchenware: "Kitchenware",
		home_decor: "Home & Decor",
		women: "Women's wear",
		kids: "Kids",
		pajamas: "Pajamas",
		aprons: "Aprons"
	},
	tr: {
		all: "Tümü",
		clothing: "Giyim",
		cosmetics: "Kozmetik",
		kitchenware: "Mutfak Gereçleri",
		home_decor: "Ev & Dekorasyon",
		women: "Kadın Giyim",
		kids: "Çocuk",
		pajamas: "Pijama",
		aprons: "Önlükler"
	},
	zh: {
		all: "全部",
		clothing: "服装",
		cosmetics: "美妆护肤",
		kitchenware: "厨房用品",
		home_decor: "家居装饰",
		women: "女装",
		kids: "童装",
		pajamas: "睡衣家居服",
		aprons: "围裙"
	}
};
function localizeCategory(value, locale) {
	return CATEGORY_LABELS[locale][value] ?? CATEGORY_LABELS.ar[value] ?? value;
}
var STATUS_LABELS = {
	ar: {
		new: "جديد",
		available: "متوفر",
		out_of_stock: "نفذت الكمية"
	},
	fr: {
		new: "Nouveau",
		available: "Disponible",
		out_of_stock: "Épuisé"
	},
	en: {
		new: "New",
		available: "Available",
		out_of_stock: "Out of stock"
	},
	tr: {
		new: "Yeni",
		available: "Mevcut",
		out_of_stock: "Tükendi"
	},
	zh: {
		new: "新品",
		available: "有货",
		out_of_stock: "已售罄"
	}
};
function localizeStatus(status, locale) {
	return STATUS_LABELS[locale][status] ?? STATUS_LABELS.ar[status];
}
var SHIPMENT_LABELS = {
	ar: {
		new: "جديد",
		pending_confirmation: "بانتظار تأكيد المدير وطريقة الدفع",
		confirmed: "مؤكد",
		preparing: "قيد التجهيز",
		awaiting_traveler: "بانتظار مسافر/سائق",
		shipped: "مشحون",
		in_transit: "في الطريق",
		delivered: "مسلّم",
		returned: "مرتجع (تم استرجاع المخزون)",
		cancelled: "ملغى (تم استرجاع المخزون)"
	},
	fr: {
		new: "Nouveau",
		pending_confirmation: "En attente de confirmation",
		confirmed: "Confirmée",
		preparing: "En préparation",
		awaiting_traveler: "En attente d'un voyageur",
		shipped: "Expédiée",
		in_transit: "En transit",
		delivered: "Livrée",
		returned: "Retournée (stock restauré)",
		cancelled: "Annulée (stock restauré)"
	},
	en: {
		new: "New",
		pending_confirmation: "Awaiting confirmation & payment",
		confirmed: "Confirmed",
		preparing: "Preparing",
		awaiting_traveler: "Awaiting traveler / driver",
		shipped: "Shipped",
		in_transit: "In transit",
		delivered: "Delivered",
		returned: "Returned (stock restored)",
		cancelled: "Cancelled (stock restored)"
	},
	tr: {
		new: "Yeni",
		pending_confirmation: "Yönetici ve ödeme onayı bekleniyor",
		confirmed: "Onaylandı",
		preparing: "Hazırlanıyor",
		awaiting_traveler: "Yolcu / Sürücü bekleniyor",
		shipped: "Kargoya verildi",
		in_transit: "Yolda",
		delivered: "Teslim edildi",
		returned: "İade edildi (stok güncellendi)",
		cancelled: "İptal edildi (stok güncellendi)"
	},
	zh: {
		new: "新订单",
		pending_confirmation: "等待管理员确认及付款方式",
		confirmed: "已确认",
		preparing: "备货中",
		awaiting_traveler: "等待带货人/司机",
		shipped: "已发货",
		in_transit: "运输中",
		delivered: "已签收",
		returned: "已退货（库存已恢复）",
		cancelled: "已取消（库存已恢复）"
	}
};
function localizeShipmentStatus(status, locale) {
	return SHIPMENT_LABELS[locale][status] ?? SHIPMENT_LABELS.ar[status];
}
var STAFF_ROLES_I18N = {
	ar: {
		mall_owner: "صاحب المول",
		shop_owner: "صاحب المحل",
		shop_manager: "مدير المحل",
		order_agent: "موظف طلبيات",
		accountant: "محاسب (الديون والمقبوضات)"
	},
	fr: {
		mall_owner: "Propriétaire du mall",
		shop_owner: "Propriétaire de boutique",
		shop_manager: "Gérant de boutique",
		order_agent: "Agent commandes",
		accountant: "Comptable (créances & versements)"
	},
	en: {
		mall_owner: "Mall Owner",
		shop_owner: "Shop Owner",
		shop_manager: "Shop Manager",
		order_agent: "Order Agent",
		accountant: "Accountant (Ledgers & Payments)"
	},
	tr: {
		mall_owner: "AVM Sahibi",
		shop_owner: "Mağaza Sahibi",
		shop_manager: "Mağaza Müdürü",
		order_agent: "Sipariş Sorumlusu",
		accountant: "Muhasebeci (Borç & Tahsilat)"
	},
	zh: {
		mall_owner: "商城所有者",
		shop_owner: "商铺店主",
		shop_manager: "商铺店长",
		order_agent: "订单专员",
		accountant: "会计（欠款与收款）"
	}
};
function localizeStaffRole(role, locale) {
	return STAFF_ROLES_I18N[locale][role] ?? STAFF_ROLES_I18N.ar[role];
}
var ORDER_SOURCE_I18N = {
	ar: {
		facebook: "فيسبوك",
		tiktok: "تيك توك",
		direct: "مباشر"
	},
	fr: {
		facebook: "Facebook",
		tiktok: "TikTok",
		direct: "Direct"
	},
	en: {
		facebook: "Facebook",
		tiktok: "TikTok",
		direct: "Direct"
	},
	tr: {
		facebook: "Facebook",
		tiktok: "TikTok",
		direct: "Doğrudan"
	},
	zh: {
		facebook: "Facebook",
		tiktok: "TikTok",
		direct: "直接下单"
	}
};
function localizeOrderSource(source, locale) {
	return ORDER_SOURCE_I18N[locale][source] ?? ORDER_SOURCE_I18N.ar[source];
}
var COUNTRY_NAMES_I18N = {
	ar: {
		DZ: "الجزائر",
		TN: "تونس",
		TR: "تركيا",
		FR: "فرنسا",
		CN: "الصين",
		MA: "المغرب",
		LY: "ليبيا",
		SA: "السعودية",
		AE: "الإمارات",
		DE: "ألمانيا",
		ES: "إسبانيا"
	},
	fr: {
		DZ: "Algérie",
		TN: "Tunisie",
		TR: "Turquie",
		FR: "France",
		CN: "Chine",
		MA: "Maroc",
		LY: "Libye",
		SA: "Arabie saoudite",
		AE: "Émirats arabes unis",
		DE: "Allemagne",
		ES: "Espagne"
	},
	en: {
		DZ: "Algeria",
		TN: "Tunisia",
		TR: "Turkey",
		FR: "France",
		CN: "China",
		MA: "Morocco",
		LY: "Libya",
		SA: "Saudi Arabia",
		AE: "United Arab Emirates",
		DE: "Germany",
		ES: "Spain"
	},
	tr: {
		DZ: "Cezayir",
		TN: "Tunus",
		TR: "Türkiye",
		FR: "Fransa",
		CN: "Çin",
		MA: "Fas",
		LY: "Libya",
		SA: "Suudi Arabistan",
		AE: "Birleşik Arap Emirlikleri",
		DE: "Almanya",
		ES: "İspanya"
	},
	zh: {
		DZ: "阿尔及利亚",
		TN: "突尼斯",
		TR: "土耳其",
		FR: "法国",
		CN: "中国",
		MA: "摩洛哥",
		LY: "利比亚",
		SA: "沙特阿拉伯",
		AE: "阿联酋",
		DE: "德国",
		ES: "西班牙"
	}
};
function localizeCountryName(code, locale, fallbackName) {
	return COUNTRY_NAMES_I18N[locale][code] ?? fallbackName ?? code;
}
var RENTAL_PLANS_I18N = {
	ar: {
		free_trial: {
			name: "الباقة المجانية",
			period: "30 يوماً",
			note: "إيجار مجاني لمدة 30 يوماً، وتُطبق عمولة المول المعتادة (5%) على المبيعات المسلَّمة فقط. بعد انتهاء المدة يتوقف استقبال الطلبات حتى الترقية إلى باقة مدفوعة.",
			features: [
				"حتى 30 منتجاً",
				"إدارة الطلبات والمخزون",
				"محادثة وفواتير أساسية"
			]
		},
		monthly: {
			name: "الباقة الشهرية",
			period: "شهرياً",
			features: [
				"منتجات غير محدودة",
				"إدارة الطلبات والمخزون",
				"محادثة ذكية مع الزبائن"
			]
		},
		lifetime: {
			name: "الباقة التأسيسية",
			period: "مدى الحياة",
			features: [
				"منتجات غير محدودة",
				"بدون رسوم شهرية",
				"أولوية ظهور وشارة موثق"
			]
		},
		quarterly: {
			name: "الباقة الفصلية",
			period: "كل 3 أشهر",
			features: [
				"مساحة عرض حتى 80 منتجاً",
				"أولوية ظهور في واجهة الجناح",
				"دعم تحديث الصور والأسعار"
			]
		},
		annual: {
			name: "الباقة السنوية",
			period: "سنوياً",
			features: [
				"منتجات غير محدودة",
				"واجهة محل مميزة في الرئيسية",
				"شارة تاجر موثوق في المول"
			]
		}
	},
	fr: {
		free_trial: {
			name: "Formule Gratuite",
			period: "30 jours",
			note: "Loyer gratuit pendant 30 jours ; commission standard du mall (5 %) sur les ventes livrées uniquement. Après expiration, les nouvelles commandes sont suspendues jusqu'à la mise à niveau.",
			features: [
				"Jusqu'à 30 produits",
				"Commandes et stock",
				"Chat et factures de base"
			]
		},
		monthly: {
			name: "Formule Mensuelle",
			period: "par mois",
			features: [
				"Produits illimités",
				"Commandes et stock",
				"Chat intelligent intégré"
			]
		},
		lifetime: {
			name: "Formule Fondatrice",
			period: "à vie",
			features: [
				"Produits illimités",
				"Sans frais mensuels",
				"Priorité & badge vérifié"
			]
		},
		quarterly: {
			name: "Formule Trimestrielle",
			period: "tous les 3 mois",
			features: [
				"Jusqu'à 80 produits exposés",
				"Affichage prioritaire en pavillon",
				"Mise à jour photos et prix incluse"
			]
		},
		annual: {
			name: "Formule Annuelle",
			period: "par an",
			features: [
				"Produits illimités",
				"Vitrine mise en avant à l'accueil",
				"Badge marchand vérifié"
			]
		}
	},
	en: {
		free_trial: {
			name: "Free Plan",
			period: "30 days",
			note: "Free rent for 30 days; standard 5% mall commission applies only to delivered sales. After expiration, new orders pause until you upgrade to a paid plan.",
			features: [
				"Up to 30 products",
				"Orders & inventory",
				"Chat & basic invoices"
			]
		},
		monthly: {
			name: "Monthly Plan",
			period: "per month",
			features: [
				"Unlimited products",
				"Orders & inventory",
				"Built-in smart chat"
			]
		},
		lifetime: {
			name: "Founding Plan",
			period: "lifetime",
			features: [
				"Unlimited products",
				"No monthly fees",
				"Priority & verified badge"
			]
		},
		quarterly: {
			name: "Quarterly Plan",
			period: "every 3 months",
			features: [
				"Up to 80 listed products",
				"Priority placement in pavilion",
				"Photo & price update support"
			]
		},
		annual: {
			name: "Annual Plan",
			period: "per year",
			features: [
				"Unlimited products",
				"Featured homepage storefront",
				"Verified merchant badge"
			]
		}
	},
	tr: {
		free_trial: {
			name: "Ücretsiz Plan",
			period: "30 gün",
			note: "30 gün boyunca ücretsiz kira; yalnızca teslim edilen satışlarda standart %5 AVM komisyonu uygulanır. Süre bitiminde ücretli plana geçene kadar yeni siparişler durdurulur.",
			features: [
				"30 ürüne kadar",
				"Sipariş ve stok",
				"Sohbet ve temel fatura"
			]
		},
		monthly: {
			name: "Aylık Plan",
			period: "aylık",
			features: [
				"Sınırsız ürün",
				"Sipariş ve stok",
				"Dahili akıllı sohbet"
			]
		},
		lifetime: {
			name: "Kurucu Plan",
			period: "ömür boyu",
			features: [
				"Sınırsız ürün",
				"Aylık ücret yok",
				"Öncelik ve onaylı rozet"
			]
		},
		quarterly: {
			name: "3 Aylık Plan",
			period: "her 3 ayda",
			features: [
				"80 adede kadar ürün sergileme",
				"Pavilyonda öncelikli vitrin",
				"Fotoğraf ve fiyat güncelleme desteği"
			]
		},
		annual: {
			name: "Yıllık Plan",
			period: "yıllık",
			features: [
				"Sınırsız ürün",
				"Ana sayfada öne çıkan mağaza vitrini",
				"Doğrulanmış satıcı rozeti"
			]
		}
	},
	zh: {
		free_trial: {
			name: "免费套餐",
			period: "30 天",
			note: "前 30 天免租金，仅对已送达订单收取标准 5% 商城佣金。到期后将暂停接单，需升级至付费套餐继续营业。",
			features: [
				"最多 30 款商品",
				"订单与库存管理",
				"沟通与基础发票"
			]
		},
		monthly: {
			name: "月度套餐",
			period: "每月",
			features: [
				"不限商品数量",
				"订单与库存管理",
				"内置智能客服聊天"
			]
		},
		lifetime: {
			name: "创始套餐",
			period: "终身",
			features: [
				"不限商品数量",
				"无后续月租",
				"优先展示与认证徽章"
			]
		},
		quarterly: {
			name: "季度套餐",
			period: "每3个月",
			features: [
				"支持展示最多 80 款商品",
				"展馆顶部优先曝光",
				"支持随时更新图片与价格"
			]
		},
		annual: {
			name: "年度套餐",
			period: "每年",
			features: [
				"不限商品数量",
				"首页精选推荐橱窗",
				"商城认证商家徽章"
			]
		}
	}
};
function localizeRentalPlan(planId, locale) {
	return RENTAL_PLANS_I18N[locale][planId] ?? RENTAL_PLANS_I18N.ar[planId];
}
var DZ_DELIVERY_I18N = {
	ar: {
		shared: {
			label: "اقتصادي (مسافرين / تشاركي)",
			shortLabel: "اقتصادي (مسافرين)",
			description: "توصيل اقتصادي تشاركي مع مسافر أو سائق لنفس الولاية",
			duration: "2 – 4 أيام عمل"
		},
		standard: {
			label: "قياسي (شركة شحن)",
			shortLabel: "قياسي (شركة شحن)",
			description: "توصيل قياسي مباشر عبر شركة الشحن المعتمدة إلى 58 ولاية",
			duration: "1 – 3 أيام عمل"
		}
	},
	fr: {
		shared: {
			label: "Économique (Voyageurs / Partagé)",
			shortLabel: "Économique (Partagé)",
			description: "Livraison économique partagée avec voyageur ou chauffeur",
			duration: "2 – 4 jours ouvrés"
		},
		standard: {
			label: "Standard (Transporteur)",
			shortLabel: "Standard (Transporteur)",
			description: "Livraison directe par transporteur agréé vers les 58 wilayas",
			duration: "1 – 3 jours ouvrés"
		}
	},
	en: {
		shared: {
			label: "Economy (Traveler / Shared)",
			shortLabel: "Economy (Shared)",
			description: "Shared economical delivery with an authorized traveler or driver",
			duration: "2 – 4 business days"
		},
		standard: {
			label: "Standard (Courier)",
			shortLabel: "Standard (Courier)",
			description: "Direct courier delivery across all 58 Algerian provinces",
			duration: "1 – 3 business days"
		}
	},
	tr: {
		shared: {
			label: "Ekonomik (Yolcu / Paylaşımlı)",
			shortLabel: "Ekonomik (Paylaşımlı)",
			description: "Aynı ile giden yetkili yolcu veya sürücüyle ekonomik paylaşımlı teslimat",
			duration: "2 – 4 iş günü"
		},
		standard: {
			label: "Standart (Kargo Şirketi)",
			shortLabel: "Standart (Kargo)",
			description: "58 Cezayir vilayetine yetkili kargo firması ile doğrudan teslimat",
			duration: "1 – 3 iş günü"
		}
	},
	zh: {
		shared: {
			label: "经济拼单（顺风带货）",
			shortLabel: "经济（拼单）",
			description: "通过认证同城旅客或司机进行经济型顺风配送",
			duration: "2 – 4 个工作日"
		},
		standard: {
			label: "标准快递（正规物流）",
			shortLabel: "标准快递",
			description: "合作快递公司直发阿尔及利亚 58 个省",
			duration: "1 – 3 个工作日"
		}
	}
};
function localizeAlgerianDelivery(type, locale) {
	return DZ_DELIVERY_I18N[locale][type] ?? DZ_DELIVERY_I18N.ar[type];
}
function localizeReferralAlert(activeCount, locale) {
	if (locale === "fr") return `Vous avez actuellement (${activeCount}/3) boutiques actives, ajoutez une 3e boutique pour retrouver -30%`;
	if (locale === "en") return `You currently have (${activeCount}/3) active shops, add a 3rd shop to restore the 30% discount`;
	if (locale === "tr") return `Şu anda (${activeCount}/3) aktif mağazanız var; %30 indirimi geri almak için 3. mağazayı ekleyin`;
	if (locale === "zh") return `您当前有 (${activeCount}/3) 家活跃商铺，再邀满第3家即可恢复每月7折优惠`;
	return `لديك حالياً (${activeCount}/3) محلات نشطة، أضف محلاً ثالثاً لاستعادة خصم 30%`;
}
function localizeCommissionSummary(type, value, currency, locale) {
	const numLocale = locale === "ar" ? "fr-DZ" : locale === "fr" ? "fr-FR" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "en-US";
	const formatted = new Intl.NumberFormat(numLocale, { maximumFractionDigits: 2 }).format(value);
	if (type === "percentage") {
		if (locale === "fr") return `${value}% des livraisons`;
		if (locale === "en") return `${value}% on delivered`;
		if (locale === "tr") return `Teslimatta %${value}`;
		if (locale === "zh") return `按签收额 ${value}%`;
		return `${value}% من المسلَّم`;
	}
	if (locale === "fr") return `${formatted} ${currency} par commande livrée`;
	if (locale === "en") return `${formatted} ${currency} per delivered order`;
	if (locale === "tr") return `Teslim edilen sipariş başına ${formatted} ${currency}`;
	if (locale === "zh") return `每笔签收订单 ${formatted} ${currency}`;
	return `${formatted} ${currency} لكل طلبية مسلّمة`;
}
var SALE_MODE_I18N = {
	ar: {
		retail: "بالحبة فقط",
		wholesale: "بالسيري فقط",
		both: "بالحبة والسيري"
	},
	fr: {
		retail: "Détail uniquement",
		wholesale: "Gros (série) uniquement",
		both: "Détail & Gros"
	},
	en: {
		retail: "Retail only",
		wholesale: "Wholesale (series) only",
		both: "Retail & Wholesale"
	},
	tr: {
		retail: "Yalnızca perakende",
		wholesale: "Yalnızca toptan (seri)",
		both: "Perakende & Toptan"
	},
	zh: {
		retail: "仅零售",
		wholesale: "仅整手批发",
		both: "支持零售与批发"
	}
};
function localizeSaleMode(mode, locale) {
	return SALE_MODE_I18N[locale][mode] ?? SALE_MODE_I18N.ar[mode];
}
var HIGHLIGHT_TAG_I18N = {
	ar: {
		new: "وصل حديثاً",
		bestseller: "الأكثر طلباً",
		series: "عروض السيري",
		season: "تشكيلة الموسم"
	},
	fr: {
		new: "Nouveautés",
		bestseller: "Meilleures ventes",
		series: "Offres séries",
		season: "Collection saison"
	},
	en: {
		new: "New Arrivals",
		bestseller: "Best Sellers",
		series: "Series Deals",
		season: "Season Picks"
	},
	tr: {
		new: "Yeni Gelenler",
		bestseller: "Çok Satanlar",
		series: "Seri Fırsatları",
		season: "Sezon Seçkisi"
	},
	zh: {
		new: "最新上架",
		bestseller: "热销爆款",
		series: "整手特惠",
		season: "当季精选"
	}
};
function localizeHighlightTag(tag, locale) {
	return HIGHLIGHT_TAG_I18N[locale][tag] ?? HIGHLIGHT_TAG_I18N.ar[tag] ?? tag;
}
var DEMO_PRODUCT_NAMES = {
	fr: {
		"HH-01": "Robe de soirée en satin",
		"HH-02": "Robe bordeaux plissée",
		"HH-03": "Ensemble beige formel",
		"HH-04": "Robe portefeuille émeraude",
		"HH-05": "Ensemble chemise champagne",
		"HH-06": "Robe chemise bleu marine",
		"HH-07": "Ensemble tricot gris",
		"HH-08": "Ensemble blazer camel",
		"HH-09": "Ensemble classique garçon",
		"HH-10": "Ensemble de sport vert",
		"HH-11": "Ensemble denim garçon",
		"HH-12": "Ensemble tricot camel enfant",
		"HH-13": "Robe rose à nœud",
		"HH-14": "Robe florale crème",
		"HH-15": "Ensemble tricot lilas",
		"HH-16": "Robe en denim fille",
		"HH-17": "Pyjama satin champagne",
		"HH-18": "Pyjama en coton rose",
		"HH-19": "Pyjama modal bleu marine",
		"HH-20": "Pyjama côtelé vert olive",
		"HH-21": "Pyjama à pois crème",
		"HH-22": "Pyjama en velours bordeaux",
		"HH-23": "Pyjama satin bleu ciel",
		"HH-24": "Pyjama gaufré beige",
		"HH-25": "Tablier noir croisé",
		"HH-26": "Tablier en toile beige",
		"HH-27": "Tablier denim anthracite",
		"HH-28": "Tablier en coton olive",
		"HH-29": "Tablier barista bordeaux",
		"HH-30": "Tablier en lin gris",
		"HH-31": "Tablier d'atelier marron",
		"HH-32": "Tablier marine surpiqûres dorées"
	},
	en: {
		"HH-01": "Satin Evening Dress",
		"HH-02": "Pleated Burgundy Dress",
		"HH-03": "Formal Beige Set",
		"HH-04": "Emerald Wrap Dress",
		"HH-05": "Champagne Shirt Set",
		"HH-06": "Navy Shirt Dress",
		"HH-07": "Grey Knitwear Set",
		"HH-08": "Camel Blazer Set",
		"HH-09": "Classic Boys Set",
		"HH-10": "Green Sportswear Set",
		"HH-11": "Boys Denim Set",
		"HH-12": "Kids Camel Knit Set",
		"HH-13": "Pink Bow Dress",
		"HH-14": "Floral Cream Dress",
		"HH-15": "Lilac Knitwear Set",
		"HH-16": "Girls Denim Dress",
		"HH-17": "Champagne Satin Pajamas",
		"HH-18": "Pink Cotton Pajamas",
		"HH-19": "Navy Modal Pajamas",
		"HH-20": "Olive Ribbed Pajamas",
		"HH-21": "Cream Polka Dot Pajamas",
		"HH-22": "Burgundy Velvet Pajamas",
		"HH-23": "Sky Blue Satin Pajamas",
		"HH-24": "Beige Waffle Pajamas",
		"HH-25": "Black Cross-Back Apron",
		"HH-26": "Beige Canvas Apron",
		"HH-27": "Charcoal Denim Apron",
		"HH-28": "Olive Cotton Apron",
		"HH-29": "Burgundy Barista Apron",
		"HH-30": "Grey Linen Apron",
		"HH-31": "Brown Workshop Apron",
		"HH-32": "Navy Apron with Gold Stitching"
	},
	tr: {
		"HH-01": "Saten Abiye Elbise",
		"HH-02": "Bordo Piliseli Elbise",
		"HH-03": "Bej Resmi Takım",
		"HH-04": "Zümrüt Kruvaze Elbise",
		"HH-05": "Şampanya Gömlek Takımı",
		"HH-06": "Lacivert Gömlek Elbise",
		"HH-07": "Gri Triko Takım",
		"HH-08": "Camel Blazer Takım",
		"HH-09": "Klasik Erkek Çocuk Takımı",
		"HH-10": "Yeşil Spor Çocuk Takımı",
		"HH-11": "Erkek Çocuk Kot Takımı",
		"HH-12": "Çocuk Camel Triko Takım",
		"HH-13": "Pembe Fiyonklu Elbise",
		"HH-14": "Krem Çiçekli Elbise",
		"HH-15": "Lila Triko Takım",
		"HH-16": "Kız Çocuk Kot Elbise",
		"HH-17": "Şampanya Saten Pijama",
		"HH-18": "Pembe Pamuklu Pijama",
		"HH-19": "Lacivert Modal Pijama",
		"HH-20": "Zeytin Yeşili Fitilli Pijama",
		"HH-21": "Krem Puantiyeli Pijama",
		"HH-22": "Bordo Kadife Pijama",
		"HH-23": "Gök Mavisi Saten Pijama",
		"HH-24": "Bej Waffle Pamuk Pijama",
		"HH-25": "Siyah Çapraz Askılı Önlük",
		"HH-26": "Bej Kanvas Önlük",
		"HH-27": "Antrasit Kot Önlük",
		"HH-28": "Zeytin Yeşili Pamuk Önlük",
		"HH-29": "Bordo Barista Önlüğü",
		"HH-30": "Gri Keten Önlük",
		"HH-31": "Kahverengi Atölye Önlüğü",
		"HH-32": "Altın Dikişli Lacivert Önlük"
	},
	zh: {
		"HH-01": "缎面晚礼服长裙",
		"HH-02": "酒红色百褶连衣裙",
		"HH-03": "米色正装套装",
		"HH-04": "祖母绿裹身连衣裙",
		"HH-05": "香槟色衬衫套装",
		"HH-06": "藏青色衬衫连衣裙",
		"HH-07": "灰色针织两件套",
		"HH-08": "驼色西装套装",
		"HH-09": "经典男童套装",
		"HH-10": "绿色运动童装套装",
		"HH-11": "男童牛仔套装",
		"HH-12": "儿童驼色针织套装",
		"HH-13": "粉色蝴蝶结连衣裙",
		"HH-14": "米白碎花连衣裙",
		"HH-15": "丁香紫针织套装",
		"HH-16": "女童牛仔连衣裙",
		"HH-17": "香槟色缎面睡衣",
		"HH-18": "粉色纯棉睡衣",
		"HH-19": "藏青莫代尔睡衣",
		"HH-20": "橄榄绿坑条睡衣",
		"HH-21": "奶油色波点睡衣",
		"HH-22": "酒红色丝绒睡衣",
		"HH-23": "天蓝色缎面睡衣",
		"HH-24": "米色华夫格睡衣",
		"HH-25": "黑色交叉肩带围裙",
		"HH-26": "米色帆布围裙",
		"HH-27": "炭灰牛仔围裙",
		"HH-28": "橄榄绿纯棉围裙",
		"HH-29": "酒红色咖啡师围裙",
		"HH-30": "灰色亚麻围裙",
		"HH-31": "棕色工坊围裙",
		"HH-32": "金线明缝藏青围裙"
	}
};
function localizeProductName(product, locale) {
	if (locale === "fr") {
		if (product.name_fr && product.name_fr.trim()) return product.name_fr.trim();
		if (product.code && DEMO_PRODUCT_NAMES.fr[product.code]) return DEMO_PRODUCT_NAMES.fr[product.code];
	} else if (locale === "en") {
		if (product.name_en && product.name_en.trim()) return product.name_en.trim();
		if (product.code && DEMO_PRODUCT_NAMES.en[product.code]) return DEMO_PRODUCT_NAMES.en[product.code];
	} else if (locale === "tr" && product.code && DEMO_PRODUCT_NAMES.tr[product.code]) return DEMO_PRODUCT_NAMES.tr[product.code];
	else if (locale === "zh" && product.code && DEMO_PRODUCT_NAMES.zh[product.code]) return DEMO_PRODUCT_NAMES.zh[product.code];
	return product.name;
}
function localizeProductDescription(product, locale) {
	if (locale === "fr" && product.description_fr?.trim()) return product.description_fr.trim();
	if (locale === "en" && product.description_en?.trim()) return product.description_en.trim();
	return product.description?.trim() ?? "";
}
var FABRIC_TRANSLATIONS = {
	"ساتان فاخر": {
		fr: "Satin de luxe",
		en: "Luxury Satin",
		tr: "Lüks Saten",
		zh: "奢华缎面"
	},
	"كريب بليسيه": {
		fr: "Crêpe plissé",
		en: "Pleated Crepe",
		tr: "Pileli Krep",
		zh: "百褶绉纱"
	},
	"كريب مستورد": {
		fr: "Crêpe importé",
		en: "Imported Crepe",
		tr: "İthal Krep",
		zh: "进口绉纱"
	},
	"جيرسيه حريري": {
		fr: "Jersey soyeux",
		en: "Silky Jersey",
		tr: "İpeksi Jarse",
		zh: "丝滑针织"
	},
	"ساتان وقطن": {
		fr: "Satin & Coton",
		en: "Satin & Cotton",
		tr: "Saten ve Pamuk",
		zh: "缎面与纯棉"
	},
	"قطن مخلوط": {
		fr: "Coton mélangé",
		en: "Cotton Blend",
		tr: "Pamuk Karışımlı",
		zh: "棉混纺"
	},
	"تريكو ناعم": {
		fr: "Maille douce",
		en: "Soft Knit",
		tr: "Yumuşak Triko",
		zh: "柔软针织"
	},
	"كريب وكتان": {
		fr: "Crêpe & Lin",
		en: "Crepe & Linen",
		tr: "Krep ve Keten",
		zh: "绉纱与亚麻"
	},
	"قطن مريح": {
		fr: "Coton confort",
		en: "Comfort Cotton",
		tr: "Konfor Pamuk",
		zh: "舒适纯棉"
	},
	"قطن مولتون": {
		fr: "Coton molletonné",
		en: "Fleece Cotton",
		tr: "Şardonlu Pamuk",
		zh: "抓绒纯棉"
	},
	"دنيم وقطن": {
		fr: "Denim & Coton",
		en: "Denim & Cotton",
		tr: "Kot ve Pamuk",
		zh: "牛仔与纯棉"
	},
	"تريكو قطني": {
		fr: "Maille de coton",
		en: "Cotton Knit",
		tr: "Pamuklu Triko",
		zh: "纯棉针织"
	},
	"كتان قطني": {
		fr: "Lin & Coton",
		en: "Cotton Linen",
		tr: "Pamuklu Keten",
		zh: "棉麻面料"
	},
	"قطن منقوش": {
		fr: "Coton imprimé",
		en: "Printed Cotton",
		tr: "Baskılı Pamuk",
		zh: "印花纯棉"
	},
	"ساتان ناعم": {
		fr: "Satin doux",
		en: "Soft Satin",
		tr: "Yumuşak Saten",
		zh: "柔滑缎面"
	},
	"قطن 100%": {
		fr: "100% Coton",
		en: "100% Cotton",
		tr: "%100 Pamuk",
		zh: "100%纯棉"
	},
	مودال: {
		fr: "Modal",
		en: "Modal",
		tr: "Modal",
		zh: "莫代尔"
	},
	"قطن مضلع": {
		fr: "Coton côtelé",
		en: "Ribbed Cotton",
		tr: "Fitilli Pamuk",
		zh: "罗纹纯棉"
	},
	"قطن خفيف": {
		fr: "Coton léger",
		en: "Lightweight Cotton",
		tr: "İnce Pamuk",
		zh: "轻薄纯棉"
	},
	"قطيفة شتوية": {
		fr: "Velours d'hiver",
		en: "Winter Velvet",
		tr: "Kışlık Kadife",
		zh: "冬季丝绒"
	},
	"قطن وافل": {
		fr: "Coton gaufré",
		en: "Waffle Cotton",
		tr: "Waffle Pamuk",
		zh: "华夫格纯棉"
	},
	"قطن ثقيل": {
		fr: "Coton épais",
		en: "Heavy Cotton",
		tr: "Kalın Pamuk",
		zh: "厚实纯棉"
	},
	كانفاس: {
		fr: "Toile canvas",
		en: "Canvas",
		tr: "Kanvas",
		zh: "帆布"
	},
	"دنيم ثقيل": {
		fr: "Denim épais",
		en: "Heavy Denim",
		tr: "Kalın Kot",
		zh: "厚牛仔布"
	},
	"قطن متين": {
		fr: "Coton résistant",
		en: "Durable Cotton",
		tr: "Dayanıklı Pamuk",
		zh: "耐磨纯棉"
	},
	"كتان مخلوط": {
		fr: "Lin mélangé",
		en: "Linen Blend",
		tr: "Keten Karışımlı",
		zh: "亚麻混纺"
	},
	"كانفاس مشمع": {
		fr: "Toile cirée",
		en: "Waxed Canvas",
		tr: "Mumlanmış Kanvas",
		zh: "打蜡帆布"
	}
};
function localizeFabric(fabric, locale) {
	const key = fabric.trim();
	if (!key || locale === "ar") return fabric;
	return FABRIC_TRANSLATIONS[key]?.[locale] ?? fabric;
}
var COLOR_TRANSLATIONS = {
	أسود: {
		fr: "Noir",
		en: "Black",
		tr: "Siyah",
		zh: "黑色"
	},
	ذهبي: {
		fr: "Doré",
		en: "Gold",
		tr: "Altın",
		zh: "金色"
	},
	عنابي: {
		fr: "Bordeaux",
		en: "Burgundy",
		tr: "Bordo",
		zh: "酒红色"
	},
	بيج: {
		fr: "Beige",
		en: "Beige",
		tr: "Bej",
		zh: "米色"
	},
	زمردي: {
		fr: "Émeraude",
		en: "Emerald",
		tr: "Zümrüt Yeşili",
		zh: "祖母绿"
	},
	شامبين: {
		fr: "Champagne",
		en: "Champagne",
		tr: "Şampanya",
		zh: "香槟色"
	},
	كحلي: {
		fr: "Bleu marine",
		en: "Navy",
		tr: "Lacivert",
		zh: "藏青色"
	},
	رمادي: {
		fr: "Gris",
		en: "Grey",
		tr: "Gri",
		zh: "灰色"
	},
	جملي: {
		fr: "Camel",
		en: "Camel",
		tr: "Deve Tüyü",
		zh: "驼色"
	},
	كريمي: {
		fr: "Crème",
		en: "Cream",
		tr: "Krem",
		zh: "奶油色"
	},
	"أخضر مريمي": {
		fr: "Vert sauge",
		en: "Sage Green",
		tr: "Adaçayı Yeşili",
		zh: "鼠尾草绿"
	},
	فحمي: {
		fr: "Anthracite",
		en: "Charcoal",
		tr: "Antrasit",
		zh: "炭灰色"
	},
	"وردي ترابي": {
		fr: "Rose poudré",
		en: "Dusty Rose",
		tr: "Gül Kurusu",
		zh: "干枯玫瑰粉"
	},
	ليلكي: {
		fr: "Lilas",
		en: "Lilac",
		tr: "Lila",
		zh: "丁香紫"
	},
	"أزرق دنيم": {
		fr: "Bleu denim",
		en: "Denim Blue",
		tr: "Kot Mavisi",
		zh: "牛仔蓝"
	},
	وردي: {
		fr: "Rose",
		en: "Pink",
		tr: "Pembe",
		zh: "粉色"
	},
	زيتي: {
		fr: "Vert olive",
		en: "Olive",
		tr: "Zeytin Yeşili",
		zh: "橄榄绿"
	},
	"أزرق سماوي": {
		fr: "Bleu ciel",
		en: "Sky Blue",
		tr: "Gökyüzü Mavisi",
		zh: "天蓝色"
	},
	"رمادي فاتح": {
		fr: "Gris clair",
		en: "Light Grey",
		tr: "Açık Gri",
		zh: "浅灰色"
	},
	بني: {
		fr: "Marron",
		en: "Brown",
		tr: "Kahverengi",
		zh: "棕色"
	}
};
function localizeColor(color, locale) {
	const key = color.trim();
	if (!key || locale === "ar") return color;
	return COLOR_TRANSLATIONS[key]?.[locale] ?? color;
}
var ONE_SIZE_12_LABELS = {
	fr: "Taille unique × 12 pièces",
	en: "One size × 12 pcs",
	tr: "Tek beden × 12 adet",
	zh: "均码 × 12件"
};
var YEARS_UNIT = {
	fr: "ans",
	en: "years",
	tr: "yaş",
	zh: "岁"
};
var PIECES_UNIT = {
	fr: "pièces",
	en: "pcs",
	tr: "adet",
	zh: "件"
};
function localizeSeriesSizes(seriesSizes, locale) {
	const trimmed = seriesSizes.trim();
	if (!trimmed || locale === "ar") return seriesSizes;
	if (trimmed === "مقاس موحد × 12 قطعة") return ONE_SIZE_12_LABELS[locale];
	return trimmed.replace(/مقاس موحد/g, {
		fr: "Taille unique",
		en: "One size",
		tr: "Tek beden",
		zh: "均码"
	}[locale]).replace(/سنوات|سنة/g, YEARS_UNIT[locale]).replace(/قطعة|قطع/g, PIECES_UNIT[locale]);
}
//#endregion
//#region src/components/language-provider.tsx
var import_jsx_runtime = require_jsx_runtime();
var languageOptions = [
	{
		value: "ar",
		label: "العربية",
		short: "AR",
		flag: "🇩🇿"
	},
	{
		value: "fr",
		label: "Français",
		short: "FR",
		flag: "🇫🇷"
	},
	{
		value: "en",
		label: "English",
		short: "EN",
		flag: "🇬🇧"
	},
	{
		value: "tr",
		label: "Türkçe",
		short: "TR",
		flag: "🇹🇷"
	},
	{
		value: "zh",
		label: "简体中文",
		short: "ZH",
		flag: "🇨🇳"
	}
];
var LanguageContext = (0, import_react.createContext)(null);
function LanguageProvider({ children }) {
	const [locale, setLocale] = (0, import_react.useState)("ar");
	(0, import_react.useEffect)(() => {
		try {
			const saved = window.localStorage.getItem("hadjer-mall-language");
			if (saved === "ar" || saved === "fr" || saved === "en" || saved === "tr" || saved === "zh") setLocale(saved);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		const nextDir = locale === "ar" ? "rtl" : "ltr";
		document.documentElement.lang = locale;
		document.documentElement.dir = nextDir;
		if (document.body) document.body.dir = nextDir;
		try {
			window.localStorage.setItem("hadjer-mall-language", locale);
		} catch {}
	}, [locale]);
	const value = (0, import_react.useMemo)(() => {
		return {
			locale,
			dir: locale === "ar" ? "rtl" : "ltr",
			setLocale,
			t: (key) => TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.ar[key] ?? key,
			price: (amount) => {
				const numLocale = locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "en-DZ";
				const formatted = new Intl.NumberFormat(numLocale).format(amount);
				return locale === "ar" ? `${formatted} دج` : `${formatted} DZD`;
			}
		};
	}, [locale]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageContext.Provider, {
		value,
		children
	});
}
function useLanguage() {
	const context = (0, import_react.useContext)(LanguageContext);
	if (!context) return {
		locale: "ar",
		dir: "rtl",
		setLocale: () => {},
		t: (key) => TRANSLATIONS.ar[key] ?? key,
		price: (amount) => `${amount} دج`
	};
	return context;
}
//#endregion
//#region node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var __defProp$20 = Object.defineProperty;
var __name$20 = (target, value) => __defProp$20(target, "name", {
	value,
	configurable: true
});
function setRef$1(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
__name$20(setRef$1, "setRef");
function composeRefs(...refs) {
	return (node) => {
		let hasCleanup = false;
		const cleanups = refs.map((ref) => {
			const cleanup = setRef$1(ref, node);
			if (!hasCleanup && typeof cleanup == "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup == "function") cleanup();
				else setRef$1(refs[i], null);
			}
		};
	};
}
__name$20(composeRefs, "composeRefs");
function useComposedRefs(...refs) {
	return import_react.useCallback(composeRefs(...refs), refs);
}
__name$20(useComposedRefs, "useComposedRefs");
//#endregion
//#region node_modules/@radix-ui/utils/dist/aria.mjs
var __defProp$19 = Object.defineProperty;
var __name$19 = (target, value) => __defProp$19(target, "name", {
	value,
	configurable: true
});
function concatAriaDescribedby(...values) {
	const ids = /* @__PURE__ */ new Set();
	for (const value of values) {
		if (typeof value !== "string") continue;
		for (const id of value.trim().split(/\s+/)) if (id) ids.add(id);
	}
	return ids.size > 0 ? Array.from(ids).join(" ") : void 0;
}
__name$19(concatAriaDescribedby, "concatAriaDescribedby");
//#endregion
//#region node_modules/@radix-ui/utils/dist/type-checking.mjs
var __defProp$18 = Object.defineProperty;
var __name$18 = (target, value) => __defProp$18(target, "name", {
	value,
	configurable: true
});
function isFunction$1(value) {
	return !(!value || "[object Function]" !== {}.toString.call(value));
}
__name$18(isFunction$1, "isFunction");
function isPromiseLike(value) {
	return typeof value === "object" && value !== null && "then" in value;
}
__name$18(isPromiseLike, "isPromiseLike");
//#endregion
//#region node_modules/@radix-ui/utils/dist/react.mjs
var __defProp$17 = Object.defineProperty;
var __name$17 = (target, value) => __defProp$17(target, "name", {
	value,
	configurable: true
});
var use$1 = import_react[" use ".trim().toString()];
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
function isLazyComponent(element) {
	return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
__name$17(isLazyComponent, "isLazyComponent");
function whenMouse(handler) {
	return (event) => event.pointerType === "mouse" ? handler(event) : void 0;
}
__name$17(whenMouse, "whenMouse");
function useUnwrappedLazy(value) {
	let unwrapped = value;
	while (isLazyComponent(unwrapped) && typeof use$1 === "function") unwrapped = use$1(unwrapped._payload);
	return unwrapped;
}
__name$17(useUnwrappedLazy, "useUnwrappedLazy");
//#endregion
//#region node_modules/@radix-ui/react-slot/dist/index.mjs
var __defProp$16 = Object.defineProperty;
var __name$16 = (target, value) => __defProp$16(target, "name", {
	value,
	configurable: true
});
var use = import_react[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
	const Slot2 = import_react.forwardRef((props, forwardedRef) => {
		let { children, ...slotProps } = props;
		let slottableElement = null;
		let hasSlottable = false;
		const newChildren = [];
		children = useUnwrappedLazy(children);
		import_react.Children.forEach(children, (maybeSlottable) => {
			if (isSlottable(maybeSlottable)) {
				hasSlottable = true;
				const slottable = maybeSlottable;
				let child = "child" in slottable.props ? slottable.props.child : slottable.props.children;
				while (isLazyComponent(child) && typeof use === "function") child = use(child._payload);
				slottableElement = getSlottableElementFromSlottable(slottable, child);
				newChildren.push(slottableElement?.props?.children);
			} else newChildren.push(maybeSlottable);
		});
		if (slottableElement) slottableElement = import_react.cloneElement(slottableElement, void 0, newChildren);
		else if (!hasSlottable && import_react.Children.count(children) === 1 && import_react.isValidElement(children)) slottableElement = children;
		const slottableElementRef = slottableElement ? getElementRef$1(slottableElement) : void 0;
		const composedRef = useComposedRefs(forwardedRef, slottableElementRef);
		if (!slottableElement) {
			if (children || children === 0) throw new Error(hasSlottable ? createSlottableError(ownerName) : createSlotError(ownerName));
			return children;
		}
		const mergedProps = mergeProps(slotProps, slottableElement.props ?? {});
		if (slottableElement.type !== import_react.Fragment) mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
		return import_react.cloneElement(slottableElement, mergedProps);
	});
	Slot2.displayName = `${ownerName}.Slot`;
	return Slot2;
}
__name$16(createSlot, "createSlot");
var Slot$1 = /* @__PURE__ */ createSlot("Slot");
var SLOTTABLE_IDENTIFIER = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function createSlottable(ownerName) {
	const Slottable2 = /* @__PURE__ */ __name$16((props) => "child" in props ? props.children(props.child) : props.children, "Slottable");
	Slottable2.displayName = `${ownerName}.Slottable`;
	Slottable2.__radixId = SLOTTABLE_IDENTIFIER;
	return Slottable2;
}
__name$16(createSlottable, "createSlottable");
var getSlottableElementFromSlottable = /* @__PURE__ */ __name$16((slottable, child) => {
	if ("child" in slottable.props) {
		if (!import_react.isValidElement(child)) return null;
		return import_react.cloneElement(child, void 0, slottable.props.children(child.props.children));
	}
	return import_react.isValidElement(child) ? child : null;
}, "getSlottableElementFromSlottable");
function mergeProps(slotProps, childProps) {
	const overrideProps = { ...childProps };
	for (const propName in childProps) {
		const slotPropValue = slotProps[propName];
		const childPropValue = childProps[propName];
		if (/^on[A-Z]/.test(propName)) {
			if (slotPropValue && childPropValue) overrideProps[propName] = (...args) => {
				const result = childPropValue(...args);
				slotPropValue(...args);
				return result;
			};
			else if (slotPropValue) overrideProps[propName] = slotPropValue;
		} else if (propName === "style") overrideProps[propName] = {
			...slotPropValue,
			...childPropValue
		};
		else if (propName === "className") overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
		else if (propName === "aria-describedby") overrideProps[propName] = concatAriaDescribedby(childPropValue, slotPropValue);
	}
	return {
		...slotProps,
		...overrideProps
	};
}
__name$16(mergeProps, "mergeProps");
function getElementRef$1(element) {
	let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
	let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.ref;
	getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
	mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.props.ref;
	return element.props.ref || element.ref;
}
__name$16(getElementRef$1, "getElementRef");
function isSlottable(child) {
	return import_react.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
__name$16(isSlottable, "isSlottable");
var createSlotError = /* @__PURE__ */ __name$16((ownerName) => {
	return `${ownerName} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`;
}, "createSlotError");
var createSlottableError = /* @__PURE__ */ __name$16((ownerName) => {
	return `${ownerName} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`;
}, "createSlottableError");
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function r(e) {
	var t, f, n = "";
	if ("string" == typeof e || "number" == typeof e) n += e;
	else if ("object" == typeof e) if (Array.isArray(e)) {
		var o = e.length;
		for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
	} else for (f in e) e[f] && (n && (n += " "), n += f);
	return n;
}
function clsx() {
	for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
	return n;
}
//#endregion
//#region node_modules/class-variance-authority/dist/index.mjs
/**
* Copyright 2022 Joe Bell. All rights reserved.
*
* This file is licensed to you under the Apache License, Version 2.0
* (the "License"); you may not use this file except in compliance with the
* License. You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
* WARRANTIES OR REPRESENTATIONS OF ANY KIND, either express or implied. See the
* License for the specific language governing permissions and limitations under
* the License.
*/ var falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
var cx = clsx;
var cva = (base, config) => (props) => {
	var _config_compoundVariants;
	if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
	const { variants, defaultVariants } = config;
	const getVariantClassNames = Object.keys(variants).map((variant) => {
		const variantProp = props === null || props === void 0 ? void 0 : props[variant];
		const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
		if (variantProp === null) return null;
		const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
		return variants[variant][variantKey];
	});
	const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
		let [key, value] = param;
		if (value === void 0) return acc;
		acc[key] = value;
		return acc;
	}, {});
	return cx(base, getVariantClassNames, config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
		let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
		return Object.entries(compoundVariantOptions).every((param) => {
			let [key, value] = param;
			return Array.isArray(value) ? value.includes({
				...defaultVariants,
				...propsWithoutUndefined
			}[key]) : {
				...defaultVariants,
				...propsWithoutUndefined
			}[key] === value;
		}) ? [
			...acc,
			cvClass,
			cvClassName
		] : acc;
	}, []), props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
/**
* Concatenates two arrays faster than the array spread operator.
*/
var concatArrays = (array1, array2) => {
	const combinedArray = new Array(array1.length + array2.length);
	for (let i = 0; i < array1.length; i++) combinedArray[i] = array1[i];
	for (let i = 0; i < array2.length; i++) combinedArray[array1.length + i] = array2[i];
	return combinedArray;
};
var createClassValidatorObject = (classGroupId, validator) => ({
	classGroupId,
	validator
});
var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
	nextPart,
	validators,
	classGroupId
});
var CLASS_PART_SEPARATOR = "-";
var EMPTY_CONFLICTS = [];
var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
var createClassGroupUtils = (config) => {
	const classMap = createClassMap(config);
	const { conflictingClassGroups, conflictingClassGroupModifiers } = config;
	const getClassGroupId = (className) => {
		if (className.startsWith("[") && className.endsWith("]")) return getGroupIdForArbitraryProperty(className);
		const classParts = className.split(CLASS_PART_SEPARATOR);
		return getGroupRecursive(classParts, classParts[0] === "" && classParts.length > 1 ? 1 : 0, classMap);
	};
	const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
		if (hasPostfixModifier) {
			const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
			const baseConflicts = conflictingClassGroups[classGroupId];
			if (modifierConflicts) {
				if (baseConflicts) return concatArrays(baseConflicts, modifierConflicts);
				return modifierConflicts;
			}
			return baseConflicts || EMPTY_CONFLICTS;
		}
		return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
	};
	return {
		getClassGroupId,
		getConflictingClassGroupIds
	};
};
var getGroupRecursive = (classParts, startIndex, classPartObject) => {
	if (classParts.length - startIndex === 0) return classPartObject.classGroupId;
	const currentClassPart = classParts[startIndex];
	const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
	if (nextClassPartObject) {
		const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
		if (result) return result;
	}
	const validators = classPartObject.validators;
	if (validators === null) return;
	const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
	const validatorsLength = validators.length;
	for (let i = 0; i < validatorsLength; i++) {
		const validatorObj = validators[i];
		if (validatorObj.validator(classRest)) return validatorObj.classGroupId;
	}
};
/**
* Get the class group ID for an arbitrary property.
*
* @param className - The class name to get the group ID for. Is expected to be string starting with `[` and ending with `]`.
*/
var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	const content = className.slice(1, -1);
	const colonIndex = content.indexOf(":");
	const property = content.slice(0, colonIndex);
	return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
})();
/**
* Exported for testing only
*/
var createClassMap = (config) => {
	const { theme, classGroups } = config;
	return processClassGroups(classGroups, theme);
};
var processClassGroups = (classGroups, theme) => {
	const classMap = createClassPartObject();
	for (const classGroupId in classGroups) {
		const group = classGroups[classGroupId];
		processClassesRecursively(group, classMap, classGroupId, theme);
	}
	return classMap;
};
var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
	const len = classGroup.length;
	for (let i = 0; i < len; i++) {
		const classDefinition = classGroup[i];
		processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
	}
};
var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
	if (typeof classDefinition === "string") {
		processStringDefinition(classDefinition, classPartObject, classGroupId);
		return;
	}
	if (typeof classDefinition === "function") {
		processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
		return;
	}
	processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
};
var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
	const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
	classPartObjectToEdit.classGroupId = classGroupId;
};
var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
	if (isThemeGetter(classDefinition)) {
		processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
		return;
	}
	if (classPartObject.validators === null) classPartObject.validators = [];
	classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
};
var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
	const entries = Object.entries(classDefinition);
	const len = entries.length;
	for (let i = 0; i < len; i++) {
		const [key, value] = entries[i];
		processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
	}
};
var getPart = (classPartObject, path) => {
	let current = classPartObject;
	const parts = path.split(CLASS_PART_SEPARATOR);
	const len = parts.length;
	for (let i = 0; i < len; i++) {
		const part = parts[i];
		let next = current.nextPart.get(part);
		if (!next) {
			next = createClassPartObject();
			current.nextPart.set(part, next);
		}
		current = next;
	}
	return current;
};
var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
var createLruCache = (maxCacheSize) => {
	if (maxCacheSize < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let cacheSize = 0;
	let cache = Object.create(null);
	let previousCache = Object.create(null);
	const update = (key, value) => {
		cache[key] = value;
		cacheSize++;
		if (cacheSize > maxCacheSize) {
			cacheSize = 0;
			previousCache = cache;
			cache = Object.create(null);
		}
	};
	return {
		get(key) {
			let value = cache[key];
			if (value !== void 0) return value;
			if ((value = previousCache[key]) !== void 0) {
				update(key, value);
				return value;
			}
		},
		set(key, value) {
			if (key in cache) cache[key] = value;
			else update(key, value);
		}
	};
};
var IMPORTANT_MODIFIER = "!";
var MODIFIER_SEPARATOR = ":";
var EMPTY_MODIFIERS = [];
var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
	modifiers,
	hasImportantModifier,
	baseClassName,
	maybePostfixModifierPosition,
	isExternal
});
var createParseClassName = (config) => {
	const { prefix, experimentalParseClassName } = config;
	/**
	* Parse class name into parts.
	*
	* Inspired by `splitAtTopLevelOnly` used in Tailwind CSS
	* @see https://github.com/tailwindlabs/tailwindcss/blob/v3.2.2/src/util/splitAtTopLevelOnly.js
	*/
	let parseClassName = (className) => {
		const modifiers = [];
		let bracketDepth = 0;
		let parenDepth = 0;
		let modifierStart = 0;
		let postfixModifierPosition;
		const len = className.length;
		for (let index = 0; index < len; index++) {
			const currentCharacter = className[index];
			if (bracketDepth === 0 && parenDepth === 0) {
				if (currentCharacter === MODIFIER_SEPARATOR) {
					modifiers.push(className.slice(modifierStart, index));
					modifierStart = index + 1;
					continue;
				}
				if (currentCharacter === "/") {
					postfixModifierPosition = index;
					continue;
				}
			}
			if (currentCharacter === "[") bracketDepth++;
			else if (currentCharacter === "]") bracketDepth--;
			else if (currentCharacter === "(") parenDepth++;
			else if (currentCharacter === ")") parenDepth--;
			else if (currentCharacter === "\\") index++;
			else if (currentCharacter === "\"" || currentCharacter === "'") while (++index < len) {
				const quotedCharacter = className[index];
				if (quotedCharacter === "\\") index++;
				else if (quotedCharacter === currentCharacter) break;
			}
		}
		const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
		let baseClassName = baseClassNameWithImportantModifier;
		let hasImportantModifier = false;
		if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
			baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
			hasImportantModifier = true;
		} else if (baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)) {
			baseClassName = baseClassNameWithImportantModifier.slice(1);
			hasImportantModifier = true;
		}
		const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? 1 : 0;
		const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
		return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
	};
	if (prefix) {
		const fullPrefix = prefix + MODIFIER_SEPARATOR;
		const parseClassNameOriginal = parseClassName;
		parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
	}
	if (experimentalParseClassName) {
		const parseClassNameOriginal = parseClassName;
		parseClassName = (className) => experimentalParseClassName({
			className,
			parseClassName: parseClassNameOriginal
		});
	}
	return parseClassName;
};
/**
* Sorts modifiers according to following schema:
* - Predefined modifiers are sorted alphabetically
* - When an arbitrary variant appears, it must be preserved which modifiers are before and after it
*/
var createSortModifiers = (config) => {
	const modifierWeights = /* @__PURE__ */ new Map();
	config.orderSensitiveModifiers.forEach((mod, index) => {
		modifierWeights.set(mod, 1e6 + index);
	});
	return (modifiers) => {
		const result = [];
		let currentSegment = [];
		for (let i = 0; i < modifiers.length; i++) {
			const modifier = modifiers[i];
			const isArbitrary = modifier[0] === "[";
			const isOrderSensitive = modifierWeights.has(modifier);
			if (isArbitrary || isOrderSensitive) {
				if (currentSegment.length > 0) {
					currentSegment.sort();
					result.push(...currentSegment);
					currentSegment = [];
				}
				result.push(modifier);
			} else currentSegment.push(modifier);
		}
		if (currentSegment.length > 0) {
			currentSegment.sort();
			result.push(...currentSegment);
		}
		return result;
	};
};
var createConfigUtils = (config) => ({
	cache: createLruCache(config.cacheSize),
	parseClassName: createParseClassName(config),
	sortModifiers: createSortModifiers(config),
	postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
	...createClassGroupUtils(config)
});
var createPostfixLookupClassGroupIds = (config) => {
	const lookup = Object.create(null);
	const classGroupIds = config.postfixLookupClassGroups;
	if (classGroupIds) for (let i = 0; i < classGroupIds.length; i++) lookup[classGroupIds[i]] = true;
	return lookup;
};
var SPLIT_CLASSES_REGEX = /\s+/;
var mergeClassList = (classList, configUtils) => {
	const { parseClassName, getClassGroupId, getConflictingClassGroupIds, sortModifiers, postfixLookupClassGroupIds } = configUtils;
	/**
	* Set of classGroupIds in following format:
	* `{importantModifier}{variantModifiers}{classGroupId}`
	* @example 'float'
	* @example 'hover:focus:bg-color'
	* @example 'md:!pr'
	*/
	const classGroupsInConflict = [];
	const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
	let result = "";
	for (let index = classNames.length - 1; index >= 0; index -= 1) {
		const originalClassName = classNames[index];
		const { isExternal, modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition } = parseClassName(originalClassName);
		if (isExternal) {
			result = originalClassName + (result.length > 0 ? " " + result : result);
			continue;
		}
		let hasPostfixModifier = !!maybePostfixModifierPosition;
		let classGroupId;
		if (hasPostfixModifier) {
			classGroupId = getClassGroupId(baseClassName.substring(0, maybePostfixModifierPosition));
			const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
			if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
				classGroupId = classGroupIdWithPostfix;
				hasPostfixModifier = false;
			}
		} else classGroupId = getClassGroupId(baseClassName);
		if (!classGroupId) {
			if (!hasPostfixModifier) {
				result = originalClassName + (result.length > 0 ? " " + result : result);
				continue;
			}
			classGroupId = getClassGroupId(baseClassName);
			if (!classGroupId) {
				result = originalClassName + (result.length > 0 ? " " + result : result);
				continue;
			}
			hasPostfixModifier = false;
		}
		const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
		const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
		const classId = modifierId + classGroupId;
		if (classGroupsInConflict.indexOf(classId) > -1) continue;
		classGroupsInConflict.push(classId);
		const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
		for (let i = 0; i < conflictGroups.length; ++i) {
			const group = conflictGroups[i];
			classGroupsInConflict.push(modifierId + group);
		}
		result = originalClassName + (result.length > 0 ? " " + result : result);
	}
	return result;
};
/**
* The code in this file is copied from https://github.com/lukeed/clsx and modified to suit the needs of tailwind-merge better.
*
* Specifically:
* - Runtime code from https://github.com/lukeed/clsx/blob/v1.2.1/src/index.js
* - TypeScript types from https://github.com/lukeed/clsx/blob/v1.2.1/clsx.d.ts
*
* Original code has MIT license: Copyright (c) Luke Edwards <luke.edwards05@gmail.com> (lukeed.com)
*/
var twJoin = (...classLists) => {
	let index = 0;
	let argument;
	let resolvedValue;
	let string = "";
	while (index < classLists.length) if (argument = classLists[index++]) {
		if (resolvedValue = toValue(argument)) {
			string && (string += " ");
			string += resolvedValue;
		}
	}
	return string;
};
var toValue = (mix) => {
	if (typeof mix === "string") return mix;
	let resolvedValue;
	let string = "";
	for (let k = 0; k < mix.length; k++) if (mix[k]) {
		if (resolvedValue = toValue(mix[k])) {
			string && (string += " ");
			string += resolvedValue;
		}
	}
	return string;
};
var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
	let configUtils;
	let cacheGet;
	let cacheSet;
	let functionToCall;
	const initTailwindMerge = (classList) => {
		configUtils = createConfigUtils(createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst()));
		cacheGet = configUtils.cache.get;
		cacheSet = configUtils.cache.set;
		functionToCall = tailwindMerge;
		return tailwindMerge(classList);
	};
	const tailwindMerge = (classList) => {
		const cachedResult = cacheGet(classList);
		if (cachedResult) return cachedResult;
		const result = mergeClassList(classList, configUtils);
		cacheSet(classList, result);
		return result;
	};
	functionToCall = initTailwindMerge;
	return (...args) => functionToCall(twJoin(...args));
};
var fallbackThemeArr = [];
var fromTheme = (key) => {
	const themeGetter = (theme) => theme[key] || fallbackThemeArr;
	themeGetter.isThemeGetter = true;
	themeGetter.themeKey = key;
	return themeGetter;
};
var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
var fontRelativeLengthRegex = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/;
var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
var maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
var isFraction = (value) => fractionRegex.test(value);
var isNumber = (value) => !!value && !Number.isNaN(Number(value));
var isInteger = (value) => !!value && Number.isInteger(Number(value));
var isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
var isTshirtSize = (value) => tshirtUnitRegex.test(value);
var isAny = () => true;
var isLengthOnly = (value) => (lengthUnitRegex.test(value) || fontRelativeLengthRegex.test(value)) && !colorFunctionRegex.test(value);
var isMaskPosition = (value) => maskPositionRegex.test(value) && !colorFunctionRegex.test(value);
var isNever = () => false;
var isShadow = (value) => shadowRegex.test(value);
var isImage = (value) => imageRegex.test(value);
var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
var isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
var isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
var getIsArbitraryValue = (value, testLabel, testValue) => {
	const result = arbitraryValueRegex.exec(value);
	if (result) {
		if (result[1]) return testLabel(result[1]);
		return testValue(result[2]);
	}
	return false;
};
var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
	const result = arbitraryVariableRegex.exec(value);
	if (result) {
		if (result[1]) return testLabel(result[1]);
		return shouldMatchNoLabel;
	}
	return false;
};
var isLabelPosition = (label) => label === "position" || label === "percentage";
var isLabelImage = (label) => label === "image" || label === "url";
var isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
var isLabelLength = (label) => label === "length";
var isLabelMaskPosition = (label) => label !== "color";
var isLabelNumber = (label) => label === "number";
var isLabelFamilyName = (label) => label === "family-name";
var isLabelWeight = (label) => label === "number" || label === "weight";
var isLabelShadow = (label) => label === "shadow";
var getDefaultConfig = () => {
	/**
	* Theme getters for theme variable namespaces
	* @see https://tailwindcss.com/docs/theme#theme-variable-namespaces
	*/
	const themeColor = fromTheme("color");
	const themeFont = fromTheme("font");
	const themeText = fromTheme("text");
	const themeFontWeight = fromTheme("font-weight");
	const themeTracking = fromTheme("tracking");
	const themeLeading = fromTheme("leading");
	const themeBreakpoint = fromTheme("breakpoint");
	const themeContainer = fromTheme("container");
	const themeSpacing = fromTheme("spacing");
	const themeRadius = fromTheme("radius");
	const themeShadow = fromTheme("shadow");
	const themeInsetShadow = fromTheme("inset-shadow");
	const themeTextShadow = fromTheme("text-shadow");
	const themeDropShadow = fromTheme("drop-shadow");
	const themeBlur = fromTheme("blur");
	const themePerspective = fromTheme("perspective");
	const themeAspect = fromTheme("aspect");
	const themeEase = fromTheme("ease");
	const themeAnimate = fromTheme("animate");
	/**
	* Helpers to avoid repeating the same scales
	*
	* We use functions that create a new array every time they're called instead of static arrays.
	* This ensures that users who modify any scale by mutating the array (e.g. with `array.push(element)`) don't accidentally mutate arrays in other parts of the config.
	*/
	const scaleBreak = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	];
	const scalePosition = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	];
	const scalePositionWithArbitrary = () => [
		...scalePosition(),
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleOverflow = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	];
	const scaleOverscroll = () => [
		"auto",
		"contain",
		"none"
	];
	const scaleUnambiguousSpacing = () => [
		isArbitraryVariable,
		isArbitraryValue,
		themeSpacing
	];
	const scaleInset = () => [
		isFraction,
		"full",
		"auto",
		...scaleUnambiguousSpacing()
	];
	const scaleGridTemplateColsRows = () => [
		isInteger,
		"none",
		"subgrid",
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleGridColRowStartAndEnd = () => [
		"auto",
		{ span: [
			"full",
			isInteger,
			isArbitraryVariable,
			isArbitraryValue
		] },
		isInteger,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleGridColRowStartOrEnd = () => [
		isInteger,
		"auto",
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleGridAutoColsRows = () => [
		"auto",
		"min",
		"max",
		"fr",
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleAlignPrimaryAxis = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	];
	const scaleAlignSecondaryAxis = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	];
	const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
	const scaleSizing = () => [
		isFraction,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...scaleUnambiguousSpacing()
	];
	const scaleSizingInline = () => [
		themeContainer,
		isFraction,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...scaleUnambiguousSpacing()
	];
	const scaleSizingBlock = () => [
		isFraction,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...scaleUnambiguousSpacing()
	];
	const scaleColor = () => [
		themeColor,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleBgPosition = () => [
		...scalePosition(),
		isArbitraryVariablePosition,
		isArbitraryPosition,
		{ position: [isArbitraryVariable, isArbitraryValue] }
	];
	const scaleBgRepeat = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }];
	const scaleBgSize = () => [
		"auto",
		"cover",
		"contain",
		isArbitraryVariableSize,
		isArbitrarySize,
		{ size: [isArbitraryVariable, isArbitraryValue] }
	];
	const scaleGradientStopPosition = () => [
		isPercent,
		isArbitraryVariableLength,
		isArbitraryLength
	];
	const scaleRadius = () => [
		"",
		"none",
		"full",
		themeRadius,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleBorderWidth = () => [
		"",
		isNumber,
		isArbitraryVariableLength,
		isArbitraryLength
	];
	const scaleLineStyle = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	];
	const scaleBlendMode = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	];
	const scaleMaskImagePosition = () => [
		isNumber,
		isPercent,
		isArbitraryVariableMaskPosition,
		isArbitraryMaskPosition
	];
	const scaleBlur = () => [
		"",
		"none",
		themeBlur,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleRotate = () => [
		"none",
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleScale = () => [
		"none",
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleSkew = () => [
		isNumber,
		isArbitraryVariable,
		isArbitraryValue
	];
	const scaleTranslate = () => [
		isFraction,
		"full",
		...scaleUnambiguousSpacing()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [isTshirtSize],
			breakpoint: [isTshirtSize],
			color: [isAny],
			container: [isTshirtSize],
			"drop-shadow": [isTshirtSize],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [isAnyNonArbitrary],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [isTshirtSize],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [isTshirtSize],
			shadow: [isTshirtSize],
			spacing: ["px", isNumber],
			text: [isTshirtSize],
			"text-shadow": [isTshirtSize],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			/**
			* Aspect Ratio
			* @see https://tailwindcss.com/docs/aspect-ratio
			*/
			aspect: [{ aspect: [
				"auto",
				"square",
				isFraction,
				isArbitraryValue,
				isArbitraryVariable,
				themeAspect
			] }],
			/**
			* Container
			* @see https://tailwindcss.com/docs/container
			* @deprecated since Tailwind CSS v4.0.0
			*/
			container: ["container"],
			/**
			* Container Type
			* @see https://tailwindcss.com/docs/responsive-design#container-queries
			*/
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Container Name
			* @see https://tailwindcss.com/docs/responsive-design#named-containers
			*/
			"container-named": [isNamedContainerQuery],
			/**
			* Columns
			* @see https://tailwindcss.com/docs/columns
			*/
			columns: [{ columns: [
				isNumber,
				"auto",
				isArbitraryValue,
				isArbitraryVariable,
				themeContainer
			] }],
			/**
			* Break After
			* @see https://tailwindcss.com/docs/break-after
			*/
			"break-after": [{ "break-after": scaleBreak() }],
			/**
			* Break Before
			* @see https://tailwindcss.com/docs/break-before
			*/
			"break-before": [{ "break-before": scaleBreak() }],
			/**
			* Break Inside
			* @see https://tailwindcss.com/docs/break-inside
			*/
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			/**
			* Box Decoration Break
			* @see https://tailwindcss.com/docs/box-decoration-break
			*/
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			/**
			* Box Sizing
			* @see https://tailwindcss.com/docs/box-sizing
			*/
			box: [{ box: ["border", "content"] }],
			/**
			* Display
			* @see https://tailwindcss.com/docs/display
			*/
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			/**
			* Screen Reader Only
			* @see https://tailwindcss.com/docs/display#screen-reader-only
			*/
			sr: ["sr-only"],
			/**
			* Not Screen Reader Only
			* @see https://tailwindcss.com/docs/display#screen-reader-only
			*/
			"not-sr": ["not-sr-only"],
			/**
			* Floats
			* @see https://tailwindcss.com/docs/float
			*/
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			/**
			* Clear
			* @see https://tailwindcss.com/docs/clear
			*/
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			/**
			* Isolation
			* @see https://tailwindcss.com/docs/isolation
			*/
			isolation: ["isolate", "isolation-auto"],
			/**
			* Contain
			* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
			*/
			contain: [{ contain: [
				"none",
				"content",
				"strict",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Contain Size
			* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
			*/
			"contain-size": [{ contain: ["size", "inline-size"] }],
			/**
			* Contain Layout
			* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
			*/
			"contain-layout": ["contain-layout"],
			/**
			* Contain Paint
			* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
			*/
			"contain-paint": ["contain-paint"],
			/**
			* Contain Style
			* @see https://github.com/tailwindlabs/tailwindcss/pull/12993
			*/
			"contain-style": ["contain-style"],
			/**
			* Object Fit
			* @see https://tailwindcss.com/docs/object-fit
			*/
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			/**
			* Object Position
			* @see https://tailwindcss.com/docs/object-position
			*/
			"object-position": [{ object: scalePositionWithArbitrary() }],
			/**
			* Overflow
			* @see https://tailwindcss.com/docs/overflow
			*/
			overflow: [{ overflow: scaleOverflow() }],
			/**
			* Overflow X
			* @see https://tailwindcss.com/docs/overflow
			*/
			"overflow-x": [{ "overflow-x": scaleOverflow() }],
			/**
			* Overflow Y
			* @see https://tailwindcss.com/docs/overflow
			*/
			"overflow-y": [{ "overflow-y": scaleOverflow() }],
			/**
			* Overscroll Behavior
			* @see https://tailwindcss.com/docs/overscroll-behavior
			*/
			overscroll: [{ overscroll: scaleOverscroll() }],
			/**
			* Overscroll Behavior X
			* @see https://tailwindcss.com/docs/overscroll-behavior
			*/
			"overscroll-x": [{ "overscroll-x": scaleOverscroll() }],
			/**
			* Overscroll Behavior Y
			* @see https://tailwindcss.com/docs/overscroll-behavior
			*/
			"overscroll-y": [{ "overscroll-y": scaleOverscroll() }],
			/**
			* Position
			* @see https://tailwindcss.com/docs/position
			*/
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			/**
			* Inset
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			inset: [{ inset: scaleInset() }],
			/**
			* Inset Inline
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-x": [{ "inset-x": scaleInset() }],
			/**
			* Inset Block
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-y": [{ "inset-y": scaleInset() }],
			/**
			* Inset Inline Start
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			* @todo class group will be renamed to `inset-s` in next major release
			*/
			start: [{
				"inset-s": scaleInset(),
				/**
				* @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
				* @see https://github.com/tailwindlabs/tailwindcss/pull/19613
				*/
				start: scaleInset()
			}],
			/**
			* Inset Inline End
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			* @todo class group will be renamed to `inset-e` in next major release
			*/
			end: [{
				"inset-e": scaleInset(),
				/**
				* @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
				* @see https://github.com/tailwindlabs/tailwindcss/pull/19613
				*/
				end: scaleInset()
			}],
			/**
			* Inset Block Start
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-bs": [{ "inset-bs": scaleInset() }],
			/**
			* Inset Block End
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			"inset-be": [{ "inset-be": scaleInset() }],
			/**
			* Top
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			top: [{ top: scaleInset() }],
			/**
			* Right
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			right: [{ right: scaleInset() }],
			/**
			* Bottom
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			bottom: [{ bottom: scaleInset() }],
			/**
			* Left
			* @see https://tailwindcss.com/docs/top-right-bottom-left
			*/
			left: [{ left: scaleInset() }],
			/**
			* Visibility
			* @see https://tailwindcss.com/docs/visibility
			*/
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			/**
			* Z-Index
			* @see https://tailwindcss.com/docs/z-index
			*/
			z: [{ z: [
				isInteger,
				"auto",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Flex Basis
			* @see https://tailwindcss.com/docs/flex-basis
			*/
			basis: [{ basis: [
				isFraction,
				"full",
				"auto",
				themeContainer,
				...scaleUnambiguousSpacing()
			] }],
			/**
			* Flex Direction
			* @see https://tailwindcss.com/docs/flex-direction
			*/
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			/**
			* Flex Wrap
			* @see https://tailwindcss.com/docs/flex-wrap
			*/
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			/**
			* Flex
			* @see https://tailwindcss.com/docs/flex
			*/
			flex: [{ flex: [
				isNumber,
				isFraction,
				"auto",
				"initial",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Flex Grow
			* @see https://tailwindcss.com/docs/flex-grow
			*/
			grow: [{ grow: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Flex Shrink
			* @see https://tailwindcss.com/docs/flex-shrink
			*/
			shrink: [{ shrink: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Order
			* @see https://tailwindcss.com/docs/order
			*/
			order: [{ order: [
				isInteger,
				"first",
				"last",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Grid Template Columns
			* @see https://tailwindcss.com/docs/grid-template-columns
			*/
			"grid-cols": [{ "grid-cols": scaleGridTemplateColsRows() }],
			/**
			* Grid Column Start / End
			* @see https://tailwindcss.com/docs/grid-column
			*/
			"col-start-end": [{ col: scaleGridColRowStartAndEnd() }],
			/**
			* Grid Column Start
			* @see https://tailwindcss.com/docs/grid-column
			*/
			"col-start": [{ "col-start": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Column End
			* @see https://tailwindcss.com/docs/grid-column
			*/
			"col-end": [{ "col-end": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Template Rows
			* @see https://tailwindcss.com/docs/grid-template-rows
			*/
			"grid-rows": [{ "grid-rows": scaleGridTemplateColsRows() }],
			/**
			* Grid Row Start / End
			* @see https://tailwindcss.com/docs/grid-row
			*/
			"row-start-end": [{ row: scaleGridColRowStartAndEnd() }],
			/**
			* Grid Row Start
			* @see https://tailwindcss.com/docs/grid-row
			*/
			"row-start": [{ "row-start": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Row End
			* @see https://tailwindcss.com/docs/grid-row
			*/
			"row-end": [{ "row-end": scaleGridColRowStartOrEnd() }],
			/**
			* Grid Auto Flow
			* @see https://tailwindcss.com/docs/grid-auto-flow
			*/
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			/**
			* Grid Auto Columns
			* @see https://tailwindcss.com/docs/grid-auto-columns
			*/
			"auto-cols": [{ "auto-cols": scaleGridAutoColsRows() }],
			/**
			* Grid Auto Rows
			* @see https://tailwindcss.com/docs/grid-auto-rows
			*/
			"auto-rows": [{ "auto-rows": scaleGridAutoColsRows() }],
			/**
			* Gap
			* @see https://tailwindcss.com/docs/gap
			*/
			gap: [{ gap: scaleUnambiguousSpacing() }],
			/**
			* Gap X
			* @see https://tailwindcss.com/docs/gap
			*/
			"gap-x": [{ "gap-x": scaleUnambiguousSpacing() }],
			/**
			* Gap Y
			* @see https://tailwindcss.com/docs/gap
			*/
			"gap-y": [{ "gap-y": scaleUnambiguousSpacing() }],
			/**
			* Justify Content
			* @see https://tailwindcss.com/docs/justify-content
			*/
			"justify-content": [{ justify: [...scaleAlignPrimaryAxis(), "normal"] }],
			/**
			* Justify Items
			* @see https://tailwindcss.com/docs/justify-items
			*/
			"justify-items": [{ "justify-items": [...scaleAlignSecondaryAxis(), "normal"] }],
			/**
			* Justify Self
			* @see https://tailwindcss.com/docs/justify-self
			*/
			"justify-self": [{ "justify-self": ["auto", ...scaleAlignSecondaryAxis()] }],
			/**
			* Align Content
			* @see https://tailwindcss.com/docs/align-content
			*/
			"align-content": [{ content: ["normal", ...scaleAlignPrimaryAxis()] }],
			/**
			* Align Items
			* @see https://tailwindcss.com/docs/align-items
			*/
			"align-items": [{ items: [...scaleAlignSecondaryAxis(), { baseline: ["", "last"] }] }],
			/**
			* Align Self
			* @see https://tailwindcss.com/docs/align-self
			*/
			"align-self": [{ self: [
				"auto",
				...scaleAlignSecondaryAxis(),
				{ baseline: ["", "last"] }
			] }],
			/**
			* Place Content
			* @see https://tailwindcss.com/docs/place-content
			*/
			"place-content": [{ "place-content": scaleAlignPrimaryAxis() }],
			/**
			* Place Items
			* @see https://tailwindcss.com/docs/place-items
			*/
			"place-items": [{ "place-items": [...scaleAlignSecondaryAxis(), "baseline"] }],
			/**
			* Place Self
			* @see https://tailwindcss.com/docs/place-self
			*/
			"place-self": [{ "place-self": ["auto", ...scaleAlignSecondaryAxis()] }],
			/**
			* Padding
			* @see https://tailwindcss.com/docs/padding
			*/
			p: [{ p: scaleUnambiguousSpacing() }],
			/**
			* Padding Inline
			* @see https://tailwindcss.com/docs/padding
			*/
			px: [{ px: scaleUnambiguousSpacing() }],
			/**
			* Padding Block
			* @see https://tailwindcss.com/docs/padding
			*/
			py: [{ py: scaleUnambiguousSpacing() }],
			/**
			* Padding Inline Start
			* @see https://tailwindcss.com/docs/padding
			*/
			ps: [{ ps: scaleUnambiguousSpacing() }],
			/**
			* Padding Inline End
			* @see https://tailwindcss.com/docs/padding
			*/
			pe: [{ pe: scaleUnambiguousSpacing() }],
			/**
			* Padding Block Start
			* @see https://tailwindcss.com/docs/padding
			*/
			pbs: [{ pbs: scaleUnambiguousSpacing() }],
			/**
			* Padding Block End
			* @see https://tailwindcss.com/docs/padding
			*/
			pbe: [{ pbe: scaleUnambiguousSpacing() }],
			/**
			* Padding Top
			* @see https://tailwindcss.com/docs/padding
			*/
			pt: [{ pt: scaleUnambiguousSpacing() }],
			/**
			* Padding Right
			* @see https://tailwindcss.com/docs/padding
			*/
			pr: [{ pr: scaleUnambiguousSpacing() }],
			/**
			* Padding Bottom
			* @see https://tailwindcss.com/docs/padding
			*/
			pb: [{ pb: scaleUnambiguousSpacing() }],
			/**
			* Padding Left
			* @see https://tailwindcss.com/docs/padding
			*/
			pl: [{ pl: scaleUnambiguousSpacing() }],
			/**
			* Margin
			* @see https://tailwindcss.com/docs/margin
			*/
			m: [{ m: scaleMargin() }],
			/**
			* Margin Inline
			* @see https://tailwindcss.com/docs/margin
			*/
			mx: [{ mx: scaleMargin() }],
			/**
			* Margin Block
			* @see https://tailwindcss.com/docs/margin
			*/
			my: [{ my: scaleMargin() }],
			/**
			* Margin Inline Start
			* @see https://tailwindcss.com/docs/margin
			*/
			ms: [{ ms: scaleMargin() }],
			/**
			* Margin Inline End
			* @see https://tailwindcss.com/docs/margin
			*/
			me: [{ me: scaleMargin() }],
			/**
			* Margin Block Start
			* @see https://tailwindcss.com/docs/margin
			*/
			mbs: [{ mbs: scaleMargin() }],
			/**
			* Margin Block End
			* @see https://tailwindcss.com/docs/margin
			*/
			mbe: [{ mbe: scaleMargin() }],
			/**
			* Margin Top
			* @see https://tailwindcss.com/docs/margin
			*/
			mt: [{ mt: scaleMargin() }],
			/**
			* Margin Right
			* @see https://tailwindcss.com/docs/margin
			*/
			mr: [{ mr: scaleMargin() }],
			/**
			* Margin Bottom
			* @see https://tailwindcss.com/docs/margin
			*/
			mb: [{ mb: scaleMargin() }],
			/**
			* Margin Left
			* @see https://tailwindcss.com/docs/margin
			*/
			ml: [{ ml: scaleMargin() }],
			/**
			* Space Between X
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-x": [{ "space-x": scaleUnambiguousSpacing() }],
			/**
			* Space Between X Reverse
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-x-reverse": ["space-x-reverse"],
			/**
			* Space Between Y
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-y": [{ "space-y": scaleUnambiguousSpacing() }],
			/**
			* Space Between Y Reverse
			* @see https://tailwindcss.com/docs/margin#adding-space-between-children
			*/
			"space-y-reverse": ["space-y-reverse"],
			/**
			* Size
			* @see https://tailwindcss.com/docs/width#setting-both-width-and-height
			*/
			size: [{ size: scaleSizing() }],
			/**
			* Inline Size
			* @see https://tailwindcss.com/docs/inline-size
			*/
			"inline-size": [{ inline: ["auto", ...scaleSizingInline()] }],
			/**
			* Min-Inline Size
			* @see https://tailwindcss.com/docs/min-inline-size
			*/
			"min-inline-size": [{ "min-inline": ["auto", ...scaleSizingInline()] }],
			/**
			* Max-Inline Size
			* @see https://tailwindcss.com/docs/max-inline-size
			*/
			"max-inline-size": [{ "max-inline": ["none", ...scaleSizingInline()] }],
			/**
			* Block Size
			* @see https://tailwindcss.com/docs/block-size
			*/
			"block-size": [{ block: ["auto", ...scaleSizingBlock()] }],
			/**
			* Min-Block Size
			* @see https://tailwindcss.com/docs/min-block-size
			*/
			"min-block-size": [{ "min-block": ["auto", ...scaleSizingBlock()] }],
			/**
			* Max-Block Size
			* @see https://tailwindcss.com/docs/max-block-size
			*/
			"max-block-size": [{ "max-block": ["none", ...scaleSizingBlock()] }],
			/**
			* Width
			* @see https://tailwindcss.com/docs/width
			*/
			w: [{ w: [
				themeContainer,
				"screen",
				...scaleSizing()
			] }],
			/**
			* Min-Width
			* @see https://tailwindcss.com/docs/min-width
			*/
			"min-w": [{ "min-w": [
				themeContainer,
				"screen",
				"none",
				...scaleSizing()
			] }],
			/**
			* Max-Width
			* @see https://tailwindcss.com/docs/max-width
			*/
			"max-w": [{ "max-w": [
				themeContainer,
				"screen",
				"none",
				"prose",
				{ screen: [themeBreakpoint] },
				...scaleSizing()
			] }],
			/**
			* Height
			* @see https://tailwindcss.com/docs/height
			*/
			h: [{ h: [
				"screen",
				"lh",
				...scaleSizing()
			] }],
			/**
			* Min-Height
			* @see https://tailwindcss.com/docs/min-height
			*/
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...scaleSizing()
			] }],
			/**
			* Max-Height
			* @see https://tailwindcss.com/docs/max-height
			*/
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...scaleSizing()
			] }],
			/**
			* Font Size
			* @see https://tailwindcss.com/docs/font-size
			*/
			"font-size": [{ text: [
				"base",
				themeText,
				isArbitraryVariableLength,
				isArbitraryLength
			] }],
			/**
			* Font Smoothing
			* @see https://tailwindcss.com/docs/font-smoothing
			*/
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			/**
			* Font Style
			* @see https://tailwindcss.com/docs/font-style
			*/
			"font-style": ["italic", "not-italic"],
			/**
			* Font Weight
			* @see https://tailwindcss.com/docs/font-weight
			*/
			"font-weight": [{ font: [
				themeFontWeight,
				isArbitraryVariableWeight,
				isArbitraryWeight
			] }],
			/**
			* Font Stretch
			* @see https://tailwindcss.com/docs/font-stretch
			*/
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				isPercent,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Font Family
			* @see https://tailwindcss.com/docs/font-family
			*/
			"font-family": [{ font: [
				isArbitraryVariableFamilyName,
				isArbitraryFamilyName,
				themeFont
			] }],
			/**
			* Font Feature Settings
			* @see https://tailwindcss.com/docs/font-feature-settings
			*/
			"font-features": [{ "font-features": [isArbitraryVariable, isArbitraryValue] }],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-normal": ["normal-nums"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-ordinal": ["ordinal"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-slashed-zero": ["slashed-zero"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			/**
			* Font Variant Numeric
			* @see https://tailwindcss.com/docs/font-variant-numeric
			*/
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			/**
			* Letter Spacing
			* @see https://tailwindcss.com/docs/letter-spacing
			*/
			tracking: [{ tracking: [
				themeTracking,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Line Clamp
			* @see https://tailwindcss.com/docs/line-clamp
			*/
			"line-clamp": [{ "line-clamp": [
				isNumber,
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Line Height
			* @see https://tailwindcss.com/docs/line-height
			*/
			leading: [{ leading: [
				"none",
				themeLeading,
				...scaleUnambiguousSpacing()
			] }],
			/**
			* List Style Image
			* @see https://tailwindcss.com/docs/list-style-image
			*/
			"list-image": [{ "list-image": [
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* List Style Position
			* @see https://tailwindcss.com/docs/list-style-position
			*/
			"list-style-position": [{ list: ["inside", "outside"] }],
			/**
			* List Style Type
			* @see https://tailwindcss.com/docs/list-style-type
			*/
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Text Alignment
			* @see https://tailwindcss.com/docs/text-align
			*/
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			/**
			* Placeholder Color
			* @deprecated since Tailwind CSS v3.0.0
			* @see https://v3.tailwindcss.com/docs/placeholder-color
			*/
			"placeholder-color": [{ placeholder: scaleColor() }],
			/**
			* Text Color
			* @see https://tailwindcss.com/docs/text-color
			*/
			"text-color": [{ text: scaleColor() }],
			/**
			* Text Decoration
			* @see https://tailwindcss.com/docs/text-decoration
			*/
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			/**
			* Text Decoration Style
			* @see https://tailwindcss.com/docs/text-decoration-style
			*/
			"text-decoration-style": [{ decoration: [...scaleLineStyle(), "wavy"] }],
			/**
			* Text Decoration Thickness
			* @see https://tailwindcss.com/docs/text-decoration-thickness
			*/
			"text-decoration-thickness": [{ decoration: [
				isNumber,
				"from-font",
				"auto",
				isArbitraryVariableLength,
				isArbitraryVariablePosition,
				isArbitraryLength
			] }],
			/**
			* Text Decoration Color
			* @see https://tailwindcss.com/docs/text-decoration-color
			*/
			"text-decoration-color": [{ decoration: scaleColor() }],
			/**
			* Text Underline Offset
			* @see https://tailwindcss.com/docs/text-underline-offset
			*/
			"underline-offset": [{ "underline-offset": [
				isNumber,
				"auto",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Text Transform
			* @see https://tailwindcss.com/docs/text-transform
			*/
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			/**
			* Text Overflow
			* @see https://tailwindcss.com/docs/text-overflow
			*/
			"text-overflow": ["text-ellipsis", "text-clip"],
			/**
			* Truncate
			* @see https://tailwindcss.com/docs/text-overflow
			*/
			truncate: ["truncate"],
			/**
			* Text Wrap
			* @see https://tailwindcss.com/docs/text-wrap
			*/
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			/**
			* Text Indent
			* @see https://tailwindcss.com/docs/text-indent
			*/
			indent: [{ indent: scaleUnambiguousSpacing() }],
			/**
			* Tab Size
			* @see https://tailwindcss.com/docs/tab-size
			*/
			"tab-size": [{ tab: [
				isInteger,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Vertical Alignment
			* @see https://tailwindcss.com/docs/vertical-align
			*/
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Whitespace
			* @see https://tailwindcss.com/docs/whitespace
			*/
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			/**
			* Word Break
			* @see https://tailwindcss.com/docs/word-break
			*/
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			/**
			* Overflow Wrap
			* @see https://tailwindcss.com/docs/overflow-wrap
			*/
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			/**
			* Hyphens
			* @see https://tailwindcss.com/docs/hyphens
			*/
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			/**
			* Content
			* @see https://tailwindcss.com/docs/content
			*/
			content: [{ content: [
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Background Attachment
			* @see https://tailwindcss.com/docs/background-attachment
			*/
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			/**
			* Background Clip
			* @see https://tailwindcss.com/docs/background-clip
			*/
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			/**
			* Background Origin
			* @see https://tailwindcss.com/docs/background-origin
			*/
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			/**
			* Background Position
			* @see https://tailwindcss.com/docs/background-position
			*/
			"bg-position": [{ bg: scaleBgPosition() }],
			/**
			* Background Repeat
			* @see https://tailwindcss.com/docs/background-repeat
			*/
			"bg-repeat": [{ bg: scaleBgRepeat() }],
			/**
			* Background Size
			* @see https://tailwindcss.com/docs/background-size
			*/
			"bg-size": [{ bg: scaleBgSize() }],
			/**
			* Background Image
			* @see https://tailwindcss.com/docs/background-image
			*/
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						isInteger,
						isArbitraryVariable,
						isArbitraryValue
					],
					radial: [
						"",
						isArbitraryVariable,
						isArbitraryValue
					],
					conic: [
						"",
						isInteger,
						isArbitraryVariable,
						isArbitraryValue
					]
				},
				isArbitraryVariableImage,
				isArbitraryImage
			] }],
			/**
			* Background Color
			* @see https://tailwindcss.com/docs/background-color
			*/
			"bg-color": [{ bg: scaleColor() }],
			/**
			* Gradient Color Stops From Position
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-from-pos": [{ from: scaleGradientStopPosition() }],
			/**
			* Gradient Color Stops Via Position
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-via-pos": [{ via: scaleGradientStopPosition() }],
			/**
			* Gradient Color Stops To Position
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-to-pos": [{ to: scaleGradientStopPosition() }],
			/**
			* Gradient Color Stops From
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-from": [{ from: scaleColor() }],
			/**
			* Gradient Color Stops Via
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-via": [{ via: scaleColor() }],
			/**
			* Gradient Color Stops To
			* @see https://tailwindcss.com/docs/gradient-color-stops
			*/
			"gradient-to": [{ to: scaleColor() }],
			/**
			* Border Radius
			* @see https://tailwindcss.com/docs/border-radius
			*/
			rounded: [{ rounded: scaleRadius() }],
			/**
			* Border Radius Start
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-s": [{ "rounded-s": scaleRadius() }],
			/**
			* Border Radius End
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-e": [{ "rounded-e": scaleRadius() }],
			/**
			* Border Radius Top
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-t": [{ "rounded-t": scaleRadius() }],
			/**
			* Border Radius Right
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-r": [{ "rounded-r": scaleRadius() }],
			/**
			* Border Radius Bottom
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-b": [{ "rounded-b": scaleRadius() }],
			/**
			* Border Radius Left
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-l": [{ "rounded-l": scaleRadius() }],
			/**
			* Border Radius Start Start
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-ss": [{ "rounded-ss": scaleRadius() }],
			/**
			* Border Radius Start End
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-se": [{ "rounded-se": scaleRadius() }],
			/**
			* Border Radius End End
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-ee": [{ "rounded-ee": scaleRadius() }],
			/**
			* Border Radius End Start
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-es": [{ "rounded-es": scaleRadius() }],
			/**
			* Border Radius Top Left
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-tl": [{ "rounded-tl": scaleRadius() }],
			/**
			* Border Radius Top Right
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-tr": [{ "rounded-tr": scaleRadius() }],
			/**
			* Border Radius Bottom Right
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-br": [{ "rounded-br": scaleRadius() }],
			/**
			* Border Radius Bottom Left
			* @see https://tailwindcss.com/docs/border-radius
			*/
			"rounded-bl": [{ "rounded-bl": scaleRadius() }],
			/**
			* Border Width
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w": [{ border: scaleBorderWidth() }],
			/**
			* Border Width Inline
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-x": [{ "border-x": scaleBorderWidth() }],
			/**
			* Border Width Block
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-y": [{ "border-y": scaleBorderWidth() }],
			/**
			* Border Width Inline Start
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-s": [{ "border-s": scaleBorderWidth() }],
			/**
			* Border Width Inline End
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-e": [{ "border-e": scaleBorderWidth() }],
			/**
			* Border Width Block Start
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-bs": [{ "border-bs": scaleBorderWidth() }],
			/**
			* Border Width Block End
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-be": [{ "border-be": scaleBorderWidth() }],
			/**
			* Border Width Top
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-t": [{ "border-t": scaleBorderWidth() }],
			/**
			* Border Width Right
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-r": [{ "border-r": scaleBorderWidth() }],
			/**
			* Border Width Bottom
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-b": [{ "border-b": scaleBorderWidth() }],
			/**
			* Border Width Left
			* @see https://tailwindcss.com/docs/border-width
			*/
			"border-w-l": [{ "border-l": scaleBorderWidth() }],
			/**
			* Divide Width X
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-x": [{ "divide-x": scaleBorderWidth() }],
			/**
			* Divide Width X Reverse
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-x-reverse": ["divide-x-reverse"],
			/**
			* Divide Width Y
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-y": [{ "divide-y": scaleBorderWidth() }],
			/**
			* Divide Width Y Reverse
			* @see https://tailwindcss.com/docs/border-width#between-children
			*/
			"divide-y-reverse": ["divide-y-reverse"],
			/**
			* Border Style
			* @see https://tailwindcss.com/docs/border-style
			*/
			"border-style": [{ border: [
				...scaleLineStyle(),
				"hidden",
				"none"
			] }],
			/**
			* Divide Style
			* @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
			*/
			"divide-style": [{ divide: [
				...scaleLineStyle(),
				"hidden",
				"none"
			] }],
			/**
			* Border Color
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color": [{ border: scaleColor() }],
			/**
			* Border Color Inline
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-x": [{ "border-x": scaleColor() }],
			/**
			* Border Color Block
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-y": [{ "border-y": scaleColor() }],
			/**
			* Border Color Inline Start
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-s": [{ "border-s": scaleColor() }],
			/**
			* Border Color Inline End
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-e": [{ "border-e": scaleColor() }],
			/**
			* Border Color Block Start
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-bs": [{ "border-bs": scaleColor() }],
			/**
			* Border Color Block End
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-be": [{ "border-be": scaleColor() }],
			/**
			* Border Color Top
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-t": [{ "border-t": scaleColor() }],
			/**
			* Border Color Right
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-r": [{ "border-r": scaleColor() }],
			/**
			* Border Color Bottom
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-b": [{ "border-b": scaleColor() }],
			/**
			* Border Color Left
			* @see https://tailwindcss.com/docs/border-color
			*/
			"border-color-l": [{ "border-l": scaleColor() }],
			/**
			* Divide Color
			* @see https://tailwindcss.com/docs/divide-color
			*/
			"divide-color": [{ divide: scaleColor() }],
			/**
			* Outline Style
			* @see https://tailwindcss.com/docs/outline-style
			*/
			"outline-style": [{ outline: [
				...scaleLineStyle(),
				"none",
				"hidden"
			] }],
			/**
			* Outline Offset
			* @see https://tailwindcss.com/docs/outline-offset
			*/
			"outline-offset": [{ "outline-offset": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Outline Width
			* @see https://tailwindcss.com/docs/outline-width
			*/
			"outline-w": [{ outline: [
				"",
				isNumber,
				isArbitraryVariableLength,
				isArbitraryLength
			] }],
			/**
			* Outline Color
			* @see https://tailwindcss.com/docs/outline-color
			*/
			"outline-color": [{ outline: scaleColor() }],
			/**
			* Box Shadow
			* @see https://tailwindcss.com/docs/box-shadow
			*/
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				themeShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Box Shadow Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
			*/
			"shadow-color": [{ shadow: scaleColor() }],
			/**
			* Inset Box Shadow
			* @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
			*/
			"inset-shadow": [{ "inset-shadow": [
				"none",
				themeInsetShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Inset Box Shadow Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
			*/
			"inset-shadow-color": [{ "inset-shadow": scaleColor() }],
			/**
			* Ring Width
			* @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
			*/
			"ring-w": [{ ring: scaleBorderWidth() }],
			/**
			* Ring Width Inset
			* @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
			* @deprecated since Tailwind CSS v4.0.0
			* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
			*/
			"ring-w-inset": ["ring-inset"],
			/**
			* Ring Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
			*/
			"ring-color": [{ ring: scaleColor() }],
			/**
			* Ring Offset Width
			* @see https://v3.tailwindcss.com/docs/ring-offset-width
			* @deprecated since Tailwind CSS v4.0.0
			* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
			*/
			"ring-offset-w": [{ "ring-offset": [isNumber, isArbitraryLength] }],
			/**
			* Ring Offset Color
			* @see https://v3.tailwindcss.com/docs/ring-offset-color
			* @deprecated since Tailwind CSS v4.0.0
			* @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
			*/
			"ring-offset-color": [{ "ring-offset": scaleColor() }],
			/**
			* Inset Ring Width
			* @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
			*/
			"inset-ring-w": [{ "inset-ring": scaleBorderWidth() }],
			/**
			* Inset Ring Color
			* @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
			*/
			"inset-ring-color": [{ "inset-ring": scaleColor() }],
			/**
			* Text Shadow
			* @see https://tailwindcss.com/docs/text-shadow
			*/
			"text-shadow": [{ "text-shadow": [
				"none",
				themeTextShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Text Shadow Color
			* @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
			*/
			"text-shadow-color": [{ "text-shadow": scaleColor() }],
			/**
			* Opacity
			* @see https://tailwindcss.com/docs/opacity
			*/
			opacity: [{ opacity: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Mix Blend Mode
			* @see https://tailwindcss.com/docs/mix-blend-mode
			*/
			"mix-blend": [{ "mix-blend": [
				...scaleBlendMode(),
				"plus-darker",
				"plus-lighter"
			] }],
			/**
			* Background Blend Mode
			* @see https://tailwindcss.com/docs/background-blend-mode
			*/
			"bg-blend": [{ "bg-blend": scaleBlendMode() }],
			/**
			* Mask Clip
			* @see https://tailwindcss.com/docs/mask-clip
			*/
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			/**
			* Mask Composite
			* @see https://tailwindcss.com/docs/mask-composite
			*/
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			/**
			* Mask Image
			* @see https://tailwindcss.com/docs/mask-image
			*/
			"mask-image-linear-pos": [{ "mask-linear": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": scaleMaskImagePosition() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": scaleMaskImagePosition() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": scaleColor() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": scaleColor() }],
			"mask-image-t-from-pos": [{ "mask-t-from": scaleMaskImagePosition() }],
			"mask-image-t-to-pos": [{ "mask-t-to": scaleMaskImagePosition() }],
			"mask-image-t-from-color": [{ "mask-t-from": scaleColor() }],
			"mask-image-t-to-color": [{ "mask-t-to": scaleColor() }],
			"mask-image-r-from-pos": [{ "mask-r-from": scaleMaskImagePosition() }],
			"mask-image-r-to-pos": [{ "mask-r-to": scaleMaskImagePosition() }],
			"mask-image-r-from-color": [{ "mask-r-from": scaleColor() }],
			"mask-image-r-to-color": [{ "mask-r-to": scaleColor() }],
			"mask-image-b-from-pos": [{ "mask-b-from": scaleMaskImagePosition() }],
			"mask-image-b-to-pos": [{ "mask-b-to": scaleMaskImagePosition() }],
			"mask-image-b-from-color": [{ "mask-b-from": scaleColor() }],
			"mask-image-b-to-color": [{ "mask-b-to": scaleColor() }],
			"mask-image-l-from-pos": [{ "mask-l-from": scaleMaskImagePosition() }],
			"mask-image-l-to-pos": [{ "mask-l-to": scaleMaskImagePosition() }],
			"mask-image-l-from-color": [{ "mask-l-from": scaleColor() }],
			"mask-image-l-to-color": [{ "mask-l-to": scaleColor() }],
			"mask-image-x-from-pos": [{ "mask-x-from": scaleMaskImagePosition() }],
			"mask-image-x-to-pos": [{ "mask-x-to": scaleMaskImagePosition() }],
			"mask-image-x-from-color": [{ "mask-x-from": scaleColor() }],
			"mask-image-x-to-color": [{ "mask-x-to": scaleColor() }],
			"mask-image-y-from-pos": [{ "mask-y-from": scaleMaskImagePosition() }],
			"mask-image-y-to-pos": [{ "mask-y-to": scaleMaskImagePosition() }],
			"mask-image-y-from-color": [{ "mask-y-from": scaleColor() }],
			"mask-image-y-to-color": [{ "mask-y-to": scaleColor() }],
			"mask-image-radial": [{ "mask-radial": [isArbitraryVariable, isArbitraryValue] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": scaleMaskImagePosition() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": scaleMaskImagePosition() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": scaleColor() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": scaleColor() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": scalePositionWithArbitrary() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": scaleMaskImagePosition() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": scaleMaskImagePosition() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": scaleColor() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": scaleColor() }],
			/**
			* Mask Mode
			* @see https://tailwindcss.com/docs/mask-mode
			*/
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			/**
			* Mask Origin
			* @see https://tailwindcss.com/docs/mask-origin
			*/
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			/**
			* Mask Position
			* @see https://tailwindcss.com/docs/mask-position
			*/
			"mask-position": [{ mask: scaleBgPosition() }],
			/**
			* Mask Repeat
			* @see https://tailwindcss.com/docs/mask-repeat
			*/
			"mask-repeat": [{ mask: scaleBgRepeat() }],
			/**
			* Mask Size
			* @see https://tailwindcss.com/docs/mask-size
			*/
			"mask-size": [{ mask: scaleBgSize() }],
			/**
			* Mask Type
			* @see https://tailwindcss.com/docs/mask-type
			*/
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			/**
			* Mask Image
			* @see https://tailwindcss.com/docs/mask-image
			*/
			"mask-image": [{ mask: [
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Filter
			* @see https://tailwindcss.com/docs/filter
			*/
			filter: [{ filter: [
				"",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Blur
			* @see https://tailwindcss.com/docs/blur
			*/
			blur: [{ blur: scaleBlur() }],
			/**
			* Brightness
			* @see https://tailwindcss.com/docs/brightness
			*/
			brightness: [{ brightness: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Contrast
			* @see https://tailwindcss.com/docs/contrast
			*/
			contrast: [{ contrast: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Drop Shadow
			* @see https://tailwindcss.com/docs/drop-shadow
			*/
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				themeDropShadow,
				isArbitraryVariableShadow,
				isArbitraryShadow
			] }],
			/**
			* Drop Shadow Color
			* @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
			*/
			"drop-shadow-color": [{ "drop-shadow": scaleColor() }],
			/**
			* Grayscale
			* @see https://tailwindcss.com/docs/grayscale
			*/
			grayscale: [{ grayscale: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Hue Rotate
			* @see https://tailwindcss.com/docs/hue-rotate
			*/
			"hue-rotate": [{ "hue-rotate": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Invert
			* @see https://tailwindcss.com/docs/invert
			*/
			invert: [{ invert: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Saturate
			* @see https://tailwindcss.com/docs/saturate
			*/
			saturate: [{ saturate: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Sepia
			* @see https://tailwindcss.com/docs/sepia
			*/
			sepia: [{ sepia: [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Filter
			* @see https://tailwindcss.com/docs/backdrop-filter
			*/
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Blur
			* @see https://tailwindcss.com/docs/backdrop-blur
			*/
			"backdrop-blur": [{ "backdrop-blur": scaleBlur() }],
			/**
			* Backdrop Brightness
			* @see https://tailwindcss.com/docs/backdrop-brightness
			*/
			"backdrop-brightness": [{ "backdrop-brightness": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Contrast
			* @see https://tailwindcss.com/docs/backdrop-contrast
			*/
			"backdrop-contrast": [{ "backdrop-contrast": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Grayscale
			* @see https://tailwindcss.com/docs/backdrop-grayscale
			*/
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Hue Rotate
			* @see https://tailwindcss.com/docs/backdrop-hue-rotate
			*/
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Invert
			* @see https://tailwindcss.com/docs/backdrop-invert
			*/
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Opacity
			* @see https://tailwindcss.com/docs/backdrop-opacity
			*/
			"backdrop-opacity": [{ "backdrop-opacity": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Saturate
			* @see https://tailwindcss.com/docs/backdrop-saturate
			*/
			"backdrop-saturate": [{ "backdrop-saturate": [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backdrop Sepia
			* @see https://tailwindcss.com/docs/backdrop-sepia
			*/
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Border Collapse
			* @see https://tailwindcss.com/docs/border-collapse
			*/
			"border-collapse": [{ border: ["collapse", "separate"] }],
			/**
			* Border Spacing
			* @see https://tailwindcss.com/docs/border-spacing
			*/
			"border-spacing": [{ "border-spacing": scaleUnambiguousSpacing() }],
			/**
			* Border Spacing X
			* @see https://tailwindcss.com/docs/border-spacing
			*/
			"border-spacing-x": [{ "border-spacing-x": scaleUnambiguousSpacing() }],
			/**
			* Border Spacing Y
			* @see https://tailwindcss.com/docs/border-spacing
			*/
			"border-spacing-y": [{ "border-spacing-y": scaleUnambiguousSpacing() }],
			/**
			* Table Layout
			* @see https://tailwindcss.com/docs/table-layout
			*/
			"table-layout": [{ table: ["auto", "fixed"] }],
			/**
			* Caption Side
			* @see https://tailwindcss.com/docs/caption-side
			*/
			caption: [{ caption: ["top", "bottom"] }],
			/**
			* Transition Property
			* @see https://tailwindcss.com/docs/transition-property
			*/
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Transition Behavior
			* @see https://tailwindcss.com/docs/transition-behavior
			*/
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			/**
			* Transition Duration
			* @see https://tailwindcss.com/docs/transition-duration
			*/
			duration: [{ duration: [
				isNumber,
				"initial",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Transition Timing Function
			* @see https://tailwindcss.com/docs/transition-timing-function
			*/
			ease: [{ ease: [
				"linear",
				"initial",
				themeEase,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Transition Delay
			* @see https://tailwindcss.com/docs/transition-delay
			*/
			delay: [{ delay: [
				isNumber,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Animation
			* @see https://tailwindcss.com/docs/animation
			*/
			animate: [{ animate: [
				"none",
				themeAnimate,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Backface Visibility
			* @see https://tailwindcss.com/docs/backface-visibility
			*/
			backface: [{ backface: ["hidden", "visible"] }],
			/**
			* Perspective
			* @see https://tailwindcss.com/docs/perspective
			*/
			perspective: [{ perspective: [
				themePerspective,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Perspective Origin
			* @see https://tailwindcss.com/docs/perspective-origin
			*/
			"perspective-origin": [{ "perspective-origin": scalePositionWithArbitrary() }],
			/**
			* Rotate
			* @see https://tailwindcss.com/docs/rotate
			*/
			rotate: [{ rotate: scaleRotate() }],
			/**
			* Rotate X
			* @see https://tailwindcss.com/docs/rotate
			*/
			"rotate-x": [{ "rotate-x": scaleRotate() }],
			/**
			* Rotate Y
			* @see https://tailwindcss.com/docs/rotate
			*/
			"rotate-y": [{ "rotate-y": scaleRotate() }],
			/**
			* Rotate Z
			* @see https://tailwindcss.com/docs/rotate
			*/
			"rotate-z": [{ "rotate-z": scaleRotate() }],
			/**
			* Scale
			* @see https://tailwindcss.com/docs/scale
			*/
			scale: [{ scale: scaleScale() }],
			/**
			* Scale X
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-x": [{ "scale-x": scaleScale() }],
			/**
			* Scale Y
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-y": [{ "scale-y": scaleScale() }],
			/**
			* Scale Z
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-z": [{ "scale-z": scaleScale() }],
			/**
			* Scale 3D
			* @see https://tailwindcss.com/docs/scale
			*/
			"scale-3d": ["scale-3d"],
			/**
			* Skew
			* @see https://tailwindcss.com/docs/skew
			*/
			skew: [{ skew: scaleSkew() }],
			/**
			* Skew X
			* @see https://tailwindcss.com/docs/skew
			*/
			"skew-x": [{ "skew-x": scaleSkew() }],
			/**
			* Skew Y
			* @see https://tailwindcss.com/docs/skew
			*/
			"skew-y": [{ "skew-y": scaleSkew() }],
			/**
			* Transform
			* @see https://tailwindcss.com/docs/transform
			*/
			transform: [{ transform: [
				isArbitraryVariable,
				isArbitraryValue,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			/**
			* Transform Origin
			* @see https://tailwindcss.com/docs/transform-origin
			*/
			"transform-origin": [{ origin: scalePositionWithArbitrary() }],
			/**
			* Transform Style
			* @see https://tailwindcss.com/docs/transform-style
			*/
			"transform-style": [{ transform: ["3d", "flat"] }],
			/**
			* Transform Box
			* @see https://github.com/tailwindlabs/tailwindcss/pull/13248
			*/
			"transform-box": [{ transform: [
				"content",
				"border",
				"fill",
				"stroke",
				"view"
			] }],
			/**
			* Translate
			* @see https://tailwindcss.com/docs/translate
			*/
			translate: [{ translate: scaleTranslate() }],
			/**
			* Translate X
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-x": [{ "translate-x": scaleTranslate() }],
			/**
			* Translate Y
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-y": [{ "translate-y": scaleTranslate() }],
			/**
			* Translate Z
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-z": [{ "translate-z": scaleTranslate() }],
			/**
			* Translate None
			* @see https://tailwindcss.com/docs/translate
			*/
			"translate-none": ["translate-none"],
			/**
			* Translate 3D
			* @see https://github.com/tailwindlabs/tailwindcss/pull/13248
			*/
			"translate-3d": ["translate-3d"],
			/**
			* Zoom
			* @see https://tailwindcss.com/docs/zoom
			*/
			zoom: [{ zoom: [
				isInteger,
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Accent Color
			* @see https://tailwindcss.com/docs/accent-color
			*/
			accent: [{ accent: scaleColor() }],
			/**
			* Appearance
			* @see https://tailwindcss.com/docs/appearance
			*/
			appearance: [{ appearance: ["none", "auto"] }],
			/**
			* Caret Color
			* @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
			*/
			"caret-color": [{ caret: scaleColor() }],
			/**
			* Color Scheme
			* @see https://tailwindcss.com/docs/color-scheme
			*/
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			/**
			* Cursor
			* @see https://tailwindcss.com/docs/cursor
			*/
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Field Sizing
			* @see https://tailwindcss.com/docs/field-sizing
			*/
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			/**
			* Pointer Events
			* @see https://tailwindcss.com/docs/pointer-events
			*/
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			/**
			* Resize
			* @see https://tailwindcss.com/docs/resize
			*/
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			/**
			* Scroll Behavior
			* @see https://tailwindcss.com/docs/scroll-behavior
			*/
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			/**
			* Scrollbar Thumb Color
			* @see https://tailwindcss.com/docs/scrollbar-color
			*/
			"scrollbar-thumb-color": [{ "scrollbar-thumb": scaleColor() }],
			/**
			* Scrollbar Track Color
			* @see https://tailwindcss.com/docs/scrollbar-color
			*/
			"scrollbar-track-color": [{ "scrollbar-track": scaleColor() }],
			/**
			* Scrollbar Gutter
			* @see https://tailwindcss.com/docs/scrollbar-gutter
			*/
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			/**
			* Scrollbar Width
			* @see https://tailwindcss.com/docs/scrollbar-width
			*/
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			/**
			* Scroll Margin
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-m": [{ "scroll-m": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Inline
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mx": [{ "scroll-mx": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Block
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-my": [{ "scroll-my": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Inline Start
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-ms": [{ "scroll-ms": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Inline End
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-me": [{ "scroll-me": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Block Start
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mbs": [{ "scroll-mbs": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Block End
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mbe": [{ "scroll-mbe": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Top
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mt": [{ "scroll-mt": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Right
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mr": [{ "scroll-mr": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Bottom
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-mb": [{ "scroll-mb": scaleUnambiguousSpacing() }],
			/**
			* Scroll Margin Left
			* @see https://tailwindcss.com/docs/scroll-margin
			*/
			"scroll-ml": [{ "scroll-ml": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-p": [{ "scroll-p": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Inline
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-px": [{ "scroll-px": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Block
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-py": [{ "scroll-py": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Inline Start
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-ps": [{ "scroll-ps": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Inline End
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pe": [{ "scroll-pe": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Block Start
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pbs": [{ "scroll-pbs": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Block End
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pbe": [{ "scroll-pbe": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Top
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pt": [{ "scroll-pt": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Right
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pr": [{ "scroll-pr": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Bottom
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pb": [{ "scroll-pb": scaleUnambiguousSpacing() }],
			/**
			* Scroll Padding Left
			* @see https://tailwindcss.com/docs/scroll-padding
			*/
			"scroll-pl": [{ "scroll-pl": scaleUnambiguousSpacing() }],
			/**
			* Scroll Snap Align
			* @see https://tailwindcss.com/docs/scroll-snap-align
			*/
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			/**
			* Scroll Snap Stop
			* @see https://tailwindcss.com/docs/scroll-snap-stop
			*/
			"snap-stop": [{ snap: ["normal", "always"] }],
			/**
			* Scroll Snap Type
			* @see https://tailwindcss.com/docs/scroll-snap-type
			*/
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			/**
			* Scroll Snap Type Strictness
			* @see https://tailwindcss.com/docs/scroll-snap-type
			*/
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			/**
			* Touch Action
			* @see https://tailwindcss.com/docs/touch-action
			*/
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			/**
			* Touch Action X
			* @see https://tailwindcss.com/docs/touch-action
			*/
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			/**
			* Touch Action Y
			* @see https://tailwindcss.com/docs/touch-action
			*/
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			/**
			* Touch Action Pinch Zoom
			* @see https://tailwindcss.com/docs/touch-action
			*/
			"touch-pz": ["touch-pinch-zoom"],
			/**
			* User Select
			* @see https://tailwindcss.com/docs/user-select
			*/
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			/**
			* Will Change
			* @see https://tailwindcss.com/docs/will-change
			*/
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				isArbitraryVariable,
				isArbitraryValue
			] }],
			/**
			* Fill
			* @see https://tailwindcss.com/docs/fill
			*/
			fill: [{ fill: ["none", ...scaleColor()] }],
			/**
			* Stroke Width
			* @see https://tailwindcss.com/docs/stroke-width
			*/
			"stroke-w": [{ stroke: [
				isNumber,
				isArbitraryVariableLength,
				isArbitraryLength,
				isArbitraryNumber
			] }],
			/**
			* Stroke
			* @see https://tailwindcss.com/docs/stroke
			*/
			stroke: [{ stroke: ["none", ...scaleColor()] }],
			/**
			* Forced Color Adjust
			* @see https://tailwindcss.com/docs/forced-color-adjust
			*/
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			"place-content": ["align-content", "justify-content"],
			"place-items": ["align-items", "justify-items"],
			"place-self": ["align-self", "justify-self"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			truncate: [
				"text-overflow",
				"overflow",
				"overflow-x",
				"overflow-y",
				"whitespace"
			],
			sr: [
				"not-sr",
				"position",
				"size",
				"w",
				"h",
				"p",
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl",
				"m",
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml",
				"overflow",
				"overflow-x",
				"overflow-y",
				"whitespace"
			],
			"not-sr": ["sr"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			"mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
			"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
			"mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
			"mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
			"mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
			"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
			"mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
			"mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z",
				"translate-3d"
			],
			"translate-x": ["translate-none"],
			"translate-y": ["translate-none"],
			"translate-z": ["translate-none"],
			"translate-3d": ["translate-none"],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			contain: [
				"contain-size",
				"contain-layout",
				"contain-paint",
				"contain-style"
			],
			"contain-size": ["contain"],
			"contain-layout": ["contain"],
			"contain-paint": ["contain"],
			"contain-style": ["contain"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
};
var twMerge = /*#__PURE__*/ createTailwindMerge(getDefaultConfig);
//#endregion
//#region src/lib/utils.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region src/components/ui/button.tsx
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			xs: "h-6 gap-1 rounded-md px-2 text-xs [&_svg]:size-3",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9",
			"icon-xs": "h-6 w-6 [&_svg]:size-3",
			"icon-sm": "h-8 w-8",
			"icon-lg": "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot$1 : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
//#endregion
//#region node_modules/@radix-ui/utils/dist/can-use-dom.mjs
var canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
//#endregion
//#region node_modules/@radix-ui/utils/dist/dom.mjs
var __defProp$15 = Object.defineProperty;
var __name$15 = (target, value) => __defProp$15(target, "name", {
	value,
	configurable: true
});
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
	return /* @__PURE__ */ __name$15(function handleEvent(event) {
		originalEventHandler?.(event);
		if (checkForDefaultPrevented === false || !event || !event.defaultPrevented) return ourEventHandler?.(event);
	}, "handleEvent");
}
__name$15(composeEventHandlers, "composeEventHandlers");
function isDocument(node) {
	return node.nodeType === Node.DOCUMENT_NODE;
}
__name$15(isDocument, "isDocument");
function getOwnerWindow(element) {
	if (!canUseDOM) throw new Error("Cannot access window outside of the DOM");
	return getOwnerDocument(element).defaultView ?? window;
}
__name$15(getOwnerWindow, "getOwnerWindow");
function getOwnerDocument(element) {
	if (!canUseDOM) throw new Error("Cannot access document outside of the DOM");
	if (element && isDocument(element)) return element;
	return element?.ownerDocument ?? document;
}
__name$15(getOwnerDocument, "getOwnerDocument");
function getActiveElement(node, activeDescendant = false) {
	const { activeElement } = getOwnerDocument(node);
	if (!activeElement?.nodeName) return null;
	if (isFrame(activeElement) && activeElement.contentDocument) return getActiveElement(activeElement.contentDocument.body, activeDescendant);
	if (activeDescendant) {
		const id = activeElement.getAttribute("aria-activedescendant");
		if (id) {
			const element = getOwnerDocument(activeElement).getElementById(id);
			if (element) return element;
		}
	}
	return activeElement;
}
__name$15(getActiveElement, "getActiveElement");
function isDocumentOrShadowRoot(node) {
	return node.nodeType === Node.DOCUMENT_NODE || node.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "activeElement" in node;
}
__name$15(isDocumentOrShadowRoot, "isDocumentOrShadowRoot");
function getRootActiveElement(node) {
	const ownerDocument = getOwnerDocument(node);
	const rootNode = node.getRootNode();
	if (isDocumentOrShadowRoot(rootNode)) return rootNode.activeElement ?? ownerDocument.activeElement;
	return ownerDocument.activeElement;
}
__name$15(getRootActiveElement, "getRootActiveElement");
function isFrame(element) {
	return element.tagName === "IFRAME";
}
__name$15(isFrame, "isFrame");
function getTabbableCandidates(container, { acceptNode, position } = {}) {
	const nodes = [];
	const document2 = getOwnerDocument(container);
	const isUntabbableRadio = createUntabbableRadioCheck();
	const walker = document2.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, { acceptNode: /* @__PURE__ */ __name$15((node) => {
		if (node === position) return NodeFilter.FILTER_ACCEPT;
		return acceptNode ? acceptNode(node) : isTabbableCandidate(node) && !isUntabbableRadio(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	}, "acceptNode") });
	while (walker.nextNode()) nodes.push(walker.currentNode);
	return nodes;
}
__name$15(getTabbableCandidates, "getTabbableCandidates");
function getNextTabbableCandidates(candidates, element) {
	const nextCandidates = candidates.slice(candidates.findIndex((candidate) => candidate === element) + 1);
	if (!element || !isRadioInputElement(element)) return nextCandidates;
	return nextCandidates.filter((candidate) => !isRadioInputElement(candidate) || candidate.checked || !isInSameRadioGroup(candidate, element));
}
__name$15(getNextTabbableCandidates, "getNextTabbableCandidates");
function createUntabbableRadioCheck() {
	const skippedRadios = /* @__PURE__ */ new Set();
	const visitedRadios = /* @__PURE__ */ new Set();
	return /* @__PURE__ */ __name$15(function isUntabbableRadio(element) {
		if (isRadioInputElement(element) && !visitedRadios.has(element)) {
			const radioGroup = getRadioGroup(element);
			const checkedRadio = radioGroup.find((radio) => radio.checked && isTabbableCandidate(radio) && isVisible(radio) && !radio.closest("[inert]"));
			for (const radio of radioGroup) {
				visitedRadios.add(radio);
				if (checkedRadio && radio !== checkedRadio) skippedRadios.add(radio);
			}
		}
		return skippedRadios.has(element);
	}, "isUntabbableRadio");
}
__name$15(createUntabbableRadioCheck, "createUntabbableRadioCheck");
function isInSameRadioGroup(element, otherElement) {
	if (!isRadioInputElement(element) || !isRadioInputElement(otherElement)) return false;
	if (element === otherElement) return true;
	return element.name !== "" && element.name === otherElement.name && element.form === otherElement.form && element.getRootNode() === otherElement.getRootNode();
}
__name$15(isInSameRadioGroup, "isInSameRadioGroup");
function getRadioGroup(radio) {
	if (!radio.name) return [radio];
	const rootNode = radio.getRootNode();
	return Array.from(rootNode.querySelectorAll("input[type=\"radio\"]")).filter((otherRadio) => isInSameRadioGroup(otherRadio, radio));
}
__name$15(getRadioGroup, "getRadioGroup");
function isNode(target) {
	return target != null && typeof target.nodeType === "number";
}
__name$15(isNode, "isNode");
function isShadowRoot(node) {
	return node.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in node;
}
__name$15(isShadowRoot, "isShadowRoot");
function isDOMElement(node) {
	return node.nodeType === Node.ELEMENT_NODE;
}
__name$15(isDOMElement, "isDOMElement");
function isHTMLElement(element) {
	return "offsetParent" in element;
}
__name$15(isHTMLElement, "isHTMLElement");
function isSVGElement(element) {
	return "ownerSVGElement" in element;
}
__name$15(isSVGElement, "isSVGElement");
function isHTMLOrSVGElement(element) {
	return "offsetParent" in element || "ownerSVGElement" in element;
}
__name$15(isHTMLOrSVGElement, "isHTMLOrSVGElement");
function isFormElement(element) {
	return element?.tagName === "FORM";
}
__name$15(isFormElement, "isFormElement");
function isInputElement(element) {
	return element.tagName === "INPUT";
}
__name$15(isInputElement, "isInputElement");
function isRadioInputElement(element) {
	return element.tagName === "INPUT" && element.type === "radio";
}
__name$15(isRadioInputElement, "isRadioInputElement");
function isFieldsetDisabled(element) {
	return getFieldsets(element).some((fieldset) => fieldset.disabled);
}
__name$15(isFieldsetDisabled, "isFieldsetDisabled");
function getFieldsets(element) {
	const fieldsets = [];
	let fieldset = element?.closest("fieldset");
	while (fieldset) {
		if (!Array.from(fieldset.children).find((child) => child.tagName === "LEGEND")?.contains(element)) fieldsets.push(fieldset);
		fieldset = fieldset.parentElement?.closest("fieldset");
	}
	return fieldsets;
}
__name$15(getFieldsets, "getFieldsets");
function isTabbableCandidate(element) {
	const isHiddenInput = isInputElement(element) && element.type === "hidden";
	if (element.disabled || element.matches(":disabled") || element.hidden || isHiddenInput) return false;
	return element.tabIndex >= 0;
}
__name$15(isTabbableCandidate, "isTabbableCandidate");
function getTabbableEdges(container) {
	const candidates = getTabbableCandidates(container);
	return [findVisible(candidates, container), findVisible(candidates.reverse(), container)];
}
__name$15(getTabbableEdges, "getTabbableEdges");
function findVisible(elements, container) {
	const canUseCheckVisibility = typeof container.checkVisibility === "function" && container.checkVisibility({ checkVisibilityCSS: true });
	for (const element of elements) if (!(canUseCheckVisibility ? !element.checkVisibility({ checkVisibilityCSS: true }) : isHidden(element, { upTo: container }))) return element;
}
__name$15(findVisible, "findVisible");
function isVisible(element) {
	return element.checkVisibility?.({ checkVisibilityCSS: true }) ?? !isHidden(element, {});
}
__name$15(isVisible, "isVisible");
function isHidden(node, { upTo }) {
	const ownerWindow = getOwnerWindow(node);
	if (ownerWindow.getComputedStyle(node).visibility === "hidden") return true;
	while (node) {
		if (upTo !== void 0 && node === upTo) return false;
		if (ownerWindow.getComputedStyle(node).display === "none") return true;
		node = node.parentElement;
	}
	return false;
}
__name$15(isHidden, "isHidden");
function getRadixDataAttributes(component, part) {
	return { [`data-radix-${component + "-" + part}`]: "" };
}
__name$15(getRadixDataAttributes, "getRadixDataAttributes");
function queryRadixElement(component, part, element) {
	if (!element) return null;
	return element.querySelector(`[data-radix-${component}-${part}]`);
}
__name$15(queryRadixElement, "queryRadixElement");
function closestRadixElement(component, part, element) {
	if (!element) return null;
	return element.closest(`[data-radix-${component}-${part}]`);
}
__name$15(closestRadixElement, "closestRadixElement");
//#endregion
//#region node_modules/@radix-ui/react-context/dist/index.mjs
var __defProp$14 = Object.defineProperty;
var __name$14 = (target, value) => __defProp$14(target, "name", {
	value,
	configurable: true
});
// @__NO_SIDE_EFFECTS__
function createContext2(rootComponentName, defaultContext) {
	const Context = import_react.createContext(defaultContext);
	Context.displayName = rootComponentName + "Context";
	const Provider = /* @__PURE__ */ __name$14((props) => {
		const { children, ...context } = props;
		const value = import_react.useMemo(() => context, Object.values(context));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, {
			value,
			children
		});
	}, "Provider");
	Provider.displayName = rootComponentName + "Provider";
	function useContext2(consumerName, options = {}) {
		const { optional = false } = options;
		const context = import_react.useContext(Context);
		if (context) return context;
		if (defaultContext !== void 0) return defaultContext;
		if (optional) return void 0;
		throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
	}
	__name$14(useContext2, "useContext");
	return [Provider, useContext2];
}
__name$14(createContext2, "createContext");
// @__NO_SIDE_EFFECTS__
function createContextScope(scopeName, createContextScopeDeps = []) {
	let defaultContexts = [];
	function createContext3(rootComponentName, defaultContext) {
		const BaseContext = import_react.createContext(defaultContext);
		BaseContext.displayName = rootComponentName + "Context";
		const index = defaultContexts.length;
		defaultContexts = [...defaultContexts, defaultContext];
		const Provider = /* @__PURE__ */ __name$14((props) => {
			const { scope, children, ...context } = props;
			const Context = scope?.[scopeName]?.[index] || BaseContext;
			const value = import_react.useMemo(() => context, Object.values(context));
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, {
				value,
				children
			});
		}, "Provider");
		Provider.displayName = rootComponentName + "Provider";
		function useContext2(consumerName, scope, options = {}) {
			const { optional = false } = options;
			const Context = scope?.[scopeName]?.[index] || BaseContext;
			const context = import_react.useContext(Context);
			if (context) return context;
			if (defaultContext !== void 0) return defaultContext;
			if (optional) return void 0;
			throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
		}
		__name$14(useContext2, "useContext");
		return [Provider, useContext2];
	}
	__name$14(createContext3, "createContext");
	const createScope = /* @__PURE__ */ __name$14(() => {
		const scopeContexts = defaultContexts.map((defaultContext) => {
			return import_react.createContext(defaultContext);
		});
		return /* @__PURE__ */ __name$14(function useScope(scope) {
			const contexts = scope?.[scopeName] || scopeContexts;
			return import_react.useMemo(() => ({ [`__scope${scopeName}`]: {
				...scope,
				[scopeName]: contexts
			} }), [scope, contexts]);
		}, "useScope");
	}, "createScope");
	createScope.scopeName = scopeName;
	return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
__name$14(createContextScope, "createContextScope");
function composeContextScopes(...scopes) {
	const baseScope = scopes[0];
	if (scopes.length === 1) return baseScope;
	const createScope = /* @__PURE__ */ __name$14(() => {
		const scopeHooks = scopes.map((createScope2) => ({
			useScope: createScope2(),
			scopeName: createScope2.scopeName
		}));
		return /* @__PURE__ */ __name$14(function useComposedScopes(overrideScopes) {
			const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
				const currentScope = useScope(overrideScopes)[`__scope${scopeName}`];
				return {
					...nextScopes2,
					...currentScope
				};
			}, {});
			return import_react.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
		}, "useComposedScopes");
	}, "createScope");
	createScope.scopeName = baseScope.scopeName;
	return createScope;
}
__name$14(composeContextScopes, "composeContextScopes");
//#endregion
//#region node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var useLayoutEffect2 = canUseDOM ? import_react.useLayoutEffect : () => {};
//#endregion
//#region node_modules/@radix-ui/react-id/dist/index.mjs
var __defProp$13 = Object.defineProperty;
var __name$13 = (target, value) => __defProp$13(target, "name", {
	value,
	configurable: true
});
var useReactId = import_react[" useId ".trim().toString()];
var count = 0;
function useIdModern(deterministicId) {
	const id = useReactId();
	return deterministicId || `radix-${id}`;
}
__name$13(useIdModern, "useIdModern");
function useIdLegacy(deterministicId) {
	const [id, setId] = import_react.useState(void 0);
	useLayoutEffect2(() => {
		if (!deterministicId) setId((reactId) => reactId ?? String(count++));
	}, [deterministicId]);
	return deterministicId || (id ? `radix-${id}` : "");
}
__name$13(useIdLegacy, "useIdLegacy");
var useId = typeof useReactId === "function" ? useIdModern : useIdLegacy;
//#endregion
//#region node_modules/@radix-ui/utils/dist/warning.mjs
var __defProp$12 = Object.defineProperty;
var __name$12 = (target, value) => __defProp$12(target, "name", {
	value,
	configurable: true
});
function warning(condition, message) {}
__name$12(warning, "warning");
//#endregion
//#region node_modules/@radix-ui/react-use-effect-event/dist/index.mjs
var __defProp$11 = Object.defineProperty;
var __name$11 = (target, value) => __defProp$11(target, "name", {
	value,
	configurable: true
});
var useReactEffectEvent = import_react[" useEffectEvent ".trim().toString()];
var useReactInsertionEffect$1 = import_react[" useInsertionEffect ".trim().toString()];
function useEffectEvent(callback) {
	if (typeof useReactEffectEvent === "function") return useReactEffectEvent(callback);
	const ref = import_react.useRef(() => {
		throw new Error("Cannot call an event handler while rendering.");
	});
	if (typeof useReactInsertionEffect$1 === "function") useReactInsertionEffect$1(() => {
		ref.current = callback;
	});
	else useLayoutEffect2(() => {
		ref.current = callback;
	});
	return import_react.useMemo(() => ((...args) => ref.current?.(...args)), []);
}
__name$11(useEffectEvent, "useEffectEvent");
//#endregion
//#region node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var __defProp$10 = Object.defineProperty;
var __name$10 = (target, value) => __defProp$10(target, "name", {
	value,
	configurable: true
});
var useInsertionEffect = import_react[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
function useControllableState({ prop, defaultProp, onChange = /* @__PURE__ */ __name$10(() => {}, "onChange"), caller }) {
	const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
		defaultProp,
		onChange
	});
	const isControlled = prop !== void 0;
	return [isControlled ? prop : uncontrolledProp, import_react.useCallback((nextValue) => {
		if (isControlled) {
			const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
			if (value2 !== prop) onChangeRef.current?.(value2);
		} else setUncontrolledProp(nextValue);
	}, [
		isControlled,
		prop,
		setUncontrolledProp,
		onChangeRef
	])];
}
__name$10(useControllableState, "useControllableState");
function useUncontrolledState({ defaultProp, onChange }) {
	const [value, setValue] = import_react.useState(defaultProp);
	const prevValueRef = import_react.useRef(value);
	const onChangeRef = import_react.useRef(onChange);
	useInsertionEffect(() => {
		onChangeRef.current = onChange;
	}, [onChange]);
	import_react.useEffect(() => {
		if (prevValueRef.current !== value) {
			onChangeRef.current?.(value);
			prevValueRef.current = value;
		}
	}, [value, prevValueRef]);
	return [
		value,
		setValue,
		onChangeRef
	];
}
__name$10(useUncontrolledState, "useUncontrolledState");
function isFunction(value) {
	return typeof value === "function";
}
__name$10(isFunction, "isFunction");
var SYNC_STATE = Symbol("RADIX:SYNC_STATE");
function useControllableStateReducer(reducer, userArgs, initialArg, init) {
	const { prop: controlledState, defaultProp, onChange: onChangeProp, caller } = userArgs;
	const isControlled = controlledState !== void 0;
	const onChange = useEffectEvent(onChangeProp);
	const args = [{
		...initialArg,
		state: defaultProp
	}];
	if (init) args.push(init);
	const [internalState, dispatch] = import_react.useReducer((state2, action) => {
		if (action.type === SYNC_STATE) return {
			...state2,
			state: action.state
		};
		const next = reducer(state2, action);
		if (isControlled && !Object.is(next.state, state2.state)) onChange(next.state);
		return next;
	}, ...args);
	const uncontrolledState = internalState.state;
	const prevValueRef = import_react.useRef(uncontrolledState);
	import_react.useEffect(() => {
		if (prevValueRef.current !== uncontrolledState) {
			prevValueRef.current = uncontrolledState;
			if (!isControlled) onChange(uncontrolledState);
		}
	}, [
		uncontrolledState,
		prevValueRef,
		isControlled
	]);
	const state = import_react.useMemo(() => {
		if (controlledState !== void 0) return {
			...internalState,
			state: controlledState
		};
		return internalState;
	}, [internalState, controlledState]);
	import_react.useEffect(() => {
		if (isControlled && !Object.is(controlledState, internalState.state)) dispatch({
			type: SYNC_STATE,
			state: controlledState
		});
	}, [
		controlledState,
		internalState.state,
		isControlled
	]);
	return [state, dispatch];
}
__name$10(useControllableStateReducer, "useControllableStateReducer");
//#endregion
//#region node_modules/@radix-ui/react-primitive/dist/index.mjs
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
var __defProp$9 = Object.defineProperty;
var __name$9 = (target, value) => __defProp$9(target, "name", {
	value,
	configurable: true
});
var Primitive = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((primitive, node) => {
	const Slot = /* @__PURE__ */ createSlot(`Primitive.${node}`);
	const Node = import_react.forwardRef((props, forwardedRef) => {
		const { asChild, ...primitiveProps } = props;
		const Comp = asChild ? Slot : node;
		if (typeof window !== "undefined") window[Symbol.for("radix-ui")] = true;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
			...primitiveProps,
			ref: forwardedRef
		});
	});
	Node.displayName = `Primitive.${node}`;
	return {
		...primitive,
		[node]: Node
	};
}, {});
function dispatchDiscreteCustomEvent(target, event) {
	if (target) import_react_dom.flushSync(() => target.dispatchEvent(event));
}
__name$9(dispatchDiscreteCustomEvent, "dispatchDiscreteCustomEvent");
//#endregion
//#region node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
var __defProp$8 = Object.defineProperty;
var __name$8 = (target, value) => __defProp$8(target, "name", {
	value,
	configurable: true
});
var useReactInsertionEffect = import_react[" useInsertionEffect ".trim().toString()];
function useCallbackRef$1(callback) {
	const callbackRef = import_react.useRef(callback);
	if (typeof useReactInsertionEffect === "function") useReactInsertionEffect(() => {
		callbackRef.current = callback;
	});
	else useLayoutEffect2(() => {
		callbackRef.current = callback;
	});
	return import_react.useMemo(() => ((...args) => callbackRef.current?.(...args)), []);
}
__name$8(useCallbackRef$1, "useCallbackRef");
//#endregion
//#region node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
var __defProp$7 = Object.defineProperty;
var __name$7 = (target, value) => __defProp$7(target, "name", {
	value,
	configurable: true
});
var [createDismissableLayerProviderContext, createDismissableLayerScope] = /* @__PURE__ */ createContextScope("DismissableLayer");
var [DismissableLayerProviderContextProvider, useDismissableLayerProviderContext] = createDismissableLayerProviderContext("DismissableLayerProvider", { onInertElementsAdded: /* @__PURE__ */ __name$7(() => void 0, "onInertElementsAdded") });
var CONTEXT_UPDATE = "dismissableLayer.update";
var POINTER_DOWN_OUTSIDE = "dismissableLayer.pointerDownOutside";
var FOCUS_OUTSIDE = "dismissableLayer.focusOutside";
var originalBodyPointerEvents;
var DismissableLayerContext = import_react.createContext({
	layers: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set(),
	inertCallbacks: /* @__PURE__ */ new Map(),
	dismissableSurfaces: /* @__PURE__ */ new Set(),
	parentLayerRefs: /* @__PURE__ */ new WeakMap()
});
var ParentLayerContext = import_react.createContext(null);
var bodyPointerEventsObserver = null;
var DismissableLayer = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$7(function DismissableLayer2(props, forwardedRef) {
	const { disableOutsidePointerEvents = false, deferPointerDownOutside = false, onEscapeKeyDown, onPointerDownOutside, onFocusOutside, onInteractOutside, onDismiss, __scopeDismissableLayer, ...layerProps } = props;
	const context = import_react.useContext(DismissableLayerContext);
	const parentLayerRef = import_react.useContext(ParentLayerContext);
	const [node, setNode] = import_react.useState(null);
	const nodeRef = import_react.useRef(null);
	const ownerDocument = canUseDOM ? getOwnerDocument(node) : void 0;
	const [, force] = import_react.useState({});
	const composedRefs = useComposedRefs(forwardedRef, setNode, nodeRef);
	const layers = Array.from(context.layers);
	const highestLayerWithOutsidePointerEventsDisabledIndex = Math.max(-1, ...Array.from(context.layersWithOutsidePointerEventsDisabled, (layer) => layers.indexOf(layer)));
	const index = node ? layers.indexOf(node) : -1;
	const isBodyPointerEventsDisabled = context.layersWithOutsidePointerEventsDisabled.size > 0 || disableOutsidePointerEvents;
	const isPointerEventsEnabled = index >= highestLayerWithOutsidePointerEventsDisabledIndex;
	const isDeferredPointerDownOutsideRef = import_react.useRef(false);
	const pointerDownOutside = usePointerDownOutside((event) => {
		onPointerDownOutside?.(event);
		onInteractOutside?.(event);
		if (!event.defaultPrevented) onDismiss?.();
	}, {
		ownerDocument,
		deferPointerDownOutside,
		isDeferredPointerDownOutsideRef,
		dismissableSurfaces: context.dismissableSurfaces,
		shouldHandlePointerDownOutside: import_react.useCallback((event) => {
			if (!isNode(event.composedPath()[0] ?? event.target)) return false;
			const isPointerDownOnBranch = [...context.branches].some((branch) => isEventWithinElement(event, branch));
			return isPointerEventsEnabled && !isPointerDownOnBranch;
		}, [context.branches, isPointerEventsEnabled])
	});
	const isMountingRef = import_react.useRef(true);
	import_react.useEffect(() => {
		isMountingRef.current = true;
		const timerId = window.setTimeout(() => {
			isMountingRef.current = false;
		}, 0);
		return () => window.clearTimeout(timerId);
	}, []);
	const focusOutside = useFocusOutside((event) => {
		if (deferPointerDownOutside && isDeferredPointerDownOutsideRef.current) return;
		const target = event.target;
		if ([...context.branches].some((branch) => branch.contains(target))) return;
		if (isMountingRef.current && isInsideAncestorLayer(context.parentLayerRefs, parentLayerRef, target)) return;
		onFocusOutside?.(event);
		onInteractOutside?.(event);
		if (!event.defaultPrevented) onDismiss?.();
	}, ownerDocument);
	const handleKeyDown = useCallbackRef$1((event) => {
		if (event.key !== "Escape") return;
		if (event.isComposing || event.keyCode === 229) return;
		const activeLayers = Array.from(context.layers);
		if (!(node != null && activeLayers[activeLayers.length - 1] === node)) return;
		onEscapeKeyDown?.(event);
		if (!event.defaultPrevented && onDismiss) {
			event.preventDefault();
			onDismiss();
		}
	});
	import_react.useEffect(() => {
		if (!node || !ownerDocument) return;
		ownerDocument.addEventListener("keydown", handleKeyDown, { capture: true });
		return () => ownerDocument.removeEventListener("keydown", handleKeyDown, { capture: true });
	}, [
		ownerDocument,
		node,
		handleKeyDown
	]);
	const { onInertElementsAdded } = useDismissableLayerProviderContext("DismissableLayer", __scopeDismissableLayer);
	import_react.useEffect(() => {
		if (!node || !ownerDocument) return;
		if (disableOutsidePointerEvents) {
			if (context.layersWithOutsidePointerEventsDisabled.size === 0) {
				originalBodyPointerEvents = ownerDocument.body.style.pointerEvents;
				ownerDocument.body.style.pointerEvents = "none";
				bodyPointerEventsObserver = observeBodyPointerEvents(ownerDocument, context);
			}
			context.layersWithOutsidePointerEventsDisabled.add(node);
			context.inertCallbacks.set(node, onInertElementsAdded);
		}
		addLayer(context, node, parentLayerRef);
		dispatchUpdate();
		return () => {
			if (disableOutsidePointerEvents) {
				context.layersWithOutsidePointerEventsDisabled.delete(node);
				context.inertCallbacks.delete(node);
				if (context.layersWithOutsidePointerEventsDisabled.size === 0) {
					ownerDocument.body.style.pointerEvents = originalBodyPointerEvents;
					bodyPointerEventsObserver?.disconnect();
					bodyPointerEventsObserver = null;
				}
			}
		};
	}, [
		node,
		ownerDocument,
		disableOutsidePointerEvents,
		context,
		parentLayerRef,
		onInertElementsAdded
	]);
	import_react.useEffect(() => {
		return () => {
			if (!node) return;
			context.layers.delete(node);
			context.layersWithOutsidePointerEventsDisabled.delete(node);
			context.parentLayerRefs.delete(node);
			context.inertCallbacks.delete(node);
			dispatchUpdate();
		};
	}, [node, context]);
	import_react.useEffect(() => {
		const handleUpdate = /* @__PURE__ */ __name$7(() => force({}), "handleUpdate");
		document.addEventListener(CONTEXT_UPDATE, handleUpdate);
		return () => {
			document.removeEventListener(CONTEXT_UPDATE, handleUpdate);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParentLayerContext.Provider, {
		value: nodeRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			...layerProps,
			ref: composedRefs,
			style: {
				pointerEvents: isBodyPointerEventsDisabled ? isPointerEventsEnabled ? "auto" : "none" : void 0,
				...props.style
			},
			onFocusCapture: composeEventHandlers(props.onFocusCapture, focusOutside.onFocusCapture),
			onBlurCapture: composeEventHandlers(props.onBlurCapture, focusOutside.onBlurCapture),
			onPointerDownCapture: composeEventHandlers(props.onPointerDownCapture, pointerDownOutside.onPointerDownCapture)
		})
	});
}, "DismissableLayer"));
function addLayer(context, layer, parentLayerRef) {
	if (parentLayerRef) context.parentLayerRefs.set(layer, parentLayerRef);
	if (context.layers.has(layer)) return;
	const layers = [...context.layers];
	const firstNestedLayerIndex = layers.findIndex((otherLayer) => isNestedLayer(context.parentLayerRefs, otherLayer, layer));
	if (firstNestedLayerIndex === -1) {
		context.layers.add(layer);
		return;
	}
	layers.splice(firstNestedLayerIndex, 0, layer);
	context.layers.clear();
	for (const orderedLayer of layers) context.layers.add(orderedLayer);
}
__name$7(addLayer, "addLayer");
function isInsideAncestorLayer(parentLayerRefs, parentLayerRef, target) {
	let ancestorLayer = parentLayerRef?.current;
	while (ancestorLayer) {
		if (ancestorLayer.contains(target)) return true;
		ancestorLayer = parentLayerRefs.get(ancestorLayer)?.current;
	}
	return false;
}
__name$7(isInsideAncestorLayer, "isInsideAncestorLayer");
function isNestedLayer(parentLayerRefs, layer, ancestorLayer) {
	let parentLayer = parentLayerRefs.get(layer)?.current;
	while (parentLayer) {
		if (parentLayer === ancestorLayer) return true;
		parentLayer = parentLayerRefs.get(parentLayer)?.current;
	}
	return false;
}
__name$7(isNestedLayer, "isNestedLayer");
var DismissableLayerBranch = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$7(function DismissableLayerBranch2(props, forwardedRef) {
	const context = import_react.useContext(DismissableLayerContext);
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	import_react.useEffect(() => {
		const node = ref.current;
		if (node) {
			context.branches.add(node);
			return () => {
				context.branches.delete(node);
			};
		}
	}, [context.branches]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		...props,
		ref: composedRefs
	});
}, "DismissableLayerBranch"));
var NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS = /* @__PURE__ */ __name$7(() => {}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function useDismissableLayerSurface() {
	const context = import_react.useContext(DismissableLayerContext);
	const [node, setNode] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!node) return;
		context.dismissableSurfaces.add(node);
		node.addEventListener("click", NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS);
		return () => {
			context.dismissableSurfaces.delete(node);
			node.removeEventListener("click", NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS);
		};
	}, [node, context.dismissableSurfaces]);
	return setNode;
}
__name$7(useDismissableLayerSurface, "useDismissableLayerSurface");
var IS_TRUE = /* @__PURE__ */ __name$7(() => true, "IS_TRUE");
function usePointerDownOutside(onPointerDownOutside, args) {
	const { ownerDocument: ownerDocumentProp, deferPointerDownOutside = false, isDeferredPointerDownOutsideRef, dismissableSurfaces, shouldHandlePointerDownOutside = IS_TRUE } = args;
	const handlePointerDownOutside = useCallbackRef$1(onPointerDownOutside);
	const isPointerInsideReactTreeRef = import_react.useRef(false);
	const isPointerDownOutsideRef = import_react.useRef(false);
	const interceptedOutsideInteractionEventsRef = import_react.useRef(/* @__PURE__ */ new Map());
	const handleClickRef = import_react.useRef((_event) => {});
	import_react.useEffect(() => {
		const ownerDocument = ownerDocumentProp ?? getOwnerDocument(null);
		let isListening = true;
		let outsidePointerId = null;
		const timers = /* @__PURE__ */ new Set();
		function resetOutsideInteraction() {
			outsidePointerId = null;
			isPointerDownOutsideRef.current = false;
			isDeferredPointerDownOutsideRef.current = false;
			interceptedOutsideInteractionEventsRef.current.clear();
		}
		__name$7(resetOutsideInteraction, "resetOutsideInteraction");
		function isOutsideInteractionIntercepted() {
			return Array.from(interceptedOutsideInteractionEventsRef.current.values()).some(Boolean);
		}
		__name$7(isOutsideInteractionIntercepted, "isOutsideInteractionIntercepted");
		function handleInteractionCapture(event) {
			if (!isPointerDownOutsideRef.current) return;
			if (![...dismissableSurfaces].some((surface) => isEventWithinElement(event, surface))) interceptedOutsideInteractionEventsRef.current.set(event.type, true);
			if (event.type === "click") {
				const timerId2 = window.setTimeout(() => {
					timers.delete(timerId2);
					if (isPointerDownOutsideRef.current) handleClickRef.current(event);
				}, 0);
				timers.add(timerId2);
			}
		}
		__name$7(handleInteractionCapture, "handleInteractionCapture");
		function handleInteractionBubble(event) {
			if (isPointerDownOutsideRef.current) interceptedOutsideInteractionEventsRef.current.set(event.type, false);
		}
		__name$7(handleInteractionBubble, "handleInteractionBubble");
		const handlePointerDown = /* @__PURE__ */ __name$7((event) => {
			if ((event.composedPath()[0] ?? event.target) && !isPointerInsideReactTreeRef.current) {
				let handleAndDispatchPointerDownOutsideEvent2 = function() {
					ownerDocument.removeEventListener("click", handleClickRef.current);
					const wasOutsideInteractionIntercepted = isOutsideInteractionIntercepted();
					resetOutsideInteraction();
					if (!wasOutsideInteractionIntercepted) handleAndDispatchCustomEvent(POINTER_DOWN_OUTSIDE, handlePointerDownOutside, eventDetail, { discrete: true });
				};
				__name$7(handleAndDispatchPointerDownOutsideEvent2, "handleAndDispatchPointerDownOutsideEvent");
				if (!shouldHandlePointerDownOutside(event)) {
					ownerDocument.removeEventListener("click", handleClickRef.current);
					resetOutsideInteraction();
					isPointerInsideReactTreeRef.current = false;
					return;
				}
				const eventDetail = { originalEvent: event };
				outsidePointerId = event.pointerId;
				isPointerDownOutsideRef.current = true;
				isDeferredPointerDownOutsideRef.current = deferPointerDownOutside && event.button === 0;
				interceptedOutsideInteractionEventsRef.current.clear();
				if (!deferPointerDownOutside || event.button !== 0) handleAndDispatchPointerDownOutsideEvent2();
				else {
					ownerDocument.removeEventListener("click", handleClickRef.current);
					handleClickRef.current = (event2) => {
						if (event2.isTrusted) {
							handleAndDispatchPointerDownOutsideEvent2();
							return;
						}
						queueMicrotask(() => {
							if (isListening && isPointerDownOutsideRef.current) handleAndDispatchPointerDownOutsideEvent2();
						});
					};
					ownerDocument.addEventListener("click", handleClickRef.current, { once: true });
				}
			} else {
				ownerDocument.removeEventListener("click", handleClickRef.current);
				resetOutsideInteraction();
			}
			isPointerInsideReactTreeRef.current = false;
		}, "handlePointerDown");
		const handlePointerCancel = /* @__PURE__ */ __name$7((event) => {
			if (!isPointerDownOutsideRef.current || event.pointerId !== outsidePointerId) return;
			ownerDocument.removeEventListener("click", handleClickRef.current);
			resetOutsideInteraction();
		}, "handlePointerCancel");
		ownerDocument.addEventListener("pointercancel", handlePointerCancel, true);
		const outsideInteractionEvents = [
			"pointerup",
			"mousedown",
			"mouseup",
			"touchstart",
			"touchend",
			"click"
		];
		for (const eventName of outsideInteractionEvents) {
			ownerDocument.addEventListener(eventName, handleInteractionCapture, true);
			ownerDocument.addEventListener(eventName, handleInteractionBubble);
		}
		const timerId = window.setTimeout(() => {
			timers.delete(timerId);
			ownerDocument.addEventListener("pointerdown", handlePointerDown);
		}, 0);
		timers.add(timerId);
		return () => {
			isListening = false;
			resetOutsideInteraction();
			for (const timerId2 of timers) window.clearTimeout(timerId2);
			ownerDocument.removeEventListener("pointerdown", handlePointerDown);
			ownerDocument.removeEventListener("pointercancel", handlePointerCancel, true);
			ownerDocument.removeEventListener("click", handleClickRef.current);
			for (const eventName of outsideInteractionEvents) {
				ownerDocument.removeEventListener(eventName, handleInteractionCapture, true);
				ownerDocument.removeEventListener(eventName, handleInteractionBubble);
			}
		};
	}, [
		ownerDocumentProp,
		handlePointerDownOutside,
		deferPointerDownOutside,
		isDeferredPointerDownOutsideRef,
		dismissableSurfaces,
		shouldHandlePointerDownOutside
	]);
	return { onPointerDownCapture: /* @__PURE__ */ __name$7(() => isPointerInsideReactTreeRef.current = true, "onPointerDownCapture") };
}
__name$7(usePointerDownOutside, "usePointerDownOutside");
function useFocusOutside(onFocusOutside, ownerDocumentProp) {
	const handleFocusOutside = useCallbackRef$1(onFocusOutside);
	const isFocusInsideReactTreeRef = import_react.useRef(false);
	const lastFocusedBeforeWindowBlurRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const ownerDocument = ownerDocumentProp ?? getOwnerDocument(null);
		const ownerWindow = getOwnerWindow(ownerDocument);
		let clearLastFocusedTimer;
		const handleFocus = /* @__PURE__ */ __name$7((event) => {
			if (event.target && !isFocusInsideReactTreeRef.current && event.target !== lastFocusedBeforeWindowBlurRef.current) handleAndDispatchCustomEvent(FOCUS_OUTSIDE, handleFocusOutside, { originalEvent: event }, { discrete: false });
		}, "handleFocus");
		ownerDocument.addEventListener("focusin", handleFocus);
		const handleWindowBlur = /* @__PURE__ */ __name$7(() => {
			if (clearLastFocusedTimer !== void 0) {
				ownerWindow.clearTimeout(clearLastFocusedTimer);
				clearLastFocusedTimer = void 0;
			}
			lastFocusedBeforeWindowBlurRef.current = ownerDocument.activeElement;
		}, "handleWindowBlur");
		const handleWindowFocus = /* @__PURE__ */ __name$7(() => {
			if (clearLastFocusedTimer !== void 0) ownerWindow.clearTimeout(clearLastFocusedTimer);
			clearLastFocusedTimer = ownerWindow.setTimeout(() => {
				lastFocusedBeforeWindowBlurRef.current = null;
				clearLastFocusedTimer = void 0;
			}, 0);
		}, "handleWindowFocus");
		ownerWindow.addEventListener("blur", handleWindowBlur);
		ownerWindow.addEventListener("focus", handleWindowFocus);
		return () => {
			ownerDocument.removeEventListener("focusin", handleFocus);
			ownerWindow.removeEventListener("blur", handleWindowBlur);
			ownerWindow.removeEventListener("focus", handleWindowFocus);
			if (clearLastFocusedTimer !== void 0) ownerWindow.clearTimeout(clearLastFocusedTimer);
			lastFocusedBeforeWindowBlurRef.current = null;
		};
	}, [ownerDocumentProp, handleFocusOutside]);
	return {
		onFocusCapture: /* @__PURE__ */ __name$7(() => isFocusInsideReactTreeRef.current = true, "onFocusCapture"),
		onBlurCapture: /* @__PURE__ */ __name$7(() => isFocusInsideReactTreeRef.current = false, "onBlurCapture")
	};
}
__name$7(useFocusOutside, "useFocusOutside");
function isEventWithinElement(event, element) {
	const path = event.composedPath();
	if (path.length > 0) return path.includes(element);
	return isNode(event.target) && element.contains(event.target);
}
__name$7(isEventWithinElement, "isEventWithinElement");
function dispatchUpdate() {
	const event = new CustomEvent(CONTEXT_UPDATE);
	document.dispatchEvent(event);
}
__name$7(dispatchUpdate, "dispatchUpdate");
function handleAndDispatchCustomEvent(name, handler, detail, { discrete }) {
	const target = detail.originalEvent.target;
	const event = new CustomEvent(name, {
		bubbles: false,
		cancelable: true,
		detail
	});
	if (handler) target.addEventListener(name, handler, { once: true });
	if (discrete) dispatchDiscreteCustomEvent(target, event);
	else target.dispatchEvent(event);
}
__name$7(handleAndDispatchCustomEvent, "handleAndDispatchCustomEvent");
function observeBodyPointerEvents(ownerDocument, context) {
	const body = ownerDocument.body;
	const observer = new MutationObserver((mutations) => {
		const addedNodes = /* @__PURE__ */ new Set();
		for (const mutation of mutations) for (const addedNode of mutation.addedNodes) if (isAnyElement(addedNode) && isStylableElement(addedNode) && (addedNode.style.pointerEvents === "" || addedNode.style.pointerEvents === "inherit")) addedNodes.add(addedNode);
		if (addedNodes.size === 0) return;
		const disabledLayers = [...context.layers].filter((layer) => context.layersWithOutsidePointerEventsDisabled.has(layer));
		const topLayer = disabledLayers[disabledLayers.length - 1];
		(topLayer ? context.inertCallbacks.get(topLayer) : void 0)?.(addedNodes);
	});
	observer.observe(body, { childList: true });
	return observer;
}
__name$7(observeBodyPointerEvents, "observeBodyPointerEvents");
function isAnyElement(node) {
	const view = node.ownerDocument?.defaultView;
	return view ? node instanceof view.Element : node instanceof Element;
}
__name$7(isAnyElement, "isAnyElement");
function isStylableElement(node) {
	return "style" in node && node.style != null && typeof node.style === "object";
}
__name$7(isStylableElement, "isStylableElement");
//#endregion
//#region node_modules/@radix-ui/utils/dist/array.mjs
var __defProp$6 = Object.defineProperty;
var __name$6 = (target, value) => __defProp$6(target, "name", {
	value,
	configurable: true
});
function arrayRemove(array, item) {
	const copy = [...array];
	const index = copy.indexOf(item);
	if (index !== -1) copy.splice(index, 1);
	return copy;
}
__name$6(arrayRemove, "arrayRemove");
function arrayInsert(array, item, index) {
	return [
		...array.slice(0, index),
		item,
		...array.slice(index)
	];
}
__name$6(arrayInsert, "arrayInsert");
function wrapArray(array, index) {
	if (!Number.isInteger(index) || index < 0) return [...array];
	return array.map((_, r) => array[(index + r) % array.length]);
}
__name$6(wrapArray, "wrapArray");
//#endregion
//#region node_modules/@radix-ui/react-focus-scope/dist/index.mjs
var __defProp$5 = Object.defineProperty;
var __name$5 = (target, value) => __defProp$5(target, "name", {
	value,
	configurable: true
});
var AUTOFOCUS_ON_MOUNT = "focusScope.autoFocusOnMount";
var AUTOFOCUS_ON_UNMOUNT = "focusScope.autoFocusOnUnmount";
var EVENT_OPTIONS = {
	bubbles: false,
	cancelable: true
};
var ParentFocusScopeContext = import_react.createContext(null);
ParentFocusScopeContext.displayName = "ParentFocusScopeContext";
var TabBoundaryContext = import_react.createContext(null);
TabBoundaryContext.displayName = "FocusScopeTabBoundaryContext";
var FocusScope = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$5(function FocusScope2(props, forwardedRef) {
	const { loop = false, trapped = false, branches, onMountAutoFocus: onMountAutoFocusProp, onUnmountAutoFocus: onUnmountAutoFocusProp, ...scopeProps } = props;
	const [container, setContainer] = import_react.useState(null);
	const onMountAutoFocus = useCallbackRef$1(onMountAutoFocusProp);
	const onUnmountAutoFocus = useCallbackRef$1(onUnmountAutoFocusProp);
	const lastFocusedElementRef = import_react.useRef(null);
	const unmountTimerRef = import_react.useRef(void 0);
	const composedRefs = useComposedRefs(forwardedRef, setContainer);
	const branchesRef = import_react.useRef(branches);
	import_react.useEffect(() => {
		branchesRef.current = branches;
	});
	const isTargetInScope = import_react.useCallback((target) => {
		if (!target) return false;
		if (container?.contains(target)) return true;
		const branches2 = branchesRef.current;
		if (!branches2) return false;
		return branches2.some((branch) => branch.contains(target));
	}, [container]);
	const focusScope = import_react.useRef({
		paused: false,
		pause() {
			this.paused = true;
		},
		resume() {
			this.paused = false;
		}
	}).current;
	const parentTabBoundary = import_react.useContext(TabBoundaryContext);
	const parentMountState = import_react.useContext(ParentFocusScopeContext);
	const mountState = import_react.useRef({
		isMounted: false,
		pendingNestedMounts: /* @__PURE__ */ new Set()
	}).current;
	import_react.useEffect(() => {
		if (!trapped || !container) return;
		let isRestoringFocus = false;
		function restoreFocus() {
			if (isRestoringFocus) return;
			isRestoringFocus = true;
			try {
				focus(lastFocusedElementRef.current, { select: true });
			} finally {
				isRestoringFocus = false;
			}
		}
		__name$5(restoreFocus, "restoreFocus");
		const eventsHandledInRoot = /* @__PURE__ */ new WeakSet();
		function handleFocusIn(event) {
			eventsHandledInRoot.add(event);
			if (focusScope.paused || !container) return;
			const target = event.target;
			if (isTargetInScope(target)) lastFocusedElementRef.current = target;
			else restoreFocus();
		}
		__name$5(handleFocusIn, "handleFocusIn");
		function handleFocusOut(event) {
			if (focusScope.paused || !container) return;
			const relatedTarget = event.relatedTarget;
			if (relatedTarget === null) return;
			if (!isTargetInScope(relatedTarget)) restoreFocus();
		}
		__name$5(handleFocusOut, "handleFocusOut");
		function handleMutations(mutations) {
			if (!container) return;
			if (getRootActiveElement(container) !== getOwnerDocument(container).body) return;
			if (isTargetInScope(lastFocusedElementRef.current)) return;
			for (const mutation of mutations) if (mutation.removedNodes.length > 0) {
				focus(container);
				return;
			}
		}
		__name$5(handleMutations, "handleMutations");
		function handleDocumentFocusIn(event) {
			if (!eventsHandledInRoot.has(event)) handleFocusIn(event);
		}
		__name$5(handleDocumentFocusIn, "handleDocumentFocusIn");
		const rootNode = getRootNode(container);
		const ownerDocument = getOwnerDocument(container);
		rootNode.addEventListener("focusin", handleFocusIn);
		rootNode.addEventListener("focusout", handleFocusOut);
		if (rootNode !== ownerDocument) ownerDocument.addEventListener("focusin", handleDocumentFocusIn);
		const mutationObserver = new MutationObserver(handleMutations);
		mutationObserver.observe(container, {
			childList: true,
			subtree: true
		});
		return () => {
			rootNode.removeEventListener("focusin", handleFocusIn);
			rootNode.removeEventListener("focusout", handleFocusOut);
			ownerDocument.removeEventListener("focusin", handleDocumentFocusIn);
			mutationObserver.disconnect();
		};
	}, [
		trapped,
		container,
		focusScope.paused,
		isTargetInScope
	]);
	import_react.useEffect(() => {
		let unmount;
		function mount(parentMount) {
			const focusedElementBeforeMount = parentMount ? parentMount.focusedElementBeforeMount : getRootActiveElement(container ?? getOwnerDocument(container));
			if (container) unmount = mountFocusScope(container, focusedElementBeforeMount, Boolean(parentMount));
			mountState.isMounted = true;
			for (const mountNestedScope of mountState.pendingNestedMounts) mountNestedScope({ focusedElementBeforeMount });
			mountState.pendingNestedMounts.clear();
		}
		__name$5(mount, "mount");
		function mountFocusScope(container2, focusedElementBeforeMount, isMountingWithParent) {
			window.clearTimeout(unmountTimerRef.current);
			unmountTimerRef.current = void 0;
			focusScopesStack.add(focusScope);
			const focusedElement = getRootActiveElement(container2);
			const hasFocusedCandidate = container2.contains(focusedElementBeforeMount);
			const previouslyFocusedElement = container2.contains(focusedElement) ? focusedElementBeforeMount : focusedElement;
			if (!hasFocusedCandidate) {
				const mountEvent = new CustomEvent(AUTOFOCUS_ON_MOUNT, EVENT_OPTIONS);
				container2.addEventListener(AUTOFOCUS_ON_MOUNT, onMountAutoFocus);
				container2.dispatchEvent(mountEvent);
				if (!mountEvent.defaultPrevented) {
					focusFirst(removeLinks(getTabbableCandidates(container2)), { select: true });
					if (getRootActiveElement(container2) === focusedElement && !container2.contains(focusedElement)) focus(container2);
				}
			}
			const ownerDocument = getOwnerDocument(container2);
			const rootNode = getRootNode(container2);
			let stopWaitingForFocus;
			if (isMountingWithParent && !isTargetInScope(getRootActiveElement(container2))) {
				focusScopesStack.remove(focusScope);
				focusScope.pause();
				const activate = /* @__PURE__ */ __name$5(() => {
					stopWaitingForFocus?.();
					focusScope.resume();
					focusScopesStack.add(focusScope);
				}, "activate");
				const handleFocusOut = /* @__PURE__ */ __name$5((event) => {
					if (isTargetInScope(event.relatedTarget)) activate();
				}, "handleFocusOut");
				const handleFocusIn = /* @__PURE__ */ __name$5((event) => {
					if (isTargetInScope(event.target)) activate();
				}, "handleFocusIn");
				rootNode.addEventListener("focusout", handleFocusOut, { capture: true });
				rootNode.addEventListener("focusin", handleFocusIn, { capture: true });
				stopWaitingForFocus = /* @__PURE__ */ __name$5(() => {
					rootNode.removeEventListener("focusout", handleFocusOut, { capture: true });
					rootNode.removeEventListener("focusin", handleFocusIn, { capture: true });
					stopWaitingForFocus = void 0;
				}, "stopWaitingForFocus");
			}
			return () => {
				stopWaitingForFocus?.();
				container2.removeEventListener(AUTOFOCUS_ON_MOUNT, onMountAutoFocus);
				const UnmountEvent = CustomEvent;
				unmountTimerRef.current = window.setTimeout(() => {
					unmountTimerRef.current = void 0;
					const unmountEvent = new UnmountEvent(AUTOFOCUS_ON_UNMOUNT, EVENT_OPTIONS);
					container2.addEventListener(AUTOFOCUS_ON_UNMOUNT, onUnmountAutoFocus);
					container2.dispatchEvent(unmountEvent);
					if (!unmountEvent.defaultPrevented) focus(previouslyFocusedElement ?? ownerDocument.body, { select: true });
					container2.removeEventListener(AUTOFOCUS_ON_UNMOUNT, onUnmountAutoFocus);
					focusScopesStack.remove(focusScope);
				}, 0);
			};
		}
		__name$5(mountFocusScope, "mountFocusScope");
		if (parentMountState && !parentMountState.isMounted) parentMountState.pendingNestedMounts.add(mount);
		else mount();
		return () => {
			parentMountState?.pendingNestedMounts.delete(mount);
			mountState.isMounted = false;
			unmount?.();
		};
	}, [
		container,
		onMountAutoFocus,
		onUnmountAutoFocus,
		focusScope,
		mountState,
		parentMountState,
		isTargetInScope
	]);
	const handleKeyDown = import_react.useCallback((event) => {
		if (!loop && !trapped) return;
		if (focusScope.paused) return;
		if (event.nativeEvent.isComposing || event.keyCode === 229) return;
		const isTabKey = event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey;
		const container2 = event.currentTarget;
		const focusedElement = getRootActiveElement(container2);
		if (isTabKey && focusedElement) {
			const [first, last] = getTabbableEdges(container2);
			if (!(first && last)) {
				if (focusedElement === container2) event.preventDefault();
			} else {
				const edge = event.shiftKey ? first : last;
				const oppositeEdge = event.shiftKey ? last : first;
				let isAtEdge = focusedElement === edge;
				if (!isAtEdge && container2.contains(focusedElement) && (isRadioInputElement(focusedElement) || isRadioInputElement(edge))) {
					const candidates = getTabbableCandidates(container2, { position: focusedElement });
					const nextCandidates = getNextTabbableCandidates(event.shiftKey ? candidates.reverse() : candidates, focusedElement).filter(isVisible);
					const [nextCandidate] = nextCandidates;
					if (!nextCandidate) isAtEdge = isRadioInputElement(focusedElement);
					else if (isRestOfRadioGroup(nextCandidates, candidates)) {
						event.preventDefault();
						focus(nextCandidate, { preventScroll: false });
					}
				}
				if (isAtEdge) {
					event.preventDefault();
					if (loop) focus(oppositeEdge, {
						select: true,
						preventScroll: false
					});
				}
			}
		}
	}, [
		loop,
		trapped,
		focusScope.paused
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParentFocusScopeContext.Provider, {
		value: mountState,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBoundaryContext.Provider, {
			value: loop || trapped ? container : parentTabBoundary,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				tabIndex: -1,
				...scopeProps,
				ref: composedRefs,
				onKeyDown: handleKeyDown
			})
		})
	});
}, "FocusScope"));
function useFocusScopeTabBoundary() {
	return import_react.useContext(TabBoundaryContext);
}
__name$5(useFocusScopeTabBoundary, "useFocusScopeTabBoundary");
var FocusScopeBranchContext = import_react.createContext(null);
function FocusScopeBranchProvider({ registry, children }) {
	if (!registry) return children;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScopeBranchContext.Provider, {
		value: registry,
		children
	});
}
__name$5(FocusScopeBranchProvider, "FocusScopeBranchProvider");
function useFocusScopeBranchRegistry() {
	const [nodes, setNodes] = import_react.useState([]);
	return {
		nodes,
		registry: import_react.useMemo(() => ({
			add: /* @__PURE__ */ __name$5((node) => setNodes((prev) => prev.includes(node) ? prev : [...prev, node]), "add"),
			remove: /* @__PURE__ */ __name$5((node) => setNodes((prev) => prev.filter((current) => current !== node)), "remove")
		}), [])
	};
}
__name$5(useFocusScopeBranchRegistry, "useFocusScopeBranchRegistry");
function useFocusScopeBranch(node) {
	const registry = import_react.useContext(FocusScopeBranchContext);
	import_react.useEffect(() => {
		if (!node || !registry) return;
		registry.add(node);
		return () => registry.remove(node);
	}, [node, registry]);
}
__name$5(useFocusScopeBranch, "useFocusScopeBranch");
function focusFirst(candidates, { select = false } = {}) {
	const [firstCandidate] = candidates;
	if (!firstCandidate) return;
	const previouslyFocusedElement = getRootActiveElement(firstCandidate);
	for (const candidate of candidates) {
		focus(candidate, { select });
		if (getRootActiveElement(candidate) !== previouslyFocusedElement) return;
	}
}
__name$5(focusFirst, "focusFirst");
function isRestOfRadioGroup(nextCandidates, candidates) {
	const [nextCandidate] = nextCandidates;
	if (!nextCandidate) return false;
	const radioGroup = candidates.filter((candidate) => isInSameRadioGroup(candidate, nextCandidate));
	return radioGroup.length > nextCandidates.length && nextCandidates.every((candidate) => radioGroup.includes(candidate));
}
__name$5(isRestOfRadioGroup, "isRestOfRadioGroup");
function getRootNode(node) {
	const rootNode = node.getRootNode();
	if (rootNode.nodeType === rootNode.DOCUMENT_FRAGMENT_NODE && "host" in rootNode) return rootNode;
	return getOwnerDocument(node);
}
__name$5(getRootNode, "getRootNode");
function isSelectableInput(element) {
	return element.tagName === "INPUT" && typeof element.select === "function";
}
__name$5(isSelectableInput, "isSelectableInput");
function focus(element, { select = false, preventScroll = true } = {}) {
	if (element && element.focus) {
		const previouslyFocusedElement = getRootActiveElement(element);
		element.focus({ preventScroll });
		if (element !== previouslyFocusedElement && isSelectableInput(element) && select) element.select();
	}
}
__name$5(focus, "focus");
var focusScopesStack = createFocusScopesStack();
function createFocusScopesStack() {
	let stack = [];
	return {
		add(focusScope) {
			if (stack.includes(focusScope)) return;
			stack[0]?.pause();
			stack.unshift(focusScope);
			focusScope.resume();
		},
		remove(focusScope) {
			stack = arrayRemove(stack, focusScope);
			stack[0]?.resume();
		}
	};
}
__name$5(createFocusScopesStack, "createFocusScopesStack");
function removeLinks(items) {
	return items.filter((item) => item.tagName !== "A");
}
__name$5(removeLinks, "removeLinks");
//#endregion
//#region node_modules/@radix-ui/react-portal/dist/index.mjs
var __defProp$4 = Object.defineProperty;
var __name$4 = (target, value) => __defProp$4(target, "name", {
	value,
	configurable: true
});
var PortalContext = import_react.createContext(null);
var Portal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$4(function Portal2(props, forwardedRef) {
	const { container: containerProp, ...portalProps } = props;
	const contextContainer = import_react.useContext(PortalContext);
	const registry = import_react.useContext(PortalRegistryContext);
	const unregisterRef = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, import_react.useCallback((element) => {
		unregisterRef.current?.();
		unregisterRef.current = element && registry ? registry.register(element) : null;
	}, [registry]));
	if (!useIsHydrated()) return null;
	const container = containerProp || contextContainer || (canUseDOM ? getOwnerDocument(null).body : null);
	return container ? import_react_dom.createPortal(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		...portalProps,
		ref: composedRefs
	}), container) : null;
}, "Portal"));
var PortalRegistryContext = import_react.createContext(null);
function PortalRegistryProvider({ registry, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalRegistryContext.Provider, {
		value: registry,
		children
	});
}
__name$4(PortalRegistryProvider, "PortalRegistryProvider");
function usePortalRegistry() {
	const parentRegistry = import_react.useContext(PortalRegistryContext);
	const [registry] = import_react.useState(() => {
		const elements = /* @__PURE__ */ new Set();
		const subscriptions = /* @__PURE__ */ new Set();
		return {
			elements,
			register(element) {
				elements.add(element);
				for (const subscription of subscriptions) notifySubscription(subscription, element);
				const unregisterFromParent = parentRegistry?.register(element);
				return () => {
					elements.delete(element);
					for (const { cleanups } of subscriptions) {
						cleanups.get(element)?.();
						cleanups.delete(element);
					}
					unregisterFromParent?.();
				};
			},
			subscribe(listener) {
				const subscription = {
					listener,
					cleanups: /* @__PURE__ */ new Map()
				};
				subscriptions.add(subscription);
				for (const element of elements) notifySubscription(subscription, element);
				return () => {
					subscriptions.delete(subscription);
				};
			}
		};
	});
	return registry;
}
__name$4(usePortalRegistry, "usePortalRegistry");
function notifySubscription(subscription, element) {
	const cleanup = subscription.listener(element);
	if (cleanup) subscription.cleanups.set(element, cleanup);
}
__name$4(notifySubscription, "notifySubscription");
var useSyncExternalStore = import_react[" useSyncExternalStore ".trim().toString()];
function subscribe() {
	return () => {};
}
__name$4(subscribe, "subscribe");
function useIsHydratedModern() {
	return useSyncExternalStore(subscribe, () => true, () => false);
}
__name$4(useIsHydratedModern, "useIsHydratedModern");
function useIsHydratedLegacy() {
	const [isHydrated, setIsHydrated] = import_react.useState(false);
	useLayoutEffect2(() => setIsHydrated(true), []);
	return isHydrated;
}
__name$4(useIsHydratedLegacy, "useIsHydratedLegacy");
var useIsHydrated = typeof useSyncExternalStore === "function" ? useIsHydratedModern : useIsHydratedLegacy;
//#endregion
//#region node_modules/@radix-ui/react-presence/dist/index.mjs
var __defProp$3 = Object.defineProperty;
var __name$3 = (target, value) => __defProp$3(target, "name", {
	value,
	configurable: true
});
function useStateMachine(initialState, machine) {
	const [state, setState] = import_react.useState(initialState);
	const stateRef = import_react.useRef(state);
	return [state, import_react.useCallback((event) => {
		const nextState = machine[stateRef.current][event];
		if (nextState !== void 0) {
			stateRef.current = nextState;
			setState(nextState);
		}
	}, [machine])];
}
__name$3(useStateMachine, "useStateMachine");
var Presence = /* @__PURE__ */ __name$3((props) => {
	const { present, children } = props;
	const presence = usePresence(present);
	const child = typeof children === "function" ? children({ present: presence.isPresent }) : import_react.Children.only(children);
	const ref = useStableComposedRefs(presence.ref, getElementRef(child));
	return typeof children === "function" || presence.isPresent ? import_react.cloneElement(child, { ref }) : null;
}, "Presence");
var PRESENCE_MACHINE = {
	mounted: {
		UNMOUNT: "unmounted",
		ANIMATION_OUT: "unmountSuspended"
	},
	unmountSuspended: {
		MOUNT: "mounted",
		ANIMATION_END: "unmounted"
	},
	unmounted: { MOUNT: "mounted" }
};
function usePresence(present) {
	const mountedRef = import_react.useRef(false);
	const animationCleanupRef = import_react.useRef(void 0);
	const stylesRef = import_react.useRef(null);
	const prevPresentRef = import_react.useRef(present);
	const prevAnimationNameRef = import_react.useRef("none");
	const mountAnimationNameRef = import_react.useRef(void 0);
	const [state, send] = useStateMachine(present ? "mounted" : "unmounted", PRESENCE_MACHINE);
	useLayoutEffect2(() => {
		mountedRef.current = true;
		if (!animationCleanupRef.current) send("ANIMATION_END");
		return () => {
			mountedRef.current = false;
		};
	}, [send]);
	import_react.useEffect(() => {
		if (state === "mounted") {
			prevAnimationNameRef.current = mountAnimationNameRef.current ?? getAnimationName(stylesRef.current);
			mountAnimationNameRef.current = void 0;
		} else prevAnimationNameRef.current = "none";
	}, [state]);
	useLayoutEffect2(() => {
		const styles = stylesRef.current;
		const wasPresent = prevPresentRef.current;
		if (wasPresent !== present) {
			const prevAnimationName = prevAnimationNameRef.current;
			const currentAnimationName = getAnimationName(styles);
			if (present) {
				mountAnimationNameRef.current = currentAnimationName;
				send("MOUNT");
			} else if (currentAnimationName === "none" || styles?.display === "none") send("UNMOUNT");
			else if (wasPresent && prevAnimationName !== currentAnimationName) send("ANIMATION_OUT");
			else send("UNMOUNT");
			prevPresentRef.current = present;
		}
	}, [present, send]);
	const subscribeToAnimation = import_react.useCallback((node) => {
		let timeoutId;
		let restoreFillMode;
		const ownerWindow = getOwnerWindow(node);
		const handleAnimationEnd = /* @__PURE__ */ __name$3((event) => {
			const isCurrentAnimation = getAnimationName(stylesRef.current).includes(CSS.escape(event.animationName));
			if (event.target === node && isCurrentAnimation) {
				send("ANIMATION_END");
				if (!prevPresentRef.current) {
					if (!restoreFillMode) {
						const originalFillMode = node.style.animationFillMode;
						restoreFillMode = /* @__PURE__ */ __name$3(() => {
							if (node.style.animationFillMode === "forwards") node.style.animationFillMode = originalFillMode;
						}, "restoreFillMode");
					}
					node.style.animationFillMode = "forwards";
					ownerWindow.clearTimeout(timeoutId);
					timeoutId = ownerWindow.setTimeout(() => {
						restoreFillMode?.();
						restoreFillMode = void 0;
					});
				}
			}
		}, "handleAnimationEnd");
		const handleAnimationStart = /* @__PURE__ */ __name$3((event) => {
			if (event.target === node) prevAnimationNameRef.current = getAnimationName(stylesRef.current);
		}, "handleAnimationStart");
		node.addEventListener("animationstart", handleAnimationStart);
		node.addEventListener("animationcancel", handleAnimationEnd);
		node.addEventListener("animationend", handleAnimationEnd);
		return () => {
			ownerWindow.clearTimeout(timeoutId);
			restoreFillMode?.();
			node.removeEventListener("animationstart", handleAnimationStart);
			node.removeEventListener("animationcancel", handleAnimationEnd);
			node.removeEventListener("animationend", handleAnimationEnd);
		};
	}, [send]);
	return {
		isPresent: ["mounted", "unmountSuspended"].includes(state),
		ref: import_react.useCallback((node) => {
			animationCleanupRef.current?.();
			animationCleanupRef.current = void 0;
			if (node) {
				const styles = getOwnerWindow(node).getComputedStyle(node);
				stylesRef.current = styles;
				mountAnimationNameRef.current = getAnimationName(styles);
				animationCleanupRef.current = subscribeToAnimation(node);
			} else {
				stylesRef.current = null;
				queueMicrotask(() => {
					if (mountedRef.current && !animationCleanupRef.current) send("ANIMATION_END");
				});
			}
		}, [send, subscribeToAnimation])
	};
}
__name$3(usePresence, "usePresence");
function setRef(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
__name$3(setRef, "setRef");
function useStableComposedRefs(...refs) {
	const refsRef = import_react.useRef(refs);
	refsRef.current = refs;
	const attachedRefsRef = import_react.useRef([]);
	return import_react.useCallback((node) => {
		if (node === null) {
			const attachedRefs = attachedRefsRef.current;
			attachedRefsRef.current = [];
			for (const ref of attachedRefs) setRef(ref, null);
			return;
		}
		const currentRefs = refsRef.current;
		attachedRefsRef.current = currentRefs;
		let hasCleanup = false;
		const cleanups = currentRefs.map((ref) => {
			const cleanup = setRef(ref, node);
			if (!hasCleanup && typeof cleanup === "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			attachedRefsRef.current = [];
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup === "function") cleanup();
				else setRef(currentRefs[i], null);
			}
		};
	}, []);
}
__name$3(useStableComposedRefs, "useStableComposedRefs");
function getAnimationName(styles) {
	return styles?.animationName || "none";
}
__name$3(getAnimationName, "getAnimationName");
function getElementRef(element) {
	let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
	let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.ref;
	getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
	mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.props.ref;
	return element.props.ref || element.ref;
}
__name$3(getElementRef, "getElementRef");
//#endregion
//#region node_modules/@radix-ui/react-focus-guards/dist/index.mjs
var __defProp$2 = Object.defineProperty;
var __name$2 = (target, value) => __defProp$2(target, "name", {
	value,
	configurable: true
});
var guardsByDocument = /* @__PURE__ */ new WeakMap();
function FocusGuards(props) {
	useFocusGuards();
	return props.children;
}
__name$2(FocusGuards, "FocusGuards");
function useFocusGuards(ownerDocument) {
	import_react.useEffect(() => {
		if (ownerDocument === null) return;
		const doc = getOwnerDocument(ownerDocument);
		if (!doc.body) return;
		let entry = guardsByDocument.get(doc);
		if (!entry) {
			entry = {
				count: 0,
				start: createFocusGuard(doc),
				end: createFocusGuard(doc)
			};
			guardsByDocument.set(doc, entry);
		}
		const { start, end } = entry;
		if (doc.body.firstElementChild !== start) doc.body.insertAdjacentElement("afterbegin", start);
		if (doc.body.lastElementChild !== end) doc.body.insertAdjacentElement("beforeend", end);
		entry.count++;
		return () => {
			if (entry.count === 1) {
				entry.start.remove();
				entry.end.remove();
				guardsByDocument.delete(doc);
			}
			entry.count = Math.max(0, entry.count - 1);
		};
	}, [ownerDocument]);
}
__name$2(useFocusGuards, "useFocusGuards");
function createFocusGuard(ownerDocument) {
	const element = ownerDocument.createElement("span");
	element.setAttribute("data-radix-focus-guard", "");
	element.tabIndex = 0;
	element.style.outline = "none";
	element.style.opacity = "0";
	element.style.position = "fixed";
	element.style.pointerEvents = "none";
	return element;
}
__name$2(createFocusGuard, "createFocusGuard");
//#endregion
//#region node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var zeroRightClassName = "right-scroll-bar-position";
var fullWidthClassName = "width-before-scroll-bar";
var noScrollbarsClassName = "with-scroll-bars-hidden";
/**
* Name of a CSS variable containing the amount of "hidden" scrollbar
* ! might be undefined ! use will fallback!
*/
var removedBarSizeVariable = "--removed-body-scroll-bar-size";
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/assignRef.js
/**
* Assigns a value for a given ref, no matter of the ref format
* @param {RefObject} ref - a callback function or ref object
* @param value - a new value
*
* @see https://github.com/theKashey/use-callback-ref#assignref
* @example
* const refObject = useRef();
* const refFn = (ref) => {....}
*
* assignRef(refObject, "refValue");
* assignRef(refFn, "refValue");
*/
function assignRef(ref, value) {
	if (typeof ref === "function") ref(value);
	else if (ref) ref.current = value;
	return ref;
}
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/useRef.js
/**
* creates a MutableRef with ref change callback
* @param initialValue - initial ref value
* @param {Function} callback - a callback to run when value changes
*
* @example
* const ref = useCallbackRef(0, (newValue, oldValue) => console.log(oldValue, '->', newValue);
* ref.current = 1;
* // prints 0 -> 1
*
* @see https://reactjs.org/docs/hooks-reference.html#useref
* @see https://github.com/theKashey/use-callback-ref#usecallbackref---to-replace-reactuseref
* @returns {MutableRefObject}
*/
function useCallbackRef(initialValue, callback) {
	var ref = (0, import_react.useState)(function() {
		return {
			value: initialValue,
			callback,
			facade: {
				get current() {
					return ref.value;
				},
				set current(value) {
					var last = ref.value;
					if (last !== value) {
						ref.value = value;
						ref.callback(value, last);
					}
				}
			}
		};
	})[0];
	ref.callback = callback;
	return ref.facade;
}
//#endregion
//#region node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
var currentValues = /* @__PURE__ */ new WeakMap();
/**
* Merges two or more refs together providing a single interface to set their value
* @param {RefObject|Ref} refs
* @returns {MutableRefObject} - a new ref, which translates all changes to {refs}
*
* @see {@link mergeRefs} a version without buit-in memoization
* @see https://github.com/theKashey/use-callback-ref#usemergerefs
* @example
* const Component = React.forwardRef((props, ref) => {
*   const ownRef = useRef();
*   const domRef = useMergeRefs([ref, ownRef]); // 👈 merge together
*   return <div ref={domRef}>...</div>
* }
*/
function useMergeRefs(refs, defaultValue) {
	var callbackRef = useCallbackRef(defaultValue || null, function(newValue) {
		return refs.forEach(function(ref) {
			return assignRef(ref, newValue);
		});
	});
	useIsomorphicLayoutEffect(function() {
		var oldValue = currentValues.get(callbackRef);
		if (oldValue) {
			var prevRefs_1 = new Set(oldValue);
			var nextRefs_1 = new Set(refs);
			var current_1 = callbackRef.current;
			prevRefs_1.forEach(function(ref) {
				if (!nextRefs_1.has(ref)) assignRef(ref, null);
			});
			nextRefs_1.forEach(function(ref) {
				if (!prevRefs_1.has(ref)) assignRef(ref, current_1);
			});
		}
		currentValues.set(callbackRef, refs);
	}, [refs]);
	return callbackRef;
}
//#endregion
//#region node_modules/use-sidecar/dist/es2015/medium.js
function ItoI(a) {
	return a;
}
function innerCreateMedium(defaults, middleware) {
	if (middleware === void 0) middleware = ItoI;
	var buffer = [];
	var assigned = false;
	return {
		read: function() {
			if (assigned) throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			if (buffer.length) return buffer[buffer.length - 1];
			return defaults;
		},
		useMedium: function(data) {
			var item = middleware(data, assigned);
			buffer.push(item);
			return function() {
				buffer = buffer.filter(function(x) {
					return x !== item;
				});
			};
		},
		assignSyncMedium: function(cb) {
			assigned = true;
			while (buffer.length) {
				var cbs = buffer;
				buffer = [];
				cbs.forEach(cb);
			}
			buffer = {
				push: function(x) {
					return cb(x);
				},
				filter: function() {
					return buffer;
				}
			};
		},
		assignMedium: function(cb) {
			assigned = true;
			var pendingQueue = [];
			if (buffer.length) {
				var cbs = buffer;
				buffer = [];
				cbs.forEach(cb);
				pendingQueue = buffer;
			}
			var executeQueue = function() {
				var cbs = pendingQueue;
				pendingQueue = [];
				cbs.forEach(cb);
			};
			var cycle = function() {
				return Promise.resolve().then(executeQueue);
			};
			cycle();
			buffer = {
				push: function(x) {
					pendingQueue.push(x);
					cycle();
				},
				filter: function(filter) {
					pendingQueue = pendingQueue.filter(filter);
					return buffer;
				}
			};
		}
	};
}
function createSidecarMedium(options) {
	if (options === void 0) options = {};
	var medium = innerCreateMedium(null);
	medium.options = __assign({
		async: true,
		ssr: false
	}, options);
	return medium;
}
//#endregion
//#region node_modules/use-sidecar/dist/es2015/exports.js
var SideCar = function(_a) {
	var sideCar = _a.sideCar, rest = __rest(_a, ["sideCar"]);
	if (!sideCar) throw new Error("Sidecar: please provide `sideCar` property to import the right car");
	var Target = sideCar.read();
	if (!Target) throw new Error("Sidecar medium not found");
	return import_react.createElement(Target, __assign({}, rest));
};
SideCar.isSideCarExport = true;
function exportSidecar(medium, exported) {
	medium.useMedium(exported);
	return SideCar;
}
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/medium.js
var effectCar = createSidecarMedium();
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/UI.js
var nothing = function() {};
/**
* Removes scrollbar from the page and contain the scroll within the Lock
*/
var RemoveScroll = import_react.forwardRef(function(props, parentRef) {
	var ref = import_react.useRef(null);
	var _a = import_react.useState({
		onScrollCapture: nothing,
		onWheelCapture: nothing,
		onTouchMoveCapture: nothing
	}), callbacks = _a[0], setCallbacks = _a[1];
	var forwardProps = props.forwardProps, children = props.children, className = props.className, removeScrollBar = props.removeScrollBar, enabled = props.enabled, shards = props.shards, sideCar = props.sideCar, noRelative = props.noRelative, noIsolation = props.noIsolation, inert = props.inert, allowPinchZoom = props.allowPinchZoom, _b = props.as, Container = _b === void 0 ? "div" : _b, gapMode = props.gapMode, rest = __rest(props, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]);
	var SideCar = sideCar;
	var containerRef = useMergeRefs([ref, parentRef]);
	var containerProps = __assign(__assign({}, rest), callbacks);
	return import_react.createElement(import_react.Fragment, null, enabled && import_react.createElement(SideCar, {
		sideCar: effectCar,
		removeScrollBar,
		shards,
		noRelative,
		noIsolation,
		inert,
		setCallbacks,
		allowPinchZoom: !!allowPinchZoom,
		lockRef: ref,
		gapMode
	}), forwardProps ? import_react.cloneElement(import_react.Children.only(children), __assign(__assign({}, containerProps), { ref: containerRef })) : import_react.createElement(Container, __assign({}, containerProps, {
		className,
		ref: containerRef
	}), children));
});
RemoveScroll.defaultProps = {
	enabled: true,
	removeScrollBar: true,
	inert: false
};
RemoveScroll.classNames = {
	fullWidth: fullWidthClassName,
	zeroRight: zeroRightClassName
};
//#endregion
//#region node_modules/get-nonce/dist/es2015/index.js
var currentNonce;
var getNonce = function() {
	if (currentNonce) return currentNonce;
	if (typeof __webpack_nonce__ !== "undefined") return __webpack_nonce__;
};
//#endregion
//#region node_modules/react-style-singleton/dist/es2015/singleton.js
function makeStyleTag() {
	if (!document) return null;
	var tag = document.createElement("style");
	tag.type = "text/css";
	var nonce = getNonce();
	if (nonce) tag.setAttribute("nonce", nonce);
	return tag;
}
function injectStyles(tag, css) {
	if (tag.styleSheet) tag.styleSheet.cssText = css;
	else tag.appendChild(document.createTextNode(css));
}
function insertStyleTag(tag) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(tag);
}
var stylesheetSingleton = function() {
	var counter = 0;
	var stylesheet = null;
	return {
		add: function(style) {
			if (counter == 0) {
				if (stylesheet = makeStyleTag()) {
					injectStyles(stylesheet, style);
					insertStyleTag(stylesheet);
				}
			}
			counter++;
		},
		remove: function() {
			counter--;
			if (!counter && stylesheet) {
				stylesheet.parentNode && stylesheet.parentNode.removeChild(stylesheet);
				stylesheet = null;
			}
		}
	};
};
//#endregion
//#region node_modules/react-style-singleton/dist/es2015/hook.js
/**
* creates a hook to control style singleton
* @see {@link styleSingleton} for a safer component version
* @example
* ```tsx
* const useStyle = styleHookSingleton();
* ///
* useStyle('body { overflow: hidden}');
*/
var styleHookSingleton = function() {
	var sheet = stylesheetSingleton();
	return function(styles, isDynamic) {
		import_react.useEffect(function() {
			sheet.add(styles);
			return function() {
				sheet.remove();
			};
		}, [styles && isDynamic]);
	};
};
//#endregion
//#region node_modules/react-style-singleton/dist/es2015/component.js
/**
* create a Component to add styles on demand
* - styles are added when first instance is mounted
* - styles are removed when the last instance is unmounted
* - changing styles in runtime does nothing unless dynamic is set. But with multiple components that can lead to the undefined behavior
*/
var styleSingleton = function() {
	var useStyle = styleHookSingleton();
	var Sheet = function(_a) {
		var styles = _a.styles, dynamic = _a.dynamic;
		useStyle(styles, dynamic);
		return null;
	};
	return Sheet;
};
//#endregion
//#region node_modules/react-remove-scroll-bar/dist/es2015/utils.js
var zeroGap = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
};
var parse = function(x) {
	return parseInt(x || "", 10) || 0;
};
var getOffset = function(gapMode) {
	var cs = window.getComputedStyle(document.body);
	var left = cs[gapMode === "padding" ? "paddingLeft" : "marginLeft"];
	var top = cs[gapMode === "padding" ? "paddingTop" : "marginTop"];
	var right = cs[gapMode === "padding" ? "paddingRight" : "marginRight"];
	return [
		parse(left),
		parse(top),
		parse(right)
	];
};
var getGapWidth = function(gapMode) {
	if (gapMode === void 0) gapMode = "margin";
	if (typeof window === "undefined") return zeroGap;
	var offsets = getOffset(gapMode);
	var documentWidth = document.documentElement.clientWidth;
	var windowWidth = window.innerWidth;
	return {
		left: offsets[0],
		top: offsets[1],
		right: offsets[2],
		gap: Math.max(0, windowWidth - documentWidth + offsets[2] - offsets[0])
	};
};
//#endregion
//#region node_modules/react-remove-scroll-bar/dist/es2015/component.js
var Style = styleSingleton();
var lockAttribute = "data-scroll-locked";
var getStyles = function(_a, allowRelative, gapMode, important) {
	var left = _a.left, top = _a.top, right = _a.right, gap = _a.gap;
	if (gapMode === void 0) gapMode = "margin";
	return "\n  .".concat(noScrollbarsClassName, " {\n   overflow: hidden ").concat(important, ";\n   padding-right: ").concat(gap, "px ").concat(important, ";\n  }\n  body[").concat(lockAttribute, "] {\n    overflow: hidden ").concat(important, ";\n    overscroll-behavior: contain;\n    ").concat([
		allowRelative && "position: relative ".concat(important, ";"),
		gapMode === "margin" && "\n    padding-left: ".concat(left, "px;\n    padding-top: ").concat(top, "px;\n    padding-right: ").concat(right, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(gap, "px ").concat(important, ";\n    "),
		gapMode === "padding" && "padding-right: ".concat(gap, "px ").concat(important, ";")
	].filter(Boolean).join(""), "\n  }\n  \n  .").concat(zeroRightClassName, " {\n    right: ").concat(gap, "px ").concat(important, ";\n  }\n  \n  .").concat(fullWidthClassName, " {\n    margin-right: ").concat(gap, "px ").concat(important, ";\n  }\n  \n  .").concat(zeroRightClassName, " .").concat(zeroRightClassName, " {\n    right: 0 ").concat(important, ";\n  }\n  \n  .").concat(fullWidthClassName, " .").concat(fullWidthClassName, " {\n    margin-right: 0 ").concat(important, ";\n  }\n  \n  body[").concat(lockAttribute, "] {\n    ").concat(removedBarSizeVariable, ": ").concat(gap, "px;\n  }\n");
};
var getCurrentUseCounter = function() {
	var counter = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(counter) ? counter : 0;
};
var useLockAttribute = function() {
	import_react.useEffect(function() {
		document.body.setAttribute(lockAttribute, (getCurrentUseCounter() + 1).toString());
		return function() {
			var newCounter = getCurrentUseCounter() - 1;
			if (newCounter <= 0) document.body.removeAttribute(lockAttribute);
			else document.body.setAttribute(lockAttribute, newCounter.toString());
		};
	}, []);
};
/**
* Removes page scrollbar and blocks page scroll when mounted
*/
var RemoveScrollBar = function(_a) {
	var noRelative = _a.noRelative, noImportant = _a.noImportant, _b = _a.gapMode, gapMode = _b === void 0 ? "margin" : _b;
	useLockAttribute();
	var gap = import_react.useMemo(function() {
		return getGapWidth(gapMode);
	}, [gapMode]);
	return import_react.createElement(Style, { styles: getStyles(gap, !noRelative, gapMode, !noImportant ? "!important" : "") });
};
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/aggresiveCapture.js
var passiveSupported = false;
if (typeof window !== "undefined") try {
	var options = Object.defineProperty({}, "passive", { get: function() {
		passiveSupported = true;
		return true;
	} });
	window.addEventListener("test", options, options);
	window.removeEventListener("test", options, options);
} catch (err) {
	passiveSupported = false;
}
var nonPassive = passiveSupported ? { passive: false } : false;
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/handleScroll.js
var alwaysContainsScroll = function(node) {
	return node.tagName === "TEXTAREA";
};
var elementCanBeScrolled = function(node, overflow) {
	if (!(node instanceof Element)) return false;
	var styles = window.getComputedStyle(node);
	return styles[overflow] !== "hidden" && !(styles.overflowY === styles.overflowX && !alwaysContainsScroll(node) && styles[overflow] === "visible");
};
var elementCouldBeVScrolled = function(node) {
	return elementCanBeScrolled(node, "overflowY");
};
var elementCouldBeHScrolled = function(node) {
	return elementCanBeScrolled(node, "overflowX");
};
var locationCouldBeScrolled = function(axis, node) {
	var ownerDocument = node.ownerDocument;
	var current = node;
	do {
		if (typeof ShadowRoot !== "undefined" && current instanceof ShadowRoot) current = current.host;
		if (elementCouldBeScrolled(axis, current)) {
			var _a = getScrollVariables(axis, current);
			if (_a[1] > _a[2]) return true;
		}
		current = current.parentNode;
	} while (current && current !== ownerDocument.body);
	return false;
};
var getVScrollVariables = function(_a) {
	return [
		_a.scrollTop,
		_a.scrollHeight,
		_a.clientHeight
	];
};
var getHScrollVariables = function(_a) {
	return [
		_a.scrollLeft,
		_a.scrollWidth,
		_a.clientWidth
	];
};
var elementCouldBeScrolled = function(axis, node) {
	return axis === "v" ? elementCouldBeVScrolled(node) : elementCouldBeHScrolled(node);
};
var getScrollVariables = function(axis, node) {
	return axis === "v" ? getVScrollVariables(node) : getHScrollVariables(node);
};
var getDirectionFactor = function(axis, direction) {
	/**
	* If the element's direction is rtl (right-to-left), then scrollLeft is 0 when the scrollbar is at its rightmost position,
	* and then increasingly negative as you scroll towards the end of the content.
	* @see https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollLeft
	*/
	return axis === "h" && direction === "rtl" ? -1 : 1;
};
var handleScroll = function(axis, endTarget, event, sourceDelta, noOverscroll) {
	var directionFactor = getDirectionFactor(axis, window.getComputedStyle(endTarget).direction);
	var delta = directionFactor * sourceDelta;
	var target = event.target;
	var targetInLock = endTarget.contains(target);
	var shouldCancelScroll = false;
	var isDeltaPositive = delta > 0;
	var availableScroll = 0;
	var availableScrollTop = 0;
	do {
		if (!target) break;
		var _a = getScrollVariables(axis, target), position = _a[0];
		var elementScroll = _a[1] - _a[2] - directionFactor * position;
		if (position || elementScroll) {
			if (elementCouldBeScrolled(axis, target)) {
				availableScroll += elementScroll;
				availableScrollTop += position;
			}
		}
		var parent_1 = target.parentNode;
		target = parent_1 && parent_1.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? parent_1.host : parent_1;
	} while (!targetInLock && target !== document.body || targetInLock && (endTarget.contains(target) || endTarget === target));
	if (isDeltaPositive && (noOverscroll && Math.abs(availableScroll) < 1 || !noOverscroll && delta > availableScroll)) shouldCancelScroll = true;
	else if (!isDeltaPositive && (noOverscroll && Math.abs(availableScrollTop) < 1 || !noOverscroll && -delta > availableScrollTop)) shouldCancelScroll = true;
	return shouldCancelScroll;
};
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/SideEffect.js
var getTouchXY = function(event) {
	return "changedTouches" in event ? [event.changedTouches[0].clientX, event.changedTouches[0].clientY] : [0, 0];
};
var getDeltaXY = function(event) {
	return [event.deltaX, event.deltaY];
};
var extractRef = function(ref) {
	return ref && "current" in ref ? ref.current : ref;
};
var deltaCompare = function(x, y) {
	return x[0] === y[0] && x[1] === y[1];
};
var generateStyle = function(id) {
	return "\n  .block-interactivity-".concat(id, " {pointer-events: none;}\n  .allow-interactivity-").concat(id, " {pointer-events: all;}\n");
};
var idCounter = 0;
var lockStack = [];
function RemoveScrollSideCar(props) {
	var shouldPreventQueue = import_react.useRef([]);
	var touchStartRef = import_react.useRef([0, 0]);
	var activeAxis = import_react.useRef();
	var id = import_react.useState(idCounter++)[0];
	var Style = import_react.useState(styleSingleton)[0];
	var lastProps = import_react.useRef(props);
	import_react.useEffect(function() {
		lastProps.current = props;
	}, [props]);
	import_react.useEffect(function() {
		if (props.inert) {
			document.body.classList.add("block-interactivity-".concat(id));
			var allow_1 = __spreadArray([props.lockRef.current], (props.shards || []).map(extractRef), true).filter(Boolean);
			allow_1.forEach(function(el) {
				return el.classList.add("allow-interactivity-".concat(id));
			});
			return function() {
				document.body.classList.remove("block-interactivity-".concat(id));
				allow_1.forEach(function(el) {
					return el.classList.remove("allow-interactivity-".concat(id));
				});
			};
		}
	}, [
		props.inert,
		props.lockRef.current,
		props.shards
	]);
	var shouldCancelEvent = import_react.useCallback(function(event, parent) {
		if ("touches" in event && event.touches.length === 2 || event.type === "wheel" && event.ctrlKey) return !lastProps.current.allowPinchZoom;
		var touch = getTouchXY(event);
		var touchStart = touchStartRef.current;
		var deltaX = "deltaX" in event ? event.deltaX : touchStart[0] - touch[0];
		var deltaY = "deltaY" in event ? event.deltaY : touchStart[1] - touch[1];
		var currentAxis;
		var target = event.target;
		var moveDirection = Math.abs(deltaX) > Math.abs(deltaY) ? "h" : "v";
		if ("touches" in event && moveDirection === "h" && target.type === "range") return false;
		var selection = window.getSelection();
		var anchorNode = selection && selection.anchorNode;
		if (anchorNode ? anchorNode === target || anchorNode.contains(target) : false) return false;
		var canBeScrolledInMainDirection = locationCouldBeScrolled(moveDirection, target);
		if (!canBeScrolledInMainDirection) return true;
		if (canBeScrolledInMainDirection) currentAxis = moveDirection;
		else {
			currentAxis = moveDirection === "v" ? "h" : "v";
			canBeScrolledInMainDirection = locationCouldBeScrolled(moveDirection, target);
		}
		if (!canBeScrolledInMainDirection) return false;
		if (!activeAxis.current && "changedTouches" in event && (deltaX || deltaY)) activeAxis.current = currentAxis;
		if (!currentAxis) return true;
		var cancelingAxis = activeAxis.current || currentAxis;
		return handleScroll(cancelingAxis, parent, event, cancelingAxis === "h" ? deltaX : deltaY, true);
	}, []);
	var shouldPrevent = import_react.useCallback(function(_event) {
		var event = _event;
		if (!lockStack.length || lockStack[lockStack.length - 1] !== Style) return;
		var delta = "deltaY" in event ? getDeltaXY(event) : getTouchXY(event);
		var sourceEvent = shouldPreventQueue.current.filter(function(e) {
			return e.name === event.type && (e.target === event.target || event.target === e.shadowParent) && deltaCompare(e.delta, delta);
		})[0];
		if (sourceEvent && sourceEvent.should) {
			if (event.cancelable) event.preventDefault();
			return;
		}
		if (!sourceEvent) {
			var shardNodes = (lastProps.current.shards || []).map(extractRef).filter(Boolean).filter(function(node) {
				return node.contains(event.target);
			});
			if (shardNodes.length > 0 ? shouldCancelEvent(event, shardNodes[0]) : !lastProps.current.noIsolation) {
				if (event.cancelable) event.preventDefault();
			}
		}
	}, []);
	var shouldCancel = import_react.useCallback(function(name, delta, target, should) {
		var event = {
			name,
			delta,
			target,
			should,
			shadowParent: getOutermostShadowParent(target)
		};
		shouldPreventQueue.current.push(event);
		setTimeout(function() {
			shouldPreventQueue.current = shouldPreventQueue.current.filter(function(e) {
				return e !== event;
			});
		}, 1);
	}, []);
	var scrollTouchStart = import_react.useCallback(function(event) {
		touchStartRef.current = getTouchXY(event);
		activeAxis.current = void 0;
	}, []);
	var scrollWheel = import_react.useCallback(function(event) {
		shouldCancel(event.type, getDeltaXY(event), event.target, shouldCancelEvent(event, props.lockRef.current));
	}, []);
	var scrollTouchMove = import_react.useCallback(function(event) {
		shouldCancel(event.type, getTouchXY(event), event.target, shouldCancelEvent(event, props.lockRef.current));
	}, []);
	import_react.useEffect(function() {
		lockStack.push(Style);
		props.setCallbacks({
			onScrollCapture: scrollWheel,
			onWheelCapture: scrollWheel,
			onTouchMoveCapture: scrollTouchMove
		});
		document.addEventListener("wheel", shouldPrevent, nonPassive);
		document.addEventListener("touchmove", shouldPrevent, nonPassive);
		document.addEventListener("touchstart", scrollTouchStart, nonPassive);
		return function() {
			lockStack = lockStack.filter(function(inst) {
				return inst !== Style;
			});
			document.removeEventListener("wheel", shouldPrevent, nonPassive);
			document.removeEventListener("touchmove", shouldPrevent, nonPassive);
			document.removeEventListener("touchstart", scrollTouchStart, nonPassive);
		};
	}, []);
	var removeScrollBar = props.removeScrollBar, inert = props.inert;
	return import_react.createElement(import_react.Fragment, null, inert ? import_react.createElement(Style, { styles: generateStyle(id) }) : null, removeScrollBar ? import_react.createElement(RemoveScrollBar, {
		noRelative: props.noRelative,
		gapMode: props.gapMode
	}) : null);
}
function getOutermostShadowParent(node) {
	var shadowParent = null;
	while (node !== null) {
		if (node instanceof ShadowRoot) {
			shadowParent = node.host;
			node = node.host;
		}
		node = node.parentNode;
	}
	return shadowParent;
}
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/sidecar.js
var sidecar_default = exportSidecar(effectCar, RemoveScrollSideCar);
//#endregion
//#region node_modules/react-remove-scroll/dist/es2015/Combination.js
var ReactRemoveScroll = import_react.forwardRef(function(props, ref) {
	return import_react.createElement(RemoveScroll, __assign({}, props, {
		ref,
		sideCar: sidecar_default
	}));
});
ReactRemoveScroll.classNames = RemoveScroll.classNames;
//#endregion
//#region node_modules/@radix-ui/utils/dist/aria-hidden.mjs
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", {
	value,
	configurable: true
});
var counterMap = /* @__PURE__ */ new WeakMap();
var uncontrolledNodes = /* @__PURE__ */ new WeakMap();
var lockCount = 0;
var markerMap = /* @__PURE__ */ new Map();
var SKIPPED_ELEMENTS = /* @__PURE__ */ new Set([
	"link",
	"meta",
	"noscript",
	"script",
	"style",
	"template"
]);
var EXCLUDED_SELECTOR = "[aria-live], [data-radix-aria-hidden-exclude]";
var EXCLUDED_ELEMENT_MOUNT_EVENT = "radix-aria-hidden-exclude-mount";
var EXCLUDED_ELEMENT_UNMOUNT_EVENT = "radix-aria-hidden-exclude-unmount";
function notifyExcludedElementMounted(element) {
	dispatchEvent(element, new Event(EXCLUDED_ELEMENT_MOUNT_EVENT, {
		bubbles: true,
		composed: true
	}));
}
__name$1(notifyExcludedElementMounted, "notifyExcludedElementMounted");
function notifyExcludedElementUnmounting(element) {
	dispatchEvent(element, new Event(EXCLUDED_ELEMENT_UNMOUNT_EVENT, {
		bubbles: true,
		composed: true
	}));
}
__name$1(notifyExcludedElementUnmounting, "notifyExcludedElementUnmounting");
var nativeDom;
function getNativeDomMembers() {
	const getNativeGetter = /* @__PURE__ */ __name$1((prototype, name) => Object.getOwnPropertyDescriptor(prototype, name).get, "getNativeGetter");
	return {
		nodeType: getNativeGetter(Node.prototype, "nodeType"),
		parentNode: getNativeGetter(Node.prototype, "parentNode"),
		parentElement: getNativeGetter(Node.prototype, "parentElement"),
		isConnected: getNativeGetter(Node.prototype, "isConnected"),
		contains: Node.prototype.contains,
		localName: getNativeGetter(Element.prototype, "localName"),
		firstElementChild: getNativeGetter(Element.prototype, "firstElementChild"),
		nextElementSibling: getNativeGetter(Element.prototype, "nextElementSibling"),
		getAttribute: Element.prototype.getAttribute,
		setAttribute: Element.prototype.setAttribute,
		removeAttribute: Element.prototype.removeAttribute,
		querySelectorAll: Element.prototype.querySelectorAll,
		getElementsByTagName: Element.prototype.getElementsByTagName,
		addEventListener: EventTarget.prototype.addEventListener,
		removeEventListener: EventTarget.prototype.removeEventListener,
		dispatchEvent: EventTarget.prototype.dispatchEvent
	};
}
__name$1(getNativeDomMembers, "getNativeDomMembers");
function getNativeDom() {
	nativeDom ??= getNativeDomMembers();
	return nativeDom;
}
__name$1(getNativeDom, "getNativeDom");
function isElement(node) {
	return getNativeDom().nodeType.call(node) === Node.ELEMENT_NODE;
}
__name$1(isElement, "isElement");
function getParentNode(node) {
	return getNativeDom().parentNode.call(node);
}
__name$1(getParentNode, "getParentNode");
function getParentElement(node) {
	return getNativeDom().parentElement.call(node);
}
__name$1(getParentElement, "getParentElement");
function isConnected(node) {
	return getNativeDom().isConnected.call(node);
}
__name$1(isConnected, "isConnected");
function contains(node, other) {
	return getNativeDom().contains.call(node, other);
}
__name$1(contains, "contains");
function getLocalName(element) {
	return getNativeDom().localName.call(element);
}
__name$1(getLocalName, "getLocalName");
function getFirstElementChild(parent) {
	return isElement(parent) ? getNativeDom().firstElementChild.call(parent) : parent.firstElementChild;
}
__name$1(getFirstElementChild, "getFirstElementChild");
function getNextElementSibling(element) {
	return getNativeDom().nextElementSibling.call(element);
}
__name$1(getNextElementSibling, "getNextElementSibling");
function getAttribute(element, name) {
	return getNativeDom().getAttribute.call(element, name);
}
__name$1(getAttribute, "getAttribute");
function setAttribute(element, name, value) {
	getNativeDom().setAttribute.call(element, name, value);
}
__name$1(setAttribute, "setAttribute");
function removeAttribute(element, name) {
	getNativeDom().removeAttribute.call(element, name);
}
__name$1(removeAttribute, "removeAttribute");
function querySelectorAll(parent, selectors) {
	return isElement(parent) ? getNativeDom().querySelectorAll.call(parent, selectors) : parent.querySelectorAll(selectors);
}
__name$1(querySelectorAll, "querySelectorAll");
function getRenderingSlots(root) {
	const renderingSlots = [];
	const addIfRendering = /* @__PURE__ */ __name$1((slot) => {
		if ("assignedNodes" in slot && typeof slot.assignedNodes === "function" && slot.assignedNodes().length > 0) renderingSlots.push(slot);
	}, "addIfRendering");
	if (isElement(root) && getLocalName(root) === "slot") addIfRendering(root);
	for (let child = getFirstElementChild(root); child !== null; child = getNextElementSibling(child)) {
		if (getLocalName(child) === "slot") addIfRendering(child);
		for (const slot of getNativeDom().getElementsByTagName.call(child, "slot")) addIfRendering(slot);
	}
	return renderingSlots;
}
__name$1(getRenderingSlots, "getRenderingSlots");
function addEventListener(target, type, listener) {
	getNativeDom().addEventListener.call(target, type, listener);
}
__name$1(addEventListener, "addEventListener");
function removeEventListener(target, type, listener) {
	getNativeDom().removeEventListener.call(target, type, listener);
}
__name$1(removeEventListener, "removeEventListener");
function dispatchEvent(target, event) {
	getNativeDom().dispatchEvent.call(target, event);
}
__name$1(dispatchEvent, "dispatchEvent");
function getContainingShadowRoot(node) {
	const parent = getParentNode(node);
	if (!parent) return null;
	if (getNativeDom().nodeType.call(parent) === Node.DOCUMENT_FRAGMENT_NODE) return parent.host ? parent : null;
	return getContainingShadowRoot(parent);
}
__name$1(getContainingShadowRoot, "getContainingShadowRoot");
function unwrapHost(node) {
	return getContainingShadowRoot(node)?.host ?? null;
}
__name$1(unwrapHost, "unwrapHost");
function getEventTarget(event) {
	return event.composedPath()[0] ?? event.target;
}
__name$1(getEventTarget, "getEventTarget");
function getComposedParentElement$1(node) {
	const parent = getParentNode(node);
	if (parent && getNativeDom().nodeType.call(parent) === Node.DOCUMENT_FRAGMENT_NODE) return parent.host ?? null;
	return getParentElement(node);
}
__name$1(getComposedParentElement$1, "getComposedParentElement");
function getCorrectedTarget(parent, target) {
	let current = target;
	while (current) {
		if (contains(parent, current)) return current;
		current = unwrapHost(current);
	}
	return null;
}
__name$1(getCorrectedTarget, "getCorrectedTarget");
function getShadowRootsBetween(parent, target) {
	const roots = [];
	let current = target;
	while (current && !contains(parent, current)) {
		const shadowRoot = getContainingShadowRoot(current);
		if (!shadowRoot) break;
		roots.push(shadowRoot);
		current = shadowRoot.host;
	}
	return roots;
}
__name$1(getShadowRootsBetween, "getShadowRootsBetween");
function correctTargets(parent, targets) {
	const correctedTargets = /* @__PURE__ */ new Map();
	for (const target of targets) {
		const correctedTarget = getCorrectedTarget(parent, target);
		if (correctedTarget) correctedTargets.set(target, correctedTarget);
	}
	return correctedTargets;
}
__name$1(correctTargets, "correctTargets");
function applyAttributeToOthers(originalTargets, parentNode, markerName, controlAttribute) {
	const targets = correctTargets(parentNode, originalTargets);
	const markerCounter = markerMap.get(markerName) ?? /* @__PURE__ */ new WeakMap();
	markerMap.set(markerName, markerCounter);
	const hiddenNodes = /* @__PURE__ */ new Set();
	const visibleAncestors = /* @__PURE__ */ new WeakSet();
	const keptTargets = new Map(targets);
	for (const target of querySelectorAll(parentNode, EXCLUDED_SELECTOR)) keptTargets.set(target, target);
	const shadowRoots = /* @__PURE__ */ new Set();
	for (const [target, correctedTarget] of targets) {
		if (correctedTarget === target) continue;
		visibleAncestors.add(correctedTarget);
		if (!isInsideKeptElement(correctedTarget)) for (const shadowRoot of getShadowRootsBetween(parentNode, target).reverse()) {
			if (isInsideKeptElement(shadowRoot.host)) break;
			shadowRoots.add(shadowRoot);
			keepExcludedElementsInShadowRoot(shadowRoot, correctedTarget);
		}
	}
	let elementsToKeep = /* @__PURE__ */ new Set();
	let elementsToStop = /* @__PURE__ */ new Set();
	let isReleased = false;
	hideOutsideKeptTargets(parentNode, keptTargets.values());
	for (const shadowRoot of shadowRoots) hideInsideShadowRoot(shadowRoot);
	lockCount++;
	addEventListener(parentNode, EXCLUDED_ELEMENT_MOUNT_EVENT, handleExcludedElementMount);
	addEventListener(parentNode, EXCLUDED_ELEMENT_UNMOUNT_EVENT, handleExcludedElementUnmount);
	return Object.assign(/* @__PURE__ */ __name$1(() => {
		isReleased = true;
		removeEventListener(parentNode, EXCLUDED_ELEMENT_MOUNT_EVENT, handleExcludedElementMount);
		removeEventListener(parentNode, EXCLUDED_ELEMENT_UNMOUNT_EVENT, handleExcludedElementUnmount);
		for (const node of hiddenNodes) unhideNode(node);
		lockCount--;
		if (!lockCount) {
			counterMap = /* @__PURE__ */ new WeakMap();
			uncontrolledNodes = /* @__PURE__ */ new WeakMap();
			markerMap.clear();
		}
	}, "undo"), { keep(element) {
		if (!isReleased) keepAddedElement(element);
		return () => releaseRemovedElement(element);
	} });
	function hideOutsideKeptTargets(root, targetsToKeep) {
		elementsToKeep = /* @__PURE__ */ new Set();
		elementsToStop = new Set(keptTargets.keys());
		for (const target of targetsToKeep) keep(target);
		deep(root);
		elementsToKeep.clear();
		elementsToStop.clear();
	}
	function keepExcludedElementsInShadowRoot(shadowRoot, standIn) {
		visibleAncestors.add(shadowRoot.host);
		for (const element of querySelectorAll(shadowRoot, EXCLUDED_SELECTOR)) if (!keptTargets.has(element)) keptTargets.set(element, standIn);
	}
	function hideInsideShadowRoot(shadowRoot) {
		const targetsInShadowRoot = getRenderingSlots(shadowRoot);
		for (const target of keptTargets.keys()) {
			const corrected = getCorrectedTarget(shadowRoot, target);
			if (corrected) targetsInShadowRoot.push(corrected);
		}
		hideOutsideKeptTargets(shadowRoot, targetsInShadowRoot);
	}
	function containsRenderingSlot(shadowRoot, node) {
		return shadowRoot !== null && contains(shadowRoot, node) && getRenderingSlots(node).length > 0;
	}
	function isInsideKeptElement(node) {
		for (const target of keptTargets.keys()) if (contains(target, node)) return true;
		return false;
	}
	function hideNode(node) {
		const attr = getAttribute(node, controlAttribute);
		const alreadyHidden = controlAttribute === "inert" ? attr !== null : attr !== null && attr !== "false";
		const counterValue = (counterMap.get(node) || 0) + 1;
		const markerValue = (markerCounter.get(node) || 0) + 1;
		counterMap.set(node, counterValue);
		markerCounter.set(node, markerValue);
		hiddenNodes.add(node);
		if (counterValue === 1 && alreadyHidden) uncontrolledNodes.set(node, true);
		if (markerValue === 1) setAttribute(node, markerName, "true");
		if (!alreadyHidden) setAttribute(node, controlAttribute, "true");
	}
	function unhideNode(node) {
		const counterValue = counterMap.get(node) - 1;
		const markerValue = markerCounter.get(node) - 1;
		counterMap.set(node, counterValue);
		markerCounter.set(node, markerValue);
		hiddenNodes.delete(node);
		if (!counterValue) {
			if (!uncontrolledNodes.has(node)) removeAttribute(node, controlAttribute);
			uncontrolledNodes.delete(node);
		}
		if (!markerValue) removeAttribute(node, markerName);
	}
	function containsKeptTarget(node) {
		for (const [target, correctedTarget] of keptTargets) if (contains(node, target) || correctedTarget !== target && (contains(node, correctedTarget) || getCorrectedTarget(node, target) !== null)) return true;
		return false;
	}
	function handleExcludedElementMount(event) {
		keepAddedElement(getEventTarget(event));
	}
	function handleExcludedElementUnmount(event) {
		releaseRemovedElement(getEventTarget(event));
	}
	function keepAddedElement(element) {
		if (keptTargets.has(element)) return;
		const correctedTarget = getCorrectedTarget(parentNode, element);
		if (!correctedTarget) return;
		let hiddenAncestor = null;
		let isInsideVisibleAncestor = false;
		let node = element;
		while (node) {
			if (hiddenNodes.has(node)) {
				hiddenAncestor = node;
				break;
			}
			if (visibleAncestors.has(node)) isInsideVisibleAncestor = true;
			node = getParentElementInside(node);
		}
		if (!hiddenAncestor && !isInsideVisibleAncestor) return;
		keptTargets.set(element, correctedTarget);
		if (correctedTarget !== element) visibleAncestors.add(correctedTarget);
		if (!hiddenAncestor) return;
		unhideNode(hiddenAncestor);
		if (contains(hiddenAncestor, element)) {
			const isInsideShadowRoot = getContainingShadowRoot(hiddenAncestor) !== null;
			hideOutsideKeptTargets(hiddenAncestor, [element, ...isInsideShadowRoot ? getRenderingSlots(hiddenAncestor) : []]);
			return;
		}
		const ancestorTarget = getCorrectedTarget(hiddenAncestor, element);
		const elementShadowRoots = getShadowRootsBetween(hiddenAncestor, element);
		for (const shadowRoot of elementShadowRoots) keepExcludedElementsInShadowRoot(shadowRoot, correctedTarget);
		if (ancestorTarget) {
			const isInsideShadowRoot = getContainingShadowRoot(hiddenAncestor) !== null;
			hideOutsideKeptTargets(hiddenAncestor, [ancestorTarget, ...isInsideShadowRoot ? getRenderingSlots(hiddenAncestor) : []]);
		}
		for (const shadowRoot of elementShadowRoots) hideInsideShadowRoot(shadowRoot);
	}
	function releaseRemovedElement(element) {
		const correctedTarget = keptTargets.get(element);
		if (!correctedTarget) return;
		const ancestors = [];
		let ancestor = getParentElementInside(element);
		while (ancestor) {
			ancestors.push(ancestor);
			ancestor = getParentElementInside(ancestor);
		}
		const elementShadowRoots = correctedTarget === element ? [] : getShadowRootsBetween(parentNode, element);
		queueMicrotask(() => {
			if (isReleased || isConnected(element)) return;
			keptTargets.delete(element);
			for (const [target, correctedTarget2] of keptTargets) if (correctedTarget2 !== target && !isConnected(target)) keptTargets.delete(target);
			let nodeToHide = null;
			for (const ancestor2 of ancestors) {
				if (!isConnected(ancestor2)) continue;
				if (containsKeptTarget(ancestor2) || isInsideKeptElement(ancestor2)) break;
				const ancestorShadowRoot = getContainingShadowRoot(ancestor2);
				if (visibleAncestors.has(ancestor2) && !containsRenderingSlot(ancestorShadowRoot, ancestor2)) nodeToHide = ancestor2;
			}
			if (!nodeToHide) return;
			const hiddenShadowRoots = elementShadowRoots.filter((sr) => getCorrectedTarget(nodeToHide, sr.host) !== null);
			for (const node of hiddenNodes) if (contains(nodeToHide, node) || hiddenShadowRoots.some((sr) => contains(sr, node))) unhideNode(node);
			hideNode(nodeToHide);
		});
	}
	function getParentElementInside(node) {
		return getParentNode(node) === parentNode ? null : getComposedParentElement$1(node);
	}
	function keep(el) {
		if (!el || elementsToKeep.has(el)) return;
		elementsToKeep.add(el);
		keep(getParentNode(el));
	}
	function deep(parent) {
		if (!parent || elementsToStop.has(parent)) return;
		visibleAncestors.add(parent);
		for (let node = getFirstElementChild(parent); node !== null; node = getNextElementSibling(node)) {
			if (SKIPPED_ELEMENTS.has(getLocalName(node))) continue;
			if (elementsToKeep.has(node)) deep(node);
			else try {
				hideNode(node);
			} catch (e) {}
		}
	}
}
__name$1(applyAttributeToOthers, "applyAttributeToOthers");
function hideOthers(originalTargets, parentNode, markerName = "data-aria-hidden") {
	return applyAttributeToOthers(originalTargets, parentNode, markerName, "aria-hidden");
}
__name$1(hideOthers, "hideOthers");
function inertOthers(originalTargets, parentNode, markerName = "data-inert-ed") {
	return applyAttributeToOthers(originalTargets, parentNode, markerName, "inert");
}
__name$1(inertOthers, "inertOthers");
function supportsInert() {
	return typeof HTMLElement !== "undefined" && HTMLElement.prototype.hasOwnProperty("inert");
}
__name$1(supportsInert, "supportsInert");
function suppressOthers(originalTargets, parentNode, markerName = "data-suppressed") {
	return (supportsInert() ? inertOthers : hideOthers)(originalTargets, parentNode, markerName);
}
__name$1(suppressOthers, "suppressOthers");
//#endregion
//#region node_modules/@radix-ui/react-dialog/dist/index.mjs
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var DIALOG_NAME = "Dialog";
var [createDialogContext, createDialogScope] = /* @__PURE__ */ createContextScope(DIALOG_NAME);
var [DialogProvider, useDialogContext] = createDialogContext(DIALOG_NAME);
var Dialog = /* @__PURE__ */ __name((props) => {
	const { __scopeDialog, children, open: openProp, defaultOpen, onOpenChange, modal = true } = props;
	const triggerRef = import_react.useRef(null);
	const contentRef = import_react.useRef(null);
	const [content, setContent] = import_react.useState(null);
	const { nodes: branchNodes, registry: branchRegistry } = useFocusScopeBranchRegistry();
	const [open, setOpen] = useControllableState({
		prop: openProp,
		defaultProp: defaultOpen ?? false,
		onChange: onOpenChange,
		caller: DIALOG_NAME
	});
	const defaultTitleId = useId();
	const defaultContentId = useId();
	const [titleId, setTitleId] = import_react.useState(defaultTitleId);
	const [contentId, setContentId] = import_react.useState(defaultContentId);
	const [descriptionIds, setDescriptionIds] = import_react.useState(() => /* @__PURE__ */ new Set());
	const [titleCount, setTitleCount] = import_react.useState(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogProvider, {
		scope: __scopeDialog,
		triggerRef,
		contentRef,
		content,
		onContentChange: setContent,
		contentId: contentId || defaultContentId,
		setContentId,
		titleId: titleId || defaultTitleId,
		setTitleId,
		descriptionIds,
		setDescriptionIds,
		titlePresent: titleCount > 0,
		descriptionPresent: descriptionIds.size > 0,
		setTitleCount,
		open,
		onOpenChange: setOpen,
		onOpenToggle: import_react.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
		modal,
		branchNodes,
		branchRegistry,
		children
	});
}, "Dialog");
var PORTAL_NAME = "DialogPortal";
var [PortalProvider, usePortalContext] = createDialogContext(PORTAL_NAME, { forceMount: void 0 });
var DialogPortal = /* @__PURE__ */ __name((props) => {
	const { __scopeDialog, forceMount, children, container } = props;
	const context = useDialogContext(PORTAL_NAME, __scopeDialog);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalProvider, {
		scope: __scopeDialog,
		forceMount,
		children: import_react.Children.map(children, (child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || context.open,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
				asChild: true,
				container,
				children: child
			})
		}))
	});
}, "DialogPortal");
var OVERLAY_NAME = "DialogOverlay";
var DialogOverlay = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogOverlay2(props, forwardedRef) {
	const portalContext = usePortalContext(OVERLAY_NAME, props.__scopeDialog);
	const { forceMount = portalContext.forceMount, ...overlayProps } = props;
	const context = useDialogContext(OVERLAY_NAME, props.__scopeDialog);
	return context.modal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlayImpl, {
			...overlayProps,
			ref: forwardedRef
		})
	}) : null;
}, "DialogOverlay"));
var Slot = /* @__PURE__ */ createSlot("DialogOverlay.RemoveScroll");
var activeShadowDialogOverlays = [];
var DialogOverlayImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogOverlayImpl2(props, forwardedRef) {
	const { __scopeDialog, ...overlayProps } = props;
	const context = useDialogContext(OVERLAY_NAME, __scopeDialog);
	const registerDismissableSurface = useDismissableLayerSurface();
	const overlayRef = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, registerDismissableSurface, overlayRef);
	const overlayTokenRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (!context.open) return;
		const overlayToken = Symbol();
		overlayTokenRef.current = overlayToken;
		activeShadowDialogOverlays.push(overlayToken);
		return () => {
			const index = activeShadowDialogOverlays.lastIndexOf(overlayToken);
			if (index !== -1) activeShadowDialogOverlays.splice(index, 1);
			if (overlayTokenRef.current === overlayToken) overlayTokenRef.current = null;
		};
	}, [context.open]);
	import_react.useEffect(() => {
		const overlay = overlayRef.current;
		const candidateShards = [context.content ?? context.contentRef.current, ...context.branchNodes].filter((node) => node !== null && !overlay?.contains(node));
		const shardsByShadowRoot = /* @__PURE__ */ new Map();
		for (const shard of candidateShards) {
			const rootNode = shard.getRootNode();
			if (isShadowRoot(rootNode)) {
				const list = shardsByShadowRoot.get(rootNode) ?? [];
				list.push(shard);
				shardsByShadowRoot.set(rootNode, list);
			}
		}
		if (shardsByShadowRoot.size === 0) return;
		const cleanups = [];
		for (const [shadowRoot, rootShards] of shardsByShadowRoot) {
			let lastTouch = null;
			const findMatchingShard = /* @__PURE__ */ __name((event, target) => {
				const path = event.composedPath();
				return rootShards.find((node) => path.includes(node) || node.contains(target));
			}, "findMatchingShard");
			const isTopmostOverlay = /* @__PURE__ */ __name(() => overlayTokenRef.current !== null && activeShadowDialogOverlays[activeShadowDialogOverlays.length - 1] === overlayTokenRef.current, "isTopmostOverlay");
			const handleWheel = /* @__PURE__ */ __name((event) => {
				if (!isTopmostOverlay()) return;
				const wheelEvent = event;
				const target = wheelEvent.composedPath()[0] ?? wheelEvent.target;
				if (!isNode(target)) return;
				const shard = findMatchingShard(wheelEvent, target);
				if (!shard) return;
				if (wheelEvent.ctrlKey || canScrollInDirection(target, shard, wheelEvent.deltaX, wheelEvent.deltaY)) wheelEvent.stopPropagation();
			}, "handleWheel");
			const handleTouchStart = /* @__PURE__ */ __name((event) => {
				const touch = event.touches[0];
				lastTouch = touch ? {
					x: touch.clientX,
					y: touch.clientY
				} : null;
			}, "handleTouchStart");
			const handleTouchMove = /* @__PURE__ */ __name((event) => {
				if (!isTopmostOverlay()) return;
				const touchEvent = event;
				const target = touchEvent.composedPath()[0] ?? touchEvent.target;
				if (!isNode(target)) return;
				const shard = findMatchingShard(touchEvent, target);
				if (!shard) return;
				if (touchEvent.touches.length > 1) {
					touchEvent.stopPropagation();
					return;
				}
				const touch = touchEvent.touches[0];
				if (!touch || !lastTouch) return;
				const deltaX = lastTouch.x - touch.clientX;
				const deltaY = lastTouch.y - touch.clientY;
				lastTouch = {
					x: touch.clientX,
					y: touch.clientY
				};
				if (canScrollInDirection(target, shard, deltaX, deltaY)) touchEvent.stopPropagation();
			}, "handleTouchMove");
			shadowRoot.addEventListener("wheel", handleWheel);
			shadowRoot.addEventListener("touchstart", handleTouchStart);
			shadowRoot.addEventListener("touchmove", handleTouchMove);
			cleanups.push(() => {
				shadowRoot.removeEventListener("wheel", handleWheel);
				shadowRoot.removeEventListener("touchstart", handleTouchStart);
				shadowRoot.removeEventListener("touchmove", handleTouchMove);
			});
		}
		return () => {
			for (const cleanup of cleanups) cleanup();
		};
	}, [
		context.content,
		context.contentRef,
		context.branchNodes,
		context.open
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReactRemoveScroll, {
		as: Slot,
		allowPinchZoom: true,
		shards: import_react.useMemo(() => [context.contentRef, ...context.branchNodes.map((node) => ({ current: node }))], [context.contentRef, context.branchNodes]),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			"data-state": getState(context.open),
			...overlayProps,
			ref: composedRefs,
			style: {
				pointerEvents: "auto",
				...overlayProps.style
			}
		})
	});
}, "DialogOverlayImpl"));
var CONTENT_NAME = "DialogContent";
var DialogContent = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogContent2(props, forwardedRef) {
	const portalContext = usePortalContext(CONTENT_NAME, props.__scopeDialog);
	const { forceMount = portalContext.forceMount, ...contentProps } = props;
	const context = useDialogContext(CONTENT_NAME, props.__scopeDialog);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || context.open,
		children: context.modal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContentModal, {
			...contentProps,
			ref: forwardedRef
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContentNonModal, {
			...contentProps,
			ref: forwardedRef
		})
	});
}, "DialogContent"));
var DialogContentModal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogContentModal2(props, forwardedRef) {
	const context = useDialogContext(CONTENT_NAME, props.__scopeDialog);
	const contentRef = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, context.contentRef, context.onContentChange, contentRef);
	const portalRegistry = usePortalRegistry();
	import_react.useEffect(() => {
		if (!context.open) return;
		const content = contentRef.current;
		if (content) {
			const ownerDocument = getOwnerDocument(content);
			const portalledElements = [...portalRegistry.elements].filter((element) => getOwnerDocument(element) === ownerDocument);
			const hiddenOthers = hideOthers(/* @__PURE__ */ new Set([content, ...portalledElements]), ownerDocument.body);
			const unsubscribe = portalRegistry.subscribe((element) => {
				if (getOwnerDocument(element) === ownerDocument) return hiddenOthers.keep(element);
			});
			return () => {
				unsubscribe();
				hiddenOthers();
			};
		}
	}, [context.open, portalRegistry]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalRegistryProvider, {
		registry: portalRegistry,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContentImpl, {
			...props,
			ref: composedRefs,
			trapFocus: context.open,
			disableOutsidePointerEvents: context.open,
			onCloseAutoFocus: composeEventHandlers(props.onCloseAutoFocus, (event) => {
				event.preventDefault();
				context.triggerRef.current?.focus();
			}),
			onPointerDownOutside: composeEventHandlers(props.onPointerDownOutside, (event) => {
				const originalEvent = event.detail.originalEvent;
				const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
				if (originalEvent.button === 2 || ctrlLeftClick) event.preventDefault();
			}),
			onFocusOutside: composeEventHandlers(props.onFocusOutside, (event) => event.preventDefault())
		})
	});
}, "DialogContentModal"));
var DialogContentNonModal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogContentNonModal2(props, forwardedRef) {
	const context = useDialogContext(CONTENT_NAME, props.__scopeDialog);
	const hasInteractedOutsideRef = import_react.useRef(false);
	const hasPointerDownOutsideRef = import_react.useRef(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContentImpl, {
		...props,
		ref: forwardedRef,
		trapFocus: false,
		disableOutsidePointerEvents: false,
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
			if (!event.defaultPrevented) {
				hasInteractedOutsideRef.current = true;
				if (event.detail.originalEvent.type === "pointerdown") hasPointerDownOutsideRef.current = true;
			}
			const target = event.target;
			if (context.triggerRef.current?.contains(target)) event.preventDefault();
			if (event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.current) event.preventDefault();
		}
	});
}, "DialogContentNonModal"));
var DialogContentImpl = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogContentImpl2(props, forwardedRef) {
	const { __scopeDialog, trapFocus, onOpenAutoFocus, onCloseAutoFocus, "aria-describedby": ariaDescribedby, children, id: idProp, ...contentProps } = props;
	const context = useDialogContext(CONTENT_NAME, __scopeDialog);
	const [content, setContent] = import_react.useState(null);
	const composedRefs = useComposedRefs(forwardedRef, setContent);
	useFocusGuards(content ? getOwnerDocument(content) : null);
	const { setContentId } = context;
	useLayoutEffect2(() => {
		setContentId(toValidId(idProp) || void 0);
		return () => setContentId(void 0);
	}, [idProp, setContentId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScopeBranchProvider, {
		registry: context.branchRegistry,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScope, {
			asChild: true,
			loop: true,
			trapped: trapFocus,
			branches: context.branchNodes,
			onMountAutoFocus: onOpenAutoFocus,
			onUnmountAutoFocus: onCloseAutoFocus,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DismissableLayer, {
				role: "dialog",
				id: context.contentId,
				"aria-labelledby": context.titlePresent ? context.titleId : void 0,
				"aria-describedby": context.descriptionPresent ? concatAriaDescribedby(ariaDescribedby, ...context.descriptionIds) : ariaDescribedby,
				"data-state": getState(context.open),
				...contentProps,
				ref: composedRefs,
				deferPointerDownOutside: true,
				onDismiss: () => context.onOpenChange(false),
				children
			})
		})
	});
}, "DialogContentImpl"));
var DialogTitle = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogTitle2(props, forwardedRef) {
	const { __scopeDialog, id: idProp, ...titleProps } = props;
	const context = useDialogContext("DialogTitle", __scopeDialog);
	const { setTitleCount, setTitleId } = context;
	useLayoutEffect2(() => {
		setTitleCount((count) => count + 1);
		return () => setTitleCount((count) => count - 1);
	}, [setTitleCount]);
	useLayoutEffect2(() => {
		setTitleId(toValidId(idProp) || void 0);
		return () => setTitleId(void 0);
	}, [idProp, setTitleId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.h2, {
		id: context.titleId,
		...titleProps,
		ref: forwardedRef
	});
}, "DialogTitle"));
var DialogDescription = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogDescription2(props, forwardedRef) {
	const { __scopeDialog, id: idProp, ...descriptionProps } = props;
	const { setDescriptionIds } = useDialogContext("DialogDescription", __scopeDialog);
	const generatedId = useId();
	const id = toValidId(idProp) || generatedId;
	useLayoutEffect2(() => {
		setDescriptionIds((descriptionIds) => {
			if (descriptionIds.has(id)) return descriptionIds;
			const newDescriptionIds = new Set(descriptionIds);
			newDescriptionIds.add(id);
			return newDescriptionIds;
		});
		return () => {
			setDescriptionIds((descriptionIds) => {
				const newDescriptionIds = new Set(descriptionIds);
				newDescriptionIds.delete(id);
				return newDescriptionIds.size === descriptionIds.size ? descriptionIds : newDescriptionIds;
			});
		};
	}, [setDescriptionIds, id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.p, {
		id,
		...descriptionProps,
		ref: forwardedRef
	});
}, "DialogDescription"));
var CLOSE_NAME = "DialogClose";
var DialogClose = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function DialogClose2(props, forwardedRef) {
	const { __scopeDialog, ...closeProps } = props;
	const context = useDialogContext(CLOSE_NAME, __scopeDialog);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
		type: "button",
		...closeProps,
		ref: forwardedRef,
		onClick: composeEventHandlers(props.onClick, () => context.onOpenChange(false))
	});
}, "DialogClose"));
function getState(open) {
	return open ? "open" : "closed";
}
__name(getState, "getState");
function toValidId(value) {
	if (typeof value === "number") return String(value);
	return value;
}
__name(toValidId, "toValidId");
function isScrollableOverflow(overflow) {
	return overflow === "auto" || overflow === "scroll" || overflow === "overlay";
}
__name(isScrollableOverflow, "isScrollableOverflow");
function getComposedParentElement(node) {
	if (node.parentElement) return node.parentElement;
	const parent = node.parentNode;
	return parent && isShadowRoot(parent) ? parent.host : null;
}
__name(getComposedParentElement, "getComposedParentElement");
function canScrollInDirection(target, boundary, deltaX, deltaY) {
	let current = isDOMElement(target) ? target : getComposedParentElement(target);
	while (current) {
		const styles = getOwnerWindow(current).getComputedStyle(current);
		if (deltaY !== 0 && Math.abs(deltaY) >= Math.abs(deltaX) && current.scrollHeight > current.clientHeight && isScrollableOverflow(styles.overflowY)) {
			if (deltaY > 0 && current.scrollTop + current.clientHeight < current.scrollHeight) return true;
			if (deltaY < 0 && current.scrollTop > 0) return true;
		}
		if (deltaX !== 0 && Math.abs(deltaX) >= Math.abs(deltaY) && current.scrollWidth > current.clientWidth && isScrollableOverflow(styles.overflowX)) if (styles.direction === "rtl") {
			const maxScrollLeft = current.scrollWidth - current.clientWidth;
			if (deltaX < 0 && Math.abs(current.scrollLeft) < maxScrollLeft) return true;
			if (deltaX > 0 && current.scrollLeft < 0) return true;
		} else {
			if (deltaX > 0 && current.scrollLeft + current.clientWidth < current.scrollWidth) return true;
			if (deltaX < 0 && current.scrollLeft > 0) return true;
		}
		if (current === boundary) break;
		current = getComposedParentElement(current);
	}
	return false;
}
__name(canScrollInDirection, "canScrollInDirection");
//#endregion
export { concatAriaDescribedby as $, composeEventHandlers as A, isFrame as B, useCallbackRef$1 as C, localizeStatus as Ct, useId as D, require_react_dom as Dt, useControllableState as E, require_jsx_runtime as Et, getOwnerDocument as F, isVisible as G, isRadioInputElement as H, getOwnerWindow as I, cn as J, canUseDOM as K, getRootActiveElement as L, findVisible as M, getFieldsets as N, useLayoutEffect2 as O, require_react as Ot, getNextTabbableCandidates as P, whenMouse as Q, isFieldsetDisabled as R, DismissableLayerBranch as S, localizeStaffRole as St, dispatchDiscreteCustomEvent as T, createLucideIcon as Tt, isShadowRoot as U, isNode as V, isTabbableCandidate as W, createSlot as X, cva as Y, createSlottable as Z, useFocusScopeBranch as _, localizeRentalPlan as _t, DialogOverlay as a, localizeAlgerianDelivery as at, wrapArray as b, localizeShipmentStatus as bt, hideOthers as c, localizeCommissionSummary as ct, Presence as d, localizeHighlightTag as dt, useComposedRefs as et, Portal as f, localizeOrderSource as ft, FocusScopeBranchProvider as g, localizeReferralAlert as gt, FocusScope as h, localizeProductName as ht, DialogDescription as i, TRANSLATIONS as it, createUntabbableRadioCheck as j, createContextScope as k, ReactRemoveScroll as l, localizeCountryName as lt, usePortalRegistry as m, localizeProductDescription as mt, DialogClose as n, languageOptions as nt, DialogPortal as o, localizeCategory as ot, PortalRegistryProvider as p, localizePavilion as pt, Button as q, DialogContent as r, useLanguage as rt, DialogTitle as s, localizeColor as st, Dialog as t, LanguageProvider as tt, useFocusGuards as u, localizeFabric as ut, useFocusScopeBranchRegistry as v, localizeSaleMode as vt, Primitive as w, X as wt, DismissableLayer as x, localizeShop as xt, useFocusScopeTabBoundary as y, localizeSeriesSizes as yt, isFormElement as z };
