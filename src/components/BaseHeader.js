'use client'
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Search from './search/search'
import SideBar from './SideBar'
import { FaLandmark } from 'react-icons/fa6'
import { GiProgression } from 'react-icons/gi'
import { FaBookOpenReader } from 'react-icons/fa6'
import { BiSolidMoviePlay } from 'react-icons/bi'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { useGetLearnVideosQuery } from '../redux/services/gallery/videoAPI'
import { useGetSchoolVideosQuery } from '../redux/services/gallery/videoAPI'
import { useGetStudentVideosQuery } from '../redux/services/gallery/videoAPI'

function HeaderNavLink({ href, icon: Icon, label, active, dropdown }) {
  return (
    <div className="relative group">
      <Link
        href={href}
        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
          active
            ? 'text-slate-900 bg-[#FAF7F0]'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
        }`}
      >
        {Icon && <span className="text-[#BF953F]"><Icon size={16} /></span>}
        {label}
      </Link>
      {dropdown && (
        <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 absolute top-full left-0 mt-2 w-48 card-premium rounded-2xl p-2 shadow-xl z-50 border border-slate-100">
          {dropdown}
        </div>
      )}
    </div>
  )
}

const BaseHeader = () => {
  const pathname = usePathname()
  const [isMobile, setIsMobile] = useState(false)
  const [openSidebar, setOpenSidebar] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { data: learn_vid } = useGetLearnVideosQuery()
  const { data: school_vid } = useGetSchoolVideosQuery()
  const { data: student_vid } = useGetStudentVideosQuery()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsMobile(window.innerWidth < 950)
      const handleScroll = () => setScrolled(window.scrollY > 20)
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 950)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleSidebarOpen = () => setOpenSidebar(true)
  const handleSidebarClose = () => setOpenSidebar(false)

  useEffect(() => {
    handleSidebarClose()
  }, [pathname])

  const isActive = (path) => pathname === path || pathname?.startsWith(path + '/')

  const navLinks = (
    <>
      <HeaderNavLink
        href="/courses"
        icon={GiProgression}
        label="Courses"
        active={isActive('/courses')}
      />
      <HeaderNavLink
        href="/teachers"
        icon={FaBookOpenReader}
        label="Teachers"
        active={isActive('/teachers') || isActive('/branch')}
        dropdown={
          <div className="flex flex-col">
            <Link
              href="/branch/1"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#BF953F]" />
              Amsterdam Campus
            </Link>
            <Link
              href="/branch/2"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#BF953F]" />
              Berlin Center
            </Link>
          </div>
        }
      />
      <HeaderNavLink
        href="/video/learn"
        icon={BiSolidMoviePlay}
        label="Videos"
        active={isActive('/video')}
        dropdown={
          <div className="flex flex-col">
            <Link href="/video/learn" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
              <span className="h-1.5 w-1.5 rounded-full bg-[#BF953F]" />
              Free Lessons
            </Link>
            <Link href="/video/student" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
              <span className="h-1.5 w-1.5 rounded-full bg-[#BF953F]" />
              Student Videos
            </Link>
            <Link href="/video/school" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
              <span className="h-1.5 w-1.5 rounded-full bg-[#BF953F]" />
              Academy Life
            </Link>
          </div>
        }
      />
      <HeaderNavLink
        href="/about"
        icon={FaLandmark}
        label="About"
        active={isActive('/about')}
      />
      <HeaderNavLink
        href="/contact"
        label="Contact"
        active={isActive('/contact')}
      />
    </>
  )

  return (
    <>
      <header
        dir="ltr"
        className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100'
            : 'bg-white/80 backdrop-blur-md'
        }`}
        style={{ top: '32px' }}
      >
        <div className="max-w-[95%] md:max-w-[87%] m-auto">
          <nav className="flex items-center justify-between h-[4.5rem] md:h-[4.7rem]">
            {/* Logo & Brand */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="h-10 w-10 sm:h-12 sm:w-12 relative">
                  <img
                    className="drop-shadow-lg cursor-pointer h-full w-auto"
                    src="/media/logo/light_logo.png"
                    alt="Momtaz Language Academy"
                  />
                </div>
                <span className="hidden md:inline-flex flex-col">
                  <span className="text-sm font-extrabold text-slate-900 tracking-tight leading-tight">
                    Momtaz
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 tracking-widest uppercase">
                    Language Academy
                  </span>
                </span>
              </Link>
            </div>

            {/* Center Navigation */}
            <div className="hidden lg:flex items-center gap-1">{navLinks}</div>

            {/* Right side: Search + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <Search />
              </div>
              <button
                onClick={handleSidebarOpen}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-700 transition-colors hover:bg-[#FAF7F0] hover:text-[#BF953F]"
                aria-label="Menu"
              >
                <FaBars size={18} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {isMobile && (
        <SideBar
          openSidebar={openSidebar}
          handleSidebarClose={handleSidebarClose}
          open={openSidebar}
        />
      )}
    </>
  )
}

export default BaseHeader
