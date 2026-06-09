'use client'
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { FaPhone, FaInstagram, FaEnvelope } from "react-icons/fa"

function Branch() {
  const [modalOpen, setModalOpen] = React.useState(false)
  const [modalImage, setModalImage] = React.useState(null)
  const [videoModalOpen, setVideoModalOpen] = React.useState(false)
  const videoRef = React.useRef(null)

  const renderLicenses = () => {
    const licenses = [
      { id: 1, image: "../../media/licenses/one.jpg", title: "Language Teaching Certification" },
      { id: 2, image: "../../media/licenses/two.jpg", title: "Academy Establishment License" },
      { id: 3, image: "../../media/licenses/three.jpg", title: "Educational Quality Certificate" },
      { id: 4, image: "../../media/licenses/four.jpg", title: "Cultural Activities License" },
    ]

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
                  setModalImage(license.image)
                  setModalOpen(true)
                }}
              />
            </div>
          </div>
        </div>
      </SwiperSlide>
    ))
  }

  return (
    <div
      dir="ltr"
      className="flex flex-col items-center pt-[10rem] bg-[#f8fafc] min-h-screen"
    >
      <div className="flex justify-center bg-[#f8fafc] w-full px-4 sm:px-6">
        <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row w-full max-w-[95%] md:max-w-[87%] overflow-hidden">
          <div className="md:w-1/3 flex flex-col items-center gap-4 bg-gray-100 p-4 sm:p-8">
            <img
              src="../../media/images/founder.jpg"
              alt="Founder"
              className="w-full mx-auto h-auto rounded-lg border-4 border-gold object-fill mb-4"
            />
            <div className="hidden md:flex w-full flex-col items-center">
              <div className="w-full flex justify-center relative cursor-pointer group" onClick={() => setVideoModalOpen(true)}>
                <img
                  src="https://media.momtaz-academy.ir/gallery/header/desktop/first.jpg"
                  alt="Academy introduction video"
                  className="rounded-lg shadow max-w-[350px] w-full h-auto border border-gray-200 object-cover"
                  style={{ background: '#eee' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/50 rounded-full p-4 transition group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-5.197-3.027A1 1 0 008 9.027v5.946a1 1 0 001.555.832l5.197-3.027a1 1 0 000-1.664z" /></svg>
                  </div>
                </div>
              </div>
              <div className="text-center mt-2">
                <h3 className="text-base font-semibold text-gray-800">Academy Introduction</h3>
              </div>
            </div>
          </div>
          <div className="md:w-2/3 flex flex-col p-4 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Our Founder</h1>
            <h2 className="text-base sm:text-lg text-gold font-semibold mb-4">CEO and Founder, Momtaz Language Academy</h2>
            <div className="bg-gold/20 rounded-lg flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 p-3 sm:p-4 mb-6">
              <div className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                <FaPhone className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                <span className="ltr:font-mono">+989160012006</span>
              </div>
              <div className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                <FaEnvelope className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
                <span className="ltr:font-mono">info@momtaz-academy.de</span>
              </div>
              <div className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                <FaInstagram className="h-4 w-4 sm:h-5 sm:w-5 text-[#E4405F]" />
                <a href="https://instagram.com/momtaz_language_school" target="_blank" rel="noopener noreferrer" className="hover:underline ltr:font-mono">
                  @momtaz_language_school
                </a>
              </div>
            </div>
            <p className="text-sm sm:text-base text-gray-700 mb-2">
              Founded in 2020, Momtaz Academy has grown from a small language school into one of Germany's most trusted international language institutes. With a team of certified multilingual instructors and a curriculum designed for real-world communication, we prepare students for academic, professional, and personal success.
            </p>
            <p className="text-sm sm:text-base text-gray-700 mb-2">
              Our main campus is located in Berlin, with additional centers in Munich and Hamburg. We specialize in English, German, French, and Spanish, serving students from over 30 nationalities.
            </p>
            <p className="text-sm sm:text-base text-gray-700 mb-2">
              At Momtaz, we believe language is the bridge to opportunity. Our modern teaching methods, small-class environment, and culturally diverse community create the perfect setting for accelerated learning.
            </p>
            <div className="p-4 sm:p-8">
              <Swiper
                spaceBetween={20}
                slidesPerView={1}
                pagination={{ clickable: true }}
                navigation={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 10 },
                  480: { slidesPerView: 2, spaceBetween: 20 },
                  768: { slidesPerView: 3, spaceBetween: 30 },
                  1024: { slidesPerView: 4, spaceBetween: 30 },
                }}
                className="license-swiper"
              >
                {renderLicenses()}
              </Swiper>
            </div>
            <div className="block md:!hidden w-full  justify-center mt-4">
              <div className="w-full flex flex-col items-center">
                <div className="w-full flex justify-center relative cursor-pointer group" onClick={() => setVideoModalOpen(true)}>
                  <img
                    src="https://media.momtaz-academy.ir/gallery/header/desktop/first.jpg"
                    alt="Academy Introduction"
                    className="rounded-lg shadow max-w-[350px] w-full h-auto border border-gray-200 object-cover"
                    style={{ background: '#eee' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/50 rounded-full p-4 transition group-hover:scale-110">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-5.197-3.027A1 1 0 008 9.027v5.946a1 1 0 001.555.832l5.197-3.027a1 1 0 000-1.664z" /></svg>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-2">
                  <h3 className="text-base font-semibold text-gray-800">Watch Academy Introduction</h3>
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
            < img
              src={modalImage}
              alt="License"
              className="max-w-[90vw] max-h-[80vh] rounded-lg shadow-2xl"
            />
            <button
              className="absolute top-2 right-2 bg-white/90 hover: transition-colors rounded-full p-1.5 shadow-lg text-xl flex items-center justify-center border-2 border-gold/40 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold/60"
              onClick={(e) => {
                e.stopPropagation()
                setModalOpen(false)
              }}
              aria-label="Close image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-center w-full px-4 sm:px-6 mt-8">
        <div className="bg-white rounded-xl shadow-lg w-full max-w-[95%] md:max-w-[87%]">
          <div className="p-4 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Accreditations & Certifications</h2>
            <Swiper
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              navigation={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 10 },
                480: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 30 },
                1024: { slidesPerView: 4, spaceBetween: 30 },
              }}
              className="license-swiper"
            >
              {renderLicenses()}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Branch
