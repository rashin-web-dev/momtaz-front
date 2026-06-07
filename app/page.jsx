'use client'
import Index from '../src/landing/Index'
import TopHeader from '../src/components/TopHeader'
import BaseHeader from '../src/components/BaseHeader'
import Footer from '../src/components/Footer'

export default function Home() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <Index />
      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false