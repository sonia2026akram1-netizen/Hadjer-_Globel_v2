import { n as createFileRoute, t as lazyRouteComponent } from "./_libs/@tanstack/react-router~_code-DJ9b3rJl~router-Bzc8ftD9+[...].mjs";
import { t as catalogQueryOptions } from "./_ssr/merchant-verification-DQGS_mYh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_code-CL9XFxlr.js
var $$splitComponentImporter = () => import("./_code-DJ9b3rJl.mjs");
var Route = createFileRoute("/p/$code")({
	loader: ({ context }) => context.queryClient.ensureQueryData(catalogQueryOptions),
	head: ({ params }) => ({ meta: [{ title: `${params.code.toUpperCase()} | Hadjer Global Mall` }, {
		name: "robots",
		content: "index,follow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
