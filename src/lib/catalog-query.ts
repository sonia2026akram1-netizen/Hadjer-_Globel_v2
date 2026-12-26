import { queryOptions } from "@tanstack/react-query";
import { listProducts } from "./public-store.functions";
import { loadCachedCatalog, saveCachedCatalog } from "./offline-cache";

export const catalogQueryOptions = queryOptions({
  queryKey: ["catalog", "public"],
  queryFn: async () => {
    if (typeof window === "undefined") {
      return listProducts();
    }

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      const cached = loadCachedCatalog();
      if (cached) return cached;
    }

    try {
      const fresh = await listProducts();
      saveCachedCatalog(fresh);
      return fresh;
    } catch (error) {
      const cached = loadCachedCatalog();
      if (cached) return cached;
      throw error;
    }
  },
  staleTime: 0,
  gcTime: 1000 * 60 * 60 * 24,
  refetchOnReconnect: true,
  refetchOnWindowFocus: false,
  retry: 1,
});
