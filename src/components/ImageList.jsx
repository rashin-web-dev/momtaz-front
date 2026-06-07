'use client'
import React, { useRef, useState, useEffect } from "react"

import { useGetGalleryPictureQuery } from "../redux/services/gallery/galleryAPI"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { Autoplay, Pagination, Navigation } from "swiper/modules"

function ImageList() {
  const { data: gallery } = useGetGalleryPictureQuery()

  const swiperRef = useRef(null)
  const [autoplayPaused, setAutoplayPaused] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleMouseEnter = () => {
    setAutoplayPaused(true)
  }

  const handleMouseLeave = () => {
    setAutoplayPaused(false)
  }

  return (
    <div dir="rtl" className="max-w-[80%] m-auto ">
      <>
        <div className=" hidden md:flex justify-between flex-wrap mb-2 !bg-none ">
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
                {gallery &&
                  gallery?.map((image) => (
                    <SwiperSlide key={image.id}>
                      <div
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <img
                          className=" w-[16rem] h-[21rem] !object-fill rounded-lg shadow-lg"
                          alt={image.title}
                          src={image.main_img}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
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
              {gallery &&
                gallery?.map((image) => (
                  <SwiperSlide key={image.id}>
                    <div
                      className="  mx-auto w-[-webkit-fill-available] mr-5 flex justify-center"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <img
                        className=" w-[16rem] h-[21rem] !object-fill rounded-lg shadow-lg"
                        alt={image.title}
                        src={image.main_img}
                      />
                    </div>
                  </SwiperSlide>
                ))}
            </div>
          </Swiper>
        </div>
      </>
    </div>
  );
}

export default ImageList;