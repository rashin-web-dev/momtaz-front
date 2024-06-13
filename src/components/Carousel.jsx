import React from "react";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
 import 'swiper/swiper-bundle.css';

import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Pagination, Navigation, Autoplay } from "swiper/modules";

const Carousel = () => {


    return (
    <div dir="ltr" id="technologies">
        <Box
        maxWidth={{ sm: 720, md: 1236 }}
        width={1}
        margin="0 auto"
        paddingX={3}
        paddingY={{ xs: 4, sm: 6, md: 8 }}
        >
        <Box>

            <div className=" pb-32">
            {/* <!-- progress --> */}
            <div>
                <div className="flex justify-between flex-wrap h-screen">
                <div className="w-56   ">
                    <Swiper
                    style={{
                      // "--swiper-navigation-color": "#000",
                    "--swiper-navigation-size": "20px",
                    }}
                    slidesPerView={1}
                    spaceBetween={30}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        }}
                    // direction={'vertical'}
                    loop={true}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={false}
                    modules={[Pagination, Navigation, Autoplay]}
                    className="mySwiper"
                    >
                    
                        <SwiperSlide >
                            <div >
                            <img className='h-56     w-56' src={`https://media.momtaz-academy.ir/books/a.jpg`} alt='info' />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div >
                        {/* item6 */}
                            <img className='h-56     w-56' src={`https://media.momtaz-academy.ir/books/first1.jpg`} alt='info' />
                            {/* <img className='h-96 cursor-pointer' src={`https://momtaz-academy.ir${data.main_img}`} alt='info' /> */}
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div >
                        {/* item6 */}
                            <img className='h-56     w-56' src={`https://media.momtaz-academy.ir/books/a.jpg`} alt='info' />
                            {/* <img className='h-96 cursor-pointer' src={`https://momtaz-academy.ir${data.main_img}`} alt='info' /> */}
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div >
                        {/* item6 */}
                            <img className='h-56     w-56' src={`https://media.momtaz-academy.ir/books/a.jpg`} alt='info' />
                            {/* <img className='h-96 cursor-pointer' src={`https://momtaz-academy.ir${data.main_img}`} alt='info' /> */}
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div >
                        {/* item6 */}
                            <img className='h-56     w-56' src={`https://media.momtaz-academy.ir/books/a.jpg`} alt='info' />
                            {/* <img className='h-96 cursor-pointer' src={`https://momtaz-academy.ir${data.main_img}`} alt='info' /> */}
                            </div>
                        </SwiperSlide>
                    
                    </Swiper>
                </div>
                </div>
            </div>
            </div>
        </Box>
    </Box>
    <Divider />
    </div>
    );
};

export default Carousel;
