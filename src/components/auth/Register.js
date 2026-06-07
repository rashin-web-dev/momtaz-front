
import React, { useState } from "react";
import { useCreateUserMutation, } from '../../redux/services/auth/registerAPI';
import { useFormik } from "formik";
import queryString from 'query-string';
import Swal from 'sweetalert2';
import Box from '@mui/material/Box';
import { motion } from "framer-motion";
import { FaUserEdit } from "react-icons/fa";
import { PasswordInput } from "./PasswordInput";
import useLoginToken from "./useLoginToken";






export default function Register({ setExpanded, setRegister, setLogin, setVerify, setPassword, setMobileNumber }) {
    const { isValidIranianMobile } = useLoginToken();

    const [remember, setRemember] = useState(JSON.parse(localStorage.getItem('remember')));
    const [createUser, { error, isError },] = useCreateUserMutation();
    const form = useFormik({
        initialValues: {
            name: "", family: "",
            mobile_number: "", password: "",
            repassword: "",
            checkboxField: false,
        },

        onSubmit: async (values, { setSubmitting, resetForm }) => {
            if (isError) {
                console.log(error.data)
            }
            else {
                const response = await createUser(queryString.stringify({
                    name: values.name,
                    family: values.family,
                    mobile_number: values.mobile_number,
                    password: values.password,

                }));
                console.log(response)
                if (remember === true) {
                    localStorage.setItem("remember", "true");
                    localStorage.setItem("user", JSON.stringify({
                        mobile_number: values.mobile_number,
                        password: values.password,

                    }));
                } else {
                    localStorage.removeItem("remember");
                    localStorage.removeItem("user");
                }
                if (response.data) {

                    Swal.fire({
                        icon: 'success',
                        // title: 'Yes...',
                        text: "پیام فعال سازی ارسال شد",
                        // footer: '<a href="">Why do I have this issue?</a>'
                    })
                    
                    if (values.checkboxField) {
                        localStorage.setItem("remember", "true");
                        localStorage.setItem("user", JSON.stringify({
                            mobile_number: values.mobile_number,
                            password: values.password
                        }));
                    }
                    await setRegister(false);
                    await setMobileNumber(values.mobile_number);
                    await setPassword(values.password);
                    await setVerify(true);

                    // navigate('/verify', { state: { mobile_number: values.mobile_number, password: values.password } });

                    setTimeout(() => {
                        setSubmitting(false)
                    }, 2000);
                } else {

                    Swal.fire({
                        icon: 'warning',
                        // title: 'Yes...',
                        text: response.error.data.mobile_number,
                    }).then(() => {
                        // Callback function after the Swal modal is closed
                        resetForm();
                    });
                

                }
            }

        },
        validate: (values) => {
            const errors = {};
            if (!values.name) {
                errors.name = 'لطفا نام خود را بنویسید'
            } else if (values.name.length < 2) {
                errors.name = 'complete your name'
            }
            if (!values.family) {
                errors.family = 'لطفا نام خانوادگی خود را بنویسید'
            } else if (values.name.length < 2) {
                errors.family = 'کامل کنید'
            }
            if (!values.mobile_number) {
                errors.mobile_number = 'شماره موبایل خود را بنویسید'
            } else if (!isValidIranianMobile(values.mobile_number)) {
                errors.mobile_number = 'شماره موبایل صحیح نیست'
            }

            if (!values.password) {
                errors.password = 'رمز عبور خود رابنویسید'
            } else if ((values.password).length < 4) {
                errors.password = 'رمز عبور باید حداقل 4 کارکتر یا عدد باشد'
            }
            if (!values.repassword) {
                errors.repassword = 'تکرار رمز عبور را بنویسید'

            }
            if (values.password !== values.repassword) {
                errors.repassword = 'رمز عبور وتکرار آن مغایرت دارند'
            }
            return errors
        }
    })

    return (
        // <div dir="rtl" id='contact' className="  w-full
        // h-screen

        // bg-gradient-to-r from-violet-200 to-pink-200
        // background-animate">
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
                            <button className=" text-gray-600" onClick={() => { setExpanded(false); setRegister(false) }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>


                            <div className="max-w-md mx-auto pt-6 text-grey font-bold">
                                <div className="flex justify-between items-center ">
                                    <div className=" flex gap-2 justify-center items-center">
                                        <FaUserEdit size={20} />
                                        <h4>ثبت نام</h4>

                                    </div>
                                    {/* <div className=" flex gap-1 cursor-pointer" onClick={() => navigate(-1)}>
                                        <span>بازگشت</span>
                                        <AiFillBackward size={25} />
                                    </div> */}
                                </div>
                                <div className="divide-y divide-gray-200">
                                    <form  onSubmit={form.handleSubmit}>
                                        <div className="  leading-6 space-y-2 text-gray-700  sm:leading-7   text-sm child:text-white child:md:text-light-blue child:md:dark:text-white  ">
                                            <div className="relative ">
                                                <input
                                                    autoComplete="off"
                                                    id="name"
                                                    name="name"
                                                    type="text"
                                                    value={form.values.name}
                                                    onChange={form.handleChange}
                                                    onBlur={form.handleBlur}
                                                    className={` pr-5 text-right  mt-3 md:mt-0  rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md`}

                                                    placeholder='نام' />
                                            </div>
                                            <motion.div animate={{x:[-5,5,-5,5,0]}} transition={{duration:0.4}}>
                                                {form.errors.name && form.touched.name &&
                                                    <span className=" block pl-5  text-gold !mb-5 ">
                                                        <Box sx={{
                                                            // color: theme.palette.primary.main,
                                                        }}>{form.errors.name}
                                                        </Box>
                                                    </span>}
                                            </motion.div>
                                            <div className="relative">
                                                <input
                                                    autoComplete="off"
                                                    id="family"
                                                    name="family"
                                                    type="text"
                                                    value={form.values.family}
                                                    onChange={form.handleChange}
                                                    onBlur={form.handleBlur}
                                                    className={` pr-5 text-right   md:mt-0  rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md`}
                                                    placeholder='نام خانوادگی' />
                                            </div>
                                            <motion.div animate={{x:[-5,5,-5,5,0]}} transition={{duration:0.4}}>
                                                {form.errors.family && form.touched.family &&
                                                    <span className=" block pl-5 text-gold !mb-5 ">
                                                        <Box sx={{
                                                            // color: theme.palette.primary.main,
                                                        }}>{form.errors.family}
                                                        </Box>
                                                    </span>}
                                            </motion.div>
                                            <div className="relative">
                                                <input
                                                    autoComplete="off"
                                                    id="mobile_number"
                                                    name="mobile_number"
                                                    type="text"
                                                    value={form.values.mobile_number}
                                                    onChange={form.handleChange}
                                                    onBlur={form.handleBlur}
                                                    className={`pr-5 text-right   rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md `}
                                                    placeholder='موبایل' />
                                            </div>
                                            <motion.div animate={{x:[-5,5,-5,5,0]}} transition={{duration:0.4}}>
                                                {form.errors.mobile_number && form.touched.mobile_number &&
                                                    <span className=" block text-gold !mb-5 ">
                                                        <Box sx={{
                                                            // color: theme.palette.primary.main,
                                                        }}>{form.errors.mobile_number}
                                                        </Box>
                                                    </span>}
                                            </motion.div>
                                            <div className="relative">
                                                <PasswordInput
                                                    id="password"
                                                    name="password"
                                                    value={form.values.password}
                                                    onChange={form.handleChange}
                                                    onBlur={form.handleBlur}
                                                    placeholder="رمز عبور"
                                                />
                                            </div>
                                            <motion.div animate={{x:[-5,5,-5,5,0]}} transition={{duration:0.4}}>
                                                {form.errors.password && form.touched.password &&
                                                    <span className=" block pl-5 text-gold !mb-5 ">
                                                        <Box sx={{
                                                            // color: theme.palette.primary.main,
                                                        }}>{form.errors.password}
                                                        </Box>
                                                    </span>}
                                            </motion.div>
                                            <div className="relative">
                                                <PasswordInput
                                                    id="repassword"
                                                    name="repassword"
                                                    value={form.values.repassword}
                                                    onChange={form.handleChange}
                                                    onBlur={form.handleBlur}
                                                    placeholder="تکرار رمز عبور"
                                                />
                                            </div>
                                            <motion.div animate={{x:[-5,5,-5,5,0]}} transition={{duration:0.4}}>
                                                {form.errors.repassword && form.touched.repassword &&
                                                    <span className=" block pl-5 text-gold !mb-5 ">
                                                        <Box sx={{
                                                            // color: theme.palette.primary.main,
                                                        }}>{form.errors.repassword}
                                                        </Box>
                                                    </span>}
                                            </motion.div>

                                            <div className=" ">
                                                <div className="flex justify-between items-center   mt-2 pt-1  font-bold text-sm text-grey">
                                                    <p className="mb-0">
                                                        حساب کاربری دارید?{" "}
                                                        <h3 className=" inline-block cursor-pointer" onClick={() => { setRegister(false); setLogin(true); }}>ورود</h3>
                                                    </p>
                                                    <div className="mb-[0.125rem] block min-h-[1.5rem] ">
                                                        <div className="form-control ">
                                                            <label className="cursor-pointer label">
                                                                <h3  >مرا بخاطر بسپار</h3>
                                                                <input
                                                                    type="checkbox"
                                                                    name="checkboxField"
                                                                    checked={form.values.checkboxField}
                                                                    onChange={form.handleChange}
                                                                    className="checkbox [--chkfg:#737578]  [--chkbg:#F9F7F7] mr-2 checkbox-sm checked:border-[#737578]" />
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>


                                                <div className=" bg-[#e6e4e4ee] backdrop-blur-[2px]   mt-2 relative mx-auto max-w-md rounded-lg  from-pink-300 to-blue-300  flex   bg-gradient-to-tr from-pink-300 to-blue-300 p-0.5 shadow-lg">
                                                    <button
                                                        type="submit"
                                                        onClick={form.submitForm}
                                                        disabled={form.isSubmitting}
                                                        className=" w-full  m-[0.1rem] text-lg font-bold inline-block rounded bg-neutral-50 px-6 pb-2   uppercase leading-normal 
                                                    text-grey hover:text-secondary-900 flex-1  backdrop-brightness-150 shadow-2xl   py-3 focus:bg-neutral-100 focus:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)] focus:outline-none focus:ring-0 active:bg-neutral-200 active:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)]  ">
                                                        {form.isSubmitting ? <span>درحال بارگذاری...</span> : <span>ثبت نام</span>}
                                                    </button>
                                                </div>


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