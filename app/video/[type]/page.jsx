'use client'
import React, { useEffect, useState, use } from 'react'
import { motion } from "framer-motion"
import Link from "next/link"
import { useGetLearnVideosQuery } from "../../../src/redux/services/gallery/videoAPI"
import { useGetSchoolVideosQuery } from "../../../src/redux/services/gallery/videoAPI"
import { useGetStudentVideosQuery } from "../../../src/redux/services/gallery/videoAPI"
import { FaArrowRight, FaPlay } from "react-icons/fa"
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'

function VideoPage({ params }) {
  const type = use(params).type
  const { data: learn_vid } = useGetLearnVideosQuery()
  const { data: school_vid } = useGetSchoolVideosQuery()
  const { data: student_vid } = useGetStudentVideosQuery()
  const [videos, setVideos] = useState(null)
  const [value, setValue] = useState(0)

  const paramType = (type) => {
    switch (type) {
      case "learn":
        return setVideos(learn_vid), setValue(0)
      case "student":
        return setVideos(student_vid), setValue(1)
      case "school":
        return setVideos(school_vid), setValue(2)
      default:
        break
    }
  }

  const tabs = [
    { key: 0, label: "Free Lessons", category: "learn" },
    { key: 1, label: "Student Videos", category: "student" },
    { key: 2, label: "Academy Life", category: "school" },
  ]

  const tabData = [
    { key: 0, label: "Free Lessons", videos: learn_vid },
    { key: 1, label: "Student Videos", videos: student_vid },
    { key: 2, label: "Academy Life", videos: school_vid },
  ]

  useEffect(() => {
    if (type === "learn") { setVideos(learn_vid); setValue(0) }
    else if (type === "student") { setVideos(student_vid); setValue(1) }
    else if (type === "school") { setVideos(school_vid); setValue(2) }
  }, [type, learn_vid, student_vid, school_vid])

  const getTabLabel = (val) => {
    switch (val) {
      case 0: return "Free Lessons"
      case 1: return "Student Videos"
      case 2: return "Academy Life"
      default: return ""
    }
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
            <span className="text-slate-900 font-semibold">Videos</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="pill mb-6 mx-auto">
              <span className="pill-dot" />
              <span>Video Gallery</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
              Watch Our{" "}
              <span className="text-gradient">{getTabLabel(value)}</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Explore our collection of lesson previews, student showcases, and academy highlights.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Video Gallery Content */}
      <section dir="ltr" className="relative bg-white pb-20 lg:pb-28">
        <div className="container-x">
          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
          >
            {tabData.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => {
                  setValue(key)
                  if (key === 0) setVideos(learn_vid)
                  else if (key === 1) setVideos(student_vid)
                  else setVideos(school_vid)
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  value === key
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                    : "bg-[#FAF7F0] text-slate-700 hover:bg-slate-100"
                }`}
              >
                <FaPlay size={12} />
                {label}
              </button>
            ))}
          </motion.div>

          {/* Video Grid */}
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {videos?.length > 0 ? (
                videos.map((video, idx) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="card-premium rounded-2xl overflow-hidden group"
                  >
                    <div className="relative aspect-video bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                      <video
                        width="100%"
                        height="100%"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loop
                        controls={["PlayPause", "Seek", "Time", "Volume", "Fullscreen"]}
                        onCanPlayThrough={() => {}}
                      >
                        <source src={video.main_video} type="video/mp4" />
                        <track
                          label="English"
                          kind="subtitles"
                          srcLang="en"
                          src={video.main_video}
                          default
                        />
                      </video>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300 pointer-events-none" />
                    </div>

                    {/* Card body */}
                    <div className="p-4 sm:p-5 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {getTabLabel(value)}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-1">
                          Video #{video.id}
                        </p>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-[#FAF7F0] flex items-center justify-center text-[#BF953F] group-hover:bg-[#BF953F] group-hover:text-white transition-colors duration-300">
                        <FaPlay size={12} />
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-20">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF7F0] text-[#BF953F] mb-4">
                    <FaPlay size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">No Videos Yet</h3>
                  <p className="mt-2 text-slate-500">Check back soon for new content.</p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-14 text-center"
          >
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#BF953F] transition-colors group"
            >
              <FaArrowRight className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1" size={14} />
              Back to Courses
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default VideoPage

export const dynamic = 'force-dynamic'
export const ssr = false
