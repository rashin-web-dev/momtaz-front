import React from 'react';
import { Zoom, JackInTheBox } from 'react-awesome-reveal';
function IndexAbout() {
    return (
        <div className=" child:mb-[8rem] child:bg-[white] child:p-2 md:my-24 mb-8  flex justify-between flex-wrap items-baseline child:m-auto">

            <div className='   my-32  flex flex-col justify-between rounded-md shadow-md h-[7rem] w-[14rem]'>
            <span className="animate_span text-center">آموزش تخصصی کودکان</span>
                <div className=" relative block h-[10rem] mb-5 children_training" id="child">
                    <img className="frame m-auto h-32" width="152" height="152" src="../../../media/images/index/frame2.png"  alt="frame" />
                    <Zoom>
                        <img className='blue relative top-[-8rem] right-[3rem] ' width="35" height="35" src="../../../media/images/index/blue.png" alt="blue" />
                    </Zoom>
                    <Zoom>
                        <img className="yellow1 relative top-[-8rem] right-[2rem]" width="35" height="35" src="../../../media/images/index/yellow1.png"  alt="yellow1" />
                    </Zoom>
                    <Zoom>
                        <img className="purple relative top-[-12rem] right-[6rem]" width="35" height="35" src="../../../media/images/index/purple.png"  alt="purple" />
                    </Zoom>
                </div>
            </div>
    
            <div className='    flex flex-col justify-between rounded-md shadow-md h-[7rem] w-[14rem]'>
            <span className="animate_span text-center">روش آموزش مبتنی برفیلم</span>
                <div className="mt-[-3.4rem] relative block h-[10rem] children_training" id="movie">
                    <JackInTheBox>
                        <img  className="c2 relative top-[6rem] right-[6.2rem]" width="24" height="24" src="../../../media/images/index/c2.png" alt="c2" />
                    </JackInTheBox>
                    <JackInTheBox>
                        <img  className="c1 relative top-[2.2rem] right-[6.7rem]" width="40" height="41" src="../../../media/images/index/c1.png" alt="c1" />
                    </JackInTheBox>
                        <img  className="frame2" width="200" height="121" src="../../../media/images/index/frame3.png" alt="frame2" />
                </div>
            </div>
    
            <div className='mb-32 md:my-32 flex flex-col justify-between rounded-md shadow-md h-[7rem] w-[14rem]'>
            <span className="animate_span text-center">ایجاد انگیزه</span>
                <div className="children_training" id="motivation">
                    <Zoom>
                        <img width="216" height="119" src="../../../media/images/index/moti.png" className="frame" alt="frame" />
                    </Zoom>
                </div>
            </div>
    
            <div className='mb-32 md:my-32  flex flex-col justify-between rounded-md shadow-md  h-[7rem] w-[14rem]'>
            <span className="animate_span text-center">محیط شاد ومثبت</span>
                <div className="children_training" id="happy">
                    <Zoom>
                    <img width="200" height="30" src="../../../media/images/index/book.png" className="book" alt="book" />
                    </Zoom>
                    <img width="190" height="99" src="../../../media/images/index/happy.png" className="frame" alt="frame" />
                </div>
            </div>
        </div>
    );
}

export default IndexAbout;