'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import DashboardLayout from '@/components/layouts/DashboardLayout'
import CourseCard from '@/components/courses/CourseCard'

export default function CoursesPage() {
  const router = useRouter()
  const { isAuthenticated } = useSelector((state: any) => state.auth)
  const [courses, setCourses] = useState([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
    // Fetch courses data here
  }, [isAuthenticated, router])

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Courses</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course: any) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
} 