/**
 * Risk Trend Chart — Recharts line chart showing 30-day DPI trend.
 * Fetches data from /api/risk-trend on mount.
 */

import { useEffect, useState } from 'react'
import {
  XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart,
} from 'recharts'
import { fetchRiskTrend } from '../../services/apiService'
import type { RiskTrendPoint } from '../../types/logisticsTypes'

const MOCK_TREND: RiskTrendPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (29 - i))
  return {
    date: date.toISOString().slice(0, 10),
    dpi: 20 + Math.sin(i * 0.6) * 12 + (i % 7) * 1.5,
    shipments: 30 + (i % 5) * 4,
  }
})

interface Props {
  className?: string
}

export default function RiskTrendChart({ className = '' }: Props) {
  const [data, setData]       = useState<RiskTrendPoint[]>(MOCK_TREND)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    fetchRiskTrend()
      .then(setData)
      .catch((e) => {
        setError('Using demo data — Flask backend offline')
        setData(MOCK_TREND)
      })
      .finally(() => setLoading(false))
  }, [])

  const avgDpi = (data.reduce((s, d) => s + d.dpi, 0) / data.length).toFixed(1)

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{formatDate(label)}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="font-medium">
            {p.name === 'dpi' ? 'DPI' : 'Shipments'}: {Number(p.value).toFixed(1)}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white">DPI Trend</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">30-day Disruption Probability Index</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{avgDpi}</p>
          <p className="text-xs text-gray-400">avg DPI</p>
        </div>
      </div>

      {error && (
        <p className="text-xs text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg px-3 py-1.5 mb-3">
          ⚠ {error}
        </p>
      )}

      {loading ? (
        <div className="h-48 flex items-center justify-center text-gray-400">Loading chart…</div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="dpiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
            <XAxis
              dataKey="date"
              tickFormatter={(v) => new Date(v).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              interval={6}
            />
            <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={60} stroke="#f97316" strokeDasharray="4 2" label={{ value: 'High', fill: '#f97316', fontSize: 10 }} />
            <ReferenceLine y={30} stroke="#22c55e" strokeDasharray="4 2" label={{ value: 'Low',  fill: '#22c55e', fontSize: 10 }} />
            <Area
              type="monotone"
              dataKey="dpi"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#dpiGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#3b82f6' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
