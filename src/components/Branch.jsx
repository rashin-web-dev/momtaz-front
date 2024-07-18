import React from 'react';
import { useGetBranchQuery } from '../redux/services/education/educationAPI';
import { FaMapSigns } from "react-icons/fa";
import { Fade, Zoom, Slide } from "react-awesome-reveal";
import { Helmet } from "react-helmet";

import VideoPlayer from './VideoPlayer';

function Branch() {
     const { data } = useGetBranchQuery();
     return (
       <>
         <div
           dir="rtl"
           className=" text-center flex pt-[11rem] mx-auto items-start justify-between max-w-[87%] flex-wrap"
         >
           <Helmet>
             <title>آموزشگاه زبان ممتاز | معرفی </title>
           </Helmet>
           <div className="max-w-[24rem] mt-4">
             <VideoPlayer />
           </div>
           <div className="lg:w-[40%] mx-auto justify-center">
             <div className=" mt-10 sm:mt-0  !text-secondary-900">
               <Zoom cascade damping={0.1}>
                 <h2 className=" mb-2 text-2xl mt-4 lg:mt-0">هدف ما</h2>
               </Zoom>
               <Zoom cascade damping={0.1}>
                 <h2 className=" mb-2 text-2xl">پیشرفت شما</h2>
               </Zoom>
               <div className=" m-auto w-[16rem] sm:w-full">
                 <Fade>
                   آموزشگاه زبان ممتاز دارای مجوز رسمی زیرنظر آموزش وپرورش با
                   بهره گیری از اساتید مجرب و روش های نوین و کاربردی همراه با
                   ارائه کارنامه معتبر درپایان هر دوره در دو شعبه کیانشهر وکمپلو
                   اهواز مشغول به کار است.
                 </Fade>
                 <div className=" mt-2 text-lg flex gap-6 justify-center items-start">
                   <Zoom>موفقیت را با ما تجربه کنیدو لذت ببرید.</Zoom>
                 </div>
                 <div className="">
                   <img
                     className=" m-auto h-[10rem] w-[10rem] sm:h-[15.5rem] sm:w-[15.5rem] rotate-45  "
                     src={`../../media/logo/one.gif`}
                     alt="start"
                   />
                 </div>
                 <div>
                   <div>
                     <div className=" text-[#ff6c00] drop-shadow-lg m-auto  lg:text-lg xl:text-xl">
                       <h3 className=" m-auto pt-[0.7rem] text-pretty">
                         <Fade delay={1e2} cascade damping={1e-1}>
                           بیا این سفر هیجان انگیز یادگیری زبان را با هم شروع
                           کنیم
                         </Fade>
                       </h3>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
         <div
           dir="rtl"
           className=" !text-secondary-900 h-auto  static mt-8 py-8  "
         >
           <div className="max-w-[87%] m-auto  ">
             {/* <h3 className=' text-xl my-2 text-gold drop-shadow-xl'>شعبه های اکادمی ممتاز</h3> */}
             <div className=" m-auto flex justify-between text-justify flex-wrap">
               {/* <Slide cascade left className="max-w-[95%] m-auto "> */}
               {data &&
                 data.map((branch) => (
                   <>
                     <div className=" flex justify-center gap-5 flex-wrap items-end mt-16 sm:mt-0">
                       <img
                         className=" w-[14rem] mb-3 h-[10.5rem] rounded-sm"
                         src={branch.branch_img}
                         alt="product"
                       />
                       <div className=" max-w-[13rem]">
                         <div className="  flex justify-start items-start">
                           <FaMapSigns />
                           <h4 className=" mr-1 mb-2">
                             {" "}
                             {branch.branch_name}:{" "}
                           </h4>
                           <span className=" mr-1">
                             {branch.manager_mobile}
                           </span>
                         </div>
                         <div className=" flex justify-start items-center mb-3">
                           <h4 className=" mr-1">{branch.branch_address}</h4>
                         </div>
                       </div>
                     </div>
                   </>
                 ))}

               {/* </Slide> */}
             </div>
           </div>
         </div>
       </>
     );
}

export default Branch;