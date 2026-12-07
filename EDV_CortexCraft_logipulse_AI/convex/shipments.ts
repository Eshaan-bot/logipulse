import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ── Shipments ──────────────────────────────────────────────────────────────

export const createShipment = mutation({
  args: {
    shipmentId:  v.string(),
    origin:      v.string(),
    destination: v.string(),
    industry:    v.string(),
    priority:    v.string(),
    status:      v.string(),
    dpi:         v.float64(),
    dpiLabel:    v.string(),
    etaMinutes:  v.number(),
    distanceKm:  v.float64(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("shipments", {
      ...args,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const getAllShipments = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("shipments")
      .withIndex("by_created_at")
      .order("desc")
      .take(100);
  },
});

export const getShipmentsByIndustry = query({
  args: { industry: v.string() },
  handler: async (ctx, { industry }) => {
    return await ctx.db
      .query("shipments")
      .withIndex("by_industry", (q) => q.eq("industry", industry))
      .order("desc")
      .take(50);
  },
});

export const updateShipmentStatus = mutation({
  args: { id: v.id("shipments"), status: v.string() },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { status, updatedAt: Date.now() });
  },
});

// ── Route History ─────────────────────────────────────────────────────────

export const saveRoute = mutation({
  args: {
    shipmentId:   v.string(),
    routeId:      v.string(),
    routeName:    v.string(),
    origin:       v.string(),
    destination:  v.string(),
    industry:     v.string(),
    distanceKm:   v.float64(),
    etaMinutes:   v.number(),
    dpi:          v.float64(),
    efficiency:   v.float64(),
    algorithmUsed: v.string(),
    recommended:  v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("routeHistory", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const getRouteHistory = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit }) => {
    return await ctx.db
      .query("routeHistory")
      .withIndex("by_created_at")
      .order("desc")
      .take(limit ?? 50);
  },
});

// ── DPI Scores ────────────────────────────────────────────────────────────

export const saveDpiScore = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("dpiScores", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const getRecentDpiScores = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit }) => {
    return await ctx.db
      .query("dpiScores")
      .withIndex("by_created_at")
      .order("desc")
      .take(limit ?? 30);
  },
});

// ── Analytics ─────────────────────────────────────────────────────────────

export const saveAnalytics = mutation({
  args: {
    date:              v.string(),
    totalShipments:    v.number(),
    avgDpi:            v.float64(),
    onTimeRatePct:     v.float64(),
    delayedRatePct:    v.float64(),
    fuelSavingsPct:    v.float64(),
    avgEtaMinutes:     v.float64(),
    criticalAlerts:    v.number(),
    industryBreakdown: v.any(),
    riskDistribution:  v.any(),
    monthlySavingsInr: v.float64(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("analytics", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const getLatestAnalytics = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("analytics")
      .withIndex("by_created_at")
      .order("desc")
      .first();
  },
});

export const getAnalyticsTrend = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit }) => {
    return await ctx.db
      .query("analytics")
      .withIndex("by_date")
      .order("desc")
      .take(limit ?? 30);
  },
});
