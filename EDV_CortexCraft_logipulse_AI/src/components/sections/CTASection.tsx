import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="py-28 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 relative overflow-hidden">
      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
          Get Started Today
        </span>

        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
          Transform Your Supply Chain with
          <span className="block mt-2 text-blue-200">Predictive Intelligence</span>
        </h2>

        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join the logistics revolution. Reduce delays by up to 40%, cut fuel costs by 27%, and achieve
          enterprise-grade operational efficiency with LogiPulse AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            to="/dashboard"
            className="bg-white text-blue-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all hover:shadow-2xl hover:-translate-y-0.5"
          >
            Launch Live Demo →
          </Link>
          <Link
            to="/features"
            className="bg-transparent border-2 border-white/50 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all hover:border-white"
          >
            View All Features
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { label: 'Delay Reduction', value: '↓40%' },
            { label: 'Fuel Saved', value: '↓27%' },
            { label: 'On-Time Deliveries', value: '↑94%' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-white mb-1">{s.value}</p>
              <p className="text-sm text-blue-200">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
