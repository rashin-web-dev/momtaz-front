'use client'
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'

export default function ContactPage() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <div dir="ltr" className="min-h-screen pt-[10rem] pb-20">
        <div className="max-w-[80%] m-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Address</h2>
              <p className="text-gray-700 mb-2">Berlin - Kian Shahr & Berlin Center Campues</p>
              <p className="text-gray-700">Phone: +491600120006</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Working Hours</h2>
              <p className="text-gray-700 mb-2">Saturday - Thursday: 8:00 AM - 8:00 PM</p>
              <p className="text-gray-700">Call during working hours</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false
