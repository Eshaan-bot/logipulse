import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import RoutePanel from '../../components/dashboard/RoutePanel'
import Badge from '../../components/ui/Badge'
import { Link } from 'react-router-dom'

export default function RouteModule() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-cyan-600 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            Module: Route Optimization
          </span>
          <div className="text-6xl mb-4">🗺️</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Route Optimization
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            AI-ranked route recommendations that minimize cost, risk, and carbon emissions 
            while maximizing delivery efficiency.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="info" size="md">↓27% Fuel Costs</Badge>
            <Badge variant="info" size="md">3-Route Analysis</Badge>
            <Badge variant="info" size="md">Live CO₂ Tracking</Badge>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: '📍', step: '01', title: 'Route Generation', desc: 'Generates 3 optimal alternative paths using graph-based shortest-path algorithms with live constraints.' },
            { icon: '⚖️', step: '02', title: 'AI Scoring', desc: 'Each route scored on distance, time, risk, fuel efficiency, and CO₂ impact using weighted multi-criteria AI.' },
            { icon: '🏆', step: '03', title: 'Recommendation', desc: 'Top-ranked route highlighted as AI Recommended for immediate one-click dispatch.' },
          ].map((item) => (
            <div key={item.step} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs font-black text-blue-600 bg-blue-50 border border-blue-200 px-2 py-1 rounded-full">Step {item.step}</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Key metrics reference */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-8 mb-16">
          <h3 className="text-lg font-black text-gray-900 mb-6">Route Scoring Methodology</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: 'Distance', weight: '20%', icon: '📏', color: 'blue' },
              { label: 'Estimated Time', weight: '25%', icon: '⏱️', color: 'purple' },
              { label: 'Risk Index', weight: '30%', icon: '⚠️', color: 'red' },
              { label: 'Fuel Score', weight: '15%', icon: '⛽', color: 'orange' },
              { label: 'CO₂ Emission', weight: '10%', icon: '🌿', color: 'green' },
            ].map((m) => (
              <div key={m.label} className="text-center border border-gray-100 rounded-xl p-4">
                <div className="text-2xl mb-2">{m.icon}</div>
                <p className="text-sm font-bold text-gray-900">{m.label}</p>
                <p className="text-xs text-gray-500 mt-1">Weight: {m.weight}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live demo */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-black text-gray-900">Live Route Selector</h2>
            <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Interactive
            </span>
          </div>
          <div className="max-w-xl">
            <RoutePanel />
          </div>
        </div>

        {/* Stats bar */}
        <div className="bg-blue-600 rounded-2xl p-8 text-white">
          <h3 className="text-xl font-black mb-6 text-center">Route Optimization Results</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Fuel Savings', value: '27%', sub: 'vs. non-optimized routes' },
              { label: 'Avg Time Saved', value: '1.4h', sub: 'per delivery run' },
              { label: 'CO₂ Reduction', value: '38t', sub: 'per month network-wide' },
              { label: 'Risk Reduction', value: '41%', sub: 'vs. manual planning' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black text-white mb-1">{s.value}</p>
                <p className="text-sm font-bold text-blue-100">{s.label}</p>
                <p className="text-xs text-blue-200 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-10 bg-gray-50 dark:bg-gray-900 text-center">
        <Link to="/dashboard" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors">
          Open Full Dashboard →
        </Link>
      </div>

      <Footer />
    </div>
  )
}
