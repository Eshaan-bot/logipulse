import { Link } from 'react-router-dom'

const moduleLinks = [
  { path: '/modules/risk', label: 'Risk Intelligence' },
  { path: '/modules/routes', label: 'Route Optimization' },
  { path: '/modules/inventory', label: 'Inventory' },
  { path: '/modules/analytics', label: 'Analytics' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">LP</span>
              </div>
              <div>
                <p className="font-black text-white text-base leading-none">LogiPulse AI</p>
                <p className="text-xs text-gray-400 leading-none">Predict. Optimize. Deliver.</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              An enterprise-grade AI logistics intelligence engine for predictive route optimization,
              risk assessment, and inventory management.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <span className="text-xs text-green-400 bg-green-900/40 border border-green-800 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                Demo Mode Active
              </span>
            </div>
          </div>

          {/* Modules */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">Modules</h3>
            <ul className="space-y-2">
              {moduleLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/features" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Live Dashboard
                </Link>
              </li>
              <li>
                <span className="text-sm text-gray-500 cursor-default">API Docs (Soon)</span>
              </li>
              <li>
                <span className="text-sm text-gray-500 cursor-default">Integrations (Soon)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© 2026 LogiPulse AI. Hackathon Demo Edition. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-gray-600">Built with React + TypeScript + TailwindCSS</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
