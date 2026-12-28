import { n as createFileRoute, t as lazyRouteComponent } from "./_libs/@tanstack/react-router~_code-Dag81-MN~router-CA9UkkZV+[...].mjs";
import { t as catalogQueryOptions } from "./_ssr/merchant-verification-Cl9r_60y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_code-CHDYmDY5.js
var $$splitComponentImporter = () => import("./_code-Dag81-MN.mjs");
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
