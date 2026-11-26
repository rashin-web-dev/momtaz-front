'use client'

import { motion } from "framer-motion"
import { FaArrowRight } from "react-icons/fa"
import {
  HiOutlineAcademicCap,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineUsers,
} from "react-icons/hi2"
import Link from "next/link"

const features = [
  {
    icon: HiOutlineAcademicCap,
    title: "Certified Programs",
    desc: "Internationally recognized curriculum aligned with CEFR standards (A1–C2).",
  },
  {
    icon: HiOutlineUsers,
    title: "Expert Teachers",
    desc: "Native-level, certified instructors with years of teaching experience.",
  },
  {
    icon: HiOutlineGlobeAlt,
    title: "Global Community",
    desc: "Learn alongside 5,000+ students from 30+ countries in our campuses.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Modern Methodology",
    desc: "Interactive classes, smart e-learning tools and personalized progress.",
  },
]

const stats = [
  { v: "98%", l: "Student Satisfaction" },
  { v: "30+", l: "Nationalities" },
  { v: "12", l: "Course Tracks" },
  { v: "4.9", l: "Average Rating" },
]

function Info() {
  return (
    <section
      dir="ltr"
      id="mission"
      className="relative w-full overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="pill mb-5">
              <span className="pill-dot" />
              <span>Our Mission</span>
            </div>
            <h2 className="section-title text-left !mx-0">
              A modern academy built around{" "}
              <span className="text-gradient">your progress</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
              Momtaz Language Academy is a fully licensed international
              language institute offering professional, modern, and
              results-driven programs for students of all ages and
              backgrounds.
            </p>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              <span className="text-slate-900 font-semibold">
                Experience success.
              </span>{" "}
              Enjoy the journey.
            </p>

<div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">
                  Discover More
                  <FaArrowRight size={14} />
                </Link>
                <Link href="/contact" className="btn-ghost">
                  Talk to Us
                </Link>
              </div>

              <div className="mt-4 text-xs text-slate-500">
                Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#BF953F] hover:underline font-medium">Rashin Web Dev</a> • Full-Stack Product & MVP Development
              </div>
          </motion.div>

          {/* RIGHT: Features grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card-premium card-premium-hover p-6 group"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#FAF7F0] to-[#F1E5C5] text-[#BF953F] flex items-center justify-center border border-[#E8D9A8] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <f.icon size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 card-premium p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2"
            >
              {stats.map((s, i) => (
                <div
                  key={s.l}
                  className={`text-center sm:text-left px-2 ${
                    i !== 0 ? "sm:border-l sm:border-slate-100" : ""
                  }`}
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {s.v}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Info
