/**
 * KPI Card — compact metric display card for the dashboard.
 * Supports trend indicator (up/down/neutral), icon slot, and dark mode.
 */

interface KpiCardProps {
  title:      string
  value:      string | number
  subtitle?:  string
  icon?:      string
  trend?:     'up' | 'down' | 'neutral'
  trendLabel?: string
  accent?:    'blue' | 'green' | 'yellow' | 'red' | 'purple'
  className?: string
}

const accentMap = {
  blue:   'border-blue-500   bg-blue-50   dark:bg-blue-900/20   text-blue-600  dark:text-blue-400',
  green:  'border-green-500  bg-green-50  dark:bg-green-900/20  text-green-600 dark:text-green-400',
  yellow: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
  red:    'border-red-500    bg-red-50    dark:bg-red-900/20    text-red-600   dark:text-red-400',
  purple: 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
}

const trendIcons = { up: '↑', down: '↓', neutral: '→' }
const trendColors = {
  up:      'text-green-600 dark:text-green-400',
  down:    'text-red-500   dark:text-red-400',
  neutral: 'text-gray-500  dark:text-gray-400',
}

export default function KpiCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendLabel,
  accent = 'blue',
  className = '',
}: KpiCardProps) {
  return (
    <div
      className={`
        relative rounded-2xl border-l-4 p-5 shadow-sm
        bg-white dark:bg-gray-800
        border-gray-100 dark:border-gray-700
        ${accentMap[accent]}
        hover:shadow-md transition-shadow
        ${className}
      `}
    >
      {/* Icon */}
      {icon && (
        <div className="absolute top-4 right-4 text-2xl opacity-60">{icon}</div>
      )}

      {/* Title */}
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1">
        {title}
      </p>

      {/* Value */}
      <p className="text-3xl font-black text-gray-900 dark:text-white leading-none">
        {value}
      </p>

      {/* Subtitle + Trend */}
      <div className="mt-2 flex items-center gap-2 flex-wrap">
        {subtitle && (
          <span className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</span>
        )}
        {trend && trendLabel && (
          <span className={`text-xs font-semibold ${trendColors[trend]}`}>
            {trendIcons[trend]} {trendLabel}
          </span>
        )}
      </div>
    </div>
  )
}
