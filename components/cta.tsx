import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Cta() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border p-10 text-center sm:p-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10 animated-gradient" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/15" />

          <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
            Start Building Your Future Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
            Join 40,000+ students and professionals using Ascend AI to become internship and job ready —
            faster than they thought possible.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 border-0 bg-background px-7 text-base text-foreground hover:bg-background/90"
            >
              Get Started Free
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-primary-foreground/40 bg-transparent px-7 text-base text-primary-foreground hover:bg-primary-foreground/10"
            >
              Talk to Sales
            </Button>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/70">No credit card required · Cancel anytime</p>
        </div>
      </div>
    </section>
  )
}
