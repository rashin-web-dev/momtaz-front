'use client'
import React, { useContext, useEffect, useState, use } from "react"
import { useGetTeacherQuery } from "../../../src/redux/services/teacher/teacherAPI"
import TeacherCard from "../../../src/components/TeacherCard"
import SEO from '../../../src/components/SEO'
import TopHeader from '../../../src/components/TopHeader'
import BaseHeader from '../../../src/components/BaseHeader'
import Footer from '../../../src/components/Footer'

function BranchPage({ params }) {
  const id = use(params).id
  const { data: teachersData } = useGetTeacherQuery()
  const [filteredTeachers, setFilteredTeachers] = useState([])
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (teachersData && id) {
      setValue(Number(id) - 1)
      const filteredTeachersData = teachersData?.filter((teacher) => {
        return teacher?.user?.branch === Number(id)
      })
      setFilteredTeachers(filteredTeachersData)
    }
  }, [teachersData, id])

  const handleChange = (newValue) => {
    setValue(newValue)
    const filteredTeachersData = teachersData?.filter((teacher) => {
      return teacher?.user?.branch === (newValue === 0 ? 1 : 2)
    })
    setFilteredTeachers(filteredTeachersData)
  }

  const branchName = id === '1' ? 'Amsterdam Campu' : 'Berlin Center Campu'

  return (
    <>
      <TopHeader />
      <BaseHeader />
      <div dir="ltr" className="max-w-[90%] m-auto relative h-auto pt-[10rem] mb-32">
        <SEO
          title={`Teachers - ${branchName}`}
          description={`Meet our certified language instructors at Momtaz Academy ${branchName}.`}
          keywords={`language teachers, certified instructors, ${branchName}, Momtaz Academy`}
        />
        <div style={{ width: "100%" }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <button
                onClick={() => handleChange(0)}
                className={`px-6 py-0 h-10 ml-2 my-3 rounded ${value === 0 ? 'bg-grey' : 'bg-gold'}`}
              >
                <span className={`${value === 0 ? 'text-gold font-semibold' : 'text-grey font-semibold'}`}>
                  Amsterdam Campu
                </span>
              </button>
              <button
                onClick={() => handleChange(1)}
                className="px-3 mx-1 my-3 rounded bg-gold"
              >
                <span className={`${value === 1 ? 'text-gold font-semibold' : 'text-grey font-semibold'}`}>
                  Berlin Center Campu
                </span>
              </button>
            </div>
            <div dir="ltr" className="pb-16 m-auto w-full overflow-hidden flex flex-wrap gap-16 justify-center">
              {filteredTeachers?.map(
                (filterteacher) =>
                  filterteacher.user.main_img && (
                    <div
                      key={filterteacher.id}
                      className="flex pt-16 flex-wrap justify-between min-w-[10rem] gap-16 mb-4"
                    >
                      <TeacherCard teacher={filterteacher} />
                    </div>
                  )
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default BranchPage

export const dynamic = 'force-dynamic'
export const ssr = false
