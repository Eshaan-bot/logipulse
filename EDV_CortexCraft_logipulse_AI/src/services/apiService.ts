/**
 * LogiPulse AI — Flask Backend API Service  (v2)
 *
 * All HTTP calls to the Flask backend (localhost:5000) are centralised here.
 * Set VITE_FLASK_API_URL in your .env.local to override the default.
 */

import type {
  RiskRequest,
  RiskAssessment,
  RouteRequest,
  RouteOptimizationResult,
  ExplainRequest,
  AiExplanation,
  DashboardMetrics,
  RiskTrendPoint,
} from '../types/logisticsTypes'

const BASE_URL = import.meta.env.VITE_FLASK_API_URL ?? 'http://localhost:5000'

// ── Internal fetch helper ─────────────────────────────────────────────────────

interface FlaskResponse<T> {
  success: boolean
  data?: T
  error?: string
  detail?: string
}

async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    })
  } catch {
    throw new Error(`Flask backend offline — run: python backend/main.py`)
  }

  const json: FlaskResponse<T> | T = await res.json().catch(() => ({
    success: false,
    error: `HTTP ${res.status}`,
  }))

  // Handle Flask-style {success, data} envelope
  if (typeof json === 'object' && json !== null && 'success' in json) {
    const envelope = json as FlaskResponse<T>
    if (!envelope.success) {
      throw new Error(envelope.error ?? `HTTP ${res.status}`)
    }
    return envelope.data as T
  }

  return json as T
}

// ── API Methods ───────────────────────────────────────────────────────────────

/**
 * POST /api/calculate-risk
 * Compute DPI (Disruption Probability Index) for a shipment.
 */
export async function calculateRisk(payload: RiskRequest): Promise<RiskAssessment> {
  const raw = await apiFetch<Record<string, unknown>>('/api/calculate-risk', {
    method: 'POST',
    body: JSON.stringify({
      origin:            payload.origin,
      destination:       payload.destination,
      industry:          payload.industry,
      traffic_index:     payload.trafficIndex,
      weather_severity:  payload.weatherSeverity,
      historical_delay:  payload.historicalDelay,
      route_distance:    payload.routeDistance,
    }),
  })
  // Map snake_case backend response → camelCase TypeScript interface
  const inp = (raw['inputs'] ?? {}) as Record<string, unknown>
  return {
    dpi:                 raw['dpi']                  as number,
    dpiLabel:            (raw['dpi_label']            as string)  as import('../types/logisticsTypes').DpiLabel,
    rawWeighted:         (raw['raw_weighted']         as number) ?? 0,
    factorScores:        (raw['factor_scores']        as import('../types/logisticsTypes').FactorScores) ?? {},
    delayRiskPercent:    (raw['delay_risk_percent']   as number) ?? 0,
    onTimeProbability:   raw['on_time_probability']   as number,
    industry:            raw['industry']              as string,
    industryPriority:    raw['industry_priority']     as string,
    financialExposure:   raw['financial_exposure']    as number,
    mitigationAdvice:    raw['mitigation_advice']     as string,
    weatherInput:        (raw['weather_input']        as import('../types/logisticsTypes').WeatherData) ?? null,
    inputs: {
      origin:           inp['origin']           as string,
      destination:      inp['destination']      as string,
      trafficIndex:     inp['traffic_index']    as number,
      weatherSeverity:  inp['weather_severity'] as number,
      historicalDelay:  inp['historical_delay'] as number,
      routeDistance:    inp['route_distance']   as number,
    },
  }
}

/**
 * POST /api/optimize-route
 * Run Dijkstra + A* route optimization with risk-adjusted cost function.
 */
