'use client'
import React from "react"
import Gallery from "../components/Gallery"
import ScrollToTopButton from "../components/ScrollToTopButton"
import Info from "../components/Info"
import ImageList from "../components/ImageList"
import { RiGalleryFill } from "react-icons/ri"
import { GiProgression } from "react-icons/gi"
import { FaBookOpenReader } from "react-icons/fa6"
import Link from "next/link"
import CourseList from "../components/CourseList"

function Index() {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "LanguageSchool",
    "name": "Momtaz Language Academy",
    "description": "Modern international language institute offering English, German, French, and Spanish courses with certified instructors.",
    "url": "https://www.momtaz-academy.de",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressRegion": "Berlin",
      "addressCountry": "DE"
    },
    "branch": [
      {
        "@type": "Place",
        "name": "Amsterdam Campu",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Berlin",
          "addressRegion": "Berlin"
        }
      },
      {
        "@type": "Place",
        "name": "Berlin Center Campu",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Berlin",
          "addressRegion": "Berlin"
        }
      }
    ],
    "offers": {
      "@type": "Offer",
      "category": "Language Education"
    }
  }

  return (
    <div dir="ltr" className="">
      <script type="application/ld+json">
        {JSON.stringify(schoolSchema)}
      </script>
      <Gallery />
      <div className="max-w-[80%] m-auto relative">
        <Info />
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <GiProgression />
            <div>Active Courses</div>
          </div>
          <div>
            <Link href="/courses">View All</Link>
          </div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>

      <CourseList />

      <div className="max-w-[80%] m-auto relative">
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <FaBookOpenReader />
            <div>Our Teachers</div>
          </div>
          <div></div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>
      <div className="max-w-[80%] m-auto relative">
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <RiGalleryFill />
            <div>Gallery</div>
          </div>
          <div></div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>
      <ImageList />
      <ScrollToTopButton />
    </div>
  )
}

export default Index
