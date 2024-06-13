import React, { useState, useEffect, useRef, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Reveal from 'react-reveal/Reveal';
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";
import { UserContext } from '../UserContext';
import Search from './search/search';
import Login from './auth/Login';
import Register from './auth/Register';
import CheckMobile from './auth/CheckMobile';
import Verify from './auth/Verify';
import ChangePassword from './auth/ChangePassword';
import { useLocation } from 'react-router-dom';
import { Bounce } from "react-reveal";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useGetPanelQuery } from '../redux/services/auth/Panel';
import SideBar from './SideBar';
import { FaLandmark } from "react-icons/fa6";
import { GiProgression } from "react-icons/gi";
import { BiSolidMoviePlay } from "react-icons/bi";
import { FaMapSigns } from "react-icons/fa";
import { useGetLearnVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetSchoolVideosQuery } from '../redux/services/gallery/videoAPI';
import { useGetStudentVideosQuery } from '../redux/services/gallery/videoAPI';

const BaseHeader = () => {
    const location = useLocation();
    const data = location;
    const isMobile = window.innerWidth < 950;
    const [navbar, setNavbar] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);
    const [mobile_number, setMobileNumber] = useState('');
    const [password, setPassword] = useState('');
    const [user_id, setUser] = useState(null);
    const [check_mobile, setCheckMobile] = useState(false);
    const { data:learn_vid} = useGetLearnVideosQuery()
    const { data:school_vid} = useGetSchoolVideosQuery()
    const { data:student_vid } = useGetStudentVideosQuery()

    const handleSidebarOpen = () => {
        setOpenSidebar(true);
    };

    const handleSidebarClose = () => {
        setOpenSidebar(false);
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

    const open = isMobile && openSidebar;

    const navbarRef = useRef(null);
    const { user, LogoutUser } = useContext(UserContext);
    const { data: c_user } = useGetPanelQuery(user?.id);

    const navigate = useNavigate();

    const [expanded, setExpanded] = useState(false);
    const [login, setLogin] = useState(false);
    const [register, setRegister] = useState(false);
    const [rememberPass, setRememberPass] = useState(false);
    const [verify, setVerify] = useState(false);
    const [changePass, setChangePass] = useState(false);

    const loginHandle = () => {
        setExpanded(!expanded);
        setLogin(true);
    };
    const registerHandle = () => {
        setExpanded(!expanded);
        setRegister(true);
    };

    const logoutHandle = async () => {
        LogoutUser();

        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
            }
        })
        Toast.fire({
            icon: 'success',
            title: 'با موفقیت خارج شدید'
        })
        navigate('/');
    }

    useEffect(() => {
        let timeoutId;

        const handleMouseLeave = (event) => {
            if (!navbarRef.current.contains(event.relatedTarget)) {
                clearTimeout(timeoutId); // Clear the previous timeout if the mouse re-enters before the timeout expires
                timeoutId = setTimeout(() => {
                    setNavbar(false);
                }, 1000);
            }
        };

        const currentNavbarRef = navbarRef.current;

        if (currentNavbarRef) {
            currentNavbarRef.addEventListener("mouseleave", handleMouseLeave);
        }

        return () => {
            if (currentNavbarRef) {
                currentNavbarRef.removeEventListener("mouseleave", handleMouseLeave);
            }
            clearTimeout(timeoutId);
        }
    }, []);





    return (
        <>
            {/* {expanded ?
            
        } */}
            
                <div className={`text-md w-full bg-[#ffffff71] backdrop-blur-[9px] shadow-2xl absolute z-[90] top-8  ${expanded ? 'h-screen ' : 'h-[3.8rem] md:h-[4.7rem] transition duration-[900ms] ease-in-out'}`}>
                    {expanded && login ? (
                        <Bounce right>
                            <div className="absolute w-full h-full">
                                <Login expanded={expanded} setExpanded={setExpanded} setLogin={setLogin} setRegister={setRegister} setRememberPass={setRememberPass} />
                            </div>
                        </Bounce>
                    ) : (register ? (
                        <Bounce left>
                            <div className="absolute w-full h-full">
                                <Register setPassword={setPassword} setMobileNumber={setMobileNumber} expanded={expanded} setExpanded={setExpanded} setLogin={setLogin} setRegister={setRegister} setRememberPass={setRememberPass} setVerify={setVerify} />
                            </div>
                        </Bounce>
                    ) : (rememberPass ? (
                        <Bounce top>
                            <div className="absolute w-full h-full">
                                <CheckMobile setCheckMobile={setCheckMobile} setUser={setUser} expanded={expanded} setExpanded={setExpanded} setLogin={setLogin} setRegister={setRegister} setRememberPass={setRememberPass} setVerify={setVerify} />
                            </div>
                        </Bounce >
                    ) : (verify ? (
                        <Bounce bottom>
                            <div className="absolute w-full h-full">
                                <Verify setUser={setUser} user_id={user_id} check_mobile={check_mobile} password={password} mobile_number={mobile_number} expanded={expanded} setChangePass={setChangePass} setExpanded={setExpanded} setLogin={setLogin} setRegister={setRegister} rememberPass={rememberPass} setVerify={setVerify} />
                            </div>
                        </Bounce>
                    ) : (changePass ? (
                        <Bounce right>
                            <div className="absolute w-full h-full">
                                <ChangePassword  setLogin={setLogin} user_id={user_id} data={data} setChangePass={setChangePass} expanded={expanded} setExpanded={setExpanded} setRegister={setRegister} setRememberPass={setRememberPass} setVerify={setVerify} />
                            </div>
                        </Bounce >
                    ) : null))))}


                    {/* <div className='  text-sm h-[4.7rem]  w-full bg-[#ffffff71] backdrop-blur-[9px]  shadow-2xl absolute  z-[90] '> */}
                    <div className=' pt-1  text-black  max-w-[87%] m-auto align-baseline '>
                        <nav >
                            <div className="justify-between mx-auto  md:items-center md:flex ">
                                <div className=''>
                                    {data && data.state?.arrow && data.state.arrow &&
                                        <Bounce left>
                                            <div className=" absolute top-[0.7rem] left-[5.5rem]">
                                                <FaLongArrowAltRight size={50} color='#BF953F' />
                                            </div>
                                        </Bounce>
                                    }
                                    <div id="auth" className="flex text-[1rem] font-semibold  items-center justify-between  md:py-5 ">
                                        <div className=' flex  items-end  mb-[1rem] text-[#264247]'>
                                            {user && user
                                                ? (<li className=" relative group list-none  flex gap-2   h-[1.8rem] ">
                                                    <Bounce top >
                                                    <Link exact='true' className="font-semibold mb-[69px]  !m-[auto] " >
                                                        {/* <h3>{user?.name} {user?.family}</h3> */}
                                                        {user && <h3 className='flex gap-2 w-max  mr-2  pt-2 md:pt-0 h-[3.9rem]  '>{c_user?.User?.name} {c_user?.User?.family}</h3>}
                                                        {/* <h3>{user}</h3> */}
                                                    </Link>
                                                    </Bounce>
                                                    {/* <a  className="text-black hover:text-[#264247]">PAGES</a> */}
                                                    <ul className="  top-10  absolute  w-[8rem]   hidden space-y-1 child:cursor-pointer  group-hover:block child:list-none text-center  mb-4 bg-[#e6e4e4ee] backdrop-blur-[2px]  shadow-2xl   z-[90] 
                    [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8 [&>*:first-child]:border-[#BF953F] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-6">
                                                        <Reveal effect="fadeInUp" effectOut="fadeOutLeft">

                                                            {/* <li className='cursor-pointer  nav_items px-[0.5rem]'><Link exact='true' to='/dashboard'>داشبورد</Link></li>
                                                    <li className=' cursor-pointer  nav_items px-8 student w-40 text-justify'><Link exact='true' to='/favorites'>تغییر رمز عبور</Link></li>
                                                    <li className=' cursor-pointer  nav_items px-8' onClick={logoutHandle}>خروج</li> */}
                                                            <li>
                                                                <Link exact='true' to='/panel'>
                                                                    <h3 className='text-[1rem] font-semibold nav_items px-4 single'>پنل دانش آموزی</h3>
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                {/* <Link exact='true' to={`/change-password/${user.id}`} state={{ user: user?.id }}> */}
                                                                    <h3 onClick={() => {  setChangePass(true); setExpanded(true) }} className='text-[1rem] font-semibold nav_items px-8 single'>تغییر رمز </h3>
                                                                {/* </Link> */}
                                                            </li>
                                                            <li>
                                                                <Link exact='true'>
                                                                    <h3 className='text-[1rem] font-semibold nav_items px-8 single' onClick={logoutHandle}>خروج</h3>
                                                                </Link>
                                                            </li>
                                                        </Reveal>
                                                    </ul>
                                                </li>)
                                                : (<>
                                                    {/* <div className=' flex gap-2 w-[7rem] pt-1  mr-2 h-8 '>
                                                <Link to='./register'>ثبت نام</Link>
                                                <Link to='./login'>ورود</Link>
                                            </div> */}
                                                    <div className=' flex text-center h-[1.7rem] pt-3 md:pt-0'>
                                                        <h3 className='text-[1rem] font-semibold  cursor-pointer' onClick={registerHandle}>ثبت نام</h3>
                                                        <h3 className='text-[1rem] font-semibold  px-3 cursor-pointer' onClick={loginHandle}>ورود</h3>
                                                    </div>
                                                </>)

                                            }
                                            {/* <span className=' h-6'>|</span> */}
                                            <div className={` hidden md:!block`}><Search /></div>

                                        </div>


                                        <div className={`md:hidden ${isMobile && 'flex'}`}>
                                            {isMobile &&
                                                < Link to='/'>
                                                    <img className=' drop-shadow-lg cursor-pointer h-[57px] lg:h-[63px] ' src='../../media/logo/light_logo.png' alt='logo' />
                                                </Link>
                                            }

                                            <button
                                                className="p-2 text-gray-700 rounded-md   border-none outline-none focus:border-gray-400 focus:border focus:outline-none hover:outline-none"
                                                onClick={() => handleSidebarOpen()}
                                            >
                                                {navbar ? (
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="w-6 h-6"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="w-6 h-6"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                        strokeWidth={2}
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M4 6h16M4 12h16M4 18h16"
                                                        />
                                                    </svg>
                                                )}
                                            </button>

                                        </div>

                                    </div>

                                </div>

                                <div ref={navbarRef}>

                                    {isMobile

                                        ?
                                        (<SideBar setOpenSidebar={setOpenSidebar} openSidebar={openSidebar} navbar={navbar} handleSidebarClose={handleSidebarClose} open={open} />)
                                        : (

                                            <div
                                                // ref={navbarRef}
                                                className={` flex-col text-[#264247] sm:flex  items-center rounded-sm justify-self-center  md:flex  sm:gap-2 md:gap-2 lg:gap-6  md:flex-row  md:pb-0 md:mt-0 ${navbar ? "block opacity-100" : "hidden"
                                                    }`}
                                            >

                                                <NavLink exact='true' to='https://www.momtaz-academy.ir/#footer'>
                                                    <div className=' flex justify-center gap-1 items-baseline'>
                                                        <h3 className='h-[3.9rem] mt-6 text-[1rem] font-semibold nav_items'>اطلاعات شعب</h3>
                                                        <span><FaMapSigns /></span>
                                                    </div>
                                                </NavLink>

                                                <li className="relative group list-none">
                                                    <Link exact='true' className="text-[1rem] font-semibold mb-[69px] " >

                                                        <div className=' flex justify-center gap-1 items-center'>
                                                            <h3 className='h-[3.9rem] mt-6'>ویدیوها</h3>
                                                            <span className=' h-10'><BiSolidMoviePlay size={18} /></span>
                                                        </div>
                                                    </Link>
                                                    {/* ********************* */}
                                                    <ul className=" top-16  absolute  w-[8rem] hidden  space-y-1  group-hover:block child:list-none text-center  mb-4 bg-[#e6e4e4ee] backdrop-blur-[2px]  shadow-2xl   z-[90] 
                    [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8 [&>*:first-child]:border-[#BF953F] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-6">
                                                        <Reveal effect="fadeInUp" effectOut="fadeOutLeft">

                                                            <li>
                                                            <Link to={`/video/learn`} state={{videos:learn_vid}}>
                                                                    <h3 className='text-[1rem] font-semibold nav_items single px-4'> آموزش رایگان</h3>

                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link to={`/video/student`} state={{videos:student_vid, }}>
                                                                    <h3 className='text-[1rem] font-semibold nav_items single  px-8 student w-40 text-justify'> دانش آموزان</h3>
                                                                </Link>
                                                            </li>
                                                            <li>
                                                            <Link to={`/video/school`} state={{videos:school_vid, }}>

                                                                    <h3 className='text-[1rem] font-semibold nav_items  single px-8 student w-40 text-justify'>آموزشگاه</h3>
                                                                </Link>
                                                            </li>

                                                            

                                                        </Reveal>
                                                    </ul>
                                                </li>
                                                <li className="relative group list-none">
                                                    <Link exact='true' className="text-[1rem] font-semibold mb-[69px] " >
                                                        <div className=' flex justify-center gap-1 items-baseline'>
                                                            <h3 className='h-[3.9rem] mt-6'>دوره ها</h3>
                                                            <span><GiProgression /></span>
                                                        </div>
                                                    </Link>
                                                    <ul className=" top-16  absolute  w-[8rem]   hidden space-y-1  group-hover:block child:list-none text-center  mb-4 bg-[#e6e4e4ee] backdrop-blur-[2px]  shadow-2xl   z-[90] 
                    [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8 [&>*:first-child]:border-[#BF953F] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-6">
                                                        <Reveal effect="fadeInUp" effectOut="fadeOutLeft">
                                                            <li>
                                                                <Link exact='true' to='/courses/child'>
                                                                    <h3 className='text-[1rem] font-semibold nav_items single px-8'>کودکان</h3>
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link exact='true' to='/courses/teenager'>
                                                                    <h3 className='text-[1rem] font-semibold nav_items single file:px-8'>نوجوانان</h3>
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link exact='true' to='/courses/adult'>
                                                                    <h3 className='text-[1rem] font-semibold nav_items single px-8'>بزرگسالان</h3>
                                                                </Link>
                                                            </li>
                                                        </Reveal>
                                                    </ul>
                                                </li>
                                                <NavLink to='https://www.momtaz-academy.ir/#info'>
                                                    <div className=' flex justify-center gap-1 items-baseline'>
                                                        <h3 className='h-[3.9rem] mt-6 text-[1rem] font-semibold nav_items'>معرفی آموزشگاه</h3>
                                                        <span><FaLandmark /></span>
                                                    </div>

                                                </NavLink>
                                                <NavLink to='/'>
                                                    <img className=' drop-shadow-lg cursor-pointer h-[71px] lg:h-[63px] mb-6' src='../../media/logo/light_logo.png' alt='logo' />
                                                </NavLink>
                                            </div>

                                        )}

                                </div>

                            </div>
                        </nav>
                    </div >
                </div >

        </>


    );
};

export default BaseHeader;

