/**
 * ErrorBoundary — catches any render / lifecycle error in its subtree
 * and shows a friendly fallback instead of a white screen.
 */

import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Custom fallback. Receives the error for display. */
  fallback?: (error: Error, reset: () => void) => ReactNode
  /** Short label identifying where the error occurred (e.g. "Dashboard") */
  context?: string
}

interface State {
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  reset = () => this.setState({ error: null })

  render() {
    const { error } = this.state
    const { children, fallback, context } = this.props

    if (error) {
      if (fallback) return fallback(error, this.reset)

      return (
        <div className="flex flex-col items-center justify-center min-h-[200px] p-8 bg-white dark:bg-gray-800 rounded-2xl border border-red-200 dark:border-red-800 shadow-sm text-center">
          <div className="text-4xl mb-3">⚠️</div>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
            {context ? `${context} failed to load` : 'Something went wrong'}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mb-4 leading-relaxed">
            {error.message || 'An unexpected error occurred. The backend may be offline.'}
          </p>
          <button
            onClick={this.reset}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors"
          >
            Try again
          </button>
        </div>
      )
    }

    return children
  }
}
