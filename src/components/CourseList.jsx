'use client'
import { useGetCourseQuery } from "../redux/services/course/courseAPI"
import CourseCard from "./courses/CourseCard"

function CourseList() {
    const { data: coursesData } = useGetCourseQuery()

    if (!coursesData) return null

    return (
      <div
        dir="rtl"
        className="max-w-[80%] m-auto relative top-[6.7rem] h-auto  mt-8 mb-32 "
      >
        <div
          dir="rtl"
          className=" m-auto w-full overflow-hidden flex flex-wrap gap-4 justify-center "
        >
          <div>
            {Array.isArray(coursesData) &&
              coursesData
                .map((filterCourse) => (
                  <div className="flex flex-wrap justify-between min-w-[10rem] gap-2 mb-4" key={filterCourse.id}>
                    <CourseCard course={filterCourse} />
                  </div>
                ))}
          </div>
        </div>
      </div>
    )
}

export default CourseList

export const dynamic = 'force-dynamic'
export const ssr = false