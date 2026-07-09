import Link from 'next/link'
import { redirect } from 'next/navigation'
import { BadgeCheck, CalendarDays, Fingerprint, Mail, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'

import { SignOutButton } from './sign-out-button'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export const metadata = {
  title: 'Dashboard | Ascend AI',
  description: 'Protected dashboard for authenticated Ascend AI users.',
}

function formatDate(value: string | null | undefined) {
  if (!value) {
    return 'Not available'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

function DetailRow({ label, value, icon: Icon }: { label: string; value: string; icon: LucideIcon }) {
  return (
    <div className="rounded-2xl border border-border bg-card/55 p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Icon className="size-4" />
        </span>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 break-all text-sm font-medium text-foreground">{value}</p>
        </div>
      </div>
    </div>
  )
}

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const {
    data: { session },
  } = await supabase.auth.getSession()

  const accountProvider = user.app_metadata?.provider ?? 'email'

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-12%] h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-primary/18 blur-[140px]" />
        <div className="absolute right-[10%] top-[18%] h-80 w-80 rounded-full bg-accent/14 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[8%] h-72 w-72 rounded-full bg-secondary/45 blur-[120px]" />
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-14">
        <div className="flex flex-col gap-6 rounded-[2rem] border border-border glass p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Sparkles className="size-4 text-primary" />
                Return to Ascend AI
              </Link>
              <h1 className="mt-5 text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
                You are authenticated.
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                This dashboard is protected by Supabase auth middleware and server-side redirects. All of the
                information below comes from your live Supabase user record.
              </p>
            </div>

            <SignOutButton />
          </div>

          <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              <DetailRow label="Email address" value={user.email ?? 'Not available'} icon={Mail} />
              <DetailRow label="Auth provider" value={accountProvider} icon={ShieldCheck} />
              <DetailRow label="Account created" value={formatDate(user.created_at)} icon={CalendarDays} />
              <DetailRow label="User ID" value={user.id} icon={Fingerprint} />
            </div>

            <div className="rounded-[1.75rem] border border-border bg-card/60 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl animated-gradient text-primary-foreground">
                  <BadgeCheck className="size-5" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Session state</p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">Protected access</h2>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-6 text-muted-foreground">
                <div className="rounded-2xl border border-border bg-background/55 p-4">
                  <p className="text-foreground">Current status</p>
                  <p className="mt-1">Signed in and authorized for the dashboard route.</p>
                </div>
                <div className="rounded-2xl border border-border bg-background/55 p-4">
                  <p className="text-foreground">Last sign-in</p>
                  <p className="mt-1">{formatDate(user.last_sign_in_at)}</p>
                </div>
                <div className="rounded-2xl border border-border bg-background/55 p-4">
                  <p className="text-foreground">Session expiration</p>
                  <p className="mt-1">
                    {session?.expires_at ? formatDate(new Date(session.expires_at * 1000).toISOString()) : 'Not available'}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}