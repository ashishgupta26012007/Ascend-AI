import { Sparkles, Send } from 'lucide-react'

const MESSAGES = [
  {
    role: 'user' as const,
    text: 'I have a software engineering internship interview next week. What should I focus on?',
  },
  {
    role: 'ai' as const,
    text: 'Based on your roadmap, prioritize two areas: arrays & hashing (you\'re at 68%) and behavioral storytelling. I\'ve added 3 mock questions and a STAR-method template to your plan for today.',
  },
  {
    role: 'user' as const,
    text: 'Can you review the projects on my resume too?',
  },
  {
    role: 'ai' as const,
    text: 'Done. Your ML capstone reads well, but the portfolio bullet is vague. Try: “Built a Next.js portfolio that lifted recruiter reply rate by 34%.” Want me to apply it?',
  },
]

export function AiMentor() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-sm text-primary">
              <Sparkles className="size-3.5" />
              AI Mentor
            </span>
            <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Like having a career coach in your pocket
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Your AI Mentor understands your goals, your progress, and your resume. Ask anything —
              from interview prep to salary negotiation — and get specific, actionable guidance grounded
              in your own data.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                'Personalized answers that reference your real progress',
                'Turns advice into tasks added straight to your plan',
                'Available 24/7 across web and mobile',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-1 flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Sparkles className="size-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* conversation card */}
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/15 blur-2xl" />
            <div className="glass glow-primary rounded-3xl border border-border p-4 sm:p-6">
              <div className="mb-4 flex items-center gap-3 border-b border-border pb-4">
                <span className="flex size-9 items-center justify-center rounded-xl animated-gradient">
                  <Sparkles className="size-4 text-primary-foreground" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Ascend Mentor</p>
                  <p className="text-xs text-primary">Online · thinking with your data</p>
                </div>
              </div>

              <div className="space-y-3">
                {MESSAGES.map((m, i) => (
                  <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                    <div
                      className={
                        m.role === 'user'
                          ? 'max-w-[82%] rounded-2xl rounded-br-sm bg-secondary px-4 py-2.5 text-sm text-secondary-foreground'
                          : 'max-w-[82%] rounded-2xl rounded-bl-sm border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm text-foreground'
                      }
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2">
                <input
                  disabled
                  placeholder="Ask your mentor anything…"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <span className="flex size-8 items-center justify-center rounded-lg animated-gradient text-primary-foreground">
                  <Send className="size-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
