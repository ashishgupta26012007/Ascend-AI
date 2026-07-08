import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'Ascend AI turned my scattered prep into a clear plan. My Career Score went from 54 to 89, and I landed a summer internship at a company I thought was out of reach.',
    name: 'Priya Nair',
    role: 'CS Junior, now SWE Intern',
    initials: 'PN',
  },
  {
    quote:
      'The resume analyzer alone was worth it. It rewrote my bullet points and I started getting callbacks within a week. The weekly reviews keep me honest.',
    name: 'Marcus Bennett',
    role: 'Career switcher → Data Analyst',
    initials: 'MB',
  },
  {
    quote:
      'It feels like a mentor who actually remembers everything about me. The roadmap adapts as I learn, so I never waste time wondering what to do next.',
    name: 'Sofia Alvarez',
    role: 'Bootcamp grad, Frontend Engineer',
    initials: 'SA',
  },
]

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-border glass px-4 py-1.5 text-sm text-primary">
            Loved by learners
          </span>
          <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Careers, accelerated
          </h2>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card/50 p-7 transition-colors hover:border-primary/40"
            >
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex size-10 items-center justify-center rounded-full animated-gradient text-sm font-semibold text-primary-foreground">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
