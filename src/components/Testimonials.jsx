'use client'

import { motion } from "framer-motion"
import { FaStar, FaQuoteLeft } from "react-icons/fa"

const testimonials = [
  {
    name: "Sophia M.",
    role: "Student · German A2",
    avatar: "SM",
    color: "from-pink-500 to-rose-500",
    text: "The instructors at Momtaz are incredibly patient and professional. I moved from zero German to conversational in just 5 months.",
    rating: 5,
  },
  {
    name: "Liam K.",
    role: "Student · English B1",
    avatar: "LK",
    color: "from-indigo-500 to-blue-500",
    text: "Best learning experience I've had. The platform, teachers and community are world-class. Highly recommended.",
    rating: 5,
  },
  {
    name: "Emma B.",
    role: "Parent · Kids French",
    avatar: "EB",
    color: "from-emerald-500 to-teal-500",
    text: "My daughter looks forward to every class. The teachers make French fun and engaging for kids.",
    rating: 5,
  },
  {
    name: "Noah D.",
    role: "Student · Spanish A1",
    avatar: "ND",
    color: "from-amber-500 to-orange-500",
    text: "The modern methodology and small groups make a real difference. My confidence in Spanish has skyrocketed.",
    rating: 5,
  },
  {
    name: "Ava W.",
    role: "Student · English C1",
    avatar: "AW",
    color: "from-purple-500 to-fuchsia-500",
    text: "I prepared for IELTS here and scored 8.0. The structured program and personal attention are unmatched.",
    rating: 5,
  },
  {
    name: "Lucas H.",
    role: "Student · German B1",
    avatar: "LH",
    color: "from-cyan-500 to-sky-500",
    text: "From classroom to e-learning, everything is polished and professional. A premium academy indeed.",
    rating: 5,
  },
]

function Testimonials() {
  return (
    <section
      dir="ltr"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF7F0]/60 via-white to-white py-20 lg:py-28"
    >
      <div className="container-x relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <div className="pill mx-auto mb-4">
            <span className="pill-dot" />
            <span>Testimonials</span>
          </div>
          <h2 className="section-title">
            Loved by{" "}
            <span className="text-gradient">learners worldwide</span>
          </h2>
          <p className="section-sub">
            Real stories from our students. Discover why thousands choose
            Momtaz for their language journey.
          </p>
        </motion.div>

{/* Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
           {testimonials.map((t, i) => (
             <motion.div
               key={t.name}
               initial={{ opacity: 0, y: 24 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               transition={{ duration: 0.5, delay: i * 0.07 }}
               className="card-premium card-premium-hover p-6 relative"
             >
               <FaQuoteLeft className="absolute top-5 right-5 text-slate-100 text-2xl" />
               <div className="flex gap-0.5 mb-3">
                 {[...Array(t.rating)].map((_, j) => (
                   <FaStar key={j} className="text-amber-400" size={14} />
                 ))}
               </div>
               <p className="text-[15px] text-slate-700 leading-relaxed">
                 &ldquo;{t.text}&rdquo;
               </p>
               <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-100">
                 <div
                   className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.color} text-white flex items-center justify-center text-sm font-bold`}
                 >
                   {t.avatar}
                 </div>
                 <div>
                   <div className="text-sm font-semibold text-slate-900">
                     {t.name}
                   </div>
                   <div className="text-xs text-slate-500">{t.role}</div>
                 </div>
               </div>
             </motion.div>
           ))}
         </div>

         <div className="mt-10 text-center text-xs text-slate-500">
           Built by <a href="https://github.com/rashin-web-dev/momtaz-front" className="text-[#BF953F] hover:underline font-medium">Rashin Web Dev</a>
           <span className="mx-2">•</span>
           Full-Stack Product & MVP Development
         </div>
       </div>
    </section>
  )
}

export default Testimonials
