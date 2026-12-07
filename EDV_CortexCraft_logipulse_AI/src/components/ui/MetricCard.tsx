interface MetricCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  icon?: string
  accent?: 'blue' | 'green' | 'orange' | 'red' | 'purple'
}

const accentMap = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
  green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100' },
  red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100' },
}

export default function MetricCard({
  label,
  value,
  unit = '',
  trend = 'neutral',
  trendValue = '',
  icon = '',
  accent = 'blue',
}: MetricCardProps) {
  const a = accentMap[accent]
  const trendColor =
    trend === 'up' ? 'text-green-600 bg-green-50' : trend === 'down' ? 'text-red-600 bg-red-50' : 'text-gray-600 bg-gray-50'
  const trendArrow = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'

  return (
    <div className={`bg-white rounded-xl shadow-md p-6 border ${a.border} hover:shadow-lg transition-shadow`}>
      <div className="flex items-start justify-between mb-4">
        {icon && (
          <div className={`${a.bg} rounded-lg p-3 text-2xl`}>{icon}</div>
        )}
        {trendValue && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trendColor}`}>
            {trendArrow} {trendValue}
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-gray-900">
        {value}
        {unit && <span className={`text-base font-semibold ml-1 ${a.text}`}>{unit}</span>}
      </p>
    </div>
  )
}
