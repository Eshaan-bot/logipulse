import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Badge from '../components/ui/Badge'
import RiskPanel from '../components/dashboard/RiskPanel'
import RoutePanel from '../components/dashboard/RoutePanel'
import InventoryPanel from '../components/dashboard/InventoryPanel'
import AnalyticsPanel from '../components/dashboard/AnalyticsPanel'
import DarkModeToggle from '../components/ui/DarkModeToggle'
import ErrorBoundary from '../components/ui/ErrorBoundary'
import { Link } from 'react-router-dom'

type ActiveView = 'overview' | 'risk' | 'routes' | 'inventory' | 'analytics'

export default function Dashboard() {
  const [activeView, setActiveView] = useState<ActiveView>('overview')

  const navTabs = [
    { id: 'overview', label: '⬛ Overview' },
    { id: 'risk', label: '🎯 Risk' },
    { id: 'routes', label: '🗺️ Routes' },
    { id: 'inventory', label: '📦 Inventory' },
    { id: 'analytics', label: '📊 Analytics' },
  ] as { id: ActiveView; label: string }[]

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-xl font-black text-gray-900 dark:text-white">LogiPulse AI Dashboard</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Real-time logistics intelligence • Flask API</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="success" dot size="sm">All Systems Live</Badge>
              <span className="text-xs text-gray-400 dark:text-gray-500 hidden md:block">
                Last updated: just now
              </span>
              <DarkModeToggle />
              <Link
                to="/"
                className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition border border-gray-200 dark:border-gray-600 px-3 py-1.5 rounded-lg hover:border-blue-200 dark:hover:border-blue-500"
              >
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* Sub-nav tabs */}
          <div className="flex gap-1 mt-4 overflow-x-auto pb-1">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeView === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeView === 'overview' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ErrorBoundary context="Risk Panel"><RiskPanel /></ErrorBoundary>
              <ErrorBoundary context="Route Panel"><RoutePanel /></ErrorBoundary>
              <div className="xl:col-span-2">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-1">
                    <ErrorBoundary context="Inventory Panel"><InventoryPanel /></ErrorBoundary>
                  </div>
                  <div className="lg:col-span-2">
                    <ErrorBoundary context="Analytics Panel"><AnalyticsPanel /></ErrorBoundary>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'risk' && (
            <div className="max-w-2xl mx-auto">
              <ErrorBoundary context="Risk Panel"><RiskPanel /></ErrorBoundary>
            </div>
          )}

          {activeView === 'routes' && (
            <div className="max-w-2xl mx-auto">
              <ErrorBoundary context="Route Panel"><RoutePanel /></ErrorBoundary>
            </div>
          )}

          {activeView === 'inventory' && (
            <div className="max-w-2xl mx-auto">
              <ErrorBoundary context="Inventory Panel"><InventoryPanel /></ErrorBoundary>
            </div>
          )}

          {activeView === 'analytics' && (
            <div>
              <ErrorBoundary context="Analytics Panel"><AnalyticsPanel /></ErrorBoundary>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
