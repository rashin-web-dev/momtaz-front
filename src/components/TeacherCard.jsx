'use client'
import React from 'react'
import Link from 'next/link'

const TeacherCard = ({ teacher }) => {
  const levelType = (type) => {
    switch (type) {
      case "child":
        return "Kids"
      case "teenager":
        return "Teens"
      case "adult":
        return "Adults"
      default:
        break
    }
  }
  const branch = (type) => {
    switch (type) {
      case 1:
        return "Kian Shahr"
      case 2:
        return "Komple"
      default:
        break
    }
  }

  return (
    <div
      dir="ltr"
      className="card relative w-[16rem] h-[9rem] flex flex-col justify-between  shadow-lg   rounded-md bg-[white]"
    >
      <Link href={`/teacher/${teacher.slug}`}>
        <div className=" text-secondary-900 card-name w-max font-vazir-Bold flex  hover:drop-shadow-xl justify-start gap-1 pt-2 mr-2 relative -top-8">
          <h4 className="text-md  font-bold  text-left">
            {teacher?.user?.name}
          </h4>
          <h4 className="text-md  font-bold  text-left">
            {teacher?.user?.family}
          </h4>
        </div>
      </Link>
      <div className=" image w-[8rem] h-[9rem] rounded-md flex relative -top-20 left-32">
        <img
          className=" object-fill rounded-full shadow-lg p-1 bg-grey"
          src={teacher?.user?.main_img}
          alt="Teacher"
        />
      </div>
      <div className=" flex justify-between">
        <div>
          {teacher?.level.map((type) => (
            <div
              className={`child:pt-1 child:pb-3 child:text-center text-white`}
            >
              <div
                className={`child:pt-1 child:pb-4 font-vazir-Light text-sm child:text-center child:ribbon text-white`}
              >
                <div
                  className={`${
                    type === "child"
                      ? "w-20 !top-[9px]"
                      : type === "teenager"
                        ? "w-24 !top-[55px]"
                        : type === "adult"
                          ? "w-28 !top-[101px]"
                          : ""
                  } ribbon font-semibold`}
                >
                  {levelType(type)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="card-branch  font-vazir-Bold text-sm  text-center font-bold text-grey">
          <h4 className="right-16 -top-20 relative ">Branch</h4>
          <h4 className=" right-6 -top-20 relative">
            {branch(teacher?.user?.branch)}
          </h4>
        </div>
      </div>

      <div className="details left-[6rem] w-12 ">
        <div className="group w-[15rem] transition-all group-hover:mr-10 relative top-[4.2rem] left-[1rem] flex cursor-pointer items-center justify-center rounded-sm text-grey  hover:drop-shadow-lg px-6 sm:py-2  ">
          <div className="group flex w-full items-center font-vazir-Bold text-sm justify-center rounded-sm py-1 text-center font-bold">
            <Link href={`/teacher/${teacher.slug}`}>View Profile</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeacherCard
