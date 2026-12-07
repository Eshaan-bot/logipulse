import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import AnalyticsPanel from '../../components/dashboard/AnalyticsPanel'
import { Link } from 'react-router-dom'
import { mockAnalytics, mockDeliveries } from '../../services/mockData'

export default function AnalyticsModule() {
  const statusCounts = {
    delivered: mockDeliveries.filter((d) => d.status === 'delivered').length,
    in_transit: mockDeliveries.filter((d) => d.status === 'in_transit').length,
    delayed: mockDeliveries.filter((d) => d.status === 'delayed').length,
    pending: mockDeliveries.filter((d) => d.status === 'pending').length,
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-700 to-teal-600 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            Module: Analytics Engine
          </span>
          <div className="text-6xl mb-4">📊</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Analytics Engine
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto mb-8">
            Transform raw logistics data into actionable business intelligence. 
            Track KPIs, visualize trends, and drive data-led operational decisions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-center backdrop-blur-sm">
              <p className="text-2xl font-black text-white">{mockAnalytics.totalDeliveries.toLocaleString()}</p>
              <p className="text-xs text-green-200">Deliveries Tracked</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-center backdrop-blur-sm">
              <p className="text-2xl font-black text-white">{mockAnalytics.onTimeRate}%</p>
              <p className="text-xs text-green-200">On-Time Rate</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-center backdrop-blur-sm">
              <p className="text-2xl font-black text-white">${(mockAnalytics.costSavings / 1e6).toFixed(2)}M</p>
              <p className="text-xs text-green-200">Cost Savings</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Data pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: '🗄️', step: '01', title: 'Data Aggregation', desc: 'Collects delivery records, route telemetry, inventory events, and carrier data into a unified analytics warehouse.' },
            { icon: '⚙️', step: '02', title: 'KPI Computation', desc: 'Real-time processing of key logistics metrics including on-time rate, fuel efficiency, delay trends, and cost variance.' },
            { icon: '📈', step: '03', title: 'Intelligence Output', desc: 'Live dashboards, trend charts, risk heatmaps, and executive summaries ready for decision-making.' },
          ].map((item) => (
            <div key={item.step} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs font-black text-green-600 bg-green-50 border border-green-200 px-2 py-1 rounded-full">Step {item.step}</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Live analytics */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-black text-gray-900">Live Analytics Dashboard</h2>
            <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Real-Time
            </span>
          </div>
          <AnalyticsPanel />
        </div>

        {/* Delivery status breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-8 mb-12">
          <h3 className="text-lg font-black text-gray-900 mb-6">Delivery Status Breakdown (Last 20 Orders)</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Delivered', count: statusCounts.delivered, color: 'bg-green-50 border-green-200 text-green-800' },
              { label: 'In Transit', count: statusCounts.in_transit, color: 'bg-blue-50 border-blue-200 text-blue-800' },
              { label: 'Delayed', count: statusCounts.delayed, color: 'bg-red-50 border-red-200 text-red-800' },
              { label: 'Pending', count: statusCounts.pending, color: 'bg-yellow-50 border-yellow-200 text-yellow-800' },
            ].map((s) => (
              <div key={s.label} className={`border-2 rounded-xl p-5 text-center ${s.color}`}>
                <p className="text-3xl font-black mb-1">{s.count}</p>
                <p className="text-sm font-semibold">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Recent deliveries table */}
          <h4 className="text-sm font-bold text-gray-800 mb-4">Recent Orders</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 px-3 text-xs text-gray-500 font-bold uppercase">Order ID</th>
                  <th className="text-left py-2 px-3 text-xs text-gray-500 font-bold uppercase">Route</th>
                  <th className="text-right py-2 px-3 text-xs text-gray-500 font-bold uppercase">Distance</th>
                  <th className="text-left py-2 px-3 text-xs text-gray-500 font-bold uppercase">Carrier</th>
                  <th className="text-center py-2 px-3 text-xs text-gray-500 font-bold uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockDeliveries.slice(0, 10).map((d, i) => (
                  <tr key={d.id} className={`border-b border-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                    <td className="py-2.5 px-3 font-mono text-xs text-gray-500">{d.orderId}</td>
                    <td className="py-2.5 px-3 text-gray-700 text-xs">
                      <span className="truncate block max-w-[200px]">{d.origin} → {d.destination}</span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-gray-700">{d.distance}km</td>
                    <td className="py-2.5 px-3 text-gray-600 text-xs">{d.carrier}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${
                        d.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        d.status === 'in_transit' ? 'bg-blue-100 text-blue-700' :
                        d.status === 'delayed' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="py-10 bg-gray-50 text-center">
        <Link to="/dashboard" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors">
          Open Full Dashboard →
        </Link>
      </div>

      <Footer />
    </div>
  )
}
