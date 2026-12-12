import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ABIDE: unexpected error', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-svh items-center justify-center px-6">
          <div className="card max-w-md p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft/60 text-gold">
              <AlertTriangle size={22} />
            </div>
            <h1 className="font-display text-2xl text-ink">Something went wrong</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              ABIDE ran into an unexpected problem. Your saved data has not been touched.
            </p>
            <button onClick={() => window.location.reload()} className="btn-primary mt-6">
              Reload ABIDE
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
