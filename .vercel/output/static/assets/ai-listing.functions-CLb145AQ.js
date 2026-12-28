import { a as createClientRpc, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
//#region src/lib/ai-listing.functions.ts
var analyzeProductImageWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("55181379c33b3a13302b8a7773a07116ccd999a5d9714dd45ef70f221f5cdb0b"));
var generateProductDescriptionWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("2ca3d2d8c168f2a87e2d2ad4209baa56be9f8a3f401aa6a681ebca5062d93b47"));
var translateProductFieldsWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("321fe262c2913d96ff1199b77d5469b6aa957ef35adc1573382383b66e319288"));
var analyzeProductVoiceWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("0ac4a9c5423d37fe8462282c97e65b05bdc291aaded138b79d59d57c92cc242f"));
var auditProductQualityWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("311155e95c7b29e4c0142c5e577be3d39a6aa15c5597392a060421a9cba2a87b"));
//#endregion
export { translateProductFieldsWithGemini as a, generateProductDescriptionWithGemini as i, analyzeProductVoiceWithGemini as n, auditProductQualityWithGemini as r, analyzeProductImageWithGemini as t };
