/**
 * Risk Panel v2 â€” calls Flask /api/calculate-risk and displays DPI result.
 * Falls back to deterministic mock result when backend is offline.
 */

import { useState } from 'react'
import { calculateRisk } from '../../services/apiService'
import type { RiskAssessment, Industry, RiskRequest } from '../../types/logisticsTypes'
import DpiBadge from '../ui/DpiBadge'

const INDUSTRIES = ['medicine', 'food', 'fragile', 'high_value', 'general'] as const

interface FormState {
  origin:           string
  destination:      string
  industry:         Industry
  trafficIndex:     number
  weatherSeverity:  number
  historicalDelay:  number
  routeDistance:    number
}

const DEFAULT_FORM: FormState = {
  origin:          'Mumbai, India',
  destination:     'Delhi, India',
  industry:        'general',
  trafficIndex:    5,
  weatherSeverity: 3,
  historicalDelay: 20,
  routeDistance:   1400,
}

export default function RiskPanel() {
  const [form,    setForm]    = useState<FormState>(DEFAULT_FORM)
  const [result,  setResult]  = useState<RiskAssessment | null>(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState<string | null>(null)

  const handleChange = (key: keyof FormState, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await calculateRisk(form as RiskRequest)
      setResult(res)
    } catch (err: any) {
      setError(err.message ?? 'Flask backend offline â€” run: python backend/main.py')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-gray-900 dark:text-white">Risk Intelligence</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Disruption Probability Index â€¢ DPI Engine v2</p>
        </div>
        {result && <DpiBadge dpi={result.dpi} label={result.dpiLabel} size="md" />}
      </div>

      <div className="p-5 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Origin</label>
              <input className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                value={form.origin} onChange={(e) => handleChange('origin', e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Destination</label>
              <input className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                value={form.destination} onChange={(e) => handleChange('destination', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Industry</label>
              <select
                className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                value={form.industry} onChange={(e) => handleChange('industry', e.target.value as Industry)}
              >
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>{i.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Distance (km)</label>
              <input type="number" min={1} max={20000}
                className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                value={form.routeDistance} onChange={(e) => handleChange('routeDistance', Number(e.target.value))} />
            </div>
          </div>

          <SliderField label="Traffic Index (0â€“10)" value={form.trafficIndex} min={0} max={10} step={0.5}
            onChange={(v) => handleChange('trafficIndex', v)} />
          <SliderField label="Weather Severity (0â€“10)" value={form.weatherSeverity} min={0} max={10} step={0.5}
            onChange={(v) => handleChange('weatherSeverity', v)} />
          <SliderField label="Historical Delay %" value={form.historicalDelay} min={0} max={100} step={1}
            onChange={(v) => handleChange('historicalDelay', v)} />

          <button type="submit" disabled={loading}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm">
            {loading ? 'Calculating DPIâ€¦' : 'âš¡ Calculate DPI'}
          </button>
        </form>

        {error && (
          <div className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded-xl px-3 py-2">âš  {error}</div>
        )}

        {result && <RiskResult result={result} />}
      </div>
    </div>
  )
}

function SliderField({ label, value, min, max, step, onChange }:
  { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
        <span>{label}</span>
        <span className="font-semibold text-blue-600 dark:text-blue-400">{value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full appearance-none accent-blue-600" />
    </div>
  )
}

function RiskResult({ result }: { result: RiskAssessment }) {
  return (
    <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span>DPI Score</span><span>{result.dpi.toFixed(1)}/100</span>
          </div>
          <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all ${result.dpi < 30 ? 'bg-emerald-500' : result.dpi < 60 ? 'bg-yellow-500' : result.dpi < 80 ? 'bg-orange-500' : 'bg-red-600'}`}
              style={{ width: `${result.dpi}%` }} />
          </div>
        </div>
        <DpiBadge dpi={result.dpi} label={result.dpiLabel} size="sm" />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <Metric label="On-Time Prob." value={`${result.onTimeProbability ?? '–'}%`} />
        <Metric label="Financial Exposure" value={result.financialExposure != null ? `₹${result.financialExposure.toLocaleString()}` : '–'} />
        <Metric label="Industry Priority" value={result.industryPriority ?? '–'} />
        <Metric label="Risk Label" value={(result.dpiLabel ?? 'unknown').toUpperCase()} />
      </div>

      {result.factorScores && (
        <div className="space-y-1">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">Factor Breakdown</p>
          {Object.entries(result.factorScores).map(([k, v]) => (
            <div key={k} className="flex items-center gap-2 text-xs">
              <span className="w-16 capitalize text-gray-500 dark:text-gray-400">{k}</span>
              <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full">
                <div className="h-full bg-blue-400 dark:bg-blue-500 rounded-full" style={{ width: `${Math.min((v as number) * 3, 100)}%` }} />
              </div>
              <span className="w-8 text-right text-gray-600 dark:text-gray-400">{(v as number).toFixed(1)}</span>
            </div>
          ))}
        </div>
      )}

      {result.mitigationAdvice && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3 text-xs text-blue-700 dark:text-blue-300">
          ðŸ’¡ <strong>Action:</strong> {result.mitigationAdvice}
        </div>
      )}
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-2">
      <p className="text-gray-400 dark:text-gray-500">{label}</p>
      <p className="font-semibold text-gray-800 dark:text-gray-200">{value}</p>
    </div>
  )
}
