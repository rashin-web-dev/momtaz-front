'use client'
import { useGetCourseQuery } from "../redux/services/course/courseAPI"
import CourseCard from "./courses/CourseCard"
import { CircularProgress, Alert } from "@mui/material"
import { motion } from "framer-motion"
import { FaArrowRight } from "react-icons/fa"
import Link from "next/link"

function CourseList() {
  const { data: coursesData, isLoading, isError } = useGetCourseQuery()

  if (isLoading) {
    return (
      <section className="w-full py-16">
        <div className="container-x">
          <div className="flex justify-center items-center py-20">
            <CircularProgress sx={{ color: "#0F172A" }} />
          </div>
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <section className="w-full py-16">
        <div className="container-x">
          <Alert severity="error" className="!rounded-xl">
            Failed to load courses. Please try again later.
          </Alert>
        </div>
      </section>
    )
  }

  if (!coursesData || (Array.isArray(coursesData) && coursesData.length === 0)) {
    return (
      <section className="w-full py-16">
        <div className="container-x">
          <div className="text-center text-slate-500 py-20">
            No active courses available at the moment.
          </div>
        </div>
      </section>
    )
  }

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  return (
    <section
      dir="ltr"
      id="courses"
      className="relative w-full bg-gradient-to-b from-white via-[#FAF7F0]/40 to-white py-20 lg:py-28"
    >
      <div className="container-x">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="pill mb-4">
              <span className="pill-dot" />
              <span>Active Courses</span>
            </div>
            <h2 className="section-title text-left !mx-0">
              Programs designed for{" "}
              <span className="text-gradient">real fluency</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
              Structured, certified, and taught by experts. Pick a program
              that matches your level and goals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800"
            >
              View All Courses
              <FaArrowRight size={12} />
            </Link>
          </motion.div>
        </div>

        {/* Cards grid */}
        <motion.div
          className="w-full"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.isArray(coursesData) &&
              coursesData.slice(0, 8).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CourseList
