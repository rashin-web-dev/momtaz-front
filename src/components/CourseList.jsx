import React from "react";
import { useGetCourseQuery } from "../redux/services/course/courseAPI";
import CourseCard from "../pages/course/CourseCard";
// import { useParams } from 'react-router-dom';
// import { Bounce } from "react-reveal";
import { JackInTheBox } from "react-awesome-reveal";
import { Helmet } from "react-helmet";



function CourseList() {
    // const { type } = useParams();
    const { data: coursesData,  } = useGetCourseQuery();

    return (
      <div
        dir="rtl"
        className="max-w-[80%] m-auto relative top-[6.7rem] h-auto  mt-8 mb-32 "
      >
        <Helmet>
          <title>آموزشگاه زبان ممتاز | دوره ها </title>
        </Helmet>
        <div
          dir="rtl"
          className=" m-auto w-full overflow-hidden flex flex-wrap gap-4 justify-center "
        >
          <JackInTheBox right cascade damping={0.001} triggerOnce>
            {/* {coursesData && Array.isArray(coursesData) && coursesData
                .filter((course) => course?.level === type)
                .map((filterCourse) => (
                    <div className="flex flex-wrap justify-between min-w-[10rem] gap-2 mb-4">
                        <CourseCard course={filterCourse} />
                    </div>
                ))} */}
            {coursesData &&
              Array.isArray(coursesData) &&
              coursesData
                // .filter((course) => course?.level === type)
                .map((filterCourse) => (
                  <div className="flex flex-wrap justify-between min-w-[10rem] gap-2 mb-4">
                    <CourseCard course={filterCourse} />
                  </div>
                ))}
          </JackInTheBox>
        </div>
      </div>
    );
}

export default CourseList;