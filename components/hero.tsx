import { ArrowRight, Play, Sparkles, TrendingUp, Target, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RadialScore, Sparkline, BarChart } from '@/components/mini-charts'
import Link from "next/link";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-40 sm:pb-28">
      {/* glow backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-primary/25 blur-[130px]" />
        <div className="absolute right-[8%] top-[30%] h-80 w-80 rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            Backed by Series A investors · Trusted by 40,000+ learners
          </div>

          <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Unlock Your Career <span className="text-gradient">Potential</span> with AI
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Track your growth, build better habits, improve your resume, plan your learning, and get
            personalized AI mentoring — all in one operating system for career growth.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Link href="/login">
            <Button
                size="lg"
                className="animated-gradient h-12 border-0 px-7 text-base text-primary-foreground shadow-lg shadow-primary/30 hover:opacity-95"
            >
               Get Started
             <ArrowRight className="size-4" />
            </Button>
          </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-border glass px-7 text-base hover:bg-secondary"
            >
              <Play className="size-4" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Dashboard illustration built from cards */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute inset-x-8 -top-6 -z-10 h-full rounded-[2rem] bg-primary/10 blur-2xl" />
          <div className="glass glow-primary rounded-3xl border border-border p-3 sm:p-4">
            <div className="rounded-2xl border border-border bg-background/60 p-4 sm:p-6">
              {/* window bar */}
              <div className="mb-6 flex items-center gap-2">
                <span className="size-3 rounded-full bg-destructive/70" />
                <span className="size-3 rounded-full bg-accent/70" />
                <span className="size-3 rounded-full bg-primary/70" />
                <span className="ml-3 text-xs text-muted-foreground">app.ascend.ai / overview</span>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {/* score card */}
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 p-5">
                  <p className="self-start text-sm font-medium text-muted-foreground">Career Score</p>
                  <RadialScore value={87} />
                  <div className="flex items-center gap-1.5 text-sm text-primary">
                    <TrendingUp className="size-4" />
                    +12 this month
                  </div>
                </div>

                {/* weekly growth */}
                <div className="flex flex-col rounded-2xl border border-border bg-card/60 p-5 lg:col-span-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">Weekly Growth</p>
                    <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
                      +18.4%
                    </span>
                  </div>
                  <div className="mt-2 h-32">
                    <Sparkline data={[22, 28, 26, 35, 33, 44, 48, 61, 72]} />
                  </div>
                </div>

                {/* study hours */}
                <div className="rounded-2xl border border-border bg-card/60 p-5 lg:col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Study Hours</p>
                  <div className="mt-4 h-36">
                    <BarChart
                      data={[
                        { label: 'Mon', value: 3 },
                        { label: 'Tue', value: 5 },
                        { label: 'Wed', value: 4 },
                        { label: 'Thu', value: 6 },
                        { label: 'Fri', value: 5 },
                        { label: 'Sat', value: 8 },
                        { label: 'Sun', value: 6 },
                      ]}
                    />
                  </div>
                </div>

                {/* quick tiles */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-4">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Target className="size-5" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold">92%</p>
                      <p className="text-xs text-muted-foreground">Goal completion</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-4">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <BookOpen className="size-5" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold">7 / 9</p>
                      <p className="text-xs text-muted-foreground">Roadmap modules</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
