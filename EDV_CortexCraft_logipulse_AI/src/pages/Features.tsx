import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import CTASection from '../components/sections/CTASection'

const modules = [
  {
    id: 'risk',
    icon: '🎯',
    title: 'Risk Intelligence',
    tagline: 'Predict disruptions before they disrupt you.',
    path: '/modules/risk',
    accent: 'from-red-500 to-orange-400',
    capabilities: [
      'End-to-end risk scoring with 0–100 AI confidence model',
      'Delay & disruption probability engine',
      'Real-time weather + traffic risk fusion',
      'Vehicle-type risk calibration',
      'Historical accuracy: 94.6%',
      'Disruption alert triggering with SLA breach prediction',
    ],
    integrates: ['Route Optimization', 'Analytics Engine'],
    badge: 'Core Module',
  },
  {
    id: 'routes',
    icon: '🗺️',
    title: 'Route Optimization',
    tagline: 'Every route, optimized by AI.',
    path: '/modules/routes',
    accent: 'from-blue-600 to-cyan-500',
    capabilities: [
      'Multi-route comparative analysis (3 alternatives)',
      'Fuel efficiency scoring per route',
      'Efficieny index with cost-per-km modeling',
      'AI-ranked recommendation engine',
      'CO₂ emission tracking per route',
      'Waypoint-level breakdown for full transparency',
    ],
    integrates: ['Risk Intelligence', 'Analytics Engine'],
    badge: 'AI-Ranked',
  },
  {
    id: 'inventory',
    icon: '📦',
    title: 'Inventory Intelligence',
    tagline: 'Never run out. Never overstock.',
    path: '/modules/inventory',
    accent: 'from-purple-600 to-indigo-500',
    capabilities: [
      '10-SKU real-time monitoring dashboard',
      'Multi-tier alert system: OK / Warning / Critical',
      'Dynamic reorder point calculation',
      'Inventory Health Score (IHS) composite metric',
      'Supplier lead time tracking',
      'Automated reorder recommendation triggers',
    ],
    integrates: ['Analytics Engine', 'Risk Intelligence'],
    badge: 'Smart Alerts',
  },
  {
    id: 'analytics',
    icon: '📊',
    title: 'Analytics Engine',
    tagline: 'Turn logistics data into business intelligence.',
    path: '/modules/analytics',
    accent: 'from-green-600 to-teal-500',
    capabilities: [
      '6-month historical trend visualization',
      'Risk distribution composite chart',
      'KPI cards: Deliveries, On-Time Rate, Fuel Savings, Efficiency',
      'Cost savings YTD vs. pre-AI baseline',
      'CO₂ reduction tracking',
      'Exportable business intelligence summaries (soon)',
    ],
    integrates: ['All Modules'],
    badge: 'Full Intelligence',
  },
]

export default function Features() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-blue-950 pt-32 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,179,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,179,237,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-blue-900/60 border border-blue-700/50 text-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            Product Features
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Modular AI Logistics
            <span className="block text-blue-300">Architecture</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Four independent modules that integrate seamlessly into one unified platform — 
            deploy what you need, scale as you grow.
          </p>
        </div>
      </section>

      {/* Architecture overview */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-gray-900 mb-3">Platform Architecture</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Each module is independently deployable with clean API interfaces. Deeper integration unlocks cross-module intelligence.
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-20 overflow-x-auto">
          <div className="flex flex-col items-center gap-6 min-w-[640px]">
            {/* Data layer */}
            <div className="w-full max-w-2xl bg-gray-50 rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Data Ingestion Layer</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Live GPS', 'Weather API', 'Traffic Feed', 'ERP/WMS', 'IoT Sensors', 'Carrier APIs'].map((s) => (
                  <span key={s} className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-full shadow-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-0.5 h-6 bg-gray-300" />

            {/* AI Engine */}
            <div className="w-full max-w-2xl bg-blue-600 rounded-xl p-4 text-center text-white shadow-lg">
              <p className="text-xs font-bold uppercase tracking-wider mb-1 text-blue-200">LogiPulse AI Core Engine</p>
              <p className="font-black text-lg">Predictive Intelligence Platform</p>
            </div>

            <div className="w-0.5 h-6 bg-gray-300" />

            {/* Modules */}
            <div className="w-full grid grid-cols-4 gap-3 max-w-2xl">
              {[
                { icon: '🎯', label: 'Risk Intelligence', color: 'bg-red-50 border-red-200 text-red-800' },
                { icon: '🗺️', label: 'Route Optimizer', color: 'bg-blue-50 border-blue-200 text-blue-800' },
                { icon: '📦', label: 'Inventory', color: 'bg-purple-50 border-purple-200 text-purple-800' },
                { icon: '📊', label: 'Analytics', color: 'bg-green-50 border-green-200 text-green-800' },
              ].map((m) => (
                <div key={m.label} className={`border rounded-xl p-3 text-center ${m.color}`}>
                  <div className="text-xl mb-1">{m.icon}</div>
                  <p className="text-xs font-bold leading-tight">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="w-0.5 h-6 bg-gray-300" />

            {/* Dashboard */}
            <div className="w-full max-w-2xl bg-gray-900 rounded-xl p-3 text-center text-white">
              <p className="text-xs font-bold text-gray-300 uppercase tracking-wider">Unified SaaS Dashboard & API Layer</p>
            </div>
          </div>
        </div>

        {/* Module cards */}
        <div className="space-y-12">
          {modules.map((mod, idx) => (
            <div
              key={mod.id}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-start`}
            >
              {/* Gradient card */}
              <div className={`lg:w-96 flex-shrink-0 bg-gradient-to-br ${mod.accent} rounded-2xl p-8 text-white shadow-xl`}>
                <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {mod.badge}
                </span>
                <div className="text-5xl mb-4">{mod.icon}</div>
                <h3 className="text-2xl font-black mb-2">{mod.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">{mod.tagline}</p>
                <div className="space-y-1.5 mb-6">
                  <p className="text-xs font-bold text-white/60 uppercase">Integrates with</p>
                  {mod.integrates.map((i) => (
                    <span key={i} className="inline-block bg-white/20 text-white text-xs font-medium px-2 py-1 rounded-full mr-1">
                      {i}
                    </span>
                  ))}
                </div>
                <Link
                  to={mod.path}
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition"
                >
                  View Module →
                </Link>
              </div>

              {/* Capabilities */}
              <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <h3 className="text-xl font-black text-gray-900 mb-2">Capabilities</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Enterprise-grade feature set designed for operational scale.
                </p>
                <ul className="space-y-3">
                  {mod.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-3">
                      <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 bg-blue-500 rounded-full" />
                      </span>
                      <span className="text-sm text-gray-700">{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-3">
                  <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    Production Ready
                  </span>
                  <span className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full font-semibold">
                    API Integration Ready
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  )
}
