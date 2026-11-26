'use client';

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaPlay,
  FaArrowRight,
  FaStar,
  FaCheckCircle,
  FaQuoteLeft,
} from "react-icons/fa";
import {
  HiOutlineSparkles,
  HiOutlineAcademicCap,
} from "react-icons/hi2";
import Link from "next/link";
import { filterByMediaType, getPictures } from "../lib/data";
import LoadingScreen from "../LoadingScreen";

const Gallery = () => {
  const DesktopGallery = filterByMediaType(getPictures(), "header");
  const [mounted, setMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!DesktopGallery || DesktopGallery.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((p) => (p + 1) % DesktopGallery.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [DesktopGallery]);

  if (!mounted) return null;

  // Floating languages for visual interest
  const languages = [
    { name: "EN", color: "from-blue-500 to-indigo-600", angle: -12, x: "6%", y: "18%" },
    { name: "DE", color: "from-amber-500 to-yellow-600", angle: 6, x: "82%", y: "14%" },
    { name: "FR", color: "from-rose-500 to-pink-600", angle: -8, x: "12%", y: "72%" },
    { name: "ES", color: "from-emerald-500 to-teal-600", angle: 10, x: "78%", y: "76%" },
  ];

  return (
    <>
      <section
        dir="ltr"
        className="relative w-full overflow-hidden bg-gradient-to-br from-white via-[#FAF7F0] to-white pt-28 lg:pt-36 pb-20 lg:pb-28"
      >
        {/* Decorative background */}
        <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#BF953F]/10 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-slate-900/5 blur-3xl animate-blob animation-delay-2000" />

        <div className="container-x relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* LEFT: Copy & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              {/* Pill */}
              <div className="pill mb-6">
                <span className="pill-dot" />
                <HiOutlineSparkles className="text-[#BF953F]" />
                <span>Premium International Language School</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
                Speak the world's
                <span className="block mt-2">
                  languages with{" "}
                  <span className="text-gradient">confidence</span>
                </span>
              </h1>

              {/* Subhead */}
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Momtaz Language Academy offers certified, modern and
                results-driven programs in <strong className="text-slate-900">English, German, French & Spanish</strong> —
                designed for kids, teens and adults.
              </p>

              {/* Trust row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-amber-400" size={14} />
                    ))}
                  </div>
                  <span className="font-semibold text-slate-900">4.9/5</span>
                  <span>from 1,200+ learners</span>
                </div>
                <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300" />
                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-emerald-500" />
                  <span>Certified instructors</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/courses" className="btn-accent">
                  Explore Courses
                  <FaArrowRight size={14} />
                </Link>
                <Link href="/about" className="btn-ghost">
                  <FaPlay size={12} />
                  Learn More
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
                {[
                  { v: "10+", l: "Years Experience" },
                  { v: "5K+", l: "Happy Students" },
                  { v: "20+", l: "Expert Teachers" },
                ].map((s, i) => (
                  <motion.div
                    key={s.l}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {s.v}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                      {s.l}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Hero image / cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[440px] sm:h-[520px] lg:h-[560px]"
            >
              {/* Main image card */}
              <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(15,23,42,0.25)] border border-slate-100">
                {DesktopGallery && DesktopGallery.length > 0 ? (
                  DesktopGallery.map((src, index) => (
                    <img
                      key={src.id}
                      src={src.main_img}
                      alt={`Momtaz Academy ${index + 1}`}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                        currentSlide === index ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-400">
                    Loading...
                  </div>
                )}

                {/* Soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />

                {/* Slide indicators */}
                {DesktopGallery && DesktopGallery.length > 1 && (
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {DesktopGallery.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`Slide ${i + 1}`}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          currentSlide === i
                            ? "w-8 bg-white"
                            : "w-1.5 bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Floating language cards */}
              {languages.map((lang, i) => (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.6 + i * 0.1,
                    type: "spring",
                    stiffness: 200,
                  }}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="absolute z-20"
                  style={{ left: lang.x, top: lang.y }}
                >
                  <div
                    className={`h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br ${lang.color}
                                text-white shadow-xl flex items-center justify-center
                                font-extrabold text-lg sm:text-xl border-4 border-white`}
                    style={{ transform: `rotate(${lang.angle}deg)` }}
                  >
                    {lang.name}
                  </div>
                </motion.div>
              ))}

              {/* Floating testimonial card */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="absolute -bottom-6 -left-4 sm:left-6 z-20 max-w-[260px] sm:max-w-xs"
              >
                <div className="glass rounded-2xl p-4 shadow-2xl">
                  <FaQuoteLeft className="text-[#BF953F] text-sm" />
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    The best learning experience I've ever had. My
                    confidence in German grew in just 3 months.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#BF953F] to-[#D4AF37] text-white flex items-center justify-center text-xs font-bold">
                      SR
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900">
                        Sara R.
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Berlin Center
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating small badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -top-4 -right-2 z-20"
              >
                <div className="glass rounded-2xl p-3 shadow-xl flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <HiOutlineAcademicCap size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      Certified
                    </div>
                    <div className="text-[10px] text-slate-500">
                      ISO 9001:2015
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

{/* Bottom logos / languages strip */}
           <div className="mt-20 lg:mt-28">
             <p className="text-center text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold">
               Languages we teach
             </p>
             <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-slate-400">
               {[
                 { name: "English", flag: "🇬🇧" },
                 { name: "German", flag: "🇩🇪" },
                 { name: "French", flag: "🇫🇷" },
                 { name: "Spanish", flag: "🇪🇸" },
                 { name: "Dutch", flag: "🇳🇱" },
                 { name: "Italian", flag: "🇮🇹" },
               ].map((l) => (
                 <div
                   key={l.name}
                   className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                 >
                   <span className="text-xl">{l.flag}</span>
                   <span>{l.name}</span>
                 </div>
               ))}
             </div>
           </div>

           {/* Brand attribution */}
           <div className="mt-16 text-center text-xs text-slate-500">
             Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#BF953F] hover:underline font-medium">Rashin Web Dev</a>
             <span className="mx-2">•</span>
             Full-Stack Product & MVP Development
           </div>
         </div>
      </section>
    </>
  );
};

export default Gallery;
