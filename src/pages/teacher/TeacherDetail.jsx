import React from "react";
import { useParams } from "react-router-dom";
import { useGetTeacherQuery } from "../../redux/services/teacher/teacherAPI";
import { BiSolidLeftArrow } from "react-icons/bi";
import { MdLanguage } from "react-icons/md";
import { Bounce } from "react-reveal";
import { FaMapSigns } from "react-icons/fa";
import { DefaultPlayer as Video } from "react-html5video";
import "react-html5video/dist/styles.css";

import { BsPersonLinesFill } from "react-icons/bs";
// import { GiGraduateCap } from "react-icons/gi";
function TeacherDetail() {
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

  // const [currentTime, setCurrentTime] = useState(new Date().getTime());

  // const [teacher, setTeacher] = useState(null);
  const { data } = useGetTeacherQuery();
  const { slug } = useParams();
  const teacher = data?.find((teacher) => teacher.slug === slug);
  console.log(teacher);
  // const activeIndex = Math.floor(
  //     (currentTime / 2000) % (teacher?.book?.length || 1)
  // );

  // useEffect(() => {
  //     if (data) {
  //         const current_teacher = data?.find(teacher => teacher.slug === slug);
  //         setTeacher(current_teacher);
  //     }
  //     const interval = setInterval(() => {
  //         setCurrentTime(new Date().getTime());
  //       }, 2000); // Change image every 2 seconds
  //         return () => clearInterval(interval);
  // }, [data]);

  return (
    <div
      dir="rtl"
      className="max-w-[80%] m-auto relative top-[6.7rem] h-auto  pt-8 mb-32"
    >
      {console.log(teacher)}
      <div className="flex justify-between flex-wrap">
        <div>
          <div className=" image w-[10rem] h-[10rem] rounded-md shadow-lg mb-2 md:mb-0 ">
            <img
              className=" object-fill w-full  p-1  bg-gold rounded-md "
              src={teacher?.user?.main_img}
              alt="teacher"
            />
          </div>
          <Bounce top>
            <div className=" flex mb-8 justify-start gap-1 md:mt-10 text-lg  items-baseline">
              <h4 className="text-2xl font-bold ">{teacher?.user?.name}</h4>
              <h4 className="text-2xl font-bold ">{teacher?.user?.family}</h4>
              <BiSolidLeftArrow />
            </div>
          </Bounce>
          <div className=" mb-5 text-lg  flex gap-5 flex-wrap md:gap-16 font-bold child:mb-2 child:flex child:flex-col child:items-center ">
            <Bounce right cascade>
              <div>
                <div className=" flex  gap-1  items-start ">
                  <MdLanguage />
                  <h3>زبان</h3>
                </div>
                <h4 className="text-gold ">
                  {teacher?.language.map((lang) => (
                    <div className=" inline mr-1">{lang.language_name}</div>
                  ))}
                </h4>
              </div>
              <div>
                <div className=" flex gap-1  items-start ">
                  <FaMapSigns size={20} />
                  <h3>شعبه</h3>
                </div>

                <h4 className=" text-gold">{branch(teacher?.user?.branch)}</h4>
              </div>
              <div>
                <div className=" flex gap-1  items-start ">
                  <BsPersonLinesFill />
                  <h3>رده سنی</h3>
                </div>

                <h4 className="text-gold ">
                  {teacher?.level.map((type) => (
                    <div className=" inline mr-1 ">{levelType(type)}</div>
                  ))}
                </h4>
              </div>
            </Bounce>
          </div>
        </div>
        {teacher?.main_video && (
          // <video
          //   className="w-[16rem] h-[21rem] rounded-lg object-fill shadow-md p-1  bg-gold"
          //   controls
          //   src={teacher?.main_video}
          //   alt="teacher"
          // />
          <Video
            width="100%"
            height="100%"
            className="!h-[21rem] !w-[15rem]  rounded-lg object-fill shadow-md"
            // autoPlay
            loop
            // muted
            controls={[
              "PlayPause",
              "Seek",
              "Time",
              "Volume",
              // "Fullscreen",
            ]}
            // poster="http://sourceposter.jpg"
            onCanPlayThrough={() => {
              // Do stuff
            }}
          >
            <source src={teacher?.main_video} type="video/mp4" />
            <track
              width="100%"
              height="100%"
              className="!h-[21rem] !w-[15rem] rounded-lg object-fill shadow-md"
              label="English"
              kind="subtitles"
              srcLang="en"
              src={teacher?.main_video}
              default
            />
          </Video>
        )}
      </div>
      <div className="w-full !font-Yekan-Bakh-bold ">
        <div className=" mt-5 md:mt-0">
          {teacher?.Skills && (
            <div>
              <he3 className="text-secondary-900 text-sm">مهارت ها:</he3>
              <div className=" mb-5 text-justify leading-5 text-text_grey text-[1rem] ">
                {teacher?.Skills}
              </div>
            </div>
          )}
          {teacher?.work_experience && (
            <div>
              <he3 className="text-secondary-900">سوابق:</he3>
              <div className=" mb-5 text-justify  text-[1rem] leading-5 text-text_grey ">
                {teacher?.work_experience}
              </div>
            </div>
          )}

          {teacher?.education && (
            <div>
              <he3 className="text-secondary-900">تحصیلات:</he3>
              <div className=" mb-5 text-justify  text-[1rem] leading-5 text-text_grey ">
                {teacher?.education}
              </div>
            </div>
          )}
          {teacher?.more_information && (
            <div>
              <he3 className="text-secondary-900">اطلاعات بیش تر:</he3>
              <div className=" mb-5 text-justify  text-[1rem] leading-5 text-text_grey ">
                {teacher?.more_information}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherDetail;
