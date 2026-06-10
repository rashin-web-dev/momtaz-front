/* eslint-disable no-unused-vars */
import React, {useState, useRef} from "react";
import { useGetCourseQuery } from "../../redux/services/course/courseAPI";
import CourseCard from "../../src/components/courses/CourseCard";
import SEO from '../../src/components/SEO';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

function CourseListIndex() {
    const { data: coursesData } = useGetCourseQuery();
    const swiperRef = useRef(null);

    const [autoplayPaused, setAutoplayPaused] = useState(false);

    const handleMouseEnter = () => {
        setAutoplayPaused(true);
    };

    const handleMouseLeave = () => {
        setAutoplayPaused(false);
    };

    const courseListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": coursesData?.map((course, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
                "@type": "Course",
                "name": course.title,
                "description": course.description,
                "provider": {
                    "@type": "Organization",
                    "name": "مؤسسه آموزشی سرای هفت سخن ممتازان",
                    "sameAs": "https://www.momtaz-academy.ir",
                    "logo": "https://www.momtaz-academy.ir/media/logo/light_logo.png"
                },
                "location": {
                    "@type": "Place",
                    "address": {
                        "@type": "PostalAddress",
                        "addressLocality": "اهواز",
                        "addressRegion": "خوزستان",
                        "addressCountry": "IR"
                    }
                }
            }
        })) || []
    };

    return (
      <>
        <SEO
          title="دوره‌های آموزشی زبان انگلیسی"
          description="دوره‌های تخصصی زبان انگلیسی در آموزشگاه زبان ممتاز اهواز با مدیریت صادق حسین‌پور. دوره‌های ویژه کودکان، نوجوانان و بزرگسالان با متدهای نوین آموزشی."
          keywords="دوره‌های آموزشی زبان, آموزش زبان انگلیسی اهواز, دوره‌های تخصصی زبان, آموزشگاه زبان ممتاز اهواز, صادق حسین‌پور"
          ogImage="https://www.momtaz-academy.ir/media/images/courses-banner.jpg"
          schema={courseListSchema}
          canonicalUrl="https://www.momtaz-academy.ir/courses"
        />
        <div className=" hidden md:flex justify-between flex-wrap mb-2 !bg-none py-3">
          <div className="w-full   ">
            <Swiper
              spaceBetween={30}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                swiper.autoplay.start();
              }}
              onSlideChange={() => {
                const swiper = swiperRef.current;
                if (swiper) {
                  if (autoplayPaused) {
                    swiper.autoplay.stop();
                  } else {
                    swiper.autoplay.start();
                  }
                }
              }}
              pagination={{
                clickable: true,
              }}
              navigation={true}
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper"
              breakpoints={{
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
            >
              <div
                dir="rtl"
                className=" m-auto w-full overflow-hidden flex flex-wrap "
              >
                {coursesData &&
                  coursesData?.map((course) => (
                    <SwiperSlide key={course.id}>
                      <div
                        className="flex flex-wrap justify-between min-w-[10rem] gap-2"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <CourseCard course={course} />
                      </div>
                    </SwiperSlide>
                  ))}
              </div>
            </Swiper>
          </div>
        </div>
        <div className="md:hidden">
          <Swiper
            spaceBetween={0}
            centeredSlides={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <div
              dir="rtl"
              className="  w-full overflow-hidden flex flex-wrap justify-center items-center "
            >
              {coursesData &&
                coursesData?.map((course) => (
                  <SwiperSlide key={course.id}>
                    <div
                      // className="flex flex-wrap justify-between min-w-[10rem] gap-2 pt-[6.5rem]"
                      className="  mx-auto w-[-webkit-fill-available] mr-5 flex justify-center"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <CourseCard course={course} />
                      {/* Make sure to pass the teacher object as a prop */}
                    </div>
                  </SwiperSlide>
                ))}
            </div>
          </Swiper>
        </div>
      </>
    );
}

export default CourseListIndex;

