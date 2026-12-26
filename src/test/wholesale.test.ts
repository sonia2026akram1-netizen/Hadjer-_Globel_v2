import { describe, expect, it } from "vitest";
import { calculateWholesaleTotals } from "@/lib/catalog";

describe("حساب طلبات الجملة", () => {
  it("يحسب سعر السيري من عدد القطع وسعر القطعة", () => {
    const totals = calculateWholesaleTotals([
      { unit_price: 4200, pieces_per_series: 6, quantity: 2 },
    ]);
    expect(totals).toEqual({ total_series: 2, total_pieces: 12, total_amount: 50_400 });
  });

  it("يجمع السيريات والقطع والمبالغ للموديلات المختلفة", () => {
    const totals = calculateWholesaleTotals([
      { unit_price: 4200, pieces_per_series: 6, quantity: 1 },
      { unit_price: 1250, pieces_per_series: 12, quantity: 3 },
    ]);
    expect(totals).toEqual({ total_series: 4, total_pieces: 42, total_amount: 70_200 });
  });

  it("تكون السلة الفارغة بصفر قطع وصفر دينار", () => {
    expect(calculateWholesaleTotals([])).toEqual({
      total_series: 0,
      total_pieces: 0,
      total_amount: 0,
    });
  });
});
