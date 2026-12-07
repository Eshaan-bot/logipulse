import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import InventoryPanel from '../../components/dashboard/InventoryPanel'
import Badge from '../../components/ui/Badge'
import { Link } from 'react-router-dom'
import { mockInventory } from '../../services/mockData'

export default function InventoryModule() {
  const criticalCount = mockInventory.filter((i) => i.status === 'critical').length
  const warningCount = mockInventory.filter((i) => i.status === 'warning').length
  const okCount = mockInventory.filter((i) => i.status === 'ok').length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-700 to-indigo-600 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            Module: Inventory Intelligence
          </span>
          <div className="text-6xl mb-4">📦</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Inventory Intelligence
          </h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-8">
            Proactive stock monitoring and AI-driven reorder triggers to eliminate stockouts, 
            reduce waste, and optimize supply chain continuity.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="danger" size="md">{criticalCount} Critical Items</Badge>
            <Badge variant="warning" size="md">{warningCount} Warnings</Badge>
            <Badge variant="success" size="md">{okCount} Healthy</Badge>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: '📡', step: '01', title: 'Continuous Monitoring', desc: 'Real-time stock level feeds from warehouse management systems and IoT weight sensors at storage locations.' },
            { icon: '🧠', step: '02', title: 'AI Threshold Analysis', desc: 'Dynamic reorder point calculation based on lead times, demand patterns, and supplier reliability scores.' },
            { icon: '🔔', step: '03', title: 'Smart Alert Engine', desc: 'Triaged alerts ranked by urgency — Critical, Warning, or OK — with automated reorder recommendations.' },
          ].map((item) => (
            <div key={item.step} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs font-black text-purple-600 bg-purple-50 border border-purple-200 px-2 py-1 rounded-full">Step {item.step}</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Alert tier reference */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-8 mb-16">
          <h3 className="text-lg font-black text-gray-900 mb-6">Alert Tier System</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                status: '✅ OK',
                rule: 'Stock > Reorder Point',
                action: 'No action needed. Monitor on schedule.',
                color: 'bg-green-50 border-green-300',
                text: 'text-green-800',
              },
              {
                status: '⚠️ Warning',
                rule: 'Stock ≤ Reorder Point',
                action: 'Initiate reorder within 24–48 hours.',
                color: 'bg-yellow-50 border-yellow-300',
                text: 'text-yellow-800',
              },
              {
                status: '🔴 Critical',
                rule: 'Stock < 50% of Reorder Point',
                action: 'Emergency reorder required immediately.',
                color: 'bg-red-50 border-red-300',
                text: 'text-red-800',
              },
            ].map((tier) => (
              <div key={tier.status} className={`border-2 rounded-xl p-5 ${tier.color}`}>
                <p className={`text-base font-black mb-2 ${tier.text}`}>{tier.status}</p>
                <p className={`text-xs font-semibold mb-3 ${tier.text} opacity-70`}>Rule: {tier.rule}</p>
                <p className={`text-sm ${tier.text}`}>{tier.action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live demo */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-black text-gray-900">Live Inventory Monitor</h2>
            <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              10 SKUs Live
            </span>
          </div>
          <div className="max-w-xl">
            <InventoryPanel />
          </div>
        </div>

        {/* All items expanded */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-8">
          <h3 className="text-lg font-black text-gray-900 mb-6">Full Inventory Register</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">SKU</th>
                  <th className="text-left py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Item</th>
                  <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Stock</th>
                  <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Reorder At</th>
                  <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Lead (days)</th>
                  <th className="text-left py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Supplier</th>
                  <th className="text-center py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockInventory.map((item, i) => (
                  <tr key={item.id} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                    <td className="py-3 px-4 text-gray-500 font-mono text-xs">{item.sku}</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">{item.name}</td>
                    <td className="py-3 px-4 text-right font-bold text-gray-900">{item.stock.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right text-gray-600">{item.reorderPoint.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right text-gray-600">{item.leadTimeDays}</td>
                    <td className="py-3 px-4 text-gray-600 text-xs">{item.supplier}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.status === 'ok' ? 'bg-green-100 text-green-700' :
                        item.status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {item.status.toUpperCase()}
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
