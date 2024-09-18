import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Gallery from "./Gallery";
import ScrollToTopButton from "./ScrollToTopButton";
import CourseListIndex from "../pages/course/CourseListIndex";
import TeacherListIndex from "../pages/teacher/TeacherListIndex";
import Info from "./Info";
import LearnVideoIndex from "../pages/learnVideo/LearnVideoIndex";
import StudentVideoIndex from "../pages/studentVideo/StudentVideoIndex";
import IndexAbout from "../pages/about/IndexAbout";
import SchoolVideoIndex from "../pages/SchoolVideo/SchoolVideoIndex";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import ImageList from "./ImageList";
import { RiGalleryFill } from "react-icons/ri";
import { GiProgression } from "react-icons/gi";
import { FaBookOpenReader } from "react-icons/fa6";
import { Link } from "react-router-dom";



// const Gallery = React.lazy(() => import('./Gallery'));

// https://virgool.io/@abbas.habibnejad/%D9%BE%DB%8C%D8%A7%D8%AF%D9%87%D8%B3%D8%A7%D8%B2%DB%8C-%D9%86%D9%82%D8%B4%D9%87-map-%D8%A8%D8%B1-%D8%B1%D9%88%DB%8C-%D9%BE%D8%B1%D9%88%DA%98%D9%87%D9%87%D8%A7%DB%8C-%D8%A8%D8%B1-%D9%BE%D8%A7%DB%8C%D9%87-react-jhukiscr4s0o

function Index() {
  return (
    <div dir="rtl" className="">
      {/* <Suspense fallback={<div className=' h-screen bg-gold w-full'>Loading ... </div>}> */}
      <Gallery />
      {/* </Suspense> */}

      <div className="max-w-[80%] m-auto relative">
        <Info />
        <IndexAbout />
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <GiProgression />
            <div>دوره های فعال اکادمی ممتاز</div>
          </div>
          <div>
            <Link to={`/courses`}>مشاهده همه</Link>
          </div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>

      <CourseListIndex />
      <div className="max-w-[80%] m-auto relative">
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <FaBookOpenReader />
            <div>اساتید ما</div>
          </div>
          <div></div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>
      <TeacherListIndex />
      <div className="max-w-[80%] m-auto relative">
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <RiGalleryFill />
            <div>گالری </div>
          </div>
          <div></div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>
      <ImageList />

      <LearnVideoIndex />

      <StudentVideoIndex />
      <SchoolVideoIndex />

      <ScrollToTopButton />
    </div>
  );
}
export default Index;
