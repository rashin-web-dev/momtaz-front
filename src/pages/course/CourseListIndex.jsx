/* eslint-disable no-unused-vars */
import React, {useState, useRef} from "react";
import { useGetCourseQuery } from "../../redux/services/course/courseAPI";
import CourseCard from "./CourseCard";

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

    return (
    <div className="flex justify-between flex-wrap mb-2 !bg-none py-3">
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
        <div dir="rtl" className=" m-auto w-full overflow-hidden flex flex-wrap ">

            {coursesData && coursesData?.map((course) => (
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
    );
}

export default CourseListIndex;

