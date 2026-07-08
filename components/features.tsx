import { Bot, Gauge, Map, FileText, CalendarCheck, LineChart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Feature = {
  icon: LucideIcon
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    icon: Bot,
    title: 'AI Mentor',
    description:
      'A 24/7 personal mentor that answers career questions, reviews your progress, and nudges you toward your next best move.',
  },
  {
    icon: Gauge,
    title: 'Career Score',
    description:
      'A single, transparent number that measures your job readiness across skills, projects, and experience.',
  },
  {
    icon: Map,
    title: 'Learning Roadmap',
    description:
      'Personalized, step-by-step paths that adapt as you learn — so you always know exactly what to study next.',
  },
  {
    icon: FileText,
    title: 'Resume Analyzer',
    description:
      'Instant, recruiter-grade feedback that rewrites weak bullet points and tailors your resume to each role.',
  },
  {
    icon: CalendarCheck,
    title: 'Habit Tracker',
    description:
      'Build momentum with streaks, reminders, and smart goals designed around your real schedule.',
  },
  {
    icon: LineChart,
    title: 'Weekly AI Review',
    description:
      'Every Sunday, get a personalized report on your wins, gaps, and a focused plan for the week ahead.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-border glass px-4 py-1.5 text-sm text-primary">
            Everything you need
          </span>
          <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
            One platform for every stage of your career
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Ascend AI brings mentoring, planning, and analytics together so you can go from learning to
            landing the offer.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
