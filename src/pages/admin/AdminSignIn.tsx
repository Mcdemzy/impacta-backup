import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '../../components/ui/Logo'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { isAuthenticated, signIn } from '../../services/auth'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

interface LocationState {
  from?: { pathname: string }
}

export default function AdminSignInPage() {
  useDocumentMeta({ title: 'Sign in — Impacta admin' })

  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as LocationState | null) ?? {}
  const redirectTo = state.from?.pathname ?? '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated()) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const result = await signIn(email, password)
    setSubmitting(false)
    if (!result.ok) {
      setError(result.error ?? 'Sign-in failed')
      return
    }
    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-base px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" />
        </div>

        <div className="rounded-card border border-border-subtle bg-surface p-6">
          <h1 className="text-xl font-semibold text-white">Sign in to Impacta admin</h1>
          <p className="mt-1 text-sm text-text-secondary">
            This area is for the internal team only.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <Input
              label="Work email"
              type="email"
              placeholder="ada.okafor@vivart.ng"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              aria-invalid={Boolean(error) || undefined}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-invalid={Boolean(error) || undefined}
            />

            {error && (
              <div role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                <p className="font-medium">{error}</p>
                <p className="mt-0.5 text-danger/80">Try again or contact the team.</p>
              </div>
            )}

            <Button type="submit" size="md" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-5 text-xs text-text-muted">
            Demo mode — any valid email and a password of 4+ characters will sign you in.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-text-muted">
          <Link to="/" className="hover:text-white">
            ← Back to impacta
          </Link>
        </p>
      </div>
    </div>
  )
}