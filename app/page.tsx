import { SiteNavbar } from '@/components/site-navbar'
import { Hero } from '@/components/hero'
import { TrustedBy } from '@/components/trusted-by'
import { Features } from '@/components/features'
import { DashboardPreview } from '@/components/dashboard-preview'
import { AiMentor } from '@/components/ai-mentor'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { Cta } from '@/components/cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SiteNavbar />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <DashboardPreview />
        <AiMentor />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  )
}
