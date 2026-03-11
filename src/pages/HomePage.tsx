import { useEffect } from 'react'
import { Hero } from '@/components/hero/Hero'
import { Testimonials } from '@/components/testimonials/Testimonials'
import { CTA } from '@/components/cta/CTA'

export function HomePage() {
  useEffect(() => {
    if (window.location.hash === '#testimonials') {
      document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <>
      <Hero />
      <section id="testimonials" className="scroll-mt-20">
        <Testimonials />
      </section>
      <CTA />
    </>
  )
}
