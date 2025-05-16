'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import DashboardLayout from '@/components/layouts/DashboardLayout'
import ProfileForm from '@/components/profile/ProfileForm'

export default function ProfilePage() {
  const router = useRouter()
  const { isAuthenticated } = useSelector((state: any) => state.auth)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Profile Settings</h1>
        <div className="max-w-2xl mx-auto">
          <ProfileForm />
        </div>
      </div>
    </DashboardLayout>
  )
} 