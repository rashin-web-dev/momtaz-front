'use client'
import React, { useState, useEffect } from "react"
import Link from 'next/link'
import { Button } from "@mui/material"

const CourseCard = ({ course }) => {
  const [currentTime, setCurrentTime] = useState(new Date().getTime())

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime())
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const activeIndex = Math.floor(
    (currentTime / 2000) % (course?.book?.length || 1)
  )

  const levelLabel = () => {
    if (course?.level === "child") return "Kids"
    if (course?.level === "adult") return "Adults"
    return "Teens"
  }

  return (
    <div
      dir="ltr"
      className=" relative h-auto w-[16rem] sm:w-[18rem] m-auto lg:w-[23.3rem]  shadow-lg p-5 hover:-translate-y-1 rounded-md bg-[white]"
    >
      <div className=" child:pt-1 child:pb-3 child:text-center text-white">
        <div className=" child:pt-1 child:pb-4 font-vazir-Light text-sm child:text-center child:ribbon text-white">
          <div className="child:pt-1 child:pb-4 font-vazir-Light text-sm child:text-center child:ribbon text-white">
            <div
              className={`${
                course?.level === "child"
                  ? "w-20 ribbon  font-semibold "
                  : course?.level === "adult"
                    ? "w-28 ribbon font-semibold "
                    : "w-24 ribbon font-semibold "
              }`}
            >
              {levelLabel()}
            </div>
          </div>
        </div>
      </div>

      <div className="">
        <div className="flex justify-between">
          <h4 className="text-[1.2rem]  font-bold  text-left">
            {course.course_name}
          </h4>
          <div className="image-container w-[6.5rem] h-[9.1rem] rounded-sm flex">
            {course?.book?.map((book, index) => (
              <div
                key={book.id}
                className={`image-wrapper ${
                  index === activeIndex ? "active" : ""
                }`}
              >
                <div>
                  <img
                    className="w-[7rem] h-[8rem] rounded-sm"
                    src={book.book_img}
                    alt="Course cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="w-full">
            <div className="">
              <div className=" text-grey overflow-ellipsis text-justify overflow-hidden text-sm  h-24">
                {course.more_information}
              </div>
              ...
            </div>
          </div>
          <Link href={`/course/${course.id}`}>
            <Button className="!bg-[#BF953F]  !font-vazir-Light !font-bold w-full" variant="contained">Learn More</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
