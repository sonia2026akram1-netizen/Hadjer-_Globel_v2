import { t as useBaseQuery } from "./tanstack__react-query.mjs";
import { t as QueryObserver } from "./tanstack__query-core2.mjs";
//#region node_modules/@tanstack/react-query/build/modern/useQuery.js
function useQuery(options, queryClient) {
	return useBaseQuery(options, QueryObserver, queryClient);
}
//#endregion
export { useQuery as t };
