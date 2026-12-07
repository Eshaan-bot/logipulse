// ── Shared enums ──────────────────────────────────────────────────────────────

export type Industry  = 'medicine' | 'food' | 'fragile' | 'high_value' | 'general'
export type Priority  = 'low' | 'normal' | 'high' | 'critical'
export type DpiLabel  = 'low' | 'medium' | 'high' | 'critical'
export type ItemStatus = 'ok' | 'warning' | 'critical'
export type DeliveryStatus = 'pending' | 'in_transit' | 'delivered' | 'delayed'
export type RiskCategory = DpiLabel  // alias

// ── DPI / Risk ────────────────────────────────────────────────────────────────

export interface FactorScores {
  traffic:  number
  weather:  number
  delay:    number
  distance: number
  industry: number
}

export interface DpiResult {
  dpi:           number          // 0–100
  dpiLabel:      DpiLabel
  factorScores:  FactorScores
  rawWeighted:   number
}

export interface RiskAssessment extends DpiResult {
  delayRiskPercent:   number
  onTimeProbability:  number
  industry:           string
  industryPriority:   string
  financialExposure:  number
  mitigationAdvice:   string
  weatherInput?:      WeatherData | null
  inputs: {
    origin:           string
    destination:      string
    trafficIndex:     number
    weatherSeverity:  number
    historicalDelay:  number
    routeDistance:    number
  }
}

// ── Routes ────────────────────────────────────────────────────────────────────

export interface RouteOption {
  id:           string
  rank:         number
  name:         string
  distanceKm:   number
  etaMinutes:   number
  dpi:          number
  roadQuality:  number
  safetyScore:  number
  algoCost:     number
  algoUsed:     string
  efficiency:   number
  waypoints:    string[]
  recommended:  boolean
  reasoning:    string
}

export interface RouteOptimizationResult {
  routes:           RouteOption[]
  recommendedId:    string
  algorithmUsed:    string
  profile:          IndustryProfile
  googleMapsUsed:   boolean
  mapsMetadata?:    DistanceMatrixData | null
  directionsApi?:   DirectionsData | null
  mapsEmbedUrl?:    string
}

export interface IndustryProfile {
  speedWeight:       number
  riskWeight:        number
  roadQualityWeight: number
  safetyWeight:      number
  reliabilityWeight: number
  description:       string
  priority:          string
}

// ── Weather ───────────────────────────────────────────────────────────────────

export interface WeatherData {
  city:        string
  condition:   string
  description: string
  tempC:       number
  humidity:    number
  windKmh:     number
  severity:    number           // 0–10
  source:      'openweathermap' | 'mock'
}

// ── Maps ──────────────────────────────────────────────────────────────────────

export interface DistanceMatrixData {
  distanceKm:    number
  durationMin:   number
  distanceText:  string
  durationText:  string
}

export interface DirectionsData {
  routes:      DirectionsRoute[]
  origin:      string
  destination: string
}

export interface DirectionsRoute {
  summary:           string
  distanceKm:        number
  durationMin:       number
  startAddress:      string
  endAddress:        string
  overviewPolyline:  string
  waypoints:         string[]
}

// ── AI Explanation ────────────────────────────────────────────────────────────

export interface AiExplanation {
  routeExplanation: string
  riskInsight:      string
  recommendations:  string
  generatedBy:      'gemini' | 'template'
}

// ── Dashboard Metrics ─────────────────────────────────────────────────────────

export interface DashboardMetrics {
  totalShipments:        number
  activeShipments:       number
  avgDpi:                number
  onTimeRatePct:         number
  delayedRatePct:        number
  totalRoutesOptimized:  number
  fuelSavingsPct:        number
  avgEtaMinutes:         number
  criticalAlerts:        number
  industryBreakdown:     Record<string, number>
  riskDistribution:      Record<string, number>
  monthlySavingsInr:     number
}

export interface RiskTrendPoint {
  date:      string
  dpi:       number
  shipments: number
}

// ── API Request types ─────────────────────────────────────────────────────────

export interface RiskRequest {
  origin:           string
  destination:      string
  industry:         Industry
  trafficIndex:     number    // 0–10
  weatherSeverity:  number    // 0–10
  historicalDelay:  number    // 0–100 %
  routeDistance:    number    // km
}

export interface RouteRequest {
  origin:          string
  destination:     string
  industry:        Industry
  priority:        Priority
  useGoogleApi:    boolean
  trafficIndex?:   number
  weatherSeverity?: number
  historicalDelay?: number
  routeDistance?:   number
}

export interface ExplainRequest {
  origin:       string
  destination:  string
  industry:     Industry
  dpi:          number
  dpiLabel:     DpiLabel
  chosenRoute:  string
  etaMinutes:   number
  keyFactors?:  FactorScores | null
}

// ── Legacy compat (kept so existing components don't break) ──────────────────

export interface Route {
  id: string
  name: string
  distance: number
  estimatedTime: number
  riskPercentage: number
  fuelScore: number
  efficiencyScore: number
  recommended: boolean
  waypoints: string[]
  carbonEmission: number
}

export interface RiskMetrics {
  riskScore: number
  delayProbability: number
  onTimeProbability: number
  category: RiskCategory
  disruptionFlag: boolean
  weatherImpact: number
  trafficImpact: number
  historicalAccuracy: number
}

export interface InventoryItem {
  id: string
  name: string
  sku: string
  stock: number
  reorderPoint: number
  maxCapacity: number
  status: ItemStatus
  supplier: string
  leadTimeDays: number
}

export interface Delivery {
  id: string
  orderId: string
  origin: string
  destination: string
  status: DeliveryStatus
  distance: number
  estimatedDelivery: string
  actualDelivery?: string
  delayMinutes: number
  carrier: string
  weight: number
}

export interface Analytics {
  totalDeliveries: number
  averageDelayPercentage: number
  fuelSavingsPercentage: number
  efficiencyIndex: number
  onTimeRate: number
  costSavings: number
  co2Reduced: number
  riskDistribution: { low: number; medium: number; high: number; critical: number }
  monthlyTrend: MonthlyData[]
}

export interface MonthlyData {
  month: string
  deliveries: number
  delayRate: number
  efficiency: number
}

export interface RiskPredictionInput {
  source: string
  destination: string
  distance: string
  traffic: string
  weather: string
  vehicleType: string
}

