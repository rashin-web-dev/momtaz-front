import React, {useState, useEffect} from "react";
import { useGetTeacherQuery } from "../redux/services/teacher/teacherAPI";
import TeacherCard from "../pages/teacher/TeacherCard";
import { useParams } from 'react-router-dom';
// import { Bounce } from "react-reveal";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';


function TeacherList() { 
    const { id } = useParams(); 
    const { data: teachersData } = useGetTeacherQuery(); 
    const [filteredTeachers, setFilteredTeachers] = useState([]); 
    const [value, setValue] = useState(id);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    function CustomTabPanel(props) {
        const { children, value, index, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
            </div>
        );
    }

 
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
            <Box sx={{ width: '100%' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                        <Tab label="Item One"/>
                        <Tab label="Item Two" />
                        <Tab label="Item Three" />
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    Item One
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    Item Two
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    Item Three
                </CustomTabPanel>
            </Box>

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