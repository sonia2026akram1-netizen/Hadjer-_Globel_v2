import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { isAbortError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

function isValidHttpUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const safeSupabaseAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  const hasValidEnv =
    isValidHttpUrl(import.meta.env["VITE_SUPABASE_URL"]) &&
    Boolean(String(import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ?? "").trim());
  if (!hasValidEnv) {
    return next({ headers: {} });
  }
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  } catch {
    return next({ headers: {} });
  }
});

const errorMiddleware = createMiddleware().server(async ({ next, request }) => {
  try {
    return await next();
  } catch (error) {
    if (request.signal.aborted || isAbortError(error)) {
      return new Response(null, { status: 499 });
    }
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

// requestMiddleware runs on every request; functionMiddleware only on server functions, where
// client sendContext is unvalidated input. Append to these arrays, never replace them.
export const startInstance = createStart(() => ({
  functionMiddleware: [safeSupabaseAuth],
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
