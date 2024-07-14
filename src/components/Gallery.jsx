import React, { useRef } from "react";
import {
  useGetPictureQuery,
  useGetmobilePictureQuery,
} from "../redux/services/gallery/galleryAPI";
// import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";
import LoadingScreen from "../LoadingScreen";
import { LazyLoadImage } from "react-lazy-load-image-component";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// import './style.css'
// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Gallery = () => {
  const {
    data: DesktopGallery,
  } = useGetPictureQuery();

  const {
    data: MobileGallery,
    isLoading,
  } = useGetmobilePictureQuery();

 
  // const container = useRef(null);


  return (
    <>
      <LoadingScreen show={isLoading} />
      {window.innerWidth >= 760 ? (
        <div className=" bg-transparent  overflow-hidden h-[70vh] sm:h-screen w-full  z-0 relative top-[-1.5rem]">
          {isLoading ? (
            <Box className="h-[70vh] sm:h-screen   w-full">
              <Skeleton variant="rectangular" width={210} height={118} />
            </Box>
          ) : (
            // <Carousel
            //   showArrows={false}
            //   showStatus={false}
            //   showThumbs={false}
            //   autoPlay={true}
            //   infiniteLoop={true}
            //   stopOnHover={false}
            //   axis="vertical"
            //   animationHandler="fade"
            // >
            //   {DesktopGallery?.map(
            //     (src, index) => (
            //       <div key={src.id}>
            //         <LazyLoadImage
            //           ref={container}
            //           key={index}
            //           className=" h-[70vh] sm:h-screen   w-full"
            //           src={`${src.main_img}`}
            //           alt={`Gallery ${index}`}
            //           // placeholderSrc={preloadedImages[index] || "placeholder.png"}
            //         />
            //       </div>
            //     )
            //   )}
            // </Carousel>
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
              {MobileGallery?.map((src, index) => (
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
