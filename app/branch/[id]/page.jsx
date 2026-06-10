'use client'
import React, { useEffect, useState, use, useMemo } from "react"
import { motion } from "framer-motion"
import { FaMapMarkerAlt, FaUsers } from "react-icons/fa"
import Link from "next/link"
import { useGetTeacherQuery } from "../../../src/redux/services/teacher/teacherAPI"
import TeacherCard from "../../../src/components/TeacherCard"
import SEO from '../../../src/components/SEO'
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'
import CTABanner from '../../../src/components/CTABanner'
import PageHero from '../../../src/components/PageHero'

function BranchPage({ params }) {
  const id = use(params).id
  const { data: teachersData, isLoading } = useGetTeacherQuery()
  const [activeBranch, setActiveBranch] = useState(1)

  const filteredTeachers = useMemo(() => {
    if (!teachersData) return []
    return teachersData.filter(
      (t) => t?.user?.branch === activeBranch && t?.user?.is_active
    )
  }, [teachersData, activeBranch])

  const branches = [
    { id: 1, name: "Amsterdam Campu", short: "Amsterdam" },
    { id: 2, name: "Berlin Center", short: "Berlin" },
  ]

  useEffect(() => {
    if (id) {
      setActiveBranch(Number(id))
    }
  }, [id])

  const current = branches.find((b) => b.id === activeBranch) || branches[0]

  return (
    <>
      <TopHeader />
      <BaseHeader />
      <SEO
        title={`Teachers - ${current.name}`}
        description={`Meet our certified language instructors at Momtaz Academy ${current.name}.`}
        keywords={`language teachers, certified instructors, ${current.name}, Momtaz Academy`}
      />
      <PageHero
        pill="Our campuses"
        title="Meet our teachers"
        highlight={`at ${current.name}`}
        subtitle="A team of certified, native-level instructors who make learning personal, modern, and effective."
        breadcrumbs={[
          { label: "Teachers", href: "/branch/1" },
          { label: current.name },
        ]}
      />

      <section className="py-12 lg:py-20 bg-white">
        <div className="container-x">
          {/* Quick stats row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
          >
            {[
              { v: filteredTeachers.length, l: "Active teachers", Icon: FaUsers },
            ].map((stat) => (
              <div key={stat.l} className="card-premium p-4 text-center">
                <stat.Icon className="mx-auto text-[#BF953F]" size={20} />
                <div className="mt-2 text-2xl font-extrabold text-slate-900">
                  {stat.v}
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {stat.l}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Campus tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center mb-10"
          >
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              {branches.map((b) => {
                const isActive = activeBranch === b.id
                return (
                  <Link
                    key={b.id}
                    href={`/branch/${b.id}`}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    <FaMapMarkerAlt
                      className={isActive ? "text-[#BF953F]" : ""}
                      size={12}
                    />
                    <span className="hidden sm:inline">{b.name}</span>
                    <span className="sm:hidden">{b.short}</span>
                  </Link>
                )
              })}
            </div>
          </motion.div>

          {/* Teachers grid */}
          {isLoading ? (
            <div className="text-center text-slate-400 py-12">
              Loading teachers...
            </div>
          ) : filteredTeachers.length > 0 ? (
            <motion.div
              key={`branch-${activeBranch}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredTeachers.map((teacher) => (
                <TeacherCard key={teacher.id} teacher={teacher} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center text-slate-500 py-12">
              No teachers available for this campus yet.
            </div>
          )}
        </div>
      </section>

      <CTABanner />
      <Footer />
    </>
  )
}

export default BranchPage

export const dynamic = 'force-dynamic'
export const ssr = false