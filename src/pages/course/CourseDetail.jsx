import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import { useGetCourseQuery } from "../../redux/services/course/courseAPI";
import { Flip } from "react-reveal";
import { BiSolidLeftArrow } from "react-icons/bi";
import { MdLanguage } from "react-icons/md";
import { Bounce } from "react-reveal";


import { BsPersonLinesFill } from "react-icons/bs";
import { GiGraduateCap } from "react-icons/gi";
function CourseDetail() {

    const [currentTime, setCurrentTime] = useState(new Date().getTime());

    const [course, setCourse] = useState(null);
    const {data} = useGetCourseQuery();
    const { id } = useParams();
    const activeIndex = Math.floor(
        (currentTime / 2000) % (course?.book?.length || 1)
    );

    useEffect(() => {
        if (data) {
            const current_course = data?.find(course => course.id === Number(id));
            setCourse(current_course);
        }
        const interval = setInterval(() => {
            setCurrentTime(new Date().getTime());
          }, 2000); // Change image every 2 seconds
            return () => clearInterval(interval);
    }, [data, id]);
    
    

    return (
        <div dir='rtl' className='max-w-[80%] m-auto relative top-[6.7rem] h-auto  pt-8 mb-32'>
        {console.log(course)}
            <div className="flex justify-between flex-wrap">
                <div>
                    <Bounce top>
                    <div className=' flex gap-1 mb-8 md:mt-10 items-baseline'>
                        <h4 class="text-2xl font-bold  ">
                        {course?.course_name}
                        </h4>
                        <BiSolidLeftArrow/>
                    </div>
                    </Bounce>
                    <div className=' mb-5 text-lg  flex gap-5 flex-wrap md:gap-16 font-bold child:mb-2 child:flex child:flex-col child:items-center '>
                    <Bounce right cascade>
                        
                        <div>
                            <div className=' flex  gap-1  items-start '>
                                <MdLanguage/>
                                <h3>زبان</h3>
                            </div>
                            <h4 class="text-gold ">
                            {course?.language?.language_name}
                            </h4>
                        </div>
                        <div>
                            <div className=' flex gap-1  items-start '>
                                <GiGraduateCap size={20}/>
                                <h3>تعداد زبان آموران</h3>
                            </div>

                            <h4 class=" text-gold">
                            {course?.students}
                            </h4>
                            </div>
                        <div>
                            <div className=' flex gap-1  items-start '>
                                <BsPersonLinesFill/>
                                <h3>رده سنی</h3>
                            </div>

                            <h4 class="text-gold ">
                            {course?.level === "child" ? (
                            <div class=" inline">کودک</div>
                            ) : course?.level === "adult" ? (
                                <div class=" inline ">بزرگسال</div>
                            ) : (
                                <div class="  inline ">نوجوان</div>
                            )}
                            </h4>
                        </div>
                    </Bounce>

                    </div>
                    
                </div>
            
                
                <div>
                    <div className="image-container  w-[15rem] h-[18.2rem]  rounded-sm m-auto sm:m-0  flex">
                    {course?.book?.map((book, index) => (
                    <div
                        key={book.id}
                        className={`image-wrapper  ${
                        index === activeIndex ? "active" : ""
                        }`}
                    >
                        <Flip right when={index === activeIndex}>
                        <img
                            className=" m-auto sm:m-0 w-[15rem] h-[18.2rem] rounded-sm"
                            src={book.book_img}
                            alt="book"
                        />
                        </Flip>
                    </div>
                    ))}
                    </div>
                </div>
            </div>
            <div class="w-full ">
                <div class="">
                    <div className=" mt-5 text-justify  text-lg leading-5 ">
                        {course?.more_information}
                    </div>
                </div>
            </div>

        </div>
    );
}

export default CourseDetail;