import { Link } from 'react-router-dom'

interface FeatureCardProps {
  icon: string
  title: string
  description: string
  features: string[]
  path: string
  accent: string
  badge?: string
}

export default function FeatureCard({
  icon,
  title,
  description,
  features,
  path,
  accent,
  badge,
}: FeatureCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 hover:border-blue-100 transition-all duration-200 hover:-translate-y-1 overflow-hidden group">
      {/* Header */}
      <div className={`${accent} p-8 relative overflow-hidden`}>
        <div className="text-4xl mb-3">{icon}</div>
        {badge && (
          <span className="absolute top-4 right-4 bg-white/30 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm">
            {badge}
          </span>
        )}
        <h3 className="text-xl font-black text-white mb-2">{title}</h3>
        <p className="text-white/80 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Features list */}
      <div className="p-6">
        <ul className="space-y-2 mb-6">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
              <span className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              </span>
              {f}
            </li>
          ))}
        </ul>
        <Link
          to={path}
          className="flex items-center justify-between w-full bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-gray-700 hover:text-blue-600 px-5 py-3 rounded-xl font-semibold text-sm transition-all group"
        >
          <span>Explore Module</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>
    </div>
  )
}