export async function optimizeRoute(payload: RouteRequest): Promise<RouteOptimizationResult> {
  const raw = await apiFetch<Record<string, unknown>>('/api/optimize-route', {
    method: 'POST',
    body: JSON.stringify({
      origin:           payload.origin,
      destination:      payload.destination,
      industry:         payload.industry,
      priority:         payload.priority,
      use_google_api:   payload.useGoogleApi,
      traffic_index:    payload.trafficIndex ?? 5.0,
      weather_severity: payload.weatherSeverity ?? 3.0,
      historical_delay: payload.historicalDelay ?? 20.0,
      route_distance:   payload.routeDistance ?? 200.0,
    }),
  })
  // Map snake_case backend routes → camelCase RouteOption[]
  const rawRoutes = (Array.isArray(raw['routes']) ? raw['routes'] : []) as Record<string, unknown>[]
  const routes: import('../types/logisticsTypes').RouteOption[] = rawRoutes.map((r) => ({
    id:           r['id']           as string,
    rank:         r['rank']         as number,
    name:         r['name']         as string,
    distanceKm:   r['distance_km']  as number,
    etaMinutes:   r['eta_minutes']  as number,
    dpi:          r['dpi']          as number,
    roadQuality:  r['road_quality'] as number,
    safetyScore:  r['safety_score'] as number,
    algoCost:     r['algo_cost']    as number,
    algoUsed:     r['algo_used']    as string,
    efficiency:   r['efficiency']   as number,
    waypoints:    (r['waypoints']   as string[]) ?? [],
    recommended:  r['recommended']  as boolean,
    reasoning:    (r['reasoning']   as string) ?? '',
  }))
  // Map top-level result
  const p = (raw['profile'] ?? {}) as Record<string, unknown>
  return {
    routes,
    recommendedId:    (raw['recommended_id']  as string) ?? routes[0]?.id ?? '',
    algorithmUsed:    (raw['algorithm_used']  as string) ?? 'dijkstra + astar',
    googleMapsUsed:   (raw['google_maps_used'] as boolean) ?? false,
    mapsMetadata:     (raw['maps_metadata']   as import('../types/logisticsTypes').DistanceMatrixData) ?? null,
    mapsEmbedUrl:     raw['maps_embed_url']   as string | undefined,
    directionsApi:    raw['directions_api']   as import('../types/logisticsTypes').DirectionsData | null,
    profile: {
      speedWeight:        (p['speed_weight']        as number) ?? 1,
      riskWeight:         (p['risk_weight']          as number) ?? 1,
      roadQualityWeight:  (p['road_quality_weight']  as number) ?? 1,
      safetyWeight:       (p['safety_weight']        as number) ?? 1,
      reliabilityWeight:  (p['reliability_weight']   as number) ?? 1,
      description:        (p['description']          as string) ?? '',
      priority:           (p['priority']             as string) ?? 'normal',
    },
  }
}

/**
 * POST /api/ai/explain
 * Get Gemini-powered natural-language route and risk explanations.
 */
export async function getAiExplanation(payload: ExplainRequest): Promise<AiExplanation> {
  const result = await apiFetch<{
    route_explanation: string
    risk_insight:      string
    recommendations:   string
    generated_by:      string
  }>('/api/ai/explain', {
    method: 'POST',
    body: JSON.stringify({
      origin:       payload.origin,
      destination:  payload.destination,
      industry:     payload.industry,
      dpi:          payload.dpi,
      dpi_label:    payload.dpiLabel,
      chosen_route: payload.chosenRoute,
      eta_minutes:  payload.etaMinutes,
      key_factors:  payload.keyFactors,
    }),
  })

  // Map snake_case → camelCase
  return {
    routeExplanation: result.route_explanation,
    riskInsight:      result.risk_insight,
    recommendations:  result.recommendations,
    generatedBy:      result.generated_by as 'gemini' | 'template',
  }
}

/**
 * GET /api/dashboard-metrics
 * Fetch KPI aggregates for the dashboard.
 */
export async function fetchDashboardMetrics(): Promise<DashboardMetrics> {
  const raw = await apiFetch<Record<string, unknown>>('/api/dashboard-metrics')
  // Map snake_case → camelCase
  return {
    totalShipments:       raw['total_shipments']        as number,
    activeShipments:      raw['active_shipments']       as number,
    avgDpi:               raw['avg_dpi']                as number,
    onTimeRatePct:        raw['on_time_rate_pct']       as number,
    delayedRatePct:       raw['delayed_rate_pct']       as number,
    totalRoutesOptimized: raw['total_routes_optimized'] as number,
    fuelSavingsPct:       raw['fuel_savings_pct']       as number,
    avgEtaMinutes:        raw['avg_eta_minutes']        as number,
    criticalAlerts:       raw['critical_alerts']        as number,
    industryBreakdown:    raw['industry_breakdown']     as Record<string, number>,
    riskDistribution:     raw['risk_distribution']      as Record<string, number>,
    monthlySavingsInr:    raw['monthly_savings_inr']    as number,
  }
}

/**
 * GET /api/risk-trend
 * Fetch 30-day DPI trend data for Recharts line chart.
 */
export async function fetchRiskTrend(): Promise<RiskTrendPoint[]> {
  const raw = await apiFetch<{ trend: Array<Record<string, unknown>> }>('/api/risk-trend')
  const trend = Array.isArray(raw?.trend) ? raw.trend : (Array.isArray(raw) ? raw as unknown as Array<Record<string, unknown>> : [])
  return trend.map((p) => ({
    date:      p['date']      as string,
    dpi:       p['dpi']       as number,
    shipments: p['shipments'] as number,
  }))
}

/**
 * GET /health
 * Liveness probe.
 */
export async function checkHealth(): Promise<{ status: string; service: string; version: string }> {
  return fetch(`${BASE_URL}/health`).then((r) => r.json())
}

