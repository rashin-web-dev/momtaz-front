'use client'
import React from 'react'
import { motion } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import {
  FaPhone,
  FaInstagram,
  FaEnvelope,
  FaAward,
  FaQuoteLeft,
  FaPlay,
  FaShieldAlt,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa"
import { HiOutlineSparkles, HiOutlineAcademicCap } from "react-icons/hi2"

function Branch() {
  const [modalOpen, setModalOpen] = React.useState(false)
  const [modalImage, setModalImage] = React.useState(null)
  const [videoModalOpen, setVideoModalOpen] = React.useState(false)

  const licenses = [
    { id: 1, image: "../../media/licenses/one.jpg", title: "Language Teaching Certification" },
    { id: 2, image: "../../media/licenses/two.jpg", title: "Academy Establishment License" },
    { id: 3, image: "../../media/licenses/three.jpg", title: "Educational Quality Certificate" },
    { id: 4, image: "../../media/licenses/four.jpg", title: "Cultural Activities License" },
  ]

  const values = [
    {
      icon: HiOutlineAcademicCap,
      title: "Academic Excellence",
      desc: "Curriculum aligned with CEFR international standards.",
    },
    {
      icon: FaShieldAlt,
      title: "Certified & Trusted",
      desc: "Officially licensed, ISO-aligned quality processes.",
    },
    {
      icon: HiOutlineSparkles,
      title: "Modern Methods",
      desc: "Interactive tools, AI-assisted practice, blended learning.",
    },
  ]

  const renderLicenses = () =>
    licenses.map((license) => (
      <SwiperSlide key={license.id}>
        <div className="px-2 sm:px-3">
          <motion.div
            whileHover={{ y: -4 }}
            className="card-premium card-premium-hover p-4 cursor-pointer"
            onClick={() => {
              setModalImage(license.image)
              setModalOpen(true)
            }}
          >
            <div className="relative overflow-hidden rounded-xl bg-slate-50 aspect-[3/4]">
              <img
                src={license.image}
                alt={license.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-700 text-center">
              {license.title}
            </p>
          </motion.div>
        </div>
      </SwiperSlide>
    ))

  return (
    <div dir="ltr" className="bg-white">
      {/* Founder story */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left: Founder card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="card-premium overflow-hidden">
                <div className="relative aspect-[4/5] bg-gradient-to-br from-slate-100 to-slate-200">
                  <img
                    src="../../media/images/founder.jpg"
                    alt="Founder"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    <FaAward className="text-[#BF953F]" size={11} />
                    Founder
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Our Founder
                  </h2>
                  <p className="mt-1 text-sm text-[#BF953F] font-semibold">
                    CEO and Founder, Momtaz Language Academy
                  </p>
                  <div className="mt-5 space-y-2.5 text-sm text-slate-600">
                    <div className="flex items-center gap-2.5">
                      <span className="h-7 w-7 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <FaPhone size={11} />
                      </span>
                      <a
                        href="tel:+989160012006"
                        className="hover:text-slate-900 transition-colors font-medium"
                      >
                        +98 916 001 2006
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="h-7 w-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center flex-shrink-0">
                        <FaEnvelope size={11} />
                      </span>
                      <a
                        href="mailto:info@momtaz-academy.de"
                        className="hover:text-slate-900 transition-colors font-medium"
                      >
                        info@momtaz-academy.de
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="h-7 w-7 rounded-lg bg-pink-500/10 text-pink-500 flex items-center justify-center flex-shrink-0">
                        <FaInstagram size={11} />
                      </span>
                      <a
                        href="https://instagram.com/momtaz_language_school"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-slate-900 transition-colors font-medium"
                      >
                        @momtaz_language_school
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Story + values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <div className="pill mb-4">
                <span className="pill-dot" />
                <span>Our story</span>
              </div>
              <h2 className="section-title text-left !mx-0">
                Built on passion,{" "}
                <span className="text-gradient">trusted worldwide</span>
              </h2>

              <div className="relative mt-6 p-6 sm:p-8 card-premium">
                <FaQuoteLeft className="absolute -top-3 -left-3 h-8 w-8 text-[#BF953F] bg-white rounded-full p-2 shadow-md" />
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    Founded in 2020, Momtaz Academy has grown from a small
                    language school into one of Germany's most trusted
                    international language institutes. With a team of certified
                    multilingual instructors and a curriculum designed for
                    real-world communication, we prepare students for academic,
                    professional, and personal success.
                  </p>
                  <p>
                    Our main campus is located in Berlin, with additional centers
                    in Munich and Hamburg. We specialize in English, German,
                    French, and Spanish, serving students from over 30
                    nationalities.
                  </p>
                  <p>
                    At Momtaz, we believe language is the bridge to opportunity.
                    Our modern teaching methods, small-class environment, and
                    culturally diverse community create the perfect setting for
                    accelerated learning.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {values.map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="card-premium card-premium-hover p-5"
                  >
                    <div className="h-10 w-10 rounded-xl bg-[#FAF7F0] text-[#BF953F] flex items-center justify-center border border-[#E8D9A8]">
                      <v.icon size={20} />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-slate-900">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {v.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Video preview */}
              <motion.button
                onClick={() => setVideoModalOpen(true)}
                whileHover={{ y: -3 }}
                className="mt-8 w-full sm:w-auto card-premium card-premium-hover p-3 flex items-center gap-4 group"
              >
                <div className="relative w-28 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src="https://media.momtaz-academy.ir/gallery/header/desktop/first.jpg"
                    alt="Academy introduction"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                    <span className="h-9 w-9 rounded-full bg-white/95 flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">
                      <FaPlay size={11} className="ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-slate-900">
                    Watch Academy Introduction
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    2 min • Meet our team and vision
                  </div>
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-[#FAF7F0]/40 to-white">
        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="pill mx-auto mb-4">
              <span className="pill-dot" />
              <span>Accreditations</span>
            </div>
            <h2 className="section-title">
              Recognized &{" "}
              <span className="text-gradient">certified</span>
            </h2>
            <p className="section-sub">
              Officially licensed and aligned with international education
              standards.
            </p>
          </motion.div>

          <div className="card-premium p-4 sm:p-6 lg:p-8">
            <Swiper
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              navigation={true}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 10 },
                480: { slidesPerView: 2, spaceBetween: 16 },
                768: { slidesPerView: 3, spaceBetween: 20 },
                1024: { slidesPerView: 4, spaceBetween: 20 },
              }}
              className="license-swiper !pb-12"
            >
              {renderLicenses()}
            </Swiper>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { v: "ISO 9001", l: "Quality Management" },
              { v: "CEFR", l: "Aligned Curriculum" },
              { v: "10+", l: "Years Experience" },
              { v: "30+", l: "Nationalities" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="text-center"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {s.v}
                </div>
                <div className="mt-1 text-xs text-slate-500 font-medium">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center text-xs text-slate-500">
            Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#BF953F] hover:underline font-medium">Rashin Web Dev</a>
          </div>
        </div>
      </section>

      {/* License modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
        >
          <div className="relative max-w-3xl w-full">
            <img
              src={modalImage}
              alt="License"
              className="w-full rounded-2xl shadow-2xl"
            />
            <button
              className="absolute -top-3 -right-3 h-10 w-10 rounded-full bg-white hover:bg-slate-100 transition shadow-lg flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation()
                setModalOpen(false)
              }}
              aria-label="Close"
            >
              <FaTimes className="text-slate-900" size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Video modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div className="relative max-w-4xl w-full aspect-video bg-slate-900 rounded-2xl shadow-2xl flex items-center justify-center">
            <div className="text-center text-white">
              <FaPlay size={42} className="mx-auto opacity-50" />
              <p className="mt-3 text-sm">Academy Introduction Video</p>
            </div>
            <button
              className="absolute -top-3 -right-3 h-10 w-10 rounded-full bg-white hover:bg-slate-100 transition shadow-lg flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation()
                setVideoModalOpen(false)
              }}
              aria-label="Close"
            >
              <FaTimes className="text-slate-900" size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Branch
