'use client'

import { motion } from "framer-motion"
import Link from "next/link"
import { FaArrowRight } from "react-icons/fa"
import { HiOutlineSparkles } from "react-icons/hi2"

export default function PageHero({
  pill,
  title,
  highlight,
  subtitle,
  breadcrumbs = [],
  align = "center",
}) {
  const isCenter = align === "center"
  return (
    <section
      dir="ltr"
      className="relative w-full overflow-hidden bg-gradient-to-br from-white via-[#FAF7F0] to-white pt-32 lg:pt-40 pb-16 lg:pb-20"
    >
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#BF953F]/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-slate-900/5 blur-3xl" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`max-w-3xl ${isCenter ? "mx-auto text-center" : ""}`}
        >
          {pill && (
            <div className={`pill mb-5 ${isCenter ? "mx-auto" : ""}`}>
              <span className="pill-dot" />
              {typeof pill === "string" ? (
                <span>{pill}</span>
              ) : (
                <>
                  <HiOutlineSparkles className="text-[#BF953F]" />
                  <span>{pill}</span>
                </>
              )}
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
            {title}{" "}
            {highlight && (
              <span className="text-gradient">{highlight}</span>
            )}
          </h1>

          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}

          {breadcrumbs?.length > 0 && (
            <nav
              className={`mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500 ${
                isCenter ? "justify-center" : ""
              }`}
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="hover:text-slate-900 transition-colors"
              >
                Home
              </Link>
              {breadcrumbs.map((b, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="text-slate-300">/</span>
                  {b.href ? (
                    <Link
                      href={b.href}
                      className="hover:text-slate-900 transition-colors"
                    >
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-slate-900 font-semibold">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div className="mt-6 text-xs text-slate-500">
            Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#BF953F] hover:underline font-medium">Rashin Web Dev</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
