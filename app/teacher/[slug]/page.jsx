'use client'
import React, { use } from "react"
import { getTeachers } from "../../../src/lib/data"
import { motion } from "framer-motion"
import Link from "next/link"
import { FaArrowRight, FaStar, FaMapMarkerAlt, FaCheck } from "react-icons/fa"
import { BiSolidLeftArrow } from "react-icons/bi"
import { MdLanguage } from "react-icons/md"
import { FaMapSigns } from "react-icons/fa"
import { BsPersonLinesFill } from "react-icons/bs"
import { DefaultPlayer as Video } from "react-html5video"
import "react-html5video/dist/styles.css"
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'

function TeacherDetail({ params }) {
  const levelType = (type) => {
    switch (type) {
      case "child":
        return "Kids"
      case "teenager":
        return "Teens"
      case "adult":
        return "Adults"
      default:
        return ""
    }
  }

  const levelBadge = (type) => {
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
        return "Kian Shahr"
      case 2:
        return "Komple"
      default:
        return ""
    }
  }

  const branchBadge = (type) => {
    switch (type) {
      case 1:
        return { label: "Amsterdam Campus", color: "bg-emerald-50 text-emerald-700 ring-emerald-100" }
      case 2:
        return { label: "Berlin Center", color: "bg-blue-50 text-blue-700 ring-blue-100" }
      default:
        return { label: "", color: "" }
    }
  }

  const data = getTeachers()
  const slug = use(params).slug
  const teacher = data?.find((teacher) => teacher.slug === slug)

  const fullName = `${teacher?.user?.name ?? ""} ${teacher?.user?.family ?? ""}`.trim()
  const levels = Array.isArray(teacher?.level) ? teacher.level : []
  const branchName = branch(teacher?.user?.branch)

  if (!teacher) {
    return (
      <>
        <TopHeader />
        <BaseHeader />
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900">Teacher Not Found</h2>
            <p className="mt-2 text-slate-500">The teacher you are looking for does not exist.</p>
            <Link href="/courses" className="btn-accent mt-6 inline-flex">
              Browse Courses
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <TopHeader />
      <BaseHeader />

      {/* Hero Section */}
      <section dir="ltr" className="relative w-full overflow-hidden bg-gradient-to-br from-white via-[#FAF7F0] to-white pt-28 lg:pt-36 pb-12 lg:pb-16">
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#BF953F]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-slate-900/5 blur-3xl" />

        <div className="container-x relative">
          {/* Breadcrumbs */}
          <nav className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <span className="text-slate-300">/</span>
            <Link href="/courses" className="hover:text-slate-900 transition-colors">Teachers</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-semibold">{fullName}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="pill mb-6 mx-auto">
              <span className="pill-dot" />
              <span>Our Instructor</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
              Meet{" "}
              <span className="text-gradient">{fullName}</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Certified language instructor dedicated to helping students achieve fluency through interactive and engaging lessons.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Teacher Profile Content */}
      <section dir="ltr" className="relative bg-white pb-20 lg:pb-28">
        <div className="container-x">
          <div className="max-w-5xl mx-auto">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="card-premium rounded-[2rem] overflow-hidden"
            >
              <div className="grid lg:grid-cols-5 gap-0">
                {/* Left: Image & Video */}
                <div className="lg:col-span-2 bg-gradient-to-br from-slate-100 to-slate-200 relative">
                  {/* Teacher Image */}
                  <div className="relative h-72 lg:h-full min-h-[320px] overflow-hidden">
                    {teacher?.user?.main_img ? (
                      <img
                        className="absolute inset-0 h-full w-full object-cover"
                        src={teacher?.user?.main_img}
                        alt={fullName}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-lg font-semibold">
                        No Photo
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />

                    {/* Floating badges */}
                    {branchName && (
                      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow-lg uppercase tracking-wide">
                        <FaMapMarkerAlt className="text-[#BF953F]" size={10} />
                        {branchBadge(teacher?.user?.branch).label}
                      </div>
                    )}

                    <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow-lg">
                      <FaStar className="text-amber-400" size={11} />
                      4.9 Rating
                    </div>

                    {/* Teacher name overlay at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-900/80 to-transparent">
                      <h2 className="text-2xl font-extrabold text-white tracking-tight">{fullName}</h2>
                      <p className="text-xs text-slate-200 mt-1 font-medium uppercase tracking-widest">Senior Instructor</p>
                    </div>
                  </div>
                </div>

                {/* Right: Details */}
                <div className="lg:col-span-3 p-6 sm:p-8 lg:p-10">
                  {/* Level Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {levels.map((lvl, i) => {
                      const l = levelBadge(lvl)
                      return (
                        <span
                          key={i}
                          className={`text-[11px] font-bold px-3 py-1.5 rounded-full ring-1 uppercase tracking-wide ${l.color}`}
                        >
                          {l.label}
                        </span>
                      )
                    })}
                  </div>

                  {/* Quick Info Grid */}
                  <div className="grid sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-[#FAF7F0] rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <MdLanguage size={16} className="text-[#BF953F]" />
                        <span className="text-xs font-bold uppercase tracking-wider">Languages</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 leading-snug">
                        {teacher?.language?.map((lang) => lang.language_name).join(", ")}
                      </p>
                    </div>
                    <div className="bg-[#FAF7F0] rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <FaMapSigns size={14} className="text-[#BF953F]" />
                        <span className="text-xs font-bold uppercase tracking-wider">Branch</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{branchName}</p>
                    </div>
                    <div className="bg-[#FAF7F0] rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <BsPersonLinesFill size={14} className="text-[#BF953F]" />
                        <span className="text-xs font-bold uppercase tracking-wider">Age Groups</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {levels.map((l) => levelType(l)).join(", ")}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-slate-100 mb-8" />

                  {/* Video Section */}
                  {teacher?.main_video && (
                    <div className="mb-8">
                      <h3 className="text-lg font-extrabold text-slate-900 tracking-tight mb-4">
                        Introduction Video
                      </h3>
                      <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                        <Video
                          width="100%"
                          height="100%"
                          className="!h-auto !w-full aspect-video object-fill"
                          loop
                          controls={["PlayPause", "Seek", "Time", "Volume", "Fullscreen"]}
                          onCanPlayThrough={() => {}}
                        >
                          <source src={teacher?.main_video} type="video/mp4" />
                          <track
                            width="100%"
                            height="100%"
                            label="English"
                            kind="subtitles"
                            srcLang="en"
                            src={teacher?.main_video}
                            default
                          />
                        </Video>
                      </div>
                    </div>
                  )}

                  {/* Bio Sections */}
                  <div className="space-y-6">
                    {teacher?.Skills && (
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-2">
                          Skills
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                          {teacher?.Skills}
                        </p>
                      </div>
                    )}
                    {teacher?.work_experience && (
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-2">
                          Work Experience
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                          {teacher?.work_experience}
                        </p>
                      </div>
                    )}
                    {teacher?.education && (
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-2">
                          Education
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                          {teacher?.education}
                        </p>
                      </div>
                    )}
                    {teacher?.more_information && (
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-2">
                          More Information
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                          {teacher?.more_information}
                        </p>
                      </div>
                    )}
                  </div>

{/* Back Link */}
                   <div className="mt-10 pt-6 border-t border-slate-100">
                     <Link
                       href="/courses"
                       className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#BF953F] transition-colors group"
                     >
                       <BiSolidLeftArrow className="transition-transform duration-300 group-hover:-translate-x-1" />
                       Back to All Teachers
                     </Link>
                   </div>

                   {/* Brand attribution */}
                   <div className="mt-6 text-center text-xs text-slate-500">
                     Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#BF953F] hover:underline font-medium">Rashin Web Dev</a> • Full-Stack Product & MVP Development
                   </div>
                 </div>
               </div>
             </motion.div>
           </div>
         </div>
       </section>

      {/* CTA Section */}
      <section dir="ltr" className="relative w-full py-16 lg:py-20 bg-[#FAF7F0]">
        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-6 py-10 sm:p-12 lg:p-14"
          >
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#BF953F]/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#BF953F]/10 blur-3xl" />
            <div className="absolute inset-0 bg-grid opacity-[0.04]" />

            <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <div className="pill !bg-white/10 !border-white/20 !text-white">
                  <span className="pill-dot" />
                  <span>Start Learning</span>
                </div>
                <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Ready to learn with{" "}
                  <span className="text-gradient">{fullName}?</span>
                </h2>
                <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                  Book a free consultation and start your language journey today. Our team will match you with the perfect schedule.
                </p>

                <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-slate-200">
                  {[
                    "Free level assessment",
                    "Flexible class schedules",
                    "Certified native teachers",
                    "Money-back guarantee",
                  ].map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm">
                      <span className="h-5 w-5 rounded-full bg-[#BF953F]/20 text-[#BF953F] flex items-center justify-center flex-shrink-0">
                        <FaCheck size={10} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/courses" className="btn-accent">
                    Browse Courses
                    <FaArrowRight size={14} />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 backdrop-blur px-6 py-3 text-sm sm:text-base font-semibold text-white border border-white/20 transition-all hover:bg-white/20">
                    Book a Free Call
                  </Link>
                </div>
              </div>

              {/* Right decorative card */}
              <div className="hidden lg:block relative h-[280px]">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute top-0 right-0 w-64 glass rounded-2xl p-5 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                      <FaCheck size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Verified Instructor</div>
                      <div className="text-xs text-slate-500">Fully certified & experienced</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="absolute bottom-0 left-0 w-72 glass rounded-2xl p-5 shadow-2xl"
                >
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    This week
                  </div>
                  <div className="mt-2 text-2xl font-extrabold text-slate-900">
                    +128 new students
                  </div>
                  <div className="mt-1 text-sm text-slate-500">
                    joined our programs
                  </div>
                  <div className="mt-4 flex -space-x-2">
                    {["SM", "LK", "EB", "ND", "AW"].map((a, i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-gradient-to-br from-[#BF953F] to-[#D4AF37] text-white flex items-center justify-center text-[10px] font-bold border-2 border-white"
                      >
                        {a}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default TeacherDetail

export const dynamic = 'force-dynamic'
export const ssr = false
