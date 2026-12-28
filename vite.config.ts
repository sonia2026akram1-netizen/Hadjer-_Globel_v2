// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

const EMPTY_DEV_SOURCEMAP = {
  version: 3 as const,
  file: "",
  sources: [] as string[],
  names: [] as string[],
  mappings: "",
};

function stripNodeModulesDevSourceMapsPlugin(): Plugin {
  return {
    name: "hm:strip-node-modules-dev-sourcemaps",
    apply: "serve",
    configureServer(server) {
      const clientEnv = server.environments?.client;
      if (!clientEnv || typeof clientEnv.transformRequest !== "function") return;
      const origTransformRequest = clientEnv.transformRequest.bind(clientEnv);
      clientEnv.transformRequest = async (url, options) => {
        const result = await origTransformRequest(url, options);
        if (result && url.includes("/node_modules/")) {
          return { ...result, map: EMPTY_DEV_SOURCEMAP as typeof result.map };
        }
        return result;
      };
    },
  };
}

export default defineConfig({
  plugins: [stripNodeModulesDevSourceMapsPlugin()],
  nitro: {
    preset: "vercel",
    output: {
      dir: ".vercel/output",
      serverDir: ".vercel/output/functions/__server.func",
      publicDir: ".vercel/output/static",
    },
    inline: ["tslib", "@supabase/supabase-js", "@supabase/functions-js", "@supabase/postgrest-js", "@supabase/auth-js"],
    rollupConfig: {
      external: [],
    },
  },
  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      hmr: { overlay: false },
      watch: {
        ignored: [
          "**/.output/**",
          "**/.tanstack/**",
          "**/dist/**",
          "**/.aistudio/**",
          "**/coverage/**",
          "**/src/test/**",
        ],
      },
      warmup: {
        clientFiles: [
          "./src/client.tsx",
          "./src/router.tsx",
          "./src/routes/__root.tsx",
          "./src/routes/index.tsx",
        ],
        ssrFiles: ["./src/server.ts", "./src/routes/__root.tsx", "./src/routes/index.tsx"],
      },
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "cookie-es",
        "seroval",
        "seroval-plugins/web",
        "@hookform/resolvers",
        "@hookform/resolvers/zod",
        "@radix-ui/react-accordion",
        "@radix-ui/react-alert-dialog",
        "@radix-ui/react-aspect-ratio",
        "@radix-ui/react-avatar",
        "@radix-ui/react-checkbox",
        "@radix-ui/react-collapsible",
        "@radix-ui/react-context-menu",
        "@radix-ui/react-dialog",
        "@radix-ui/react-dropdown-menu",
        "@radix-ui/react-hover-card",
        "@radix-ui/react-label",
        "@radix-ui/react-menubar",
        "@radix-ui/react-navigation-menu",
        "@radix-ui/react-popover",
        "@radix-ui/react-progress",
        "@radix-ui/react-radio-group",
        "@radix-ui/react-scroll-area",
        "@radix-ui/react-select",
        "@radix-ui/react-separator",
        "@radix-ui/react-slider",
        "@radix-ui/react-slot",
        "@radix-ui/react-switch",
        "@radix-ui/react-tabs",
        "@radix-ui/react-toggle",
        "@radix-ui/react-toggle-group",
        "@radix-ui/react-tooltip",
        "@supabase/supabase-js",
        "@tanstack/react-query",
        "class-variance-authority",
        "clsx",
        "cmdk",
        "date-fns",
        "embla-carousel-react",
        "input-otp",
        "jspdf",
        "lucide-react",
        "qrcode",
        "react-day-picker",
        "react-hook-form",
        "react-resizable-panels",
        "recharts",
        "sonner",
        "tailwind-merge",
        "vaul",
        "zod",
      ],
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    router: {
      codeSplittingOptions: {
        // Keep only the root storefront route eagerly bundled while keeping sub-routes split.
        splitBehavior: ({ routeId }: { routeId: string }) => (routeId === "/" ? [] : undefined),
      },
    },
  },
});
