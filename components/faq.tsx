'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    q: 'What exactly is Ascend AI?',
    a: 'Ascend AI is an AI operating system for career growth. It combines an AI mentor, a career readiness score, adaptive learning roadmaps, a resume analyzer, habit tracking, and weekly AI reviews into a single platform for students and professionals.',
  },
  {
    q: 'How is the Career Score calculated?',
    a: 'Your Career Score blends signals from your skills, completed projects, learning consistency, and resume quality into a single 0–100 number. It updates as you make progress so you always know how job-ready you are.',
  },
  {
    q: 'Is Ascend AI good for career switchers, not just students?',
    a: 'Absolutely. Roadmaps and mentoring adapt to your starting point, whether you are a first-year student or transitioning from another industry. The plan is tailored to your target role.',
  },
  {
    q: 'Does the resume analyzer work for any industry?',
    a: 'Yes. The analyzer gives recruiter-grade feedback across tech, business, design, and more — rewriting weak bullet points and tailoring your resume to specific job descriptions.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes, you can get started for free with core tracking and limited AI mentoring. Paid plans unlock unlimited mentoring, advanced analytics, and priority resume reviews.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-border glass px-4 py-1.5 text-sm text-primary">
            FAQ
          </span>
          <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="overflow-hidden rounded-2xl border border-border bg-card/50">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold sm:text-lg">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      'size-5 shrink-0 text-muted-foreground transition-transform duration-300',
                      isOpen && 'rotate-180 text-primary',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
