'use client'
import React from 'react';
import { PiPhoneCallDuotone } from "react-icons/pi";
import { useGetBranchQuery } from '../redux/services/education/educationAPI';
import { BsWhatsapp } from "react-icons/bs";
import { RiInstagramFill } from "react-icons/ri";
import { FaTelegramPlane } from "react-icons/fa";


const TopHeader = () => {
    const { data } = useGetBranchQuery();


    return (
        <div dir='rtl' id='header' className='w-full z-[99] fixed top-0 '>
            <div className="  bg-[#0a192f] ">
                <div className='max-w-[95%] m-auto h-8 flex justify-between align-middle items-center'>
                    <div className='flex font-Barlow-Regular text-md child:cursor-pointern text-secondary-50 align-middle items-center gap-1'>
                        <PiPhoneCallDuotone />
                        {data && data[0] && (
                            <>
                                {data[0].manager_mobile}
                            </>
                        )}
                    </div>
                    <div className=' flex justify-center items-center gap-2'>
                        <a  href="https://instagram.com/momtaz_language_school?igshid=YmMyMTA2M2Y=" rel="noreferrer" target='_blank'>
                            <RiInstagramFill style={{ color: 'white', cursor: 'pointer' }}
                                size={16} />
                        </a>
                        <a  href="09160012006" rel="noreferrer" target='_blank'>
                            <FaTelegramPlane style={{ color: 'white', cursor: 'pointer' }}
                                size={16} />
                        </a>
                        <a  href=" https://wa.me/09160012006" rel="noreferrer" target='_blank'>
                            <BsWhatsapp style={{ color: 'white', cursor: 'pointer' }}
                                size={16} />
                        </a>

                    </div>


                </div>
            </div>
        </div>

    );
};

export default TopHeader;