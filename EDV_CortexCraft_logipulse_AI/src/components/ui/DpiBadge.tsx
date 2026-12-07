/**
 * DPI Badge — displays a Disruption Probability Index score with
 * colour-coded background (green → yellow → orange → red).
 */

import type { DpiLabel } from '../../types/logisticsTypes'

interface DpiBadgeProps {
  dpi:       number
  label:     DpiLabel
  size?:     'sm' | 'md' | 'lg'
  showScore?: boolean
  className?: string
}

const labelConfig: Record<DpiLabel, { bg: string; text: string; border: string; icon: string }> = {
  low:      { bg: 'bg-emerald-100 dark:bg-emerald-900/40', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-300 dark:border-emerald-700', icon: '✓' },
  medium:   { bg: 'bg-yellow-100 dark:bg-yellow-900/40',   text: 'text-yellow-700 dark:text-yellow-300',   border: 'border-yellow-300 dark:border-yellow-700',   icon: '⚠' },
  high:     { bg: 'bg-orange-100 dark:bg-orange-900/40',   text: 'text-orange-700 dark:text-orange-300',   border: 'border-orange-300 dark:border-orange-700',   icon: '▲' },
  critical: { bg: 'bg-red-100 dark:bg-red-900/40',         text: 'text-red-700 dark:text-red-300',         border: 'border-red-300 dark:border-red-700',         icon: '✕' },
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
}

export default function DpiBadge({
  dpi,
  label,
  size = 'md',
  showScore = true,
  className = '',
}: DpiBadgeProps) {
  const cfg = labelConfig[label] ?? labelConfig['medium']
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-semibold rounded-full border
        ${cfg.bg} ${cfg.text} ${cfg.border} ${sizeClasses[size]} ${className}
      `}
      title={`DPI: ${dpi.toFixed(1)} — ${label.toUpperCase()} disruption risk`}
    >
      <span>{cfg.icon}</span>
      {showScore && <span>{dpi.toFixed(1)}</span>}
      <span className="capitalize">{label}</span>
    </span>
  )
}
