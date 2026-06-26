'use client'
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaArrowRight, FaStar, FaMapMarkerAlt } from 'react-icons/fa'

const TeacherCard = ({ teacher }) => {
  const levelType = (type) => {
    switch (type) {
      case "child":
        return { label: "Kids", color: "bg-pink-50 text-pink-700 ring-pink-100" }
      case "teenager":
        return { label: "Teens", color: "bg-amber-50 text-amber-700 ring-amber-100" }
      case "adult":
        return { label: "Adults", color: "bg-indigo-50 text-indigo-700 ring-indigo-100" }
      default:
        return { label: "All", color: "bg-slate-50 text-slate-700 ring-slate-100" }
    }
  }

  const branch = (type) => {
    switch (type) {
      case 1:
        return "Amsterdam Campu"
      case 2:
        return "Berlin Center"
      default:
        return ""
    }
  }

  const fullName = `${teacher?.user?.name ?? ""} ${teacher?.user?.family ?? ""}`.trim()
  const levels = Array.isArray(teacher?.level) ? teacher.level : []
  const branchName = branch(teacher?.user?.branch)
  const initials = `${teacher?.user?.name?.[0] ?? ""}${teacher?.user?.family?.[0] ?? ""}`.trim().toUpperCase()

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="group h-full w-full max-w-[18rem] mx-auto"
    >
      <Link href={`/teacher/${teacher.slug}`} className="block h-full">
        <div className="card-premium card-premium-hover h-full flex flex-col overflow-hidden">
          {/* Top image area */}
          <div className="relative h-44 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
            {teacher?.user?.main_img ? (
              <img
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={teacher?.user?.main_img}
                alt={fullName || "Teacher"}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                {initials ? (
                  <span className="text-3xl font-extrabold text-slate-500">{initials}</span>
                ) : (
                  <span>No photo</span>
                )}
              </div>
            )}
            {/* Soft bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

            {/* Branch badge */}
            {branchName && (
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-sm">
                <FaMapMarkerAlt className="text-[#BF953F]" size={10} />
                {branchName}
              </div>
            )}

            {/* Rating */}
            <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2 py-1 text-[11px] font-semibold text-slate-800 shadow-sm">
              <FaStar className="text-amber-400" size={10} />
              4.9
            </div>

            {/* Name overlay */}
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="text-lg font-bold text-white drop-shadow">
                {fullName || "Instructor"}
              </h3>
            </div>
          </div>

          {/* Body */}
          <div className="px-5 py-4 flex-1 flex flex-col">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
              Teaches
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {levels.length > 0 ? (
                levels.map((lvl, i) => {
                  const l = levelType(lvl)
                  return (
                    <span
                      key={i}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ring-1 ${l.color}`}
                    >
                      {l.label}
                    </span>
                  )
                })
              ) : (
                <span className="text-[11px] text-slate-400">All levels</span>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="text-xs text-slate-500">
                Senior Instructor
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-[#BF953F] transition-colors">
                View Profile
                <FaArrowRight
                  size={10}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default TeacherCard
