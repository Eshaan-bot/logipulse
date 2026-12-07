import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ── Shipments ─────────────────────────────────────────────────────────────
  shipments: defineTable({
    shipmentId:   v.string(),          // SHIP-20260228-XXXXXX
    origin:       v.string(),
    destination:  v.string(),
    industry:     v.string(),          // medicine | food | fragile | high_value | general
    priority:     v.string(),          // low | normal | high | critical
    status:       v.string(),          // pending | in_transit | delivered | delayed
    dpi:          v.float64(),         // 0–100 Disruption Probability Index
    dpiLabel:     v.string(),          // low | medium | high | critical
    etaMinutes:   v.number(),
    distanceKm:   v.float64(),
    createdAt:    v.number(),          // Unix ms timestamp
    updatedAt:    v.number(),
  })
    .index("by_industry",    ["industry"])
    .index("by_status",      ["status"])
    .index("by_created_at",  ["createdAt"])
    .searchIndex("search_shipments", {
      searchField: "shipmentId",
      filterFields: ["industry", "status"],
    }),

  // ── Route History ─────────────────────────────────────────────────────────
  routeHistory: defineTable({
    shipmentId:   v.string(),
    routeId:      v.string(),          // route-1 | route-2 | route-3
    routeName:    v.string(),
    origin:       v.string(),
    destination:  v.string(),
    industry:     v.string(),
    distanceKm:   v.float64(),
    etaMinutes:   v.number(),
    dpi:          v.float64(),
    efficiency:   v.float64(),
    algorithmUsed: v.string(),         // dijkstra | astar
    recommended:  v.boolean(),
    createdAt:    v.number(),
  })
    .index("by_shipment",   ["shipmentId"])
    .index("by_industry",   ["industry"])
    .index("by_created_at", ["createdAt"]),

  // ── DPI Scores (audit trail) ──────────────────────────────────────────────
  dpiScores: defineTable({
    shipmentId:       v.string(),
    dpi:              v.float64(),
    dpiLabel:         v.string(),
    trafficIndex:     v.float64(),
    weatherSeverity:  v.float64(),
    historicalDelay:  v.float64(),
    routeDistance:    v.float64(),
    industry:         v.string(),
    factorTraffic:    v.float64(),
    factorWeather:    v.float64(),
    factorDelay:      v.float64(),
    factorDistance:   v.float64(),
    factorIndustry:   v.float64(),
    financialExposure: v.float64(),
    createdAt:        v.number(),
  })
    .index("by_shipment",   ["shipmentId"])
    .index("by_dpi_label",  ["dpiLabel"])
    .index("by_created_at", ["createdAt"]),

  // ── Analytics aggregates ──────────────────────────────────────────────────
  analytics: defineTable({
    date:                v.string(),   // YYYY-MM-DD
    totalShipments:      v.number(),
    avgDpi:              v.float64(),
    onTimeRatePct:       v.float64(),
    delayedRatePct:      v.float64(),
    fuelSavingsPct:      v.float64(),
    avgEtaMinutes:       v.float64(),
    criticalAlerts:      v.number(),
    industryBreakdown:   v.any(),      // {medicine: 0.32, food: 0.28, ...}
    riskDistribution:    v.any(),      // {low: 0.51, medium: 0.31, ...}
    monthlySavingsInr:   v.float64(),
    createdAt:           v.number(),
  })
    .index("by_date",       ["date"])
    .index("by_created_at", ["createdAt"]),
});
