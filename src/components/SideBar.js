import React, {  useEffect, useState  } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Reveal from 'react-reveal/Reveal';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { FaLandmark } from "react-icons/fa6";
import { GiProgression } from "react-icons/gi";
import { FaBookOpenReader } from "react-icons/fa6";
import { BiSolidMoviePlay } from "react-icons/bi";
import { FaMapSigns } from "react-icons/fa";
import { useGetLearnVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetSchoolVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetStudentVideosQuery } from '../redux/services/gallery/videoAPI';






const SideBar = ({ navbar, handleSidebarClose, setOpenSidebar, openSidebar, open }) => {
    const { data:learn_vid} = useGetLearnVideosQuery()
    const { data:school_vid} = useGetSchoolVideosQuery()
    const { data:student_vid } = useGetStudentVideosQuery()
    const [showTeacher, setShowTeacher] = useState(false);
    const [showVideo, setShowVideo] = useState(false);

    const teacherClick = () => {
        setShowTeacher(!showTeacher);
        setShowVideo(false);
    }; 

    const videoClick = () => {
        setShowVideo(!showVideo);
        setShowTeacher(false)
    }; 

    useEffect(() => {
        const handleScroll = () => {
            if (openSidebar) {
                setOpenSidebar(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [openSidebar]);





    return (
        <>

            <Drawer
                anchor='right'
                onClose={() => handleSidebarClose()}
                open={open}
                variant='temporary'
                sx={{
                    '& .MuiPaper-root': {
                        width: '100%',
                        maxWidth: 176,
                        backgroundColor: '#69656571',
                        backdropFilter: 'blur(2rem)',
                        color: '#d8d8de',

                    },
                }}
            >
                <Box sx={{ height: '100%', padding: 1, marginTop: '3rem' }} >
                    <div className={`sidebar ${navbar ? 'active' : ''} ${open ? 'open' : ''}`}>
                        <div dir='rtl'
                            // ref={navbarRef}
                            className={` font-Yekan-Bakh flex-col  md:flex  items-between rounded-sm justify-self-center  md:gap-2 lg:gap-6  md:flex-row  md:pb-0 md:mt-0 block opacity-100"
                            }`}
                        >
                            < Link to='/'>
                                <img className=' m-auto mb-6 cursor-pointer h-[3.5rem] md:h-[4.5rem]' src='../../media/logo/light_logo.png' alt='logo' />
                            </Link>
                            <NavLink to={`/branch-info`}>
                                <div className=' flex justify-center gap-1 items-start mr-4 mb-[-0.5rem]'>
                                    <span><FaLandmark /></span>
                                    <h3 className='  text-[1rem] font-semibold nav_items single mb-2'>معرفی آموزشگاه</h3>
                                </div>
                            </NavLink>

                            {/* <li className="relative group list-none left-4">
                                <Link exact='true' className="text-[1rem] font-semibold mb-[69px] " >
                                    <div className=' flex justify-center gap-1 items-baseline'>
                                        <span><GiProgression /></span>
                                        <h3 className='h-[2.9rem]'>دوره ها</h3>
                                    </div>
                                </Link>
                                <ul className=" top-8  absolute text-[#264247] w-[8rem]   hidden space-y-1  group-hover:block child:list-none text-center  mb-4 bg-[#e6e4e4ee] backdrop-blur-[2px]  shadow-2xl   z-[90] 
                    [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8 [&>*:first-child]:border-[#BF953F] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-6">
                                    <Reveal effect="fadeInUp" effectOut="fadeOutLeft">
                                        <li>
                                            <Link exact='true' to='/courses/child'>
                                                <h3 className='text-[1rem] font-semibold nav_items single px-8'>کودکان</h3>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link exact='true' to='/courses/teenager'>
                                                <h3 className='text-[1rem] font-semibold nav_items single px-8'>نوجوانان</h3>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link exact='true' to='/courses/adult'>
                                                <h3 className='text-[1rem] font-semibold nav_items single px-8'>بزرگسالان</h3>
                                            </Link>
                                        </li>
                                    </Reveal>
                                </ul>
                            </li> */}
                            <NavLink to='/courses'>
                                <div className=' flex justify-center gap-1 items-start -mr-[37px] mb-[-0.5rem]'>
                                    <span><GiProgression /></span>
                                    <h3 className='  text-[1rem] font-semibold nav_items single mb-2'> دوره ها</h3>
                                </div>
                            </NavLink>

                            <li onClick={teacherClick} className="relative  list-none left-4">
                                <Link exact='true' className="text-[1rem] font-semibold mb-[69px] " >
                                    <div className=' flex justify-center gap-1 ml-[9px] items-baseline'>
                                        <span><FaBookOpenReader /></span>
                                        <h3 className='h-[2.9rem]'>اساتید</h3>
                                    </div>
                                </Link>
                                <ul className={` top-8 right-[29%]  absolute text-[#264247] w-[8rem]  
                                  space-y-1  ${showTeacher ? 'block' : 'hidden'} child:list-none text-center  mb-4 bg-[#e6e4e4ee] backdrop-blur-[2px]  shadow-2xl   z-[90] 
                    [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8
                     [&>*:first-child]:border-[#BF953F] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-6`}>
                                    <Reveal effect="fadeInUp" effectOut="fadeOutLeft">
                                        <li>
                                            <Link exact='true' to='/branch/1'>
                                                <h3 className='text-[1rem] font-semibold nav_items single px-4'>شعبه کیانشهر</h3>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link exact='true' to='/branch/2'>
                                                <h3 className='text-[1rem] font-semibold nav_items single px-4'>شعبه کمپلو</h3>
                                            </Link>
                                        </li>
                                    </Reveal>
                                </ul>
                            </li>

                            <li onClick={videoClick} className="relative group list-none left-4">
                                <Link exact='true' className="text-[1rem] font-semibold mb-[69px] " >
                                    <div className=' flex justify-center gap-1 items-center'>
                                        <span className=' h-10'><BiSolidMoviePlay size={18} /></span>
                                        <h3 className='h-[2.9rem] '>ویدیوها</h3>
                                    </div>
                                </Link>
                                <ul className={`text-[#264247] top-8 right-[29%]  ${showVideo ? 'block' : 'hidden'}  absolute  w-[8rem]    space-y-1   child:list-none text-center  mb-4 bg-[#e6e4e4ee] backdrop-blur-[2px]  shadow-2xl   z-[90] 
                    [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8 [&>*:first-child]:border-[#BF953F]
                     [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-6`}>
                                    <Reveal effect="fadeInUp" effectOut="fadeOutLeft">

                                        <li>
                                            <Link to={`/video/learn`} state={{ videos: learn_vid, value:"0"}}>
                                                <h3 className='text-[1rem] font-semibold nav_items single px-4'> آموزش رایگان</h3>
                                            </Link>
                                        </li>
                                        <li>
                                        <Link to={`/video/student`} state={{ videos: student_vid, value:"1" }}>
                                                <h3 className='text-[1rem] font-semibold nav_items single  px-4'> زبان آموزان</h3>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to={`/video/school`} state={{ videos: school_vid, value:"2"}}>
                                                <h3 className='text-[1rem] font-semibold nav_items single  px-4'>آموزشگاه</h3>
                                            </Link>
                                        </li>

                                    </Reveal>
                                </ul>
                            </li>

                            {/* <NavLink exact='true' to={`/branch-info`}>
                                <div className=' flex justify-center gap-1 items-start'>
                                    <span><FaMapSigns /></span>
                                    <h3 className='  text-[1rem] font-semibold nav_items single'> اطلاعات شعب</h3>
                                </div>
                            </NavLink> */}



                        </div>
                    </div>
                </Box>
            </Drawer>
        </>
    );
}

export default SideBar;