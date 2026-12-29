import test from "node:test";
import assert from "node:assert/strict";
import { localizeCommissionSummary } from "./translations";

test("localizeCommissionSummary handles undefined/NaN/null safely without rendering NaN undefined", () => {
  const result = localizeCommissionSummary(
    undefined as unknown as "percentage",
    Number.NaN,
    undefined as unknown as string,
    "ar",
  );
  assert.equal(result.includes("NaN"), false);
  assert.equal(result.includes("undefined"), false);
  assert.equal(result, "5% من المسلَّم");
});

test("localizeCommissionSummary formats percentage and fixed_per_order properly", () => {
  assert.equal(localizeCommissionSummary("percentage", 7, "DZD", "ar"), "7% من المسلَّم");
  assert.equal(
    localizeCommissionSummary("fixed_per_order", 250, undefined, "ar"),
    "250 DZD لكل طلبية مسلّمة",
  );
});
