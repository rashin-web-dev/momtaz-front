'use client'
import React, { useEffect, useState, use } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  FaLanguage,
  FaUsers,
  FaUserGraduate,
  FaBookOpen,
  FaArrowLeft,
  FaCheckCircle,
  FaStar,
  FaPlay,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa"
import { useGetCourseQuery } from "../../../src/redux/services/course/courseAPI"
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'
import CTABanner from '../../../src/components/CTABanner'

function CourseDetail({ params }) {
  const [currentTime, setCurrentTime] = useState(new Date().getTime())
  const [course, setCourse] = useState(null)
  const { data } = useGetCourseQuery()
  const id = use(params).id
  const activeIndex = Math.floor(
    (currentTime / 2000) % (course?.book?.length || 1)
  )

  useEffect(() => {
    if (data) {
      const current_course = data?.find((c) => c.id === Number(id))
      setCourse(current_course)
    }
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime())
    }, 2000)
    return () => clearInterval(interval)
  }, [data, id])

  const levelLabel = () => {
    if (course?.level === "child") return "Kids"
    if (course?.level === "adult") return "Adults"
    return "Teens"
  }

  const levelStyle = () => {
    if (course?.level === "child")
      return { bg: "bg-pink-50", text: "text-pink-700", ring: "ring-pink-100" }
    if (course?.level === "adult")
      return { bg: "bg-indigo-50", text: "text-indigo-700", ring: "ring-indigo-100" }
    return { bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-100" }
  }

  const informationParts = course?.more_information
    ? course.more_information.split("-").filter(Boolean)
    : []

  const courseSchema = course
    ? {
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.title || course.course_name || "",
        description: course.description || "",
        provider: {
          "@type": "Organization",
          name: "Momtaz Language Academy",
        },
      }
    : null

  const lvl = levelStyle()

  return (
    <>
      <TopHeader />
      <BaseHeader />

      <div dir="ltr" className="bg-white">
        {courseSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
          />
        )}

        {/* Hero / breadcrumb bar */}
        <section className="bg-gradient-to-br from-white via-[#FAF7F0] to-white pt-32 lg:pt-40 pb-10">
          <div className="container-x">
            <motion.nav
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
            >
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <Link
                href="/courses"
                className="hover:text-slate-900 transition-colors"
              >
                Courses
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-slate-900 font-semibold">
                {course?.course_name || "Course"}
              </span>
            </motion.nav>
          </div>
        </section>

        {/* Course detail */}
        <section className="py-12 lg:py-20">
          <div className="container-x">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
              {/* Left: content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ring-1 ${lvl.bg} ${lvl.text} ${lvl.ring}`}
                  >
                    {levelLabel()}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <FaStar className="text-amber-400" size={11} />
                    <span className="font-semibold text-slate-700">4.9</span>
                    <span>(120 reviews)</span>
                  </div>
                </div>

                <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                  {course?.course_name}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                  A modern, certified program designed to take you from your
                  current level to real fluency with personalized coaching,
                  structured curriculum, and 24/7 practice tools.
                </p>

                {/* Quick facts */}
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    {
                      icon: FaLanguage,
                      label: "Language",
                      value: course?.language?.language_name,
                      color: "bg-indigo-50 text-indigo-600",
                    },
                    {
                      icon: FaUsers,
                      label: "Students",
                      value: `${course?.students ?? 0} enrolled`,
                      color: "bg-emerald-50 text-emerald-600",
                    },
                    {
                      icon: FaBookOpen,
                      label: "Books",
                      value: `${course?.book?.length ?? 0} levels`,
                      color: "bg-amber-50 text-amber-600",
                    },
                  ].map((f, i) => (
                    <motion.div
                      key={f.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                      className="card-premium p-4"
                    >
                      <div
                        className={`h-9 w-9 rounded-lg ${f.color} flex items-center justify-center`}
                      >
                        <f.icon size={16} />
                      </div>
                      <div className="mt-2 text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                        {f.label}
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {f.value || "—"}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Description */}
                <div className="mt-10">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    About this course
                  </h2>
                  <div className="mt-4 space-y-3 text-slate-600 leading-relaxed">
                    {informationParts.length > 0 ? (
                      informationParts.map((part, i) => (
                        <p key={i}>{part.trim()}</p>
                      ))
                    ) : (
                      <p>
                        A comprehensive, modern language program designed by
                        certified instructors. You'll practice all four
                        skills — reading, writing, listening, and speaking —
                        through engaging lessons, real-world scenarios, and
                        personalized feedback.
                      </p>
                    )}
                  </div>
                </div>

                {/* What you'll learn */}
                <div className="mt-10 card-premium p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    What you'll get
                  </h3>
                  <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
                    {[
                      "Live classes with certified teachers",
                      "Structured CEFR-aligned curriculum",
                      "Personalized progress reports",
                      "Practice platform 24/7",
                      "Small group sizes (max 8)",
                      "Certificate of completion",
                    ].map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <FaCheckCircle className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Right: sticky sidebar with book cover */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="lg:sticky lg:top-28 space-y-5">
                  {/* Book card */}
                  <div className="card-premium p-6">
                    <div className="relative w-full aspect-[3/4] max-w-xs mx-auto rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md">
                      {course?.book?.length > 0 ? (
                        course.book.map((bk, index) => (
                          <div
                            key={bk.id}
                            className={`absolute inset-0 transition-opacity duration-500 ${
                              index === activeIndex ? "opacity-100" : "opacity-0"
                            }`}
                          >
                            {bk.book_img ? (
                              <img
                                src={bk.book_img}
                                alt={bk.book_name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none"
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-between bg-gradient-to-br from-slate-900 to-slate-700 text-white p-6">
                                <div className="w-full text-center text-xs uppercase tracking-wider opacity-80 font-semibold">
                                  {course?.language?.language_name}
                                </div>
                                <FaBookOpen className="text-4xl opacity-90" />
                                <div className="w-full text-center text-sm font-bold leading-tight line-clamp-2 px-1">
                                  {bk.book_name}
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          No cover
                        </div>
                      )}
                    </div>

                    <div className="mt-5 text-center">
                      <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                        Current book
                      </div>
                      <div className="mt-1 text-base font-bold text-slate-900">
                        {course?.book?.[activeIndex]?.book_name ||
                          course?.book?.[0]?.book_name ||
                          "Course Book"}
                      </div>
                      <div className="mt-1 text-sm text-[#BF953F] font-semibold">
                        Term {course?.book?.[activeIndex]?.term_number || "—"}
                      </div>
                    </div>
                  </div>

                  {/* Enroll card */}
                  <div className="card-premium p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                          Next term starts
                        </div>
                        <div className="text-base font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                          <FaCalendarAlt className="text-[#BF953F]" size={12} />
                          {course?.register_date || "Flexible"}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 px-2.5 py-1 text-[11px] font-semibold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Enrolling
                      </span>
                    </div>

                    <Link href="/contact" className="btn-accent w-full mt-5">
                      Enroll Now
                      <FaArrowRight size={12} />
                    </Link>
                    <Link
                      href="/courses"
                      className="btn-ghost w-full mt-3"
                    >
                      <FaArrowLeft size={10} />
                      Browse all courses
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <CTABanner />
      </div>

      <Footer />
    </>
  )
}

export default CourseDetail

export const dynamic = 'force-dynamic'
export const ssr = false
