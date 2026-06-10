'use client'
import CourseList from '../../src/components/CourseList'
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'
import PageHero from '../../src/components/PageHero'
import CTABanner from '../../src/components/CTABanner'

export default function CoursesPage() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <PageHero
        pill="All courses"
        title="Find the perfect"
        highlight="language program"
        subtitle="From beginner to advanced, from kids to adults — discover certified, modern, and results-driven language courses tailored to your goals."
        breadcrumbs={[{ label: "Courses" }]}
      />
      <CourseList />
      <CTABanner />
      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false
