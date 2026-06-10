'use client'
import Branch from '../../src/components/Branch'
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'
import PageHero from '../../src/components/PageHero'
import Testimonials from '../../src/components/Testimonials'
import CTABanner from '../../src/components/CTABanner'

export default function AboutPage() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <PageHero
        pill="About Momtaz"
        title="A premium academy"
        highlight="built for learners"
        subtitle="A modern, certified international language school where every student is supported to reach real fluency — and a globally recognized certification."
        breadcrumbs={[{ label: "About" }]}
      />
      <Branch />
      <Testimonials />
      <CTABanner />
      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false
