import { ReactNode } from 'react'

type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'dark'
type BadgeSize = 'xs' | 'sm' | 'md'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  className?: string
}

const variantMap: Record<BadgeVariant, string> = {
  primary: 'bg-blue-100 text-blue-800 border border-blue-200',
  success: 'bg-green-100 text-green-800 border border-green-200',
  warning: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
  danger: 'bg-red-100 text-red-800 border border-red-200',
  info: 'bg-gray-100 text-gray-700 border border-gray-200',
  purple: 'bg-purple-100 text-purple-800 border border-purple-200',
  dark: 'bg-gray-900 text-white border border-gray-700',
}

const dotMap: Record<BadgeVariant, string> = {
  primary: 'bg-blue-500',
  success: 'bg-green-500',
  warning: 'bg-yellow-400',
  danger: 'bg-red-500',
  info: 'bg-gray-500',
  purple: 'bg-purple-500',
  dark: 'bg-gray-400',
}

const sizeMap: Record<BadgeSize, string> = {
  xs: 'px-2 py-0.5 text-xs',
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
}

export default function Badge({
  children,
  variant = 'primary',
  size = 'sm',
  dot = false,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full ${variantMap[variant]} ${sizeMap[size]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotMap[variant]}`} />}
      {children}
    </span>
  )
}
