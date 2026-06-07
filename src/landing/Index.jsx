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

function Index() {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "LanguageSchool",
    "name": "آموزشگاه زبان ممتاز",
    "description": "آموزشگاه زبان ممتاز دارای مجوز رسمی زیرنظر آموزش وپرورش با بهره گیری از اساتید مجرب و روش های نوین و کاربردی همراه با ارائه کارنامه معتبر درپایان هر دوره در دو شعبه کیانشهر وکمپلو اهواز مشغول به کار است.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "اهواز",
      "addressRegion": "خوزستان",
      "addressCountry": "IR"
    },
    "branch": [
      {
        "@type": "Place",
        "name": "شعبه کیانشهر",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "اهواز",
          "addressRegion": "خوزستان"
        }
      },
      {
        "@type": "Place",
        "name": "شعبه کمپلو",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "اهواز",
          "addressRegion": "خوزستان"
        }
      }
    ],
    "offers": {
      "@type": "Offer",
      "category": "Language Education"
    }
  }

  return (
    <div dir="rtl" className="">
      <script type="application/ld+json">
        {JSON.stringify(schoolSchema)}
      </script>
      <Gallery />
      <div className="max-w-[80%] m-auto relative">
        <Info />
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <GiProgression />
            <div>دوره های فعال اکادمی ممتاز</div>
          </div>
          <div>
            <Link href="/courses">مشاهده همه</Link>
          </div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>

      <div className="max-w-[80%] m-auto relative">
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <FaBookOpenReader />
            <div>اساتید ما</div>
          </div>
          <div></div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
      </div>
      <div className="max-w-[80%] m-auto relative">
        <div className=" flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10">
          <div className=" flex justify-center gap-1 align-baseline">
            <RiGalleryFill />
            <div>گالری </div>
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

export const dynamic = 'force-dynamic'