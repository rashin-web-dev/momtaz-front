import React, { memo } from 'react';

import { useGetBranchQuery } from '../redux/services/education/educationAPI';
import { FaMapSigns } from "react-icons/fa";
import { Slide } from "react-awesome-reveal";



const Footer = memo(() => {
    const { data } = useGetBranchQuery();

    return (
        <div dir='rtl' className='text-white h-auto bg-secondary-900 static mt-8 py-8  '>
            <div className='max-w-[95%] m-auto  '>

                {/* <h3 className=' text-xl my-2 text-gold drop-shadow-xl'>شعبه های اکادمی ممتاز</h3> */}
                <div id='footer' className=' m-auto flex justify-between text-justify flex-wrap'>
                    <Slide cascade left
                    className='max-w-[95%] m-auto '>
                        {data && data.map((branch) => (
                            <>
                                <div className=' flex justify-center gap-5 flex-wrap items-end'>
                                    <img className=" w-[14rem] mb-3 h-[10.5rem] rounded-sm" src={branch.branch_img} alt="product" />
                                    <div className=' max-w-[13rem]'>
                                        <div className='  flex justify-start items-start'>
                                            <FaMapSigns />
                                            <h4 className=' mr-1 mb-2'> {branch.branch_name}: </h4>
                                            <span className=' mr-1'>
                                                {branch.manager_mobile}
                                            </span>
                                        </div>
                                        <div className=' flex justify-start items-center mb-3'>
                                            <h4 className=' mr-1'>{branch.branch_address}</h4>
                                        </div>
                                    </div>

                                </div>
                            </>
                        ))}
                        <div className=' flex justify-center gap-5 flex-wrap items-end'>
                            <img className=' m-auto h-[12rem] drop-shadow-lg ' src='../../media/logo/light_logo.png' alt='logo' />
                        </div>
                    </Slide>

                </div>


            </div>

        </div >
    );
});

export default Footer;