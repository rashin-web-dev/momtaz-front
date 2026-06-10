'use client'
import { motion } from "framer-motion"
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaInstagram,
  FaTelegramPlane,
  FaPaperPlane,
} from "react-icons/fa"
import TopHeader from '../../src/components/TopHeader'
import BaseHeader from '../../src/components/BaseHeader'
import Footer from '../../src/components/Footer'
import PageHero from '../../src/components/PageHero'
import { useGetBranchQuery } from '../../src/redux/services/education/educationAPI'

export default function ContactPage() {
  const { data: branches } = useGetBranchQuery()

  return (
    <>
      <TopHeader />
      <BaseHeader />
      <PageHero
        pill="Get in touch"
        title="We'd love to"
        highlight="hear from you"
        subtitle="Questions about courses, schedules, or pricing? Our advisors reply within 24 hours — in your language."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <div className="grid lg:grid-cols-3 gap-5 mb-10">
            {[
              {
                icon: FaPhone,
                title: "Call us",
                line1: "+49 160 012 0006",
                line2: "Mon–Sat, 9:00–20:00",
                color: "from-emerald-500/10 text-emerald-600",
                href: "tel:+491600120006",
              },
              {
                icon: FaEnvelope,
                title: "Email us",
                line1: "info@momtaz-academy.de",
                line2: "Reply within 24 hours",
                color: "from-red-500/10 text-red-500",
                href: "mailto:info@momtaz-academy.de",
              },
              {
                icon: FaMapMarkerAlt,
                title: "Visit us",
                line1: "Berlin, Germany",
                line2: "Two modern campuses",
                color: "from-indigo-500/10 text-indigo-600",
                href: "/branch/1",
              },
            ].map((c, i) => (
              <motion.a
                key={c.title}
                href={c.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-premium card-premium-hover p-6 group"
              >
                <div
                  className={`h-12 w-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center`}
                >
                  <c.icon size={20} />
                </div>
                <div className="mt-4 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {c.title}
                </div>
                <div className="mt-1 text-base font-bold text-slate-900 group-hover:text-[#BF953F] transition-colors">
                  {c.line1}
                </div>
                <div className="mt-0.5 text-sm text-slate-500">{c.line2}</div>
              </motion.a>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 card-premium p-6 sm:p-8"
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Tell us about your goals and we'll match you with the right
                program.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 grid sm:grid-cols-2 gap-4"
              >
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Full name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+49 ..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Interested in
                  </label>
                  <select className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition">
                    <option>English</option>
                    <option>German</option>
                    <option>French</option>
                    <option>Spanish</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Your message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your goals..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition resize-none"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-slate-500">
                    We'll never share your data.
                  </p>
                  <button type="submit" className="btn-primary">
                    Send message
                    <FaPaperPlane size={12} />
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Side info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 space-y-4"
            >
              <div className="card-premium p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <FaClock className="text-[#BF953F]" />
                  Working Hours
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  <li className="flex justify-between">
                    <span>Saturday – Thursday</span>
                    <span className="font-semibold text-slate-900">
                      8:00 – 20:00
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Friday</span>
                    <span className="font-semibold text-slate-900">
                      Closed
                    </span>
                  </li>
                </ul>
              </div>

              <div className="card-premium p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <FaMapMarkerAlt className="text-[#BF953F]" />
                  Our Branches
                </div>
                <div className="mt-3 space-y-3">
                  {branches?.slice(0, 2).map((b, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-100 p-3"
                    >
                      <div className="text-sm font-bold text-slate-900">
                        {b.branch_name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {b.branch_address}
                      </div>
                      <a
                        href={`tel:${b.manager_mobile}`}
                        className="mt-1 inline-block text-xs font-semibold text-[#BF953F] hover:underline"
                      >
                        {b.manager_mobile}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-premium p-6">
                <div className="text-sm font-semibold text-slate-900">
                  Follow us
                </div>
                <div className="mt-3 flex gap-2">
                  {[
                    { Icon: FaInstagram, color: "hover:bg-pink-500/10 hover:text-pink-500", href: "https://instagram.com/momtaz_language_school" },
                    { Icon: FaTelegramPlane, color: "hover:bg-blue-500/10 hover:text-blue-500", href: "https://t.me/momtaz_academy" },
                    { Icon: FaWhatsapp, color: "hover:bg-emerald-500/10 hover:text-emerald-500", href: "https://wa.me/491600120006" },
                  ].map(({ Icon, color, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className={`h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 transition ${color}`}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export const dynamic = 'force-dynamic'
export const ssr = false
