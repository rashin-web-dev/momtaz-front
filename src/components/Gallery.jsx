import React from "react";
import { useGetPictureQuery } from "../redux/services/gallery/galleryAPI";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";
import LoadingScreen from "../LoadingScreen"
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
          {gallery?.map((image) => (
            <div key={image.id}>
              <img
                className=" h-[70vh] sm:h-screen   w-full"
                src={`${image.main_img}`}
                alt="img"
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
