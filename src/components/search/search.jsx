'use client'
import React, { useEffect, useRef, useState, useContext } from "react"
import {
    Container,
    SearchInput,
    IconRightArrow,
    IconMagnifyingGlass
} from "./styles"
import { SearchContext } from "../SearchContext"
import { useGetCourseQuery } from "../../redux/services/course/courseAPI"
import { useRouter } from 'next/navigation'
import Swal from 'sweetalert2'

function Search() {
    const { searchTerm, setSearchTerm } = useContext(SearchContext)
    const { data: courses } = useGetCourseQuery()
    const router = useRouter()

    const handleSearch = async () => {
        await setSearchTerm(targetRef.current.value)
    }
    let filteredCourse = (courses ?? []).filter((course) => {
        return course.course_name.toLowerCase().includes(searchTerm?.toLowerCase())
    })

    useEffect(() => {
        if (searchTerm !== '') {
            if (filteredCourse.length > 0) {
                navigateToCourse(filteredCourse[0]?.id)
            } else {
                Swal.fire({
                    icon: 'warning',
                    text: 'No course found with that title',
                })
            }
        }
    }, [searchTerm])

    const navigateToCourse = async (courseId) => {
        router.push(`/course/${courseId}`)
    }
    const targetRef = useRef('')
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const showsearchinput = isHovered || isFocused

    useEffect(() => {
        targetRef.current.value = ""
    }, [showsearchinput])

    return (
      <div className="md:border-solid md:border-l-2 w-auto md:pl-4    border-black">
        <Container
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          $hover={showsearchinput}
        >
          <SearchInput
            $showsearchinput={showsearchinput}
             onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch()
              }
            }}
            onMouseEnter={handleSearch}
            onPointerEnter={handleSearch}
            ref={targetRef}
          />
          {showsearchinput ? (
            <IconRightArrow onClick={handleSearch} />
          ) : (
            <IconMagnifyingGlass />
          )}
        </Container>
      </div>
    )
}

export default Search
