import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import RiskPanel from '../../components/dashboard/RiskPanel'
import Badge from '../../components/ui/Badge'
import { Link } from 'react-router-dom'
import { mockRiskMetrics } from '../../services/mockData'

export default function RiskModule() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            Module: Risk Intelligence
          </span>
          <div className="text-6xl mb-4">🎯</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Risk Intelligence
          </h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto mb-8">
            Predict supply chain disruptions, delivery delays, and operational hazards 
            up to 48 hours in advance using AI risk modeling.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="info" size="md">94.6% Historical Accuracy</Badge>
            <Badge variant="info" size="md">Real-Time Updates</Badge>
            <Badge variant="info" size="md">48h Prediction Window</Badge>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { step: '01', title: 'Data Collection', desc: 'Live feeds from weather APIs, traffic systems, carrier databases, and IoT sensors at every logistics node.', icon: '📡' },
            { step: '02', title: 'AI Risk Modeling', desc: 'Multi-variable ML model fuses 40+ risk signals to produce a calibrated 0–100 risk score with confidence intervals.', icon: '🧠' },
            { step: '03', title: 'Actionable Alerts', desc: 'Real-time disruption alerts, SLA breach warnings, and automated route rerouting recommendations.', icon: '⚡' },
          ].map((item) => (
            <div key={item.step} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs font-black text-orange-600 bg-orange-50 border border-orange-200 px-2 py-1 rounded-full">Step {item.step}</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { label: 'Risk Score Range', value: '0–100', sub: 'AI confidence model' },
            { label: 'Prediction Accuracy', value: '94.6%', sub: 'Validated on 14K+ deliveries' },
            { label: 'Alert Lead Time', value: '48h', sub: 'Prior to SLA breach' },
            { label: 'Risk Factors', value: '40+', sub: 'Variables fused by AI' },
          ].map((s) => (
            <div key={s.label} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm text-center">
              <p className="text-3xl font-black text-orange-600 mb-1">{s.value}</p>
              <p className="text-sm font-bold text-gray-900 mb-0.5">{s.label}</p>
              <p className="text-xs text-gray-500">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Live demo */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-black text-gray-900">Live Risk Prediction Demo</h2>
            <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Interactive
            </span>
          </div>
          <div className="max-w-xl">
            <RiskPanel />
          </div>
        </div>

        {/* Risk categories */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-8">
          <h3 className="text-lg font-black text-gray-900 mb-6">Risk Category Reference</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Low (0–29)', color: 'bg-green-50 border-green-200 text-green-800', desc: 'Normal operations. No action required.' },
              { label: 'Medium (30–49)', color: 'bg-yellow-50 border-yellow-200 text-yellow-800', desc: 'Elevated risk. Monitor closely.' },
              { label: 'High (50–69)', color: 'bg-orange-50 border-orange-200 text-orange-800', desc: 'Proactive measures recommended.' },
              { label: 'Critical (70+)', color: 'bg-red-50 border-red-200 text-red-800', desc: 'Immediate intervention required.' },
            ].map((c) => (
              <div key={c.label} className={`border rounded-xl p-4 ${c.color}`}>
                <p className="font-bold text-sm mb-2">{c.label}</p>
                <p className="text-xs leading-relaxed opacity-75">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current risk state */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-black text-white mb-8 text-center">Current System Risk State</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Network Risk Score', value: mockRiskMetrics.riskScore, suffix: '/100', color: 'text-green-400' },
              { label: 'Delay Probability', value: `${mockRiskMetrics.delayProbability}%`, suffix: '', color: 'text-yellow-400' },
              { label: 'On-Time Probability', value: `${mockRiskMetrics.onTimeProbability}%`, suffix: '', color: 'text-green-400' },
              { label: 'Weather Impact', value: `${mockRiskMetrics.weatherImpact}%`, suffix: '', color: 'text-blue-400' },
            ].map((s) => (
              <div key={s.label} className="bg-gray-800 rounded-xl border border-gray-700 p-5">
                <p className={`text-3xl font-black mb-1 ${s.color}`}>{s.value}{s.suffix}</p>
                <p className="text-xs text-gray-400">{s.label}</p>
              </div>
            ))}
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
