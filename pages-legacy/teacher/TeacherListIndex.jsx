/* eslint-disable no-unused-vars */
import React, {useState, useRef} from "react";
// import { useGetteacherQuery } from "../../redux/services/teacher/teacherAPI";
import { useGetTeacherQuery } from "../../redux/services/teacher/teacherAPI";
import TeacherCard from "../../src/components/TeacherCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';


function TeacherListIndex() {
    const { data: teachersData } = useGetTeacherQuery();
    console.log(teachersData);
    const swiperRef = useRef(null);

    const [autoplayPaused, setAutoplayPaused] = useState(false);

    const handleMouseEnter = () => {
        setAutoplayPaused(true);
    };

    const handleMouseLeave = () => {
        setAutoplayPaused(false);
    };

    return (
      <>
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
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
            >
              <div
                dir="rtl"
                className="  w-full overflow-hidden flex flex-wrap justify-center "
              >
                {teachersData &&
                  teachersData?.map(
                    (teacher) =>
                      teacher?.user?.main_img && (
                        <SwiperSlide key={teacher.id}>
                          <div
                            // className="flex flex-wrap justify-between min-w-[10rem] gap-2 pt-[6.5rem]"
                            className=" pt-[6.5rem]"
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                          >
                            <TeacherCard teacher={teacher} />{" "}
                            {/* Make sure to pass the teacher object as a prop */}
                          </div>
                        </SwiperSlide>
                      )
                  )}
              </div>
            </Swiper>
          </div>
        </div>
        <div className=" md:hidden">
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
              {teachersData &&
                teachersData?.map(
                  (teacher) =>
                    teacher?.user?.main_img && (
                      <SwiperSlide key={teacher.id}>
                        <div
                          // className="flex flex-wrap justify-between min-w-[10rem] gap-2 pt-[6.5rem]"
                          className=" pt-[6.5rem] mx-auto w-[-webkit-fill-available] mr-5 flex justify-center"
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        >
                          <TeacherCard teacher={teacher} />{" "}
                          {/* Make sure to pass the teacher object as a prop */}
                        </div>
                      </SwiperSlide>
                    )
                )}
            </div>
          </Swiper>
        </div>
      </>
    );
}

export default TeacherListIndex;

