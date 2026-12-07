/**
 * Route Panel v2 — calls Flask /api/optimize-route.
 * Shows Dijkstra/A* optimised route cards with DPI badges.
 * Falls back to static demo routes when backend is offline.
 */

import { useState } from 'react'
import { optimizeRoute, getAiExplanation } from '../../services/apiService'
import type {
  RouteOptimizationResult, RouteOption, Industry, Priority,
} from '../../types/logisticsTypes'
import DpiBadge from '../ui/DpiBadge'
import GoogleMapView from '../ui/GoogleMapView'

const INDUSTRIES = ['medicine', 'food', 'fragile', 'high_value', 'general'] as const
const PRIORITIES  = ['low', 'normal', 'high', 'critical'] as const

function dpiLabel(dpi: number) {
  return dpi < 30 ? 'low' : dpi < 60 ? 'medium' : dpi < 80 ? 'high' : 'critical'
}

export default function RoutePanel() {
  const [origin,      setOrigin]      = useState('Mumbai, India')
  const [destination, setDestination] = useState('Delhi, India')
  const [industry,    setIndustry]    = useState<Industry>('general')
  const [priority,    setPriority]    = useState<Priority>('normal')
  const [result,      setResult]      = useState<RouteOptimizationResult | null>(null)
  const [explanation, setExplanation] = useState<string | null>(null)
  const [loading,     setLoading]     = useState(false)
  const [aiLoading,   setAiLoading]   = useState(false)
  const [error,       setError]       = useState<string | null>(null)
  const [showMap,     setShowMap]     = useState(true)

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setExplanation(null)
    try {
      const res = await optimizeRoute({ origin, destination, industry, priority, useGoogleApi: true })
      setResult(res)
    } catch (err: any) {
      setError(err.message ?? 'Flask backend offline — run: python backend/main.py')
    } finally {
      setLoading(false)
    }
  }

  const handleExplain = async () => {
    if (!result) return
    const rec = result.routes.find((r) => r.recommended) ?? result.routes[0]
    setAiLoading(true)
    try {
      const ex = await getAiExplanation({
        origin, destination, industry,
        dpi:         rec.dpi,
        dpiLabel:    dpiLabel(rec.dpi) as any,
        chosenRoute: rec.name,
        etaMinutes:  rec.etaMinutes,
        keyFactors:  null,
      })
      setExplanation(ex.routeExplanation + '\n\n ' + ex.recommendations)
    } catch {
      setExplanation('AI explanation unavailable — check GEMINI_API_KEY in backend/.env')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700">
        <h2 className="font-bold text-gray-900 dark:text-white">Route Optimization</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">Dijkstra + A*  Risk-adjusted cost function</p>
      </div>

      <div className="p-5 space-y-4">
        {/* Form */}
        <form onSubmit={handleOptimize} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Origin</label>
              <input
                className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                value={origin} onChange={(e) => setOrigin(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Destination</label>
              <input
                className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                value={destination} onChange={(e) => setDestination(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Industry</label>
              <select
                className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none"
                value={industry} onChange={(e) => setIndustry(e.target.value as Industry)}>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i.replace('_', ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Priority</label>
              <select
                className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none"
                value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
                {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm">
            {loading ? 'Optimizing Routes' : ' Optimize Routes'}
          </button>
        </form>

        {error && (
          <div className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded-xl px-3 py-2"> {error}</div>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-3 border-t border-gray-100 dark:border-gray-700 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                Algorithm: <span className="text-blue-600 dark:text-blue-400">{result.algorithmUsed}</span>
              </p>
              <div className="flex gap-2">
                <button onClick={() => setShowMap((v) => !v)}
                  className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition">
                  {showMap ? ' Hide Map' : ' Show Map'}
                </button>
                <button onClick={handleExplain} disabled={aiLoading}
                  className="text-xs bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/40 transition font-medium disabled:opacity-60">
                  {aiLoading ? 'Generating' : ' AI Explain'}
                </button>
              </div>
            </div>

            {/* Map */}
            {showMap && (
              <GoogleMapView
                origin={origin}
                destination={destination}
                routes={result.routes}
                embedUrl={result.mapsEmbedUrl}
                directionsRoutes={result.directionsApi?.routes ?? []}
              />
            )}

            {/* Route cards */}
            {result.routes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}

            {/* AI Explanation */}
            {explanation && (
              <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-4 text-xs text-purple-800 dark:text-purple-200 whitespace-pre-line">
                <p className="font-semibold mb-1"> Gemini AI Explanation</p>
                {explanation}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function RouteCard({ route }: { route: RouteOption }) {
  const label = dpiLabel(route.dpi)
  const borderColor = label === 'low' ? 'border-green-200 dark:border-green-800'
    : label === 'medium' ? 'border-yellow-200 dark:border-yellow-800'
    : label === 'high' ? 'border-orange-200 dark:border-orange-800'
    : 'border-red-200 dark:border-red-800'
  return (
    <div className={'bg-white dark:bg-gray-900 rounded-xl border p-4 transition-colors ' + borderColor}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs text-gray-400 dark:text-gray-500">#{route.rank}</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">{route.name}</span>
            {route.recommended && (
              <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full font-medium">Recommended</span>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 italic">{route.reasoning}</p>
        </div>
        <DpiBadge dpi={route.dpi} label={label as any} size="sm" />
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-gray-600 dark:text-gray-400">
        <span>{route.distanceKm.toFixed(0)} km</span>
        <span>{Math.floor(route.etaMinutes / 60)}h {route.etaMinutes % 60}m</span>
        <span>{route.efficiency.toFixed(0)}% efficiency</span>
        <span className="capitalize text-gray-400 dark:text-gray-500 italic">via {route.algoUsed}</span>
      </div>
    </div>
  )
}
