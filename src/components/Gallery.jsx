import React, {useEffect, useState} from "react";
import { useGetPictureQuery } from "../redux/services/gallery/galleryAPI";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";
import LoadingScreen from "../LoadingScreen"
import { LazyLoadImage } from "react-lazy-load-image-component";
const Gallery = () => {
  const { data: gallery, isError, error, isLoading } = useGetPictureQuery();
  console.log(gallery);
  // if (isLoading) {
  //     return (
  //         <Box sx={{ width: '100%' }}>
  //             <LinearProgress />
  //         </Box>
  //     );

  // }
  // if (isError) {

  //     return <div>Error: {error.message}{console.log(error.status)}{console.log(gallery)}</div>

  // }
  // const [preloadedImages, setPreloadedImages] = useState([]);
  // useEffect(() => {
  //   const preload = async () => {
  //     const promises = gallery.map((src) => preloadImage(src));
  //     const images = await Promise.all(promises);
  //     setPreloadedImages(images);
  //   };

  //   preload();
  // }, [gallery]);

  return (
    <>
      <LoadingScreen show={isLoading} />
      <div className=" bg-transparent  overflow-hidden h-[70vh] sm:h-screen w-full  z-0 relative top-[-1.5rem]">
        {!gallery ? (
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
            {gallery?.map((src, index) => (
              <div key={src.id}>
                <LazyLoadImage
                  key={index}
                  className=" h-[70vh] sm:h-screen   w-full"
                  src={`${src.main_img}`}
                  alt={`Gallery ${index}`}
                  // placeholderSrc={preloadedImages[index] || "placeholder.png"}
                />
              </div>
            ))}
          </Carousel>
        )}
      </div>
    </>
  );
};

export default Gallery;
