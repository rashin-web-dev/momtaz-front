'use client'
import React, { useState, useMemo } from "react"
import { useGetTeacherQuery } from "../redux/services/teacher/teacherAPI"
import TeacherCard from "./TeacherCard"
import { motion } from "framer-motion"
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa"
import Link from "next/link"

function TeacherList() {
  const { data: teachersData, isLoading } = useGetTeacherQuery()
  const [activeBranch, setActiveBranch] = useState(1)

  const filteredTeachers = useMemo(() => {
    if (!teachersData) return []
    return teachersData.filter(
      (t) => t?.user?.branch === activeBranch && t?.user?.is_active
    )
  }, [teachersData, activeBranch])

  const branches = [
    { id: 1, name: "Amsterdam Campu", short: "Amsterdam" },
    { id: 2, name: "Berlin Center", short: "Berlin Center" },
  ]

  return (
    <section
      dir="ltr"
      id="teachers"
      className="relative w-full bg-white py-20 lg:py-28"
    >
      <div className="container-x">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="pill mx-auto mb-4">
            <span className="pill-dot" />
            <span>Our Teachers</span>
          </div>
          <h2 className="section-title">
            Learn from the{" "}
            <span className="text-gradient">best instructors</span>
          </h2>
          <p className="section-sub">
            Certified, passionate and native-level teachers who care about
            your real progress. Choose a campus and meet your future mentor.
          </p>
        </motion.div>

        {/* Branch tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
            {branches.map((b) => {
              const isActive = activeBranch === b.id
              return (
                <button
                  key={b.id}
                  onClick={() => setActiveBranch(b.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <FaMapMarkerAlt
                    className={isActive ? "text-[#BF953F]" : ""}
                    size={12}
                  />
                  <span className="hidden sm:inline">{b.name}</span>
                  <span className="sm:hidden">{b.short}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Teachers grid */}
        {isLoading ? (
          <div className="text-center text-slate-400 py-12">
            Loading teachers...
          </div>
        ) : filteredTeachers.length > 0 ? (
          <motion.div
            key={`branch-${activeBranch}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredTeachers.slice(0, 8).map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center text-slate-500 py-12">
            No teachers available for this campus yet.
          </div>
        )}

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <Link
            href={`/branch/${activeBranch}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
          >
            See all instructors at this campus
            <FaArrowRight size={12} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default TeacherList
