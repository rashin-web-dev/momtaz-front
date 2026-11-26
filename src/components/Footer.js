'use client'
import React, { memo } from 'react'
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa"
import { RiInstagramFill } from "react-icons/ri"
import { FaTelegramPlane } from "react-icons/fa"
import { BsWhatsapp } from "react-icons/bs"
import { HiOutlineSparkles } from "react-icons/hi2"
import Link from "next/link"
import { getBranchData } from "../lib/data"

const Footer = memo(() => {
  const data = getBranchData()

  return (
    <footer
      dir="ltr"
      className="relative bg-slate-900 text-slate-300 overflow-hidden"
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#BF953F] via-[#D4AF37] to-[#BF953F]" />

      <div className="container-x py-16 lg:py-20">
        {/* Newsletter strip */}
        <div className="grid lg:grid-cols-2 gap-8 pb-12 mb-12 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-semibold text-white">
              <HiOutlineSparkles className="text-[#BF953F]" />
              Stay in the loop
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
              Get learning tips & exclusive offers
            </h3>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              Join 5,000+ learners. No spam — only valuable, monthly insights.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#BF953F] transition-colors"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#BF953F] via-[#D4AF37] to-[#BF953F] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              Subscribe
              <FaArrowRight size={12} />
            </button>
          </form>
        </div>

        {/* Footer columns */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
{/* Brand */}
           <div className="col-span-2 lg:col-span-4">
             <div className="flex items-center gap-3">
               <Link href="/" className="flex items-center gap-2.5">
                 <div className="h-10 w-10 sm:h-12 sm:w-12 relative">
                   <img
                     className="drop-shadow-lg cursor-pointer h-full w-auto"
                     src="/media/logo/light_logo.png"
                     alt="Momtaz Language Academy"
                   />
                 </div>
                 <div>
                   <div className="text-white font-extrabold text-lg leading-none">
                     Momtaz Academy
                   </div>
                   <div className="text-[11px] text-slate-400 mt-1 tracking-wider uppercase">
                     International Language School
                   </div>
                 </div>
               </Link>
             </div>
             <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-sm">
               Momtaz Academy delivers professional language education with
               certified instructors, modern facilities, and a supportive
               international community.
             </p>
             <div className="mt-2 text-xs text-slate-500">
               Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#D4AF37] hover:underline">Rashin Web Dev</a>
             </div>
             <div className="mt-6 flex gap-2">
              {[
                {
                  icon: RiInstagramFill,
                  color: "hover:bg-pink-500/20 hover:text-pink-300 hover:border-pink-500/30",
                  href: "https://instagram.com/momtaz_language_school",
                },
                {
                  icon: FaTelegramPlane,
                  color: "hover:bg-blue-500/20 hover:text-blue-300 hover:border-blue-500/30",
                  href: "https://t.me/momtaz_academy",
                },
                {
                  icon: BsWhatsapp,
                  color: "hover:bg-emerald-500/20 hover:text-emerald-300 hover:border-emerald-500/30",
                  href: "https://wa.me/491600120006",
                },
              ].map((s, i) => {
                const Icon = s.icon
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 transition-all duration-300 ${s.color}`}
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white tracking-wide">
              Explore
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { name: "About", href: "/about" },
                { name: "Courses", href: "/courses" },
                { name: "Teachers", href: "/teacher" },
                { name: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.name}>
                  <Link
                    href={l.href}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white tracking-wide">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#BF953F] flex-shrink-0">
                  <FaPhone size={11} />
                </span>
                <a
                  href="tel:+491600120006"
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors font-semibold"
                >
                  +49 160 012 0006
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#BF953F] flex-shrink-0">
                  <FaEnvelope size={11} />
                </span>
                <a
                  href="mailto:info@momtaz-academy.de"
                  className="text-slate-300 hover:text-[#D4AF37] transition-colors font-semibold"
                >
                  info@momtaz-academy.de
                </a>
              </li>
            </ul>
          </div>

          {/* Branches */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-sm font-bold text-white tracking-wide">
              Our Branches
            </h4>
            <div className="mt-5 space-y-4">
              {data &&
                data.slice(0, 2).map((branch, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#BF953F] flex-shrink-0 mt-0.5">
                      <FaMapMarkerAlt size={11} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">
                        {branch.branch_name}
                      </div>
                      <div className="text-xs text-slate-400 leading-relaxed mt-0.5">
                        {branch.branch_address}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Momtaz Academy. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">
              Cookies
            </a>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              All systems online
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default Footer
