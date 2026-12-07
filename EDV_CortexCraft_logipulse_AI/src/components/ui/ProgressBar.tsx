interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple'
  showValue?: boolean
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

const colorMap = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-400',
  red: 'bg-red-500',
  purple: 'bg-purple-500',
}

const sizeMap = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  color = 'blue',
  showValue = true,
  size = 'md',
  animated = false,
}: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100)

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
          {showValue && (
            <span className="text-sm font-bold text-gray-700">{pct.toFixed(1)}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-gray-100 rounded-full ${sizeMap[size]} overflow-hidden`}>
        <div
          className={`${sizeMap[size]} rounded-full transition-all duration-500 ${colorMap[color]} ${animated ? 'animate-pulse' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
