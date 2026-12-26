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
    sessionStorage.removeItem("hm_sw_cleared");
  } catch {
    // Ignore storage access restrictions
  }

  // Global error listener to automatically recover from stale chunk / dynamic import failures
  window.addEventListener("error", (event) => {
    const message = event.message || "";
    if (
      message.includes("Failed to fetch dynamically imported module") ||
      message.includes("Importing a module script failed") ||
      message.includes("Loading chunk")
    ) {
      try {
        const reloaded = sessionStorage.getItem("hm_chunk_reload");
        if (!reloaded) {
          sessionStorage.setItem("hm_chunk_reload", "1");
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
    }
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason?.message || String(event.reason || "");
    if (
      reason.includes("Failed to fetch dynamically imported module") ||
      reason.includes("Importing a module script failed") ||
      reason.includes("Loading chunk")
    ) {
      try {
        const reloaded = sessionStorage.getItem("hm_chunk_reload");
        if (!reloaded) {
          sessionStorage.setItem("hm_chunk_reload", "1");
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
    }
  });
}

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <StartClient />
    </StrictMode>,
  );
});
