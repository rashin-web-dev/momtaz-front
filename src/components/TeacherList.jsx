import React, {useState, useEffect} from "react";
import { useGetTeacherQuery } from "../redux/services/teacher/teacherAPI";
import TeacherCard from "../pages/teacher/TeacherCard";
import { useParams } from 'react-router-dom';
// import { Bounce } from "react-reveal";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { makeStyles } from "@mui/styles";

const useStyle = makeStyles({
    TabIndicatorProps :{
        backgroundColor:"gold"
    },

});
function TeacherList() { 
    const classes = useStyle();
    const { id } = useParams(); 
    const { data: teachersData } = useGetTeacherQuery(); 
    const [filteredTeachers, setFilteredTeachers] = useState([]); 
    // const [value, setValue] = useState(Number(id)-1);
    const [value, setValue] = useState(Number(id) - 1 || 0);

    const handleChange = (event, newValue) => {
        value === 1 ? setValue(0) : setValue(1)
        const selectedBranch = event.target.value; // Get selected branch ID (string) 
        console.log(selectedBranch)
        filteredTeachersData(value === 1 ? 1 : 2);  
    };
    const filteredTeachersData = (id) => { // id is a string here 
        const filteredTeachers = teachersData?.filter((teacher) => {
            return teacher?.user?.branch === id; // Assuming branch is a string  
        });
        console.log(filteredTeachers);
        setFilteredTeachers(filteredTeachers);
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
            const filteredTeachersData = teachersData?.filter((teacher) => { 
                console.log(teacher?.user?.branch); 
                setValue(Number(id) - 1)
                console.log(value)

                return teacher?.user?.branch === Number(id); 
            }); 
            console.log(filteredTeachersData); 
            setFilteredTeachers(filteredTeachersData); 
        } 
    }, [teachersData, id]); 
 
    return ( 
        <div dir='rtl' className='max-w-[90%] m-auto relative  h-auto pt-[10rem] mb-32'> 
            <Box sx={{ width: '100%' }}>
                <Box >
                    <Tabs value={value} centered variant='fullWidth'
                        classes={{
                            indicator: classes.indicator,
                            TabIndicatorProps: classes.TabIndicatorProps
                            
                        }}
                     onChange={handleChange} aria-label="basic tabs example">
                        <Tab
                            className={`${value === 0
                                    ? " bg-grey rounded-lg"
                                    : "  bg-gold rounded-md"
                                } px-6 py-0 h-10 ml-2 my-3`}
                            label={
                                <span
                                    className={`${value === 0
                                        ? " text-gold font-Yekan-Bakh text-[1rem] font-semibold"
                                        : " text-grey font-Yekan-Bakh text-[1rem] font-semibold"
                                        }   `}
                                >
                                    شعبه کیانشهر{" "}
                                </span>
                            }
                        />
                        <Tab
                            className={`${value === 1
                                    ? "bg-gold  rounded-md"
                                    : "bg-gold  rounded-md"
                                } px-3 mx-1 my-3`}
                            label={
                                <span
                                    className={`${value === 1
                                        ? " text-gold font-Yekan-Bakh text-[1rem] font-semibold"
                                        : " text-grey font-Yekan-Bakh text-[1rem] font-semibold"
                                        }   `}
                                >
                                    شعبه کمپلو{" "}
                                </span>
                            }
                        />
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    <div dir="rtl" className=" pb-16 m-auto w-full overflow-hidden flex flex-wrap gap-16 justify-center">
                        {filteredTeachers?.map((filterteacher) => (
                            filterteacher.user.main_img &&
                            <div key={filterteacher.id} className="flex pt-16 flex-wrap justify-between min-w-[10rem] gap-16 mb-4">
                                <TeacherCard teacher={filterteacher} />
                            </div>
                        ))}
                    </div> 
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    <div dir="rtl" className=" pb-16 m-auto w-full overflow-hidden flex flex-wrap gap-16 justify-center">
                        {filteredTeachers?.map((filterteacher) => (
                            filterteacher.user.main_img &&
                            <div key={filterteacher.id} className="flex pt-16 flex-wrap justify-between min-w-[10rem] gap-16 mb-4">
                                <TeacherCard teacher={filterteacher} />
                            </div>
                        ))}
                    </div> 
                </CustomTabPanel>

                
            </Box>
        </div> 
    ); 
} 

export default TeacherList;