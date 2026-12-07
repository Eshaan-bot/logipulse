import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900">
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,179,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,179,237,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
        {/* Status banner */}
        <div className="inline-flex items-center gap-2 bg-blue-900/60 border border-blue-700/50 rounded-full px-5 py-2 mb-10 backdrop-blur-sm">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-blue-200 text-sm font-medium">AI Engine Active · Demo Mode</span>
        </div>

        {/* Main headline */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-6 tracking-tight">
          AI-Powered
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
            Predictive Logistics
          </span>
          <br />
          Intelligence
        </h1>

        {/* Sub */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4 leading-relaxed">
          Predict supply chain disruptions before they happen. Optimize every route. Eliminate inventory gaps.
        </p>
        <p className="text-base text-gray-500 max-w-2xl mx-auto mb-14">
          LogiPulse AI is a modular enterprise logistics engine that delivers real-time risk intelligence, 
          route optimization, and inventory control — powered by predictive machine learning.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <Link
            to="/dashboard"
            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] hover:-translate-y-0.5"
          >
            View Live Demo →
          </Link>
          <Link
            to="/features"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm"
          >
            Explore Features
          </Link>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { label: 'Deliveries Tracked', value: '14,782+' },
            { label: 'Fuel Savings', value: '26.8%' },
            { label: 'On-Time Rate', value: '93.8%' },
            { label: 'CO₂ Reduced (kg)', value: '38,200' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-5 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <p className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</p>
              <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
