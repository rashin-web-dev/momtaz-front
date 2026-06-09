'use client'
import CourseList from '../../src/components/CourseList'
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'

export default function CoursesPage() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <CourseList />
      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false
