'use client'
import React from "react"
import Gallery from "../components/Gallery"
import ScrollToTopButton from "../components/ScrollToTopButton"
import Info from "../components/Info"
import CourseList from "../components/CourseList"
import TeacherList from "../components/TeacherList"
import Testimonials from "../components/Testimonials"
import CTABanner from "../components/CTABanner"

function Index() {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "LanguageSchool",
    "name": "Momtaz Language Academy",
    "description":
      "Modern international language institute offering English, German, French, and Spanish courses with certified instructors.",
    "url": "https://www.momtaz-academy.de",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressRegion": "Berlin",
      "addressCountry": "DE",
    },
    "branch": [
      {
        "@type": "Place",
        "name": "Amsterdam Campu",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Amsterdam",
          "addressRegion": "North Holland",
        },
      },
      {
        "@type": "Place",
        "name": "Berlin Center Campu",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Berlin",
          "addressRegion": "Berlin",
        },
      },
    ],
    "offers": {
      "@type": "Offer",
      "category": "Language Education",
    },
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Momtaz Language Academy",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "category": "Language Education",
    },
    "creator": {
      "@type": "Person",
      "name": "Rashin Latify",
      "url": "https://github.com/rashin-web-dev/momtaz-front"
    }
  }

  return (
    <div dir="ltr" className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      {/* Hero */}
      <Gallery />

      {/* Mission / Why Choose Us */}
      <Info />

      {/* Active Courses */}
      <CourseList />

      {/* Our Teachers */}
      <TeacherList />

      {/* Testimonials */}
      <Testimonials />

      {/* Final CTA banner */}
      <CTABanner />

      <ScrollToTopButton />
    </div>
  )
}

export default Index
