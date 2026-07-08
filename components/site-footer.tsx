import { Sparkles, AtSign, Globe, MessageCircle, Send } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Product',
    links: ['Features', 'Dashboard', 'AI Mentor', 'Pricing', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help Center', 'Community', 'Guides', 'Privacy', 'Terms'],
  },
]

const SOCIALS = [
  { icon: AtSign, label: 'X / Twitter' },
  { icon: Globe, label: 'LinkedIn' },
  { icon: MessageCircle, label: 'Community' },
  { icon: Send, label: 'Newsletter' },
]

export function SiteFooter() {
  return (
    <footer id="about" className="border-t border-border py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl animated-gradient">
                <Sparkles className="size-5 text-primary-foreground" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">Ascend AI</span>
            </a>
            <p className="mt-4 max-w-xs text-pretty leading-relaxed text-muted-foreground">
              Your AI operating system for career growth. Become internship and job ready with a mentor
              that grows with you.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ascend AI, Inc. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">Made for ambitious careers.</p>
        </div>
      </div>
    </footer>
  )
}
