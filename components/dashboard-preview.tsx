import { CheckCircle2, GitCommit, MessageSquare, Trophy } from 'lucide-react'
import { RadialScore, Sparkline, BarChart } from '@/components/mini-charts'

const TIMELINE = [
  { icon: Trophy, title: 'Career Score reached 87', time: '2h ago', tint: 'text-primary bg-primary/15' },
  { icon: CheckCircle2, title: 'Completed “System Design” module', time: 'Yesterday', tint: 'text-accent bg-accent/15' },
  { icon: MessageSquare, title: 'AI Mentor reviewed your resume', time: '2 days ago', tint: 'text-primary bg-primary/15' },
  { icon: GitCommit, title: 'Shipped portfolio project #4', time: '4 days ago', tint: 'text-accent bg-accent/15' },
]

function Stat({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/60 p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-primary">{delta}</p>
    </div>
  )
}

export function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-border glass px-4 py-1.5 text-sm text-primary">
            Your command center
          </span>
          <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
            A dashboard that makes progress feel real
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Track your career score, study hours, project progress, and weekly growth — with an activity
            timeline that keeps you motivated.
          </p>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {/* stats row */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-2">
            <Stat label="Career Score" value="87 / 100" delta="+12 this month" />
            <Stat label="Study Hours" value="38 hrs" delta="+6 hrs vs last week" />

            <div className="rounded-2xl border border-border bg-card/60 p-5 sm:col-span-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">Weekly Growth</p>
                <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
                  +18.4%
                </span>
              </div>
              <div className="mt-3 h-40">
                <Sparkline data={[30, 34, 31, 42, 46, 44, 55, 60, 73, 81]} />
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card/60 p-5">
              <p className="text-sm font-medium text-muted-foreground">Study Sessions</p>
              <div className="mt-4 h-36">
                <BarChart
                  data={[
                    { label: 'M', value: 3 },
                    { label: 'T', value: 5 },
                    { label: 'W', value: 4 },
                    { label: 'T', value: 7 },
                    { label: 'F', value: 6 },
                    { label: 'S', value: 8 },
                  ]}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-5">
              <p className="text-sm font-medium text-muted-foreground">Project Progress</p>
              <div className="mt-4 space-y-4">
                {[
                  { name: 'Portfolio site', pct: 100 },
                  { name: 'ML capstone', pct: 72 },
                  { name: 'Open-source PR', pct: 45 },
                ].map((p) => (
                  <div key={p.name}>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{p.name}</span>
                      <span className="text-foreground">{p.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full animated-gradient" style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* side column: score + timeline */}
          <div className="grid gap-4 lg:col-span-4">
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card/60 p-6">
              <p className="self-start text-sm font-medium text-muted-foreground">Overall Readiness</p>
              <RadialScore value={87} size={150} />
              <p className="text-center text-sm text-muted-foreground">
                You&apos;re in the top 8% of learners this month.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card/60 p-6">
              <p className="text-sm font-medium text-muted-foreground">Activity Timeline</p>
              <ol className="mt-4 space-y-4">
                {TIMELINE.map(({ icon: Icon, title, time, tint }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tint}`}>
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium leading-snug">{title}</p>
                      <p className="text-xs text-muted-foreground">{time}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
