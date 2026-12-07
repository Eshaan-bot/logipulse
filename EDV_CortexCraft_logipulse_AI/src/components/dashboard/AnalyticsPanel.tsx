/**
 * Analytics Panel v2 -- pulls metrics from Flask /api/dashboard-metrics
 * and renders Recharts charts + KPI cards.
 */

import { useEffect, useState, useCallback } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { fetchDashboardMetrics } from '../../services/apiService'
import type { DashboardMetrics } from '../../types/logisticsTypes'
import KpiCard from '../ui/KpiCard'
import RiskTrendChart from '../ui/RiskTrendChart'

const FALLBACK: DashboardMetrics = {
  totalShipments: 1240, activeShipments: 38, avgDpi: 31.4,
  onTimeRatePct: 87.6, delayedRatePct: 12.4, totalRoutesOptimized: 892,
  fuelSavingsPct: 14.2, avgEtaMinutes: 142, criticalAlerts: 5,
  industryBreakdown: { medicine: 0.32, food: 0.28, fragile: 0.22, high_value: 0.10, general: 0.08 },
  riskDistribution: { low: 0.51, medium: 0.31, high: 0.14, critical: 0.04 },
  monthlySavingsInr: 1248000,
}

const PIE_COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444']
const INDUSTRY_COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#f59e0b', '#6b7280']

export default function AnalyticsPanel() {
  const [metrics, setMetrics] = useState<DashboardMetrics>(FALLBACK)
  const [loading, setLoading] = useState(false)
  const [offline, setOffline] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setMetrics(await fetchDashboardMetrics())
      setOffline(false)
    } catch {
      setOffline(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const riskPieData = Object.entries(metrics.riskDistribution).map(([k, v], i) => ({
    name: k.charAt(0).toUpperCase() + k.slice(1),
    value: Math.round(v * 100),
    color: PIE_COLORS[i],
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Analytics Overview</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Operational KPIs and performance metrics</p>
        </div>
        <div className="flex items-center gap-2">
          {offline && (
            <span className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-full">
              Demo data
            </span>
          )}
          <button onClick={load} disabled={loading}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50">
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Shipments"
          value={metrics.totalShipments.toLocaleString()}
          icon=""
          trend="up"
          trendLabel="+12% MoM"
          accent="blue"
        />
        <KpiCard
          title="On-Time Rate"
          value={metrics.onTimeRatePct.toFixed(1) + '%'}
          icon=""
          trend="up"
          trendLabel="+2.1%"
          accent="green"
        />
        <KpiCard
          title="Avg DPI"
          value={metrics.avgDpi.toFixed(1)}
          icon=""
          subtitle="Disruption Index"
          trend={metrics.avgDpi < 40 ? 'down' : 'up'}
          trendLabel={metrics.avgDpi < 40 ? 'improving' : 'watch'}
          accent={metrics.avgDpi < 40 ? 'green' : 'yellow'}
        />
        <KpiCard
          title="Fuel Savings"
          value={metrics.fuelSavingsPct.toFixed(1) + '%'}
          icon=""
          trend="up"
          trendLabel="+5.4%"
          accent="purple"
        />
        <KpiCard
          title="Critical Alerts"
          value={String(metrics.criticalAlerts)}
          icon=""
          accent="red"
          subtitle="Needs attention"
        />
        <KpiCard
          title="Routes Optimized"
          value={metrics.totalRoutesOptimized.toLocaleString()}
          icon=""
          accent="blue"
        />
        <KpiCard
          title="Avg ETA"
          value={metrics.avgEtaMinutes + 'm'}
          icon=""
          accent="purple"
        />
        <KpiCard
          title="Monthly Savings"
          value={'Rs ' + (metrics.monthlySavingsInr / 100000).toFixed(1) + 'L'}
          icon=""
          trend="up"
          trendLabel="+8%"
          accent="green"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* DPI Trend */}
        <div className="lg:col-span-2">
          <RiskTrendChart />
        </div>

        {/* Risk Distribution Pie */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-sm">Risk Distribution</h3>
          <p className="text-xs text-gray-400 mb-3">% of shipments by DPI band</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={riskPieData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {riskPieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => v + '%'} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 10 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Industry breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-5">
        <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-sm">Industry Breakdown</h3>
        <div className="space-y-2">
          {Object.entries(metrics.industryBreakdown).map(([ind, pct], i) => (
            <div key={ind} className="flex items-center gap-3 text-xs">
              <span className="w-20 capitalize text-gray-600 dark:text-gray-400">
                {ind.replace('_', ' ')}
              </span>
              <div className="flex-1 h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: Math.round(pct * 100) + '%', background: INDUSTRY_COLORS[i] }}
                />
              </div>
              <span className="w-8 text-right text-gray-600 dark:text-gray-300 font-medium">
                {Math.round(pct * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
