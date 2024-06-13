import React, {useState, useEffect} from "react";
import { useGetTeacherQuery } from "../redux/services/teacher/teacherAPI";
import TeacherCard from "../pages/teacher/TeacherCard";
import { useParams } from 'react-router-dom';
// import { Bounce } from "react-reveal";


function TeacherList() { 
    const { id } = useParams(); 
    const { data: teachersData } = useGetTeacherQuery(); 
    const [filteredTeachers, setFilteredTeachers] = useState([]); 
 
    useEffect(() => { 
        if (teachersData) { 
            console.log(teachersData); 
            const filteredTeachersData = teachersData.filter((teacher) => { 
                console.log(teacher?.user?.branch); 
                return teacher?.user?.branch === Number(id); 
            }); 
            console.log(filteredTeachersData); 
            setFilteredTeachers(filteredTeachersData); 
        } 
    }, [teachersData, id]); 
 
    return ( 
        <div dir='rtl' className='max-w-[90%] m-auto relative top-[6.7rem] h-auto mt-8 mb-32'> 
            <div dir="rtl" className=" pb-16 m-auto w-full overflow-hidden flex flex-wrap gap-16 justify-center"> 
                {filteredTeachers.map((filterteacher) => ( 
                    filterteacher.user.main_img && 
                    <div key={filterteacher.id} className="flex pt-16 flex-wrap justify-between min-w-[10rem] gap-16 mb-4"> 
                        <TeacherCard teacher={filterteacher} /> 
                    </div> 
                ))} 
            </div> 
        </div> 
    ); 
} 

export default TeacherList;