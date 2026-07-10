'use client'

import Link from "next/link";
import { useEffect, useState } from 'react'
import { useRouter } from "next/navigation";
import { Menu, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

export function SiteNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300',
            scrolled ? 'glass border border-border shadow-lg shadow-black/20' : 'border border-transparent',
          )}
        >
          <a href="#top" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl animated-gradient">
              <Sparkles className="size-5 text-primary-foreground" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">Ascend AI</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
           <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => router.push("/login")}
            >
              Login
            </Button>
           <Button
              className="animated-gradient border-0 text-primary-foreground shadow-lg shadow-primary/30 hover:opacity-95"
              onClick={() => router.push("/login")}
            >
               Get Started
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {open && (
          <div className="glass mt-2 flex flex-col gap-1 rounded-2xl border border-border p-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                setOpen(false);
                router.push("/login");
                }}
              >
                Login
              </Button>
              <Button
                className="w-full animated-gradient border-0 text-primary-foreground"
                onClick={() => {
                setOpen(false);
                router.push("/login");
                }}
                >
                   Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
