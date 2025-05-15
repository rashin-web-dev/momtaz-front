import React from 'react';
import {  FaPhone, FaInstagram, FaEnvelope } from "react-icons/fa";
import { Helmet } from "react-helmet";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import SEO from './SEO';



function Branch() {

     // Modal state for license images
     const [modalOpen, setModalOpen] = React.useState(false);
     const [modalImage, setModalImage] = React.useState(null);
     // Video modal state
     const [videoModalOpen, setVideoModalOpen] = React.useState(false);
     const videoRef = React.useRef(null);

     // Founder information for SEO
     const founderInfo = {
       name: "صادق حسین‌پور",
       title: "مدیرعامل و مؤسس مؤسسه آموزشی سرای هفت سخن ممتازان",
       description: "متولد ۱۳۶۸، فارغ‌التحصیل کارشناسی مهندسی بهره‌برداری نفت از دانشگاه امیدیه و کارشناسی ارشد آموزش زبان از دانشگاه اصفهان",
       email: "Sadegh.jasem@gmail.com",
       phone: "٠٩١٦٠٠١٢٠٠٦",
       instagram: "Sadegh.hoseinpour68"
     };

     // Schema.org markup for the page
     const pageSchema = {
       "@context": "https://schema.org",
       "@type": "WebPage",
       "name": "شعبه‌های آموزشگاه زبان ممتاز",
       "description": "اطلاعات تماس و آدرس شعبه‌های آموزشگاه زبان ممتاز در اهواز",
       "publisher": {
         "@type": "Organization",
         "name": "مؤسسه آموزشی سرای هفت سخن ممتازان",
         "description": "مرکز تخصصی آموزش زبان‌های خارجی در اهواز"
       },
       "mainEntity": {
         "@type": "Person",
         "name": founderInfo.name,
         "jobTitle": founderInfo.title,
         "description": founderInfo.description,
         "email": founderInfo.email,
         "telephone": founderInfo.phone,
         "sameAs": [
           `https://instagram.com/${founderInfo.instagram}`
         ],
         "worksFor": {
           "@type": "Organization",
           "name": "مؤسسه آموزشی سرای هفت سخن ممتازان",
           "description": "مرکز تخصصی آموزش زبان‌های خارجی در اهواز"
         }
       }
     };

     const renderLicenses = () => {
       const licenses = [
         {
           id: 1,
           image: "../../media/licenses/one.jpg",
           title: "گواهینامه آموزش زبان",
         },
         {
           id: 2,
           image: "../../media/licenses/two.jpg",
           title: "مجوز تأسیس آموزشگاه",
         },
         {
           id: 3,
           image: "../../media/licenses/three.jpg",
           title: "گواهینامه کیفیت آموزشی",
         },
         {
           id: 4,
           image: "../../media/licenses/four.jpg",
           title: "مجوز فعالیت فرهنگی",
         },
       ];

       return licenses.map((license) => (
         <SwiperSlide key={license.id}>
           <div className="px-2 sm:px-4">
             <div className="bg-white rounded-xl p-4 sm:p-6 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
               <div className="relative overflow-hidden rounded-lg ">
                 <img 
                   src={license.image} 
                   alt={license.title} 
                   className="w-full  h-auto m-auto object-fill drop-shadow-lg cursor-pointer transition-transform duration-300 hover:scale-110" 
                   onClick={() => {
                     setModalImage(license.image);
                     setModalOpen(true);
                   }}
                 />
               </div>
             </div>
           </div>
         </SwiperSlide>
       ));
     };

     return (
       <div
         dir="rtl"
         className="flex flex-col items-center pt-[10rem] bg-[#f8fafc] min-h-screen"
       >
         <SEO
           title="شعبه‌ها"
           description="آموزشگاه زبان ممتاز با مدیریت صادق حسین‌پور، ارائه دهنده خدمات آموزشی و فرهنگی در اهواز. مرکز تخصصی آموزش زبان‌های خارجی با بیش از یک دهه تجربه."
           keywords="آموزشگاه زبان ممتاز, صادق حسین‌پور, آموزش زبان اهواز, زبانکده ممتاز, مؤسسه آموزشی سرای هفت سخن"
           ogImage="../../media/images/founder.jpg"
           schema={pageSchema}
         />
         <Helmet>
           <script type="application/ld+json">
             {JSON.stringify(pageSchema)}
           </script>
         </Helmet>

         {/* Founder Section */}
         <div className="flex justify-center bg-[#f8fafc] w-full px-4 sm:px-6">
           <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row w-full max-w-[95%] md:max-w-[87%] overflow-hidden">
             {/* Founder Image Section */}
             <div className="md:w-1/3 flex flex-col items-center gap-4 bg-gray-100 p-4 sm:p-8">
               <img
                 src="../../media/images/founder.jpg"
                 alt="صادق حسین‌پور"
                 className="w-full mx-auto h-auto rounded-lg border-4 border-gold object-fill mb-4"
               />
               {/* On desktop, show the video under the founder image */}
               <div className="hidden md:flex w-full flex-col items-center">
                 <div className="w-full flex justify-center relative cursor-pointer group" onClick={() => setVideoModalOpen(true)}>
                   <img
                     src="https://media.momtaz-academy.ir/gallery/header/desktop/first.jpg"
                     alt="ویدیوی معرفی آموزشگاه"
                     className="rounded-lg shadow max-w-[350px] w-full h-auto border border-gray-200 object-cover"
                     style={{ background: '#eee' }}
                   />
                   {/* Play Button Overlay */}
                   <div className="absolute inset-0 flex items-center justify-center">
                     <div className="bg-black/50 rounded-full p-4 transition group-hover:scale-110">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-5.197-3.027A1 1 0 008 9.027v5.946a1 1 0 001.555.832l5.197-3.027a1 1 0 000-1.664z" /></svg>
                     </div>
                   </div>
                 </div>
                 <div className="text-center mt-2">
                   <h3 className="text-base font-semibold text-gray-800">ویدیوی معرفی آموزشگاه</h3>
                 </div>
               </div>
             </div>
             {/* Info Section */}
             <div className="md:w-2/3 flex flex-col p-4 sm:p-8">
               <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                 صادق حسین‌پور
               </h1>
               <h2 className="text-base sm:text-lg text-gold font-semibold mb-4">
                 مدیرعامل و مؤسس مؤسسه آموزشی سرای هفت سخن ممتازان
               </h2>
               {/* Contact Bar */}
               <div className="bg-gold/20 rounded-lg flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 p-3 sm:p-4 mb-6">
                 <div className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                   <FaPhone className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                   <span className="ltr:font-mono">٠٩١٦٠٠١٢٠٠٦</span>
                 </div>
                 <div className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                   <FaEnvelope className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
                   <span className="ltr:font-mono">Sadegh.jasem@gmail.com</span>
                 </div>
                 <div className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                   <FaInstagram className="h-4 w-4 sm:h-5 sm:w-5 text-[#E4405F]" />
                   <a
                     href="https://instagram.com/Sadegh.hoseinpour68"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="hover:underline ltr:font-mono"
                   >
                     Sadegh.hoseinpour68
                   </a>
                 </div>
               </div>
               {/* Bio */}
               <p className="text-sm sm:text-base text-gray-700 mb-2">
                 متولد ۱۳۶۸، فارغ‌التحصیل کارشناسی مهندسی بهره‌برداری نفت از
                 دانشگاه امیدیه و کارشناسی ارشد آموزش زبان از دانشگاه اصفهان،
                 فعالیت حرفه‌ای خود را از سال ۱۳۹۳ در حوزه تدریس زبان آغاز
                 نمودم. با بیش از یک دهه تجربه در آموزش زبان‌های خارجی و همکاری
                 با مدارس و زبانکده‌های معتبر اهواز، هم‌اکنون به عنوان مدرس و
                 مترجم فعال در این حوزه مشغول به کار هستم.
               </p>
               <p className="text-sm sm:text-base text-gray-700 mb-2">
                 در سال ۱۳۹۹ مؤسسه حقوقی «سرای هفت سخن ممتازان» را پایه‌گذاری کردم. این مؤسسه با هدف ارائه خدمات آموزشی و فرهنگی، فعالیت خود را آغاز کرد و امروز با توسعه زیرمجموعه‌های تخصصی خود شامل:
               </p>
               <p className="text-sm sm:text-base text-gray-700 mb-2">
                 زبانکده ممتاز (پسرانه) و ممتازان ۲ (دخترانه) واقع در کیانشهر، خیابان سپاه ۱
               </p>
               <p className="text-sm sm:text-base text-gray-700 mb-2">
                 ممتازان ۱ (دخترانه) و سخن ممتاز (پسرانه) واقع در کمپلو، خیابان امیرکبیر شمالی، نبش خیابان نامی
               </p>
               <p className="text-sm sm:text-base text-gray-700 mb-2">
                 توانسته جایگاه قابل توجهی در سطح آموزش زبان و خدمات آموزشی شهر اهواز به دست آورد.
               </p>
               <p className="text-sm sm:text-base text-gray-700">
                 رسالت من، ارتقاء سطح آموزش و پرورش نسلی توانمند، خلاق و
                 چندزبانه است که بتوانند در عرصه‌های بین‌المللی بدرخشند.
               </p>
               <div className="p-4 sm:p-8">
                 <Swiper
                   modules={[Autoplay, Pagination, Navigation]}
                   spaceBetween={20}
                   slidesPerView={1}
                   pagination={{ clickable: true }}
                   navigation={true}
                   autoplay={{
                     delay: 3000,
                     disableOnInteraction: false,
                   }}
                   breakpoints={{
                     320: {
                       slidesPerView: 1,
                       spaceBetween: 10,
                     },
                     480: {
                       slidesPerView: 2,
                       spaceBetween: 20,
                     },
                     768: {
                       slidesPerView: 3,
                       spaceBetween: 30,
                     },
                     1024: {
                       slidesPerView: 4,
                       spaceBetween: 30,
                     },
                   }}
                   className="license-swiper"
                 >
                   {renderLicenses()}
                 </Swiper>
               </div>
               {/* After licenses swiper, show the video on mobile only */}
               <div className="block md:!hidden w-full  justify-center mt-4">
                 <div className="w-full flex flex-col items-center">
                   <div className="w-full flex justify-center relative cursor-pointer group" onClick={() => setVideoModalOpen(true)}>
                     <img
                       src="https://media.momtaz-academy.ir/gallery/header/desktop/first.jpg"
                       alt="ویدیوی معرفی آموزشگاه"
                       className="rounded-lg shadow max-w-[350px] w-full h-auto border border-gray-200 object-cover"
                       style={{ background: '#eee' }}
                     />
                     {/* Play Button Overlay */}
                     <div className="absolute inset-0 flex items-center justify-center">
                       <div className="bg-black/50 rounded-full p-4 transition group-hover:scale-110">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-5.197-3.027A1 1 0 008 9.027v5.946a1 1 0 001.555.832l5.197-3.027a1 1 0 000-1.664z" /></svg>
                       </div>
                     </div>
                   </div>
                   <div className="text-center mt-2">
                     <h3 className="text-base font-semibold text-gray-800">ویدیوی معرفی آموزشگاه</h3>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>

         {modalOpen && (
           <div
             className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
             onClick={() => setModalOpen(false)}
           >
             <div className="relative">
               <img
                 src={modalImage}
                 alt="license large"
                 className="max-w-[90vw] max-h-[80vh] rounded-lg shadow-2xl"
               />
               <button
                 className="absolute top-2 right-2 bg-white/90 hover: transition-colors rounded-full p-1.5 shadow-lg text-xl flex items-center justify-center border-2 border-gold/40 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold/60"
                 onClick={(e) => {
                   e.stopPropagation();
                   setModalOpen(false);
                 }}
                 aria-label="بستن تصویر"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
             </div>
           </div>
         )}

         {/* Video Modal */}
         {videoModalOpen && (
           <div
             className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fadeIn"
             onClick={() => setVideoModalOpen(false)}
           >
             <div
               className="relative bg-transparent animate-scaleIn"
               style={{ maxWidth: '700px', width: '100%' }}
               onClick={e => e.stopPropagation()}
             >
               <video
                 ref={videoRef}
                 className="rounded-lg shadow-2xl w-full max-h-[80vh] bg-black"
                 controls
                 autoPlay
                 poster="https://media.momtaz-academy.ir/gallery/header/desktop/first.jpg"
               >
                 <source src="../../media/licenses/about.mp4" type="video/mp4" />
                 مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
               </video>
               <button
                 className="absolute top-2 right-2 bg-white/90 hover: transition-colors rounded-full p-1.5 shadow-lg text-xl flex items-center justify-center border-2 border-gold/40 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold/60"
                 onClick={() => setVideoModalOpen(false)}
                 aria-label="بستن ویدیو"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
             </div>
           </div>
         )}
       </div>
     );
}

export default Branch;