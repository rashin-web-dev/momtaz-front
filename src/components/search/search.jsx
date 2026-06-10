'use client'
import React, { useEffect, useRef, useState, useContext } from "react"
import { useGetCourseQuery } from "../../redux/services/course/courseAPI"
import { useRouter } from 'next/navigation'
import Swal from 'sweetalert2'
import { SearchContext } from "../SearchContext"

function Search() {
  const { searchTerm, setSearchTerm } = useContext(SearchContext)
  const { data: courses } = useGetCourseQuery()
  const router = useRouter()
  const [value, setValue] = useState("")

  const handleSearch = async () => {
    await setSearchTerm(value)
  }

  let filteredCourse = (courses ?? []).filter((course) => {
    return course.course_name.toLowerCase().includes(value.toLowerCase())
  })

  useEffect(() => {
    if (value.trim() !== '') {
      if (filteredCourse.length > 0) {
        navigateToCourse(filteredCourse[0]?.id)
      } else {
        Swal.fire({
          icon: 'warning',
          text: 'No course found with that title',
        })
        setValue("")
      }
    }
  }, [value])

  const navigateToCourse = async (courseId) => {
    router.push(`/course/${courseId}`)
  }

  const targetRef = useRef(null)

  useEffect(() => {
    if (targetRef.current) {
      targetRef.current.value = ""
      setValue("")
    }
  }, [])

  return (
    <div className="hidden md:block relative">
      <div className="flex items-center bg-[#FAF7F0] border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 focus-within:border-[#BF953F] focus-within:bg-white focus-within:shadow-lg focus-within:shadow-[#BF953F]/5 hover:border-slate-300">
        <input
          ref={targetRef}
          type="text"
          placeholder="Search courses..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch()
            }
          }}
          className="w-48 lg:w-56 bg-transparent px-4 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 placeholder:font-normal outline-none"
        />
        <button
          onClick={handleSearch}
          className="flex items-center justify-center h-9 w-9 mr-1 rounded-lg bg-[#BF953F] text-white transition-all duration-300 hover:bg-[#A8832E] hover:shadow-md"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Search
