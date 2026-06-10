'use client'
import React, { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaUsers,
  FaBookOpen,
  FaLanguage,
  FaUserGraduate,
  FaArrowRight,
  FaStar,
  FaRegClock,
} from "react-icons/fa"

const CourseCard = ({ course }) => {
  const [currentTime, setCurrentTime] = useState(new Date().getTime())
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime())
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const activeIndex = Math.floor(
    (currentTime / 2000) % (course?.book?.length || 1)
  )

  const levelLabel = () => {
    if (course?.level === "child") return "Kids"
    if (course?.level === "adult") return "Adults"
    return "Teens"
  }

  const levelStyle = () => {
    if (course?.level === "child")
      return {
        bg: "bg-pink-50",
        text: "text-pink-700",
        ring: "ring-pink-100",
        icon: "bg-pink-500",
      }
    if (course?.level === "adult")
      return {
        bg: "bg-indigo-50",
        text: "text-indigo-700",
        ring: "ring-indigo-100",
        icon: "bg-indigo-500",
      }
    return {
      bg: "bg-amber-50",
      text: "text-amber-700",
      ring: "ring-amber-100",
      icon: "bg-amber-500",
    }
  }

  const languageName = course?.language?.language_name || "Language"
  const book = course?.book?.[activeIndex] || course?.book?.[0] || {}
  const bookCount = course?.book?.length || 0
  const students = course?.students ?? 0
  const termNumber = book?.term_number || "—"
  const bookName = book?.book_name || "Course Book"

  const courseDetail =
    book?.book_detail || course?.more_information || null

  const defaultDetail = `Master ${languageName} with our comprehensive ${
    course?.course_name || ""
  } program. ${
    bookCount > 0
      ? `Includes ${bookCount} book${bookCount > 1 ? "s" : ""} covering ${termNumber}.`
      : ""
  } Join expert instructors and start your language journey today.`

  const finalDetail = courseDetail || defaultDetail
  const lvl = levelStyle()

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative h-full w-full max-w-[20rem] mx-auto"
    >
      <div className="card-premium card-premium-hover h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="relative px-5 pt-5 pb-4 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <FaLanguage size={18} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">
                  Language
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {languageName}
                </div>
              </div>
            </div>
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ring-1 ${lvl.bg} ${lvl.text} ${lvl.ring}`}
            >
              {levelLabel()}
            </span>
          </div>
        </div>

        {/* Book cover */}
        <div className="relative flex justify-center items-center py-6 bg-gradient-to-b from-slate-50 to-white">
          <motion.div
            animate={{ y: isHovered ? -3 : 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative w-[7rem] h-[9.5rem] rounded-lg overflow-hidden shadow-md border border-slate-200 bg-white"
          >
            <AnimatePresence mode="wait">
              {course?.book?.length > 0 &&
                course.book.map((bk, index) => (
                  <div
                    key={bk.id}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === activeIndex ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {bk.book_img ? (
                      <img
                        className="w-full h-full object-cover"
                        src={bk.book_img}
                        alt={bk.book_name || "Course cover"}
                        onError={(e) => {
                          e.currentTarget.style.display = "none"
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-between bg-gradient-to-br from-slate-900 to-slate-700 text-white p-2">
                        <div className="w-full text-center text-[9px] uppercase tracking-wider opacity-80 font-semibold">
                          {languageName}
                        </div>
                        <FaBookOpen className="text-xl opacity-90" />
                        <div className="w-full text-center text-[10px] font-bold leading-tight line-clamp-2 px-1">
                          {bk.book_name || "Course Book"}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Body */}
        <div className="px-5 pb-5 pt-2 flex flex-col gap-3 flex-1">
          {/* Title */}
          <h3 className="text-lg font-bold text-slate-900 leading-snug min-h-[2.75rem]">
            {course.course_name}
          </h3>

          {/* Book info */}
          <div className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                Book
              </div>
              <div className="text-sm font-semibold text-slate-800 truncate">
                {bookName}
              </div>
            </div>
            <span className="ml-2 text-[11px] font-bold text-slate-900 bg-white border border-slate-200 rounded-md px-2 py-0.5">
              {termNumber}
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-1 text-center">
            <div className="flex flex-col items-center gap-0.5">
              <FaBookOpen className="text-slate-400" size={14} />
              <div className="text-[11px] font-semibold text-slate-700">
                {bookCount} {bookCount === 1 ? "Book" : "Books"}
              </div>
            </div>
            <div className="flex flex-col items-center gap-0.5 border-x border-slate-100">
              <FaUserGraduate className="text-slate-400" size={14} />
              <div className="text-[11px] font-semibold text-slate-700">
                {students} {students === 1 ? "Student" : "Students"}
              </div>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <FaUsers className="text-slate-400" size={14} />
              <div className="text-[11px] font-semibold text-slate-700">
                Active
              </div>
            </div>
          </div>

          {/* Rating row */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-amber-400" size={11} />
              ))}
            </div>
            <span className="font-semibold text-slate-700">4.9</span>
            <span>({Math.max(20, students * 3)} reviews)</span>
          </div>

          {/* Description */}
          <p className="text-[13px] text-slate-500 leading-relaxed line-clamp-3">
            {finalDetail}
          </p>

          {/* CTA */}
          <Link href={`/course/${course.id}`} className="block mt-auto">
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-slate-800 group/btn"
            >
              Learn More
              <FaArrowRight
                size={12}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default CourseCard
