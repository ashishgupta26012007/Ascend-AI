'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabase'

type Mode = 'signin' | 'signup'

type FormErrors = Partial<{
  email: string
  password: string
  confirmPassword: string
  form: string
}>

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function AuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) {
        return
      }

      if (data.session) {
        router.replace('/dashboard')
        router.refresh()
      }
    })

    return () => {
      active = false
    }
  }, [router])

  const actionLabel = useMemo(() => {
    return mode === 'signin' ? 'Sign in' : 'Create account'
  }, [mode])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FormErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!password.trim()) {
      nextErrors.password = 'Password is required.'
    } else if (mode === 'signup' && password.length < 8) {
      nextErrors.password = 'Use at least 8 characters for your password.'
    }

    if (mode === 'signup' && password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setMessage('')
      return
    }

    setErrors({})
    setMessage('')
    setIsSubmitting(true)

    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) {
          setErrors({ form: error.message })
          return
        }

        router.replace('/dashboard')
        router.refresh()
        return
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      })

      if (error) {
        setErrors({ form: error.message })
        return
      }

      if (data.session) {
        router.replace('/dashboard')
        router.refresh()
        return
      }

      setMode('signin')
      setPassword('')
      setConfirmPassword('')
      setMessage('Check your email to confirm your account, then sign in to continue.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-10%] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[130px]" />
        <div className="absolute right-[6%] top-[16%] h-72 w-72 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute bottom-[-8%] left-[8%] h-72 w-72 rounded-full bg-secondary/50 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="glass relative overflow-hidden rounded-[2rem] border border-border p-8 shadow-2xl shadow-black/30 sm:p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative z-10 max-w-xl">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Sparkles className="size-3.5 text-primary" />
                Ascend AI
              </Link>

              <h1 className="mt-6 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Access your <span className="text-gradient">career command center</span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Sign in to continue your journey or create a new account to unlock a protected dashboard,
                personalized progress tracking, and an AI-guided workflow.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: 'Protected session',
                    description: 'Server-side auth checks keep your dashboard private.',
                    icon: ShieldCheck,
                  },
                  {
                    title: 'Fast access',
                    description: 'Email sign-in and signup with instant redirects.',
                    icon: Mail,
                  },
                  {
                    title: 'Trusted flow',
                    description: 'Validated inputs and real Supabase auth responses.',
                    icon: CheckCircle2,
                  },
                ].map(({ title, description, icon: Icon }) => (
                  <div key={title} className="rounded-2xl border border-border bg-card/55 p-4">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-border bg-background/60 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl animated-gradient">
                    <LockKeyhole className="size-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">Production auth flow</p>
                    <p className="text-sm text-muted-foreground">
                      Supabase sessions are shared with the server so redirects stay consistent.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass rounded-[2rem] border border-border p-6 shadow-2xl shadow-black/30 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Secure access</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">Welcome back</h2>
              </div>
              <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                Email auth
              </span>
            </div>

            <div className="mt-6 flex rounded-2xl border border-border bg-background/55 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('signin')
                  setErrors({})
                  setMessage('')
                }}
                className={cn(
                  'flex-1 rounded-[0.9rem] px-4 py-2.5 text-sm font-medium transition-all',
                  mode === 'signin'
                    ? 'animated-gradient text-primary-foreground shadow-lg shadow-primary/20'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup')
                  setErrors({})
                  setMessage('')
                }}
                className={cn(
                  'flex-1 rounded-[0.9rem] px-4 py-2.5 text-sm font-medium transition-all',
                  mode === 'signup'
                    ? 'animated-gradient text-primary-foreground shadow-lg shadow-primary/20'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Create account
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={cn(
                      'h-12 w-full rounded-2xl border bg-background/60 pl-10 pr-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20',
                      errors.email ? 'border-destructive/60' : 'border-border',
                    )}
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    className={cn(
                      'h-12 w-full rounded-2xl border bg-background/60 pl-10 pr-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20',
                      errors.password ? 'border-destructive/60' : 'border-border',
                    )}
                    placeholder={mode === 'signin' ? 'Enter your password' : 'Create a password'}
                  />
                </div>
                {errors.password && (
                  <p id="password-error" className="mt-2 text-sm text-destructive">
                    {errors.password}
                  </p>
                )}
              </div>

              {mode === 'signup' && (
                <div>
                  <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-foreground">
                    Confirm password
                  </label>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      aria-invalid={Boolean(errors.confirmPassword)}
                      aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
                      className={cn(
                        'h-12 w-full rounded-2xl border bg-background/60 pl-10 pr-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20',
                        errors.confirmPassword ? 'border-destructive/60' : 'border-border',
                      )}
                      placeholder="Repeat your password"
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p id="confirm-password-error" className="mt-2 text-sm text-destructive">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {errors.form && (
                <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {errors.form}
                </div>
              )}

              {message && (
                <div className="rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
                  {message}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="h-12 w-full border-0 animated-gradient px-6 text-base text-primary-foreground shadow-lg shadow-primary/20 hover:opacity-95"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Please wait
                  </>
                ) : (
                  <>
                    {actionLabel}
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                {mode === 'signin' ? (
                  <>
                    New to Ascend AI?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup')
                        setErrors({})
                        setMessage('')
                      }}
                      className="font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      Create your account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signin')
                        setErrors({})
                        setMessage('')
                      }}
                      className="font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      Sign in instead
                    </button>
                  </>
                )}
              </p>

              <p className="text-center text-xs leading-6 text-muted-foreground">
                By continuing, you agree to Ascend AI&apos;s secure session handling.
              </p>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}