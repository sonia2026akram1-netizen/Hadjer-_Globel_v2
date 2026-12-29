import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/images/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!/^products\/[a-f0-9-]+\.(webp|png|jpe?g)$/.test(path)) {
          return new Response("Not found", { status: 404 });
        }
        const { hasSupabaseAdminEnv, mockImages } = await import("@/lib/mock-store.server");
        if (!hasSupabaseAdminEnv()) {
          const entry = mockImages.get(path);
          if (!entry) return new Response("Not found", { status: 404 });
          return new Response(new Uint8Array(entry.data), {
            headers: {
              "Content-Type": entry.type,
              "Cache-Control": "public, max-age=86400",
              "X-Content-Type-Options": "nosniff",
            },
          });
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from("product-images").download(path);
        if (error || !data) {
          const entry = mockImages.get(path);
          if (entry) {
            return new Response(new Uint8Array(entry.data), {
              headers: {
                "Content-Type": entry.type,
                "Cache-Control": "public, max-age=86400",
                "X-Content-Type-Options": "nosniff",
              },
            });
          }
          return new Response("Not found", { status: 404 });
        }
        return new Response(data, {
          headers: {
            "Content-Type": data.type || "image/webp",
            "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
