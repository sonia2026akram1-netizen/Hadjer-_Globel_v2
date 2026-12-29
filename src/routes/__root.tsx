import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { StoreProvider } from "@/components/store-provider";
import { CustomerAuthProvider } from "@/components/customer-auth-provider";
import { MarketProvider } from "@/components/market-provider";
import { LanguageProvider } from "@/components/language-provider";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { AnalyticsPixels } from "@/components/analytics-pixels";
import { WinterSnowEffect } from "@/components/winter-snow-effect";
import { OfflineIndicator } from "@/components/offline-indicator";
import { Toaster } from "@/components/ui/sonner";
import { RealtimeNotifications } from "@/components/realtime-notifications";
import { TRANSLATIONS, type AppLocale } from "@/lib/translations";

function readPreferredLocale(): AppLocale {
  if (typeof document !== "undefined") {
    const lang = document.documentElement.lang;
    if (lang === "ar" || lang === "fr" || lang === "en" || lang === "tr" || lang === "zh") {
      return lang;
    }
  }
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem("hadjer-mall-language");
      if (saved === "ar" || saved === "fr" || saved === "en" || saved === "tr" || saved === "zh") {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
  }
  return "ar";
}

function NotFoundComponent() {
  const loc = readPreferredLocale();
  const dict = TRANSLATIONS[loc];
  return (
    <div
      dir={loc === "ar" ? "rtl" : "ltr"}
      lang={loc}
      className="flex min-h-screen items-center justify-center bg-background px-4 text-center"
    >
      <div>
        <p className="font-display text-7xl text-gold">404</p>
        <h1 className="mt-3 text-2xl font-semibold">{dict.notFoundTitle}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{dict.notFoundDesc}</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground"
        >
          {dict.backToStoreBtn}
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const loc = readPreferredLocale();
  const dict = TRANSLATIONS[loc];
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div
      dir={loc === "ar" ? "rtl" : "ltr"}
      lang={loc}
      className="flex min-h-screen items-center justify-center bg-background px-4 text-center"
    >
      <div className="max-w-md">
        <h1 className="text-2xl font-semibold">{dict.errorPageTitle}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{dict.errorPageDesc}</p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"
          >
            {dict.retryBtn}
          </button>
          <a href="/" className="rounded-full border px-5 py-2.5 text-sm">
            {dict.backHomeBtn}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية" },
      {
        name: "description",
        content:
          "مول تجاري عالمي بنظام تأجير المحلات للتجار مع 5 أجنحة دولية: الجزائر، الصين، تركيا، فرنسا وتونس.",
      },
      { name: "author", content: "هاجر مول العالمي" },
      { property: "og:title", content: "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية" },
      {
        property: "og:description",
        content: "تسوّق من محلات الجزائر، الصين، تركيا، فرنسا وتونس أو افتح محلك في المول.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#15100C" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Hadjer Mall" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Sans:wght@400;500;600;700;800&family=Tajawal:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        children: `(function(){function readRaw(k){try{var v=sessionStorage.getItem(k);if(v!==null)return v;}catch(_){}try{var m=String(window.name||"").match(new RegExp("(?:^|;)"+k+"=([^;]*)"));if(m)return decodeURIComponent(m[1]);}catch(_){}return null;}function writeRaw(k,v){var ok=false;try{sessionStorage.setItem(k,v);ok=sessionStorage.getItem(k)===v;}catch(_){}if(!ok){try{var parts=String(window.name||"").split(";").filter(function(p){return p&&p.indexOf(k+"=")!==0;});parts.push(k+"="+encodeURIComponent(v));window.name=parts.join(";");ok=String(window.name||"").indexOf(k+"=")===0||String(window.name||"").indexOf(";"+k+"=")!==-1;}catch(_){}}return ok;}try{var h=location.hostname;var isDev=h.indexOf("ais-dev-")===0||h==="localhost"||h==="127.0.0.1";if(isDev&&"serviceWorker"in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){if(rs&&rs.length){Promise.all(rs.map(function(r){return r.unregister();})).catch(function(){});}}).catch(function(){});if("caches"in window){caches.keys().then(function(ks){ks.forEach(function(k){if(k.indexOf("hadjer-mall-")===0)caches.delete(k);});}).catch(function(){});}}}catch(_){}var reloading=false;function probeClientAndReload(attempt){fetch("/src/client.tsx?hm_probe="+Date.now(),{cache:"no-store"}).then(function(res){var ct=(res&&res.headers&&res.headers.get("content-type"))||"";if(res&&res.ok&&ct.indexOf("javascript")!==-1){location.reload();return;}if(attempt<6){setTimeout(function(){probeClientAndReload(attempt+1);},800);}else{location.reload();}}).catch(function(){if(attempt<6){setTimeout(function(){probeClientAndReload(attempt+1);},800);}else{location.reload();}});}function retryIfModuleError(msg,ev){try{var t=ev&&ev.target;var scriptSrc=t&&t.tagName==="SCRIPT"&&t.src?String(t.src):"";var s=msg?String(msg):"";var isModErr=s.indexOf("Failed to fetch dynamically imported module")!==-1||s.indexOf("Importing a module script failed")!==-1||s.indexOf("error loading dynamically imported module")!==-1||s.indexOf("ChunkLoadError")!==-1||s.indexOf("Loading chunk")!==-1||(scriptSrc&&(scriptSrc.indexOf("/src/client.tsx")!==-1||scriptSrc.indexOf("tanstack-start-dev-client-entry")!==-1||scriptSrc.indexOf("/assets/")!==-1));if(!isModErr)return;if(reloading){if(ev&&typeof ev.preventDefault==="function")ev.preventDefault();return;}var host=location.hostname;var isLocalOrPreview=host.indexOf("ais-dev-")===0||host==="localhost"||host==="127.0.0.1";var maxRetries=isLocalOrPreview?4:2;var windowMs=isLocalOrPreview?60000:45000;var now=Date.now();var raw=readRaw("hm_mod_retry_v2");var st={c:0,t:now};try{if(raw)st=JSON.parse(raw);}catch(_){}if(!st||typeof st.c!=="number"||typeof st.t!=="number"||now-st.t>windowMs){st={c:0,t:now};}if(st.c<maxRetries){st.c+=1;if(!writeRaw("hm_mod_retry_v2",JSON.stringify(st)))return;if(ev&&typeof ev.preventDefault==="function")ev.preventDefault();reloading=true;var delay=st.c===1?450:st.c===2?1000:1800;if(isLocalOrPreview){setTimeout(function(){probeClientAndReload(0);},delay);}else{setTimeout(function(){location.reload();},delay);}}}catch(_){}}window.addEventListener("error",function(e){var msg=(e&&(e.message||(e.error&&e.error.message)))||"";retryIfModuleError(msg,e);},true);window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;var msg=r?(r.message||r):"";retryIfModuleError(msg,e);},true);})();`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    if (import.meta.env.DEV) {
      // In live dev preview, unregister any previously installed SW so it cannot block
      // Vite dynamic module loading or iframe navigation.
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
        .catch(() => {});
      if ("caches" in window) {
        caches
          .keys()
          .then((keys) =>
            Promise.all(
              keys.filter((key) => key.startsWith("hadjer-mall-")).map((key) => caches.delete(key)),
            ),
          )
          .catch(() => {});
      }
      return undefined;
    }

    const register = () => {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .then((registration) => {
          void registration.update().catch(() => {});
        })
        .catch(() => {
          // Ignore registration errors in restricted preview sandboxes
        });
    };
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
      return () => window.removeEventListener("load", register);
    }
    return undefined;
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <MarketProvider>
          <ShippingConfigProvider>
            <AnalyticsPixels />
            <WinterSnowEffect />
            <CustomerAuthProvider>
              <StoreProvider>
                <Outlet />
                <OfflineIndicator />
                <RealtimeNotifications />
                <Toaster position="top-center" richColors />
              </StoreProvider>
            </CustomerAuthProvider>
          </ShippingConfigProvider>
        </MarketProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
