const usps = [
  {
    icon: '🧠',
    title: 'End-to-End AI Engine',
    description:
      'Fully integrated AI pipeline from data ingestion to actionable insights — no black boxes, no manual intervention.',
    accent: 'bg-blue-50 border-blue-200 text-blue-700',
  },
  {
    icon: '🔧',
    title: 'Modular Deployment',
    description:
      'Deploy only what you need. Each module operates independently or as part of a unified logistics stack.',
    accent: 'bg-purple-50 border-purple-200 text-purple-700',
  },
  {
    icon: '⚡',
    title: 'Risk-Aware Intelligence',
    description:
      'Predict disruptions 12–48h ahead using weather, traffic, carrier, and historical delivery data.',
    accent: 'bg-orange-50 border-orange-200 text-orange-700',
  },
  {
    icon: '🏗️',
    title: 'Enterprise-Grade Architecture',
    description:
      'Built for scale. Horizontally scalable microservice-ready components with clean API interfaces.',
    accent: 'bg-green-50 border-green-200 text-green-700',
  },
  {
    icon: '📡',
    title: 'Real-Time Operational Insights',
    description:
      'Live metrics, KPI dashboards, and continuous monitoring across every logistics touchpoint.',
    accent: 'bg-cyan-50 border-cyan-200 text-cyan-700',
  },
  {
    icon: '🌍',
    title: 'Multi-Region Support',
    description:
      'Global logistics routing with region-specific risk models and carrier preference engines.',
    accent: 'bg-rose-50 border-rose-200 text-rose-700',
  },
]

export default function USPSection() {
  return (
    <section className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-200">
            Why LogiPulse AI
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Built for Modern
            <span className="text-blue-600"> Logistics Intelligence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Five core capabilities engineered to outperform traditional logistics management systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp) => (
            <div
              key={usp.title}
              className={`bg-white border-2 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group ${usp.accent.split(' ')[1]}`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl text-2xl mb-6 ${usp.accent}`}>
                {usp.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{usp.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{usp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
