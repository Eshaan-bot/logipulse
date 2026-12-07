/**
 * Dark Mode Toggle button — LogiPulse AI
 */
import { useTheme } from '../../context/ThemeContext'

export default function DarkModeToggle({ className = '' }: { className?: string }) {
  const { isDark, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={`
        relative inline-flex h-8 w-14 items-center rounded-full border transition-colors
        ${isDark
          ? 'bg-blue-600 border-blue-500'
          : 'bg-gray-200 border-gray-300'
        }
        ${className}
      `}
    >
      <span
        className={`
          inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform
          ${isDark ? 'translate-x-7' : 'translate-x-1'}
        `}
      />
      <span className="absolute left-1.5 text-xs select-none">{isDark ? '' : '☀️'}</span>
      <span className="absolute right-1.5 text-xs select-none">{isDark ? '🌙' : ''}</span>
    </button>
  )
}
