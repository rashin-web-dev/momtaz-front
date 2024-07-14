import React from 'react';
import { useGetLearnVideosQuery } from '../../redux/services/gallery/videoAPI';
import IndexVideo from '../../components/IndexVideo';
import {Link} from 'react-router-dom';
import { FaChalkboardTeacher } from "react-icons/fa";

function LearnVideoIndex() {
    const {data} = useGetLearnVideosQuery()


    return (
        <div  className=" m-auto max-w-[80%]  mb-24">
        <div id='learn_vid' className=' relative top-[-3rem]'></div>

        <div className=' flex justify-between child:text-gray-700 child:text-[1rem] child:md:text-xl mt-10'>
                <div className=' flex justify-center gap-1 align-baseline'>
                    <FaChalkboardTeacher/>
                    <div >آموزش رایگان</div>
                </div>
            <div >
                <Link to={`/video/learn`}  state={{ videos: data, value: "2" }}>مشاهده همه</Link>
                
            </div>
        </div>
        <hr className="w-full h-1  bg-[white] rounded  border-4 mb-3" />
        <IndexVideo data={data}/>



        
        </div>
    );
}

export default LearnVideoIndex;