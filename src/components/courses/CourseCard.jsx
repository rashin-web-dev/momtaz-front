'use client'
import React, { useState, useEffect } from "react";

import "react-responsive-carousel/lib/styles/carousel.min.css";
import Link from 'next/link';
import { Button } from "@mui/material";

const CourseCard = ({ course }) => {
  const [currentTime, setCurrentTime] = useState(new Date().getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime());
    }, 2000); // Change image every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const activeIndex = Math.floor(
    (currentTime / 2000) % (course?.book?.length || 1)
  );

  return (
    <>
      <div
        dir="rtl"
        className=" relative h-auto w-[16rem] sm:w-[18rem] m-auto lg:w-[23.3rem]  shadow-lg p-5 hover:-translate-y-1 rounded-md bg-[white]"
      >
        <div className=" child:pt-1 child:pb-3 child:text-center text-white">
          <div className=" child:pt-1 child:pb-4 font-vazir-Light text-sm child:text-center child:font-semibold child:ribbon text-white">
            {course?.level === "child" ? (
              <div className=" w-20 ribbon  font-semibold ">کودک</div>
            ) : course?.level === "adult" ? (
              <div className=" w-28 ribbon font-semibold ">بزرگسال</div>
            ) : (
              <div className=" w-24 ribbon font-semibold ">نوجوان</div>
            )}
          </div>
        </div>

        <div className="">
          <div className="flex justify-between">
            <h4 className="text-[1.2rem]  font-bold  text-right">
              {course.course_name}
            </h4>
            <div className="image-container w-[6.5rem] h-[9.1rem] rounded-sm flex">
              {course?.book?.map((book, index) => (
                <div
                  key={book.id}
                  className={`image-wrapper ${
                    index === activeIndex ? "active" : ""
                  }`}
                >
                  <div>
                    <img
                      className="w-[7rem] h-[8rem] rounded-sm"
                      src={book.book_img}
                      alt="book"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="w-full">
              <div className="">
                <div className=" text-grey overflow-ellipsis text-justify overflow-hidden text-sm  h-24">
                  {course.more_information}
                </div>
                ...
              </div>
            </div>
              <Link href={`/course/${course.id}`}>
              <Button className="!bg-[#BF953F]  !font-vazir-Light !font-bold w-full" variant="contained">اطلاعات بیشتر</Button>
              </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseCard;
