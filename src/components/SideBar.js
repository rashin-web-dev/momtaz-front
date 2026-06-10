'use client'
import React, { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Drawer from "@mui/material/Drawer"
import Box from "@mui/material/Box"
import { FaXmark } from "react-icons/fa6"
import { FaLandmark } from "react-icons/fa6"
import { GiProgression } from "react-icons/gi"
import { FaBookOpenReader } from "react-icons/fa6"
import { BiSolidMoviePlay } from "react-icons/bi"
import { FaMapSigns } from "react-icons/fa"

const SideBar = ({ handleSidebarClose, openSidebar, open }) => {
  const [showTeacher, setShowTeacher] = useState(false)
  const [showVideo, setShowVideo] = useState(false)
  const pathname = usePathname()

  const teacherClick = () => {
    setShowTeacher(!showTeacher)
    setShowVideo(false)
  }

  const videoClick = () => {
    setShowVideo(!showVideo)
    setShowTeacher(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      if (openSidebar) handleSidebarClose()
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [openSidebar, handleSidebarClose])

  useEffect(() => {
    setShowTeacher(false)
    setShowVideo(false)
  }, [pathname])

  const menuItems = [
    {
      icon: FaLandmark,
      label: "About",
      href: "/about",
      active: pathname === "/about",
    },
    {
      icon: GiProgression,
      label: "Courses",
      href: "/courses",
      active: pathname.startsWith("/courses"),
    },
    {
      icon: FaBookOpenReader,
      label: "Teachers",
      hasDropdown: true,
      expanded: showTeacher,
      onClick: teacherClick,
      links: [
        { href: "/branch/1", label: "Amsterdam Campus" },
        { href: "/branch/2", label: "Berlin Center" },
      ],
    },
    {
      icon: BiSolidMoviePlay,
      label: "Videos",
      hasDropdown: true,
      expanded: showVideo,
      onClick: videoClick,
      links: [
        { href: "/video/learn", label: "Free Lessons" },
        { href: "/video/student", label: "Student Videos" },
        { href: "/video/school", label: "Academy Life" },
      ],
    },
  ]

  return (
    <Drawer
      anchor="right"
      onClose={handleSidebarClose}
      open={open}
      variant="temporary"
      sx={{
        "& .MuiPaper-root": {
          width: "100%",
          maxWidth: 320,
          background: "linear-gradient(to bottom, #0F172A, #1E293B)",
          color: "#F8FAFC",
          backdropFilter: "blur(20px)",
        },
      }}
    >
      <Box sx={{ height: "100%", padding: "1.5rem" }}>
        <div className="flex flex-col h-full">
          {/* Logo & close */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/" onClick={handleSidebarClose} className="flex items-center">
              <img
                className="h-10 w-auto"
                src="/media/logo/light_logo.png"
                alt="Momtaz Language Academy"
              />
            </Link>
            <button
              onClick={handleSidebarClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-slate-300 transition-colors hover:bg-white/20 hover:text-white"
            >
              <FaXmark size={18} />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 space-y-1">
            {menuItems.map((item, idx) => {
              const Icon = item.icon
              const isActive = item.active
              const isExpanded = item.expanded

              return (
                <div key={idx}>
                  {item.hasDropdown ? (
                    <button
                      onClick={item.onClick}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-[#BF953F]/15 text-[#BF953F]"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${isActive ? "bg-[#BF953F]/20 text-[#BF953F]" : "bg-white/10 text-slate-400"}`}>
                          <Icon size={16} />
                        </span>
                        {item.label}
                      </span>
                      <svg
                        className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={handleSidebarClose}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-[#BF953F]/15 text-[#BF953F]"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${isActive ? "bg-[#BF953F]/20 text-[#BF953F]" : "bg-white/10 text-slate-400"}`}>
                        <Icon size={16} />
                      </span>
                      {item.label}
                    </Link>
                  )}

                  {/* Dropdown submenu */}
                  {item.hasDropdown && isExpanded && (
                    <div className="mt-1 ml-4 pl-4 border-l border-slate-700 space-y-1">
                      {item.links.map((link, liIdx) => (
                        <Link
                          key={liIdx}
                          href={link.href}
                          onClick={handleSidebarClose}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                            pathname === link.href
                              ? "bg-[#BF953F]/15 text-[#BF953F]"
                              : "text-slate-400 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#BF953F]" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="pt-6 mt-6 border-t border-slate-700/50">
            <Link
              href="/contact"
              onClick={handleSidebarClose}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-slate-900 bg-gradient-to-r from-[#BF953F] via-[#D4AF37] to-[#BF953F] transition-all hover:shadow-lg hover:shadow-[#BF953F]/20"
            >
              Book a Free Call
            </Link>
            <p className="text-[11px] text-slate-500 text-center mt-4">
              © {new Date().getFullYear()} Momtaz Language Academy
            </p>
          </div>
        </div>
      </Box>
    </Drawer>
  )
}

export default SideBar
