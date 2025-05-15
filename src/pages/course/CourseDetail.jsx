import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useGetCourseQuery } from "../../redux/services/course/courseAPI";
import { Flip } from "react-reveal";
import { BiSolidLeftArrow } from "react-icons/bi";
import { MdLanguage } from "react-icons/md";
import { Bounce } from "react-reveal";
import { BsPersonLinesFill } from "react-icons/bs";
import { GiGraduateCap } from "react-icons/gi";
import SEO from '../../components/SEO';

function CourseDetail() {
  const [currentTime, setCurrentTime] = useState(new Date().getTime());
  const [text, setText] = React.useState([]);

  const [course, setCourse] = useState(null);
  const { data } = useGetCourseQuery();
  const { id } = useParams();
  const activeIndex = Math.floor(
    (currentTime / 2000) % (course?.book?.length || 1)
  );

  useEffect(() => {
    if (data) {
      const current_course = data?.find((course) => course.id === Number(id));
      setCourse(current_course);
      setText(current_course.more_information);
    }
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime());
    }, 2000); // Change image every 2 seconds
    return () => clearInterval(interval);
  }, [data, id]);

  const informationParts = course?.more_information.split("-");

  const courseSchema = course ? {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.title,
    "description": course.description,
    "provider": {
      "@type": "Organization",
      "name": "مؤسسه آموزشی سرای هفت سخن ممتازان",
      "sameAs": "https://www.momtaz-academy.ir",
      "logo": "https://www.momtaz-academy.ir/media/logo/light_logo.png"
    },
    "educationalLevel": course.level,
    "timeToComplete": course.duration,
    "courseCode": course.code,
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": course.mode,
      "instructor": {
        "@type": "Person",
        "name": course.instructor
      }
    },
    "location": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "اهواز",
        "addressRegion": "خوزستان",
        "addressCountry": "IR"
      }
    },
    "offers": {
      "@type": "Offer",
      "category": "Language Education",
      "availability": "https://schema.org/InStock"
    }
  } : null;

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] pt-[6rem] sm:pt-[8rem] md:pt-[11rem]">
      <SEO
        title={course?.title || "دوره آموزشی"}
        description={course?.description || "دوره‌های تخصصی زبان انگلیسی در آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور"}
        keywords={`${course?.title}, دوره آموزشی زبان, ${course?.level}, آموزشگاه زبان ممتاز اهواز, آموزش زبان انگلیسی اهواز`}
        ogImage={course?.image || "https://www.momtaz-academy.ir/media/logo/light_logo.png"}
        schema={courseSchema}
        canonicalUrl={`https://www.momtaz-academy.ir/course/${course?.id}`}
      />
      <div
        dir="rtl"
        className="max-w-[80%] m-auto relative top-[6.7rem] h-auto  pt-8 mb-32"
      >
        {console.log(course)}
        <div className="flex justify-between flex-wrap">
          <div>
            <Bounce top>
              <div className=" flex gap-1 mb-8 md:mt-10 items-baseline">
                <h4 className="text-2xl font-bold  ">{course?.course_name}</h4>
                <BiSolidLeftArrow />
              </div>
            </Bounce>
            <div className=" mb-5 text-lg  flex gap-5 flex-wrap md:gap-16 font-bold child:mb-2 child:flex child:flex-col child:items-center ">
              <Bounce right cascade>
                <div>
                  <div className=" flex  gap-1  items-start ">
                    <MdLanguage />
                    <h3>زبان</h3>
                  </div>
                  <h4 className="text-gold ">
                    {course?.language?.language_name}
                  </h4>
                </div>
                <div>
                  <div className=" flex gap-1  items-start ">
                    <GiGraduateCap size={20} />
                    <h3>تعداد زبان آموران</h3>
                  </div>

                  <h4 className=" text-gold">{course?.students}</h4>
                </div>
                <div>
                  <div className=" flex gap-1  items-start ">
                    <BsPersonLinesFill />
                    <h3>رده سنی</h3>
                  </div>

                  <h4 className="text-gold ">
                    {course?.level === "child" ? (
                      <div className=" inline">کودک</div>
                    ) : course?.level === "adult" ? (
                      <div className=" inline ">بزرگسال</div>
                    ) : (
                      <div className="  inline ">نوجوان</div>
                    )}
                  </h4>
                </div>
              </Bounce>
            </div>
          </div>

          <div>
            <div className="image-container  w-[15rem] h-[18.2rem]  rounded-sm m-auto sm:m-0  flex">
              {course?.book?.map((book, index) => (
                <div
                  key={book.id}
                  className={`image-wrapper shadow-md  ${
                    index === activeIndex ? "active" : ""
                  }`}
                >
                  <Flip right when={index === activeIndex}>
                    <img
                      className=" m-auto sm:m-0 w-[15rem] h-[18.2rem] rounded-sm "
                      src={book.book_img}
                      alt="book"
                    />
                  </Flip>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full ">
          <div dir="rtl" className="">
            <div className="mt-5 text-justify text-md leading-8 text-text_grey">
              {informationParts?.map((part, index) => (
                <span
                  key={index}
                  className={` w-full block !font-Yekan-Bakh-bold text-[1rem] `}
                >
                  {part}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
