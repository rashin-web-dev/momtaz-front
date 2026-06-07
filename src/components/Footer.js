'use client'
import React, { memo } from 'react';
import { useGetBranchQuery } from '../redux/services/education/educationAPI';
import { FaMapSigns, FaPhone, FaEnvelope } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FaTelegramPlane } from "react-icons/fa";
import { BsWhatsapp } from "react-icons/bs";

const Footer = memo(() => {
    const { data } = useGetBranchQuery();

    return (
        <footer dir='rtl' className='text-white bg-gradient-to-l from-[#0a192f] via-[#112240] to-[#0a192f] mt-8 pt-12 pb-6 shadow-2xl border-t-4 border-gold'>
            <div className='max-w-[1200px] mx-auto px-4'>
                <div className='flex flex-col md:flex-row md:justify-between md:items-start gap-8 md:gap-0'>
                    {/* About Section */}
                    <div className='md:w-1/4 flex flex-col items-center md:items-start mb-8 md:mb-0'>
                        <img className='h-20 mb-3 drop-shadow-lg' src='../../media/logo/light_logo.png' alt='logo' />
                        <p className='text-gray-300 text-sm text-center md:text-right mb-4 leading-7'>
                            آکادمی ممتاز با هدف ارائه خدمات آموزشی با کیفیت و حرفه‌ای در زمینه‌های مختلف فعالیت می‌کند.
                        </p>
                        <div className='flex gap-4 mt-2'>
                            <a href="https://instagram.com/momtaz_language_school?igshid=YmMyMTA2M2Y=" target="_blank" rel="noreferrer" className='transition-transform hover:scale-125 hover:text-pink-400 duration-200'>
                                <RiInstagramFill size={28} />
                            </a>
                            <a href="https://t.me/09160012006" target="_blank" rel="noreferrer" className='transition-transform hover:scale-125 hover:text-blue-400 duration-200'>
                                <FaTelegramPlane size={28} />
                            </a>
                            <a href="https://wa.me/09160012006" target="_blank" rel="noreferrer" className='transition-transform hover:scale-125 hover:text-green-400 duration-200'>
                                <BsWhatsapp size={28} />
                            </a>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className='hidden md:block w-px h-44 bg-gradient-to-b from-gold/60 to-transparent mx-4'></div>

                    {/* Quick Links */}
                    <div className='md:w-1/4 mb-8 md:mb-0 flex flex-col items-center md:items-start'>
                        <h3 className='text-xl font-bold text-gold mb-4 tracking-wide drop-shadow'>دسترسی سریع</h3>
                        <ul className='space-y-2 text-base'>
                            <li><a href="/about" className='text-gray-300 hover:text-gold transition-colors duration-150'>درباره ما</a></li>
                            <li><a href="/courses" className='text-gray-300 hover:text-gold transition-colors duration-150'>دوره‌های آموزشی</a></li>
                            <li><a href="/branch/1" className='text-gray-300 hover:text-gold transition-colors duration-150'>مدرسین شعبه کیانشهر</a></li>
                            <li><a href="/branch/2" className='text-gray-300 hover:text-gold transition-colors duration-150'>مدرسین شعبه کمپلو</a></li>
                        </ul>
                    </div>

                    {/* Divider */}
                    <div className='hidden md:block w-px h-44 bg-gradient-to-b from-gold/60 to-transparent mx-4'></div>

                    {/* Contact Info */}
                    <div className='md:w-1/4 mb-8 md:mb-0 flex flex-col items-center md:items-start'>
                        <h3 className='text-xl font-bold text-gold mb-4 tracking-wide drop-shadow'>اطلاعات تماس</h3>
                        <div className='space-y-3'>
                            <div className='flex items-center gap-2'>
                                <FaPhone className='text-gold' />
                                <a href="tel:+989160012006" className='text-gray-300 hover:text-gold transition-colors duration-150 font-semibold'>۰۹۱۶۰۰۱۲۰۰۶</a>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FaEnvelope className='text-gold' />
                                <a href="mailto:Sadegh.jasem@gmail.com" className='text-gray-300 hover:text-gold transition-colors duration-150 font-semibold'>Sadegh.jasem@gmail.com</a>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className='hidden md:block w-px h-44 bg-gradient-to-b from-gold/60 to-transparent mx-4'></div>

                    {/* Branches */}
                    <div className='md:w-1/4 flex flex-col items-center md:items-start'>
                        <h3 className='text-xl font-bold text-gold mb-4 tracking-wide drop-shadow'>شعبه‌های ما</h3>
                        <div className='space-y-4 text-sm'>
                            {data && data.map((branch, index) => (
                                <div key={index} className='space-y-1'>
                                    <div className='flex items-start gap-2'>
                                        <FaMapSigns className='text-gold mt-1' />
                                        <div>
                                            <h4 className='font-semibold text-gold'>{branch.branch_name}</h4>
                                            <p className='text-gray-300 leading-6'>{branch.branch_address}</p>
                                            <a href={`tel:${branch.manager_mobile}`} className='text-gray-400 hover:text-gold transition-colors duration-150'>{branch.manager_mobile}</a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className='my-8 border-t border-gold/30'></div>

                {/* Copyright */}
                <div className='text-center text-gray-400 text-sm tracking-wide'>
                    <span>© {new Date().getFullYear()} آکادمی ممتاز. تمامی حقوق محفوظ است.</span>
                </div>
            </div>
        </footer>
    );
});

export default Footer;