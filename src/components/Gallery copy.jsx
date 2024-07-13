import React, { useEffect, useState, useRef } from "react";
import {
  useGetPictureQuery,
  useGetmobilePictureQuery,
} from "../redux/services/gallery/galleryAPI";
import { Carousel } from "react-responsive-carousel";
// import { Carousel } from "flowbite-react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";
import LoadingScreen from "../LoadingScreen";
import { LazyLoadImage } from "react-lazy-load-image-component";
const Gallery = () => {
  const {
    data: DesktopGallery,
  } = useGetPictureQuery();

  const {
    data: MobileGallery,
    isError,
    error,
    isLoading,
  } = useGetmobilePictureQuery();

 
  const container = useRef(null);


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
            <Carousel
              showArrows={false}
              showStatus={false}
              showThumbs={false}
              autoPlay={true}
              infiniteLoop={true}
              stopOnHover={false}
              axis="vertical"
              animationHandler="fade"
            >
              {DesktopGallery?.map(
                (src, index) => (
                  <div key={src.id}>
                    <LazyLoadImage
                      ref={container}
                      key={index}
                      className=" h-[70vh] sm:h-screen   w-full"
                      src={`${src.main_img}`}
                      alt={`Gallery ${index}`}
                      // placeholderSrc={preloadedImages[index] || "placeholder.png"}
                    />
                  </div>
                )
              )}
            </Carousel>
          )}
        </div>
      ) : (
        <div className=" bg-transparent  overflow-hidden h-[70vh] sm:h-screen w-full  z-0 relative top-[-1.5rem]">
          {isLoading ? (
            <Box className="h-[70vh] sm:h-screen   w-full">
              <Skeleton variant="rectangular" width={210} height={118} />
            </Box>
          ) : (
            <Carousel
              showArrows={false}
              showStatus={false}
              showThumbs={false}
              autoPlay={true}
              infiniteLoop={true}
              stopOnHover={false}
              axis="vertical"
              animationHandler="fade"
            >
              {MobileGallery?.map(
                (src, index) => (
                  <div key={src.id}>
                    <LazyLoadImage
                      ref={container}
                      key={index}
                      className=" h-[70vh] sm:h-screen   w-full"
                      src={`${src.main_img}`}
                      alt={`Gallery ${index}`}
                      // placeholderSrc={preloadedImages[index] || "placeholder.png"}
                    />
                  </div>
                )
              )}
            </Carousel>
          )}
        </div>
      )}
    </>
  );
};

export default Gallery;
