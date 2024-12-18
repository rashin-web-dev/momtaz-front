
import React, { useEffect, useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useLocation } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useGetLearnVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetSchoolVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetStudentVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetSchoolPictureQuery } from "../redux/services/gallery/galleryAPI";
import { makeStyles } from "@mui/styles";
import { DefaultPlayer as Video } from "react-html5video";
import "react-html5video/dist/styles.css";
import { Helmet } from "react-helmet";


const useStyle = makeStyles({
    TabIndicatorProps: {
        backgroundColor: "gold"
    },
});
function VideoList() {
    const classes = useStyle();
    const location = useLocation();
    const { data: learn_vid } = useGetLearnVideosQuery()
    const { data: school_vid } = useGetSchoolVideosQuery()
    const { data: student_vid } = useGetStudentVideosQuery()
    const { data: school_img } = useGetSchoolPictureQuery();
    const [videos, setVideos] = useState(location.state?.videos);
    const [images, setImages] = useState(location.state?.videos);


    const { type } = useParams();
    const [value, setValue] = useState(Number(location?.state?.videos) || 0);
    // const { state: { 0 } = {} } = useLocation();
    const paramType = (type) => {
         switch (type) {
           case "learn":
             return setVideos(learn_vid), setImages(school_img); // Correctly set images
           case "student":
             return setVideos(student_vid);
           case "school":
             return setVideos(school_vid);
           default:
             break;
         } 
    };
    
    // console.log(location)

    function CustomTabPanel(props) {
        const { children, value, index, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
            </div>
        );
    }

    const levelType = (type) => {
        switch (type) {
            case 0:
                return setVideos(learn_vid);
            case 1:
                return setVideos(student_vid);
            case 2:
                return setVideos(school_vid);
            default:
                break;
        }
    };
   

    const handleChange = (event, newValue) => {
        // event.value === 1 ? setValue(0) : setValue(1)
        console.log(newValue)
        console.log(newValue)
        setValue(newValue)
        levelType(newValue)
        // filteredVideosData(value);
    };
    // const filteredVideosData = (value) => { // id is a string here 
    //     const filteredVideos = teachersData?.filter((teacher) => {
    //         return teacher?.user?.branch === id; // Assuming branch is a string  
    //     });
    //     console.log(filteredTeachers);
    //     setFilteredTeachers(filteredTeachers);
    // };

    useEffect(() => {
        console.log(type);
        // paramType(type);
        // setVideos(location.state?.videos)
        if (location.state){
            setValue(Number(location.state?.value) )
            // console.log(Number(location.state?.value))
            // console.log(location.state)
            // levelType(Number(location.state?.value) || 0);
        }
        else{
            paramType(type);
        }
        // setVideos(location.state?.videos || []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.state]);

    return (
      <div dir="rtl" className="max-w-[80%] m-auto pt-[10rem]">
        <Helmet>
          <title>آموزشگاه زبان ممتاز | گالری </title>
        </Helmet>
        <Box sx={{ width: "100%" }}>
          <Box>
            <Tabs
              value={value}
              centered
              variant="fullWidth"
              classes={{
                indicator: classes.indicator,
                TabIndicatorProps: classes.TabIndicatorProps,
              }}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <Tab
                className={`${
                  value === 0 ? " bg-grey rounded-lg" : "  bg-gold rounded-md"
                } px-6 py-0 h-10 ml-2 my-3`}
                label={
                  <span
                    className={`${
                      value === 0
                        ? " text-gold font-Yekan-Bakh text-[0.9rem] font-semibold"
                        : " text-grey font-Yekan-Bakh text-[0.9rem] font-semibold"
                    }   `}
                  >
                    آموزش رایگان{" "}
                  </span>
                }
              />
              <Tab
                className={`${
                  value === 1 ? "bg-gold  rounded-md" : "bg-gold  rounded-md"
                } px-3 mx-1 my-3`}
                label={
                  <span
                    className={`${
                      value === 1
                        ? " text-gold font-Yekan-Bakh text-[0.9rem] font-semibold"
                        : " text-grey font-Yekan-Bakh text-[0.9rem] font-semibold"
                    }   `}
                  >
                    زبان آموزان{" "}
                  </span>
                }
              />
              <Tab
                className={`${
                  value === 2 ? "bg-gold  rounded-md" : "bg-gold  rounded-md"
                } px-3 mx-1 my-3`}
                label={
                  <span
                    className={`${
                      value === 2
                        ? " text-gold font-Yekan-Bakh text-[0.9rem] font-semibold"
                        : " text-grey font-Yekan-Bakh text-[0.9rem] font-semibold"
                    }   `}
                  >
                    آموزشگاه{" "}
                  </span>
                }
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <section className="flex gap-10 justify-between flex-wrap h-auto">
              {videos?.map((video) => (
                <div
                  // style={{ opacity: isVideoLoaded ? 1 : 0 }}
                  key={video.id}
                  className=" m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
                >
                  <Video
                    width="100%"
                    height="100%"
                    className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                    // autoPlay
                    loop
                    // muted
                    controls={[
                      "PlayPause",
                      "Seek",
                      "Time",
                      "Volume",
                      "Fullscreen",
                    ]}
                    // poster="http://sourceposter.jpg"
                    onCanPlayThrough={() => {
                      // Do stuff
                    }}
                  >
                    <source src={video.main_video} type="video/mp4" />
                    <track
                      width="100%"
                      height="100%"
                      className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                      label="English"
                      kind="subtitles"
                      srcLang="en"
                      src={video.main_video}
                      default
                    />
                  </Video>
                </div>
              ))}
            </section>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <section className="flex gap-10 justify-between flex-wrap h-auto">
              {videos?.map((video) => (
                <div
                  // style={{ opacity: isVideoLoaded ? 1 : 0 }}
                  key={video.id}
                  className=" m-auto rounded-lg bg-zinc-700 w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
                >
                  <Video
                    width="100%"
                    height="100%"
                    className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                    // autoPlay
                    loop
                    // muted
                    controls={[
                      "PlayPause",
                      "Seek",
                      "Time",
                      "Volume",
                      "Fullscreen",
                    ]}
                    // poster="http://sourceposter.jpg"
                    onCanPlayThrough={() => {
                      // Do stuff
                    }}
                  >
                    <source src={video.main_video} type="video/mp4" />
                    <track
                      width="100%"
                      height="100%"
                      className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                      label="English"
                      kind="subtitles"
                      srcLang="en"
                      src={video.main_video}
                      default
                    />
                  </Video>
                </div>
              ))}
            </section>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <section className="flex gap-10 justify-between flex-wrap h-auto">
              {videos?.map((video) => (
                <div
                  // style={{ opacity: isVideoLoaded ? 1 : 0 }}
                  key={video.id}
                  className=" m-auto rounded-lg bg-[#f8fafc] w-[16rem] h-[21rem] shadow-md transition duration-300 ease-in-out hover:bg-yellow-300 hover:rotate-[-4deg]"
                >
                  <Video
                    width="100%"
                    height="100%"
                    className={`fullscreen-video-wrap !h-[21rem] w-full rounded-lg object-fill shadow-md ${
                      window.innerWidth <= 768
                        ? "object-contain "
                        : "object-cover h-[390px]"
                    }`}
                    // autoPlay
                    loop
                    // muted
                    controls={[
                      "PlayPause",
                      "Seek",
                      "Time",
                      "Volume",
                      "Fullscreen",
                    ]}
                    // poster="http://sourceposter.jpg"
                    onCanPlayThrough={() => {
                      // Do stuff
                    }}
                  >
                    <source src={video.main_video} type="video/mp4" />
                    <track
                      width="100%"
                      height="100%"
                      className="!h-[21rem] w-full rounded-lg object-fill shadow-md"
                      label="English"
                      kind="subtitles"
                      srcLang="en"
                      src={video.main_video}
                      default
                    />
                  </Video>
                </div>
              ))}
            </section>
          </CustomTabPanel>
        </Box>
      </div>
    );
}

export default VideoList;



