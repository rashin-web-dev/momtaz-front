
import React, { useContext } from "react";
import { useUpdateUserMutation, } from '../../redux/services/auth/registerAPI';
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { UserContext } from "../../UserContext";
import Box from '@mui/material/Box';
import HeadShake from 'react-reveal/HeadShake';
import { useGetPanelQuery } from "../../redux/services/auth/Panel";






export default function UpdateUser() {
    const { changeUser, user } = useContext(UserContext);
    const { data, refetch } = useGetPanelQuery(user?.id);
    const [updateUser, { error, isError }] = useUpdateUserMutation();
    const navigate = useNavigate();
    const form = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: data?.User?.name, family: data?.User?.family,
            address: data?.User?.address,
        },

        onSubmit: async (values, { setSubmitting, resetForm }) => {
            if (isError) {
                console.log(error.message);
            }
            else if (!user?.user_id) {
                console.error('User ID is undefined');
                return;
            }
        
            else {
                const response = await updateUser({
                    id: user?.user_id,
                    name: values.name,
                    family: values.family,
                    address: values.address,
                
                });

                console.log(response)
                if (response.data) {

                    Swal.fire({
                        icon: 'success',
                        // title: 'Yes...',
                        text: response.data.message
                        // footer: '<a href="">Why do I have this issue?</a>'
                    })
                    localStorage.setItem('user', JSON.stringify(response?.data?.user));
                    await changeUser({ user_id: response?.data?.user?.id,
                        name: values.name,
                        family: values.family,
                        address: values.address,});

                    resetForm()
                    refetch()
                    navigate('/panel');


                    setTimeout(() => {
                        setSubmitting(false)
                    }, 2000);
                } else {
                    Swal.fire({
                        icon: 'warning',
                        // title: 'Yes...',
                        text: response.error.data,
                    })
                }
                resetForm()


            }

        },
        validate: (values) => {
            const errors = {};
            if (!values.name) {
                errors.name = 'write your name please'
            } else if (values.name.length < 2) {
                errors.name = 'complete your name'
            }
            if (!values.family) {
                errors.family = 'write your family please'
            } else if (values.name.length < 2) {
                errors.family = 'complete your family'
            }
            if (!values.address) {
                errors.address = 'we need your address'

            }


            return errors
        }
    })


    return (

        <div className="     m-auto ">
            <div className=" px-4  pb-5 pt-5 bg-[#ffffff71] backdrop-blur-[9px]  shadow-md   z-[90]  rounded-md ">



                <div className=" pt-6 text-grey font-bold">


                    <div className="divide-y divide-gray-200">
                        <form onSubmit={form.handleSubmit}>
                            <div className="  leading-6 space-y-2 text-gray-700  sm:leading-7   text-sm child:text-white child:md:text-light-blue child:md:dark:text-white  ">
                                <div className=" flex flex-wrap items-center gap-3">
                                    <div>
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
                                        <HeadShake bottom >
                                            {form.errors.name && form.touched.name &&
                                                <span className=" block pl-5  text-gold !mb-5 ">
                                                    <Box sx={{
                                                        // color: theme.palette.primary.main,
                                                    }}>{form.errors.name}
                                                    </Box>
                                                </span>}
                                        </HeadShake>

                                    </div>
                                    <div>
                                        <div className="relative">
                                            <input
                                                autoComplete="off"
                                                id="family"
                                                name="family"
                                                type="text"
                                                value={form.values.family}
                                                onChange={form.handleChange}
                                                onBlur={form.handleBlur}
                                                className={` pr-5 text-right mt-3   md:mt-0  rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md`}
                                                placeholder='نام خانوادگی' />
                                        </div>
                                        <HeadShake bottom >
                                            {form.errors.family && form.touched.family &&
                                                <span className=" block pl-5 text-gold !mb-5 ">
                                                    <Box sx={{
                                                        // color: theme.palette.primary.main,
                                                    }}>{form.errors.family}
                                                    </Box>
                                                </span>}
                                        </HeadShake>
                                    </div>
                                </div>



                            

                                <div className="relative">
                                    <input
                                        autoComplete="off"
                                        id="address"
                                        name="address"
                                        type="text"
                                        value={form.values.address}
                                        onChange={form.handleChange}
                                        onBlur={form.handleBlur}
                                        className={`pr-5 text-right   rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md `}
                                        placeholder='آدرس' />
                                </div>
                                <HeadShake bottom >
                                    {form.errors.address && form.touched.address &&
                                        <span className=" block text-gold !mb-5 ">
                                            <Box sx={{
                                                // color: theme.palette.primary.main,
                                            }}>{form.errors.address}
                                            </Box>
                                        </span>}
                                </HeadShake>




                                <div className=" ">
                                    <div class=" bg-[#e6e4e4ee] backdrop-blur-[2px]   mt-6 relative max-w-sm rounded-lg  from-pink-300 to-blue-300  flex   bg-gradient-to-tr from-pink-300 to-blue-300 p-0.5 shadow-lg">
                                        <button
                                            type="submit"
                                            onClick={form.submitForm}
                                            disabled={form.isSubmitting}
                                            class="  m-[0.1rem] text-lg font-bold inline-block rounded bg-neutral-50 px-4 pb-2   uppercase leading-normal 
                                                    text-grey hover:text-secondary-900 flex-1  backdrop-brightness-150 shadow-2xl   py-3 focus:bg-neutral-100 focus:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)] focus:outline-none focus:ring-0 active:bg-neutral-200 active:shadow-[0_8px_9px_-4px_rgba(203,203,203,0.3),0_4px_18px_0_rgba(203,203,203,0.2)]  ">
                                            {form.isSubmitting ? <span>درحال بارگذاری...</span> : <span>ثبت اطلاعات</span>}
                                        </button>
                                    </div>


                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    );
}