import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import USPSection from '../components/sections/USPSection'
import FeatureCard from '../components/sections/FeatureCard'
import CTASection from '../components/sections/CTASection'

const features = [
  {
    icon: '🎯',
    title: 'Risk Intelligence',
    description: 'Predict delivery risks, delays, and disruptions before they impact your operations.',
    features: ['AI risk scoring (0–100)', 'Delay probability prediction', 'Weather & traffic integration', 'Disruption alerts'],
    path: '/modules/risk',
    accent: 'bg-gradient-to-br from-red-600 to-orange-500',
    badge: 'Core Module',
  },
  {
    icon: '🗺️',
    title: 'Route Optimization',
    description: 'AI-ranked route recommendations maximizing efficiency and minimizing costs.',
    features: ['3-route comparative analysis', 'Fuel consumption scoring', 'Efficiency index ranking', 'CO₂ impact tracking'],
    path: '/modules/routes',
    accent: 'bg-gradient-to-br from-blue-600 to-cyan-500',
    badge: 'AI-Powered',
  },
  {
    icon: '📦',
    title: 'Inventory Intelligence',
    description: 'Proactive stock monitoring with AI-driven reorder triggers and supplier analytics.',
    features: ['Low-stock early warning', 'Reorder point automation', 'Inventory health scoring', 'Multi-SKU tracking'],
    path: '/modules/inventory',
    accent: 'bg-gradient-to-br from-purple-600 to-indigo-500',
  },
  {
    icon: '📊',
    title: 'Analytics Engine',
    description: 'Full-stack logistics KPI dashboards with trend analysis and business intelligence.',
    features: ['Real-time KPI cards', 'Risk distribution charts', 'Monthly trend analysis', 'Cost & CO₂ tracking'],
    path: '/modules/analytics',
    accent: 'bg-gradient-to-br from-green-600 to-teal-500',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <HeroSection />

        {/* Feature preview grid */}     
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-200">
                Product Modules
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                Four Intelligent Modules,
                <span className="text-blue-600"> One Unified Platform</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Deploy independently or as a fully integrated logistics intelligence stack.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((f) => (
                <FeatureCard key={f.title} {...f} />
              ))}
            </div>
          </div>
        </section>

        <USPSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}
