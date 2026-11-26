'use client'

import { motion } from "framer-motion"
import Link from "next/link"
import { FaArrowRight, FaCheck } from "react-icons/fa"

function CTABanner() {
  return (
    <section
      dir="ltr"
      className="relative w-full py-20 lg:py-28 bg-white"
    >
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-6 py-12 sm:p-12 lg:p-16"
        >
          {/* Decorative */}
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#BF953F]/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#BF953F]/10 blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-[0.04]" />

          <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="pill !bg-white/10 !border-white/20 !text-white">
                <span className="pill-dot" />
                <span>Start today</span>
              </div>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                Ready to start your{" "}
                <span className="text-gradient">language journey?</span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Book a free consultation, pick your course, and meet your
                teacher. We'll handle the rest.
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
                <Link
                  href="/courses"
                  className="btn-accent"
                >
                  Get Started
                  <FaArrowRight size={14} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 backdrop-blur px-6 py-3 text-sm sm:text-base font-semibold text-white border border-white/20 transition-all hover:bg-white/20"
                >
                  Book a Free Call
                </Link>
              </div>

              <div className="mt-6 text-xs text-slate-400">
                Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#D4AF37] hover:underline">Rashin Web Dev</a>
              </div>
            </div>

            {/* Right side small card / visual */}
            <div className="hidden lg:block relative h-[320px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute top-0 right-0 w-72 glass rounded-2xl p-5 shadow-2xl"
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

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="absolute bottom-0 left-0 w-64 glass rounded-2xl p-5 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <FaCheck size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Verified academy
                    </div>
                    <div className="text-xs text-slate-500">
                      ISO 9001:2015 certified
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTABanner
