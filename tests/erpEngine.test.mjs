import test from "node:test";
import assert from "node:assert/strict";
import { calculateEOQ, calculateReorderPoint, classifyABC } from "../src/erpEngine.mjs";

test("computes Wilson EOQ and Reorder Point accurately", () => {
  const eoq = calculateEOQ({ annualDemand: 2000, orderingCost: 500, annualHoldingCostPerUnit: 50 });
  assert.equal(eoq, 200);

  const rop = calculateReorderPoint({ avgDailyDemand: 10, leadTimeDays: 7, safetyStock: 20 });
  assert.equal(rop, 90);
});

test("assigns ABC Pareto classes and flags low-stock SKUs for Purchase Requisition", () => {
  const report = classifyABC([
    { sku: "A1", name: "High Value Core", annualDemand: 1000, unitCost: 1000, orderingCost: 800, leadTimeDays: 10, safetyStock: 20, onHandQty: 30 },
    { sku: "C1", name: "Low Value Fastener", annualDemand: 500, unitCost: 10, orderingCost: 100, leadTimeDays: 3, safetyStock: 10, onHandQty: 80 }
  ]);

  assert.equal(report[0].sku, "A1");
  assert.equal(report[0].abcClass, "A");
  assert.match(report[0].procurementStatus, /^AUTO_PR_TRIGGERED/);
  assert.equal(report[1]. procurementStatus ?? report[1].procurementStatus, "STOCK_HEALTHY");
});
