
import React, { useContext, useState } from "react";
import { useLoginUserMutation } from "../../redux/services/auth/loginAPI";
import { useFormik } from "formik";
import { UserContext } from "../../UserContext";
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import { motion } from "framer-motion";
import { FaUserEdit } from "react-icons/fa";
import { PasswordInput } from "./PasswordInput";
import useLoginToken from "./useLoginToken";




export default function Login({ setExpanded, setLogin, setRegister, setRememberPass }) {

    const { loginToken, isValidIranianMobile } = useLoginToken();
    const [remember, setRemember] = useState(JSON.parse(localStorage.getItem('remember')));
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

    const userContext = useContext(UserContext);
    const router = useRouter();
    const form = useFormik({
        initialValues: {
            mobile_number: user && remember ? user?.mobile_number : "",
            password: user && remember ? user?.password : "",
            checkboxField: false,
        },
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            loginToken(values.mobile_number, values.password, userContext, router);

            if (values.checkboxField) {
                localStorage.setItem("remember", "true");
                localStorage.setItem("user", JSON.stringify({
                    mobile_number: values.mobile_number,
                    password: values.password
                }));
            }
            setLogin(false);
            setExpanded(false);

            resetForm();
            setTimeout(() => {
                setSubmitting(false);
            }, 2000);
        },
        validate: (values) => {
            const errors = {};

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

            return errors
        }

    });
    return (
        <div>
            {/* <ParticlesContainer/> */}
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


                        <div className=" relative py-3  max-w-xs md:max-w-xl sm:mx-auto m-auto ">

                            <div className="relative px-4  pb-10 pt-5 bg-[#ffffff71] backdrop-blur-[9px]  shadow-2xl   z-[90]  rounded-md ">
                                {/* < Link to='/'>
                                    <img className=' relative right-0 cursor-pointer h-[4.5rem] ' src='../../../media/logo/light_logo.png' alt='logo' />
                                </Link> */}
                                <button className=" text-gray-600" onClick={() => { setExpanded(false); setLogin(false); }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                </button>


                                <div className="max-w-md mx-auto pt-6 text-grey font-bold">
                                    <div className="flex justify-between items-center mb-2 ">
                                        <div className=" flex gap-2 justify-center items-center">
                                            <FaUserEdit size={20} />
                                            <h4>ورود</h4>

                                        </div>
                                        {/* <div className=" flex gap-1 cursor-pointer" onClick={() => navigate(-1)}>
                                            <span>بازگشت</span>
                                            <AiFillBackward size={25} />
                                        </div> */}
                                    </div>
                                    <div className="divide-y divide-gray-200">
                                        <form  onSubmit={form.handleSubmit}>
                                            <div className="  leading-6 space-y-2 text-gray-700  sm:leading-7   text-sm  child:md:text-light-blue  ">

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
                                                <div className=" ">
                                                    <div className="flex justify-between items-center  mt-2 pt-1  font-bold text-sm text-grey">
                                                        <p className="mb-0">
                                                            حساب کاربری ندارید?{" "}
                                                            <h3 className=" inline-block cursor-pointer" onClick={() => { setLogin(false); setRegister(true); }}>ثبت نام</h3>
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
                                                    <div>
                                                        <p className="mb-0 text-grey">
                                                            رمز خود را فراموش کردید?{" "}
                                                            {/* <Link to='/remember-password'>فراموشی رمز</Link> */}
                                                            <h3 className=" inline-block cursor-pointer" onClick={() => { setLogin(false); setRegister(false); setRememberPass(true); }}>فراموشی رمز</h3>

                                                        </p>
                                                    </div>

                                        

                                                    <div className=" bg-[#e6e4e4ee] backdrop-blur-[2px]   mt-2 relative mx-auto max-w-md rounded-lg  from-pink-300 to-blue-300  flex   bg-gradient-to-tr from-pink-300 to-blue-300 p-0.5 shadow-lg">
                                                        <button
                                                            type="submit"
                                                            onClick={form.submitForm}
                                                            disabled={form.isSubmitting}
                                                            className=" w-full  m-[0.1rem] text-lg font-bold inline-block rounded bg-neutral-50 px-6 pb-2   uppercase leading-normal 
                                                    text-grey hover:text-secondary-900 flex-1  backdrop-brightness-150 shadow-2xl   py-3 focus:bg-neutral-100 focus:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)] focus:outline-none focus:ring-0 active:bg-neutral-200 active:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)]  ">
                                                            {form.isSubmitting ? <span className=" pt-3">درحال بارگذاری...</span> : <span>ورود</span>}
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

        </div>

    );
}

