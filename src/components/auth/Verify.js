
import React, { useContext } from "react";
import { useVerifyUserMutation } from "../../redux/services/auth/verifyAPI";
import { useFormik } from "formik";
import queryString from 'query-string';
import Swal from 'sweetalert2';
import { useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import HeadShake from 'react-reveal/HeadShake';
import { FaUserEdit } from "react-icons/fa";
import {  useNavigate } from "react-router-dom";
import { UserContext } from "../../UserContext";
import useLoginToken from "./useLoginToken";



export default function Verify({ setVerify, setExpanded, setChangePass, mobile_number, password, setUser, rememberPass, user_id }) {
    const { loginToken } = useLoginToken();

    const userContext = useContext(UserContext);


    const [verifyUser, { error, isError }] = useVerifyUserMutation();
    const navigate = useNavigate();
    const form = useFormik({
        initialValues: { active_code: "", },

        onSubmit: async (values, { setSubmitting, resetForm }) => {
            if (isError) {
                console.log(error.data)
            }
            else {
                const response = await verifyUser(queryString.stringify({
                    active_code: values.active_code,

                }));
                console.log(response)
                console.log(rememberPass)
                if (response.data) {
                    
                    if (response.data.remember === true) {
                    
                        setChangePass(true);
                        setVerify(false)
                        setUser(response.data.user)
                        // navigate(`/`, { state: { user: user_id } });
                    }
                    else {
                        if (mobile_number) {
                            loginToken(mobile_number, password, userContext, navigate);
                            setTimeout(() => {
                                setSubmitting(false)
                            }, 2000);
                            localStorage.setItem("loginCheck", true);



                        }

                        Swal.fire({
                            icon: 'success',
                            // title: 'Yes...',
                            text: "ثبت نام شما با موفقیت انجام شد",
                            // footer: '<a href="">Why do I have this issue?</a>'
                        })
                        setVerify(false);
                        setExpanded(false)
                        navigate('/');
                    }

                } else {
                    Swal.fire({
                        icon: 'warning',
                        // title: 'Yes...',
                        text: response.error.data.error,
                    }).then(() => {
                        // Callback function after the Swal modal is closed
                        resetForm();
                    });
                }



                // navigate('/');
                setTimeout(() => {
                    setSubmitting(false)
                }, 2000);
            }



        },
        validate: (values) => {
            const errors = {};
            if (!values.active_code) {
                errors.active_code = 'لطفا کد فعال سازی را بنویسید'
            } else if (values.active_code.length < 5 || values.active_code.length > 5) {
                errors.active_code = 'کدفعال سازی اشتباه است '
            }

            return errors
        }

    })


    return (
        <div dir="rtl" className=" relative top-16 ">
            <Box position='relative' marginBottom={15}>
                <Box
                    maxWidth={{ sm: 720, md: 1236 }}
                    width={1}
                    margin='0 auto'
                    paddingX={2}
                    paddingY={{ xs: 4, sm: 6, md: 8 }}
                    paddingBottom={10}
                >


                    <div className="    relative py-3  max-w-xs md:max-w-xl sm:mx-auto m-auto ">
                        <div className="relative px-4  pb-10 pt-5 bg-[#ffffff71] backdrop-blur-[9px]  shadow-2xl   z-[90]  rounded-md ">
                            {/* < Link to='/'>
                                <img className=' relative right-0 cursor-pointer h-[4.5rem] ' src='../../../media/logo/light_logo.png' alt='logo' />
                            </Link> */}
                            <button className=" text-gray-600" onClick={() => { setExpanded(false); setVerify(false); }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                            <div className="max-w-md mx-auto pt-6 text-[#737578] font-bold">
                                <div className="flex justify-between items-center mb-2">
                                    <div className=" flex gap-2 justify-center items-center">
                                        <FaUserEdit size={20} />
                                        <h4>فعال سازی حساب </h4>

                                    </div>

                                </div>
                                <div className="divide-y divide-gray-200">
                                    <form  onSubmit={form.handleSubmit}>
                                        <div className="  leading-6 space-y-2 text-gray-700  sm:leading-7   text-sm child:text-white child:md:text-light-blue child:md:dark:text-white  ">
                                            <div className="relative ">
                                                <input
                                                    autoComplete="off"
                                                    id="active_code"
                                                    name="active_code"
                                                    type="text"
                                                    value={form.values.active_code}
                                                    onChange={form.handleChange}
                                                    onBlur={form.handleBlur}
                                                    className={` pr-5 text-right  mt-3 md:mt-0  rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md`}

                                                    placeholder='کد فعال سازی' />
                                            </div>
                                            <HeadShake bottom >
                                                {form.errors.active_code && form.touched.active_code &&
                                                    <span className=" block pl-5  text-gold !mb-5 ">
                                                        <Box sx={{
                                                            // color: theme.palette.primary.main,
                                                        }}>{form.errors.active_code}
                                                        </Box>
                                                    </span>}
                                            </HeadShake>
                                            <div class=" bg-[#e6e4e4ee] backdrop-blur-[2px]   mt-2 relative mx-auto max-w-md rounded-lg  from-pink-300 to-blue-300  flex   bg-gradient-to-tr from-pink-300 to-blue-300 p-0.5 shadow-lg">
                                                <button
                                                    type="submit"
                                                    onClick={form.submitForm}
                                                    disabled={form.isSubmitting}
                                                    class=" w-full  m-[0.1rem] text-lg font-bold inline-block rounded bg-neutral-50 px-6 pb-2   uppercase leading-normal 
                                                    text-grey hover:text-secondary-900 flex-1  backdrop-brightness-150 shadow-2xl   py-3 focus:bg-neutral-100 focus:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)] focus:outline-none focus:ring-0 active:bg-neutral-200 active:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)]  ">
                                                    {form.isSubmitting ? <span>درحال بارگذاری...</span> : <span>ارسال</span>}
                                                </button>
                                            </div>

                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </Box>
            </Box>
        </div>
    );
}