import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const navItems = [
  { id: 'risk', label: 'Risk Intelligence', icon: '🎯', path: '/modules/risk' },
  { id: 'routes', label: 'Route Optimization', icon: '🗺️', path: '/modules/routes' },
  { id: 'inventory', label: 'Inventory', icon: '📦', path: '/modules/inventory' },
  { id: 'analytics', label: 'Analytics', icon: '📊', path: '/modules/analytics' },
]

export default function Sidebar() {
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`bg-gray-900 flex flex-col transition-all duration-300 h-full ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-500 rounded-md flex items-center justify-center">
              <span className="text-white font-black text-xs">LP</span>
            </div>
            <span className="text-white font-bold text-sm">LogiPulse AI</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`text-gray-400 hover:text-white transition p-1.5 rounded-md hover:bg-gray-800 ${collapsed ? 'mx-auto' : ''}`}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Label */}
      {!collapsed && (
        <div className="px-4 py-3">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Modules</span>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1 py-2">
        {navItems.map((item) => {
          const active = pathname === item.path
          return (
            <Link
              key={item.id}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${
                active
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Status */}
      <div className={`p-4 border-t border-gray-800 ${collapsed ? 'p-2' : ''}`}>
        {!collapsed ? (
          <div className="bg-gray-800 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400 font-medium">AI Engine Status</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <p className="text-xs text-green-400 font-semibold">All systems operational</p>
            <p className="text-xs text-gray-500 mt-1">Last sync: just now</p>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
          </div>
        )}
      </div>
    </aside>
  )
}
