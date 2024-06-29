import React from 'react';// Import play and pause icons from react-icons
import {useGetSchoolVideosQuery } from '../../redux/services/gallery/videoAPI';
import IndexVideo from '../../components/IndexVideo';
import {Link} from 'react-router-dom';
import { LuCalendarHeart } from "react-icons/lu";

function SchoolVideoIndex() {
    const {data} = useGetSchoolVideosQuery()

    return (
        <div  className=" m-auto max-w-[80%]  mb-24">
            <div id='school_vid' className=' relative top-[-3rem]'></div>

            <div className=' flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10'>
                <div className=' flex justify-center gap-1 align-baseline'>
                    <LuCalendarHeart/>
                    <div >لحظات خوش ما در آموزشگاه</div>
                </div>
            <div >
                </div>
                <div >
                    <Link to={`/video/school`} state={{videos:data}}>مشاهده همه</Link>
                </div>
            </div>
            <hr class="w-full h-1  bg-gray-200 rounded  border-4 mb-3 " />
            <IndexVideo data={data}/>
        </div>
    );
}

export default SchoolVideoIndex;




