'use client'
import React, { use } from "react"
import { useGetTeacherQuery } from "../../../src/redux/services/teacher/teacherAPI"
import { BiSolidLeftArrow } from "react-icons/bi"
import { MdLanguage } from "react-icons/md"
import { FaMapSigns } from "react-icons/fa"
import { DefaultPlayer as Video } from "react-html5video"
import "react-html5video/dist/styles.css"
import { BsPersonLinesFill } from "react-icons/bs"
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'

function TeacherDetail({ params }) {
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

  const { data } = useGetTeacherQuery()
  const slug = use(params).slug
  const teacher = data?.find((teacher) => teacher.slug === slug)

  return (
    <>
      <TopHeader />
      <BaseHeader />
      <div
        dir="ltr"
        className="max-w-[80%] m-auto relative top-[6.7rem] h-auto  pt-8 mb-32"
      >
        <div className="flex justify-between flex-wrap">
          <div>
            <div className=" image w-[10rem] h-[10rem] rounded-md shadow-lg mb-2 md:mb-0 ">
              <img
                className=" object-fill w-full  p-1  bg-gold rounded-md "
                src={teacher?.user?.main_img}
                alt="Teacher"
              />
            </div>
            <div >
              <div className=" flex mb-8 justify-start gap-1 md:mt-10 text-lg  items-baseline">
                <h4 className="text-2xl font-bold ">{teacher?.user?.name}</h4>
                <h4 className="text-2xl font-bold ">{teacher?.user?.family}</h4>
                <BiSolidLeftArrow />
              </div>
            </div>
            <div className=" mb-5 text-lg  flex gap-5 flex-wrap md:gap-16 font-bold child:mb-2 child:flex child:flex-col child:items-center ">
              <div >
                <div>
                  <div className=" flex  gap-1  items-start ">
                    <MdLanguage />
                    <h3>Languages</h3>
                  </div>
                  <h4 className="text-gold ">
                    {teacher?.language?.map((lang) => (
                      <div className=" inline mr-1">{lang.language_name}</div>
                    ))}
                  </h4>
                </div>
                <div>
                  <div className=" flex gap-1  items-start ">
                    <FaMapSigns size={20} />
                    <h3>Branch</h3>
                  </div>

                  <h4 className=" text-gold">{branch(teacher?.user?.branch)}</h4>
                </div>
                <div>
                  <div className=" flex gap-1  items-start ">
                    <BsPersonLinesFill />
                    <h3>Age Groups</h3>
                  </div>

                  <h4 className="text-gold ">
                    {teacher?.level?.map((type) => (
                      <div className=" inline mr-1 ">{levelType(type)}</div>
                    ))}
                  </h4>
                </div>
              </div>
            </div>
          </div>
          {teacher?.main_video && (
            <Video
              width="100%"
              height="100%"
              className="!h-[21rem] !w-[15rem]  rounded-lg object-fill shadow-md"
              loop
              controls={[
                "PlayPause",
                "Seek",
                "Time",
                "Volume",
                "Fullscreen",
              ]}
              onCanPlayThrough={() => {}}
            >
              <source src={teacher?.main_video} type="video/mp4" />
              <track
                width="100%"
                height="100%"
                className="!h-[21rem] !w-[15rem] rounded-lg object-fill shadow-md"
                label="English"
                kind="subtitles"
                srcLang="en"
                src={teacher?.main_video}
                default
              />
            </Video>
          )}
        </div>
        <div className="w-full !font-Yekan-Bakh-bold ">
          <div className=" mt-5 md:mt-0">
            {teacher?.Skills && (
              <div>
                <h3 className="text-secondary-900 text-sm">Skills:</h3>
                <div className=" mb-5 text-justify leading-5 text-text_grey text-[1rem] ">
                  {teacher?.Skills}
                </div>
              </div>
            )}
            {teacher?.work_experience && (
              <div>
                <h3 className="text-secondary-900">Experience:</h3>
                <div className=" mb-5 text-justify  text-[1rem] leading-5 text-text_grey ">
                  {teacher?.work_experience}
                </div>
              </div>
            )}

            {teacher?.education && (
              <div>
                <h3 className="text-secondary-900">Education:</h3>
                <div className=" mb-5 text-justify  text-[1rem] leading-5 text-text_grey ">
                  {teacher?.education}
                </div>
              </div>
            )}
            {teacher?.more_information && (
              <div>
                <h3 className="text-secondary-900">More Information:</h3>
                <div className=" mb-5 text-justify  text-[1rem] leading-5 text-text_grey ">
                  {teacher?.more_information}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default TeacherDetail

export const dynamic = 'force-dynamic'
export const ssr = false
