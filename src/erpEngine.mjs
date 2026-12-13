/**
 * ERP Inventory Optimization & Automated Requisition Engine
 * Implements Economic Order Quantity (EOQ), Safety Stock, Reorder Point (ROP) & ABC Pareto Classification.
 * Author: Şükran Çay (@caysukran)
 */

export function calculateEOQ({ annualDemand, orderingCost, annualHoldingCostPerUnit }) {
  if (annualDemand <= 0 || orderingCost <= 0 || annualHoldingCostPerUnit <= 0) {
    throw new Error("EOQ parameters must be strictly positive.");
  }
  return Math.round(Math.sqrt((2 * annualDemand * orderingCost) / annualHoldingCostPerUnit));
}

export function calculateReorderPoint({ avgDailyDemand, leadTimeDays, safetyStock }) {
  return Math.ceil(avgDailyDemand * leadTimeDays + safetyStock);
}

export function classifyABC(items) {
  const enriched = items.map((item) => ({
    ...item,
    annualConsumptionValue: item.annualDemand * item.unitCost
  }));
  const totalValue = enriched.reduce((sum, i) => sum + i.annualConsumptionValue, 0) || 1;
  enriched.sort((a, b) => b.annualConsumptionValue - a.annualConsumptionValue);

  let cumulativePct = 0;
  return enriched.map((item) => {
    const sharePct = (item.annualConsumptionValue / totalValue) * 100;
    cumulativePct += sharePct;
    const abcClass = cumulativePct <= 80 ? "A" : cumulativePct <= 95 ? "B" : "C";
    const eoq = calculateEOQ({
      annualDemand: item.annualDemand,
      orderingCost: item.orderingCost,
      annualHoldingCostPerUnit: item.unitCost * 0.22
    });
    const rop = calculateReorderPoint({
      avgDailyDemand: item.annualDemand / 365,
      leadTimeDays: item.leadTimeDays,
      safetyStock: item.safetyStock
    });
    const triggerPurchaseOrder = item.onHandQty <= rop;

    return {
      sku: item.sku,
      name: item.name,
      abcClass,
      annualValueTry: Math.round(item.annualConsumptionValue),
      onHandQty: item.onHandQty,
      rop,
      eoq,
      procurementStatus: triggerPurchaseOrder ? `AUTO_PR_TRIGGERED (Order ${eoq} units)` : "STOCK_HEALTHY"
    };
  });
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}`) {
  const sampleCatalog = [
    { sku: "SKU-401", name: "Endüstriyel Sensör Modülü", annualDemand: 2400, unitCost: 850, orderingCost: 1200, leadTimeDays: 10, safetyStock: 45, onHandQty: 95 },
    { sku: "SKU-205", name: "PLC Kontrol Kartı", annualDemand: 900, unitCost: 1650, orderingCost: 1500, leadTimeDays: 14, safetyStock: 25, onHandQty: 72 },
    { sku: "SKU-118", name: "Güç Kaynağı Ünitesi 24V", annualDemand: 1500, unitCost: 320, orderingCost: 650, leadTimeDays: 7, safetyStock: 30, onHandQty: 48 },
    { sku: "SKU-099", name: "Montaj Konnektör Paketi", annualDemand: 8000, unitCost: 18, orderingCost: 300, leadTimeDays: 5, safetyStock: 120, onHandQty: 410 }
  ];

  console.table(classifyABC(sampleCatalog));
}
