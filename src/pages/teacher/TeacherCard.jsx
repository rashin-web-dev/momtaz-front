import React, { useState } from "react";

import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from "react-router-dom";

const TeacherCard = ({ teacher }) => {
  // console.log(teacher?.user?.main_img);
  // eslint-disable-next-line no-unused-vars
  const [currentTime, setCurrentTime] = useState(new Date().getTime());

  const levelType = (type) => {
    switch (type) {
      case "child":
        return "کودک";
      case "teenager":
        return "نوجوان";
      case "adult":
        return "بزرگسال";
      default:
        break;
    }
  };
  const branch = (type) => {
    switch (type) {
      case 1:
        return "کیانشهر";
      case 2:
        return "کمپلو";
      default:
        break;
    }
  };
  // const activeIndex = Math.floor(
  //   (currentTime / 2000) % (teacher?.book?.length || 1)
  // );

  return (
    <>
      <div
        dir="rtl"
        className="card relative w-[16rem] h-[9rem] flex flex-col justify-between  shadow-lg   rounded-md bg-[white]"
      >
        <Link to={`/teacher/${teacher.slug}`}>
          <div className=" text-secondary-900 card-name w-max font-vazir-Bold flex  hover:drop-shadow-xl justify-start gap-1 pt-2 mr-2 relative -top-8">
            <h4 className="text-md  font-bold  text-right">
              {teacher?.user?.name}
            </h4>
            <h4 className="text-md  font-bold  text-right">
              {teacher?.user?.family}
            </h4>
          </div>
        </Link>
        <div className=" image w-[8rem] h-[9rem] rounded-md flex relative -top-20 right-32">
          <img
            className=" object-fill rounded-full shadow-lg p-1 bg-grey"
            src={teacher?.user?.main_img}
            alt="teacher"
          />
        </div>
        <div className=" flex justify-between">
          <div>
            {teacher?.level.map((type) => (
              <div
                className={`child:pt-1 child:pb-3 child:text-center text-white`}
              >
                <div
                  className={`child:pt-1 child:pb-4 font-vazir-Light text-sm child:text-center child:ribbon text-white`}
                >
                  <div
                    className={`${
                      type === "child"
                        ? "w-20 !top-[9px]"
                        : type === "teenager"
                        ? "w-24 !top-[55px]"
                        : type === "adult"
                        ? "w-28 !top-[101px]"
                        : ""
                    } ribbon font-semibold`}
                  >
                    {levelType(type)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card-branch  font-vazir-Bold text-sm  text-center font-bold text-grey">
            <h4 className="left-16 -top-20 relative ">شعبه</h4>
            <h4 className=" left-6 -top-20 relative">
              {branch(teacher?.user?.branch)}
            </h4>
          </div>
        </div>

        <Link to={`/teacher/${teacher.slug}`}>
          <div className="details right-[6rem] w-12 ">
            {/* <h4 className=" relative flex flex-col justify-between top-16 right-[9rem] font-vazir-Bold text-grey">معرفی استاد</h4> */}
            <div className="group w-[15rem] transition-all group-hover:ml-10 relative top-[4.2rem] -right-[1rem] flex cursor-pointer items-center justify-center rounded-sm text-grey  hover:drop-shadow-lg px-6 sm:py-2  ">
              <div className="group flex w-full items-center font-vazir-Bold text-sm justify-center rounded-sm py-1 text-center font-bold">
                معرفی استاد
              </div>
            </div>
          </div>
        </Link>
        {/* <div className=" detail relative top-[-5rem]  font-vazir-Bold flex justify-start gap-1 pt-2 mr-6  z-[20] ">
            <h4 className="text-md    text-right">{teacher?.user?.name}</h4>
            <h4 className="text-md   text-right">{teacher?.user?.family}</h4>
          </div> */}
      </div>
    </>
  );
};

export default TeacherCard;
