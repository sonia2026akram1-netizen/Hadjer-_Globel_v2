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
  const readRetryRaw = (key: string): string | null => {
    try {
      const val = sessionStorage.getItem(key);
      if (val !== null) return val;
    } catch {
      // Ignore storage access restrictions
    }
    try {
      const match = String(window.name || "").match(new RegExp(`(?:^|;)${key}=([^;]*)`));
      if (match?.[1]) return decodeURIComponent(match[1]);
    } catch {
      // Ignore window.name access restrictions
    }
    return null;
  };

  const writeRetryRaw = (key: string, value: string): boolean => {
    let persisted = false;
    try {
      sessionStorage.setItem(key, value);
      persisted = sessionStorage.getItem(key) === value;
    } catch {
      persisted = false;
    }
    if (!persisted) {
      try {
        const parts = String(window.name || "")
          .split(";")
          .filter((entry) => entry && !entry.startsWith(`${key}=`));
        parts.push(`${key}=${encodeURIComponent(value)}`);
        window.name = parts.join(";");
        persisted = window.name.startsWith(`${key}=`) || window.name.includes(`;${key}=`);
      } catch {
        persisted = false;
      }
    }
    return persisted;
  };

  const clearRetryKey = (key: string) => {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // Ignore storage access restrictions
    }
    try {
      if (window.name) {
        window.name = window.name
          .split(";")
          .filter((entry) => entry && !entry.startsWith(`${key}=`))
          .join(";");
      }
    } catch {
      // Ignore window.name restrictions
    }
  };

  // Clear retry counters only after hydration settles so mid-boot errors stay bounded
  window.setTimeout(() => {
    clearRetryKey("hm_mod_retry");
    clearRetryKey("hm_mod_retry_v2");
    clearRetryKey("hm_chunk_reload");
    clearRetryKey("hm_sw_cleared");
  }, 1500);

  const isModuleLoadError = (text: string) =>
    text.includes("Failed to fetch dynamically imported module") ||
    text.includes("Importing a module script failed") ||
    text.includes("error loading dynamically imported module") ||
    text.includes("ChunkLoadError") ||
    text.includes("Loading chunk");

  let chunkReloadScheduled = false;
  const maxRetries = import.meta.env.DEV ? 3 : 2;

  const recoverFromChunkError = (event: Event) => {
    if (chunkReloadScheduled) {
      event.preventDefault();
      return;
    }
    try {
      const now = Date.now();
      const raw = readRetryRaw("hm_chunk_reload");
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
      if (state.c < maxRetries) {
        state.c += 1;
        if (!writeRetryRaw("hm_chunk_reload", JSON.stringify(state))) {
          return;
        }
        event.preventDefault();
        chunkReloadScheduled = true;
        window.location.reload();
      }
    } catch {
      // Do not blindly reload without persisted counter to prevent infinite loops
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
  if (typeof window !== "undefined") {
    (window as Window & { __hm_booted?: boolean }).__hm_booted = true;
  }
  hydrateRoot(
    document,
    <StrictMode>
      <StartClient />
    </StrictMode>,
  );
});
