'use client';

import React, { useState, useEffect } from "react";
import {
  useGetPictureQuery,
  useGetmobilePictureQuery,
} from "../redux/services/gallery/galleryAPI";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";
import LoadingScreen from "../LoadingScreen";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Gallery = () => {
  const { data: DesktopGallery, isLoading } = useGetPictureQuery();

  // const {
  //   data: MobileGallery,
  //   isLoading,
  // } = useGetmobilePictureQuery();

 
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 760);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (!mounted) return null;



  return (
    <>
      <LoadingScreen show={isLoading} />
      {!isMobile ? (
        <div className=" bg-transparent  overflow-hidden h-[70vh] sm:h-screen w-full  z-0 relative top-[-1.5rem]">
          {isLoading ? (
            <Box className="h-[70vh] sm:h-screen   w-full">
              <Skeleton variant="rectangular" width={210} height={118} />
            </Box>
          ) : (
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
              {DesktopGallery?.map((src, index) => (
                <SwiperSlide>
                  <div key={src.id}>
                    <LazyLoadImage
                      // ref={container}
                      key={index}
                      className=" h-[70vh] sm:h-screen   !object-fill w-[-webkit-fill-available]"
                      src={`${src.main_img}`}
                      alt={`Gallery ${index}`}
                      // placeholderSrc={preloadedImages[index] || "placeholder.png"}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      ) : (
        <div className=" bg-transparent  overflow-hidden h-[70vh] sm:h-screen w-full  z-0 relative top-[-1.5rem]">
          {isLoading ? (
            <Box className="h-[70vh] sm:h-screen   w-full">
              <Skeleton variant="rectangular" width={210} height={118} />
            </Box>
          ) : (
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
              {DesktopGallery?.map((src, index) => (
                <SwiperSlide>
                  <LazyLoadImage
                    // ref={container}
                    key={src.id}
                    className=" h-[70vh] sm:h-screen !object-fill w-[-webkit-fill-available]"
                    src={`${src.main_img}`}
                    alt={`Gallery ${index}`}
                    // placeholderSrc={preloadedImages[index] || "placeholder.png"}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      )}
    </>
  );
};

export default Gallery;
