import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { StartClient } from "@tanstack/react-start/client";

if (import.meta.env.DEV && typeof window !== "undefined") {
  if ("serviceWorker" in navigator) {
    void navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
      .catch(() => {});
  }
  if ("caches" in window) {
    void caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key.startsWith("hadjer-mall-")).map((key) => caches.delete(key)),
        ),
      )
      .catch(() => {});
  }
}

if (typeof window !== "undefined") {
  try {
    sessionStorage.removeItem("hm_mod_retry");
    sessionStorage.removeItem("hm_mod_retry_v2");
    sessionStorage.removeItem("hm_chunk_reload");
    sessionStorage.removeItem("hm_sw_cleared");
  } catch {
    // Ignore storage access restrictions
  }

  const isModuleLoadError = (text: string) =>
    text.includes("Failed to fetch dynamically imported module") ||
    text.includes("Importing a module script failed") ||
    text.includes("error loading dynamically imported module") ||
    text.includes("ChunkLoadError") ||
    text.includes("Loading chunk");

  const recoverFromChunkError = (event: Event) => {
    event.preventDefault();
    try {
      const now = Date.now();
      const raw = sessionStorage.getItem("hm_chunk_reload");
      let state = { c: 0, t: now };
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as { c?: number; t?: number };
          if (typeof parsed?.c === "number" && typeof parsed?.t === "number") {
            state = { c: parsed.c, t: parsed.t };
          }
        } catch {
          state = { c: 0, t: now };
        }
      }
      if (now - state.t > 45_000) {
        state = { c: 0, t: now };
      }
      if (state.c < 3) {
        state.c += 1;
        sessionStorage.setItem("hm_chunk_reload", JSON.stringify(state));
        window.location.reload();
      }
    } catch {
      window.location.reload();
    }
  };

  // Global error listener to automatically recover from stale chunk / dynamic import failures
  window.addEventListener(
    "error",
    (event) => {
      const errMsg = event.error instanceof Error ? event.error.message : String(event.error || "");
      const message = event.message || errMsg;
      if (isModuleLoadError(message)) {
        recoverFromChunkError(event);
      }
    },
    true,
  );

  window.addEventListener(
    "unhandledrejection",
    (event) => {
      const reasonObj = event.reason as { message?: unknown } | undefined;
      const reason =
        typeof reasonObj?.message === "string" ? reasonObj.message : String(event.reason || "");
      if (isModuleLoadError(reason)) {
        recoverFromChunkError(event);
      }
    },
    true,
  );
}

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <StartClient />
    </StrictMode>,
  );
});
