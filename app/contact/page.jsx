'use client'
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'

export default function ContactPage() {
  return (
    <>
      <TopHeader />
      <BaseHeader />
      <div dir="rtl" className="min-h-screen pt-[10rem] pb-20">
        <div className="max-w-[80%] m-auto">
          <h1 className="text-3xl font-bold text-center mb-8">تماس با ما</h1>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">آدرس</h2>
              <p className="text-gray-700 mb-2">اهواز - شعل کیانشهر و کمپلو</p>
              <p className="text-gray-700">تماس: 09160012006</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">ساعت کاری</h2>
              <p className="text-gray-700 mb-2">شنبه تا پنجشنبه: 8 صبح تا 8 شب</p>
              <p className="text-gray-700">تماس در طول ساعت کاری</p>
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