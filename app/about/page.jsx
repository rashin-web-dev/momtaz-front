'use client'
import Branch from '../../src/components/Branch'
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'

export default function AboutPage() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <Branch />
      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false
