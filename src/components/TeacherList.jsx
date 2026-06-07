import React, {useState, useEffect} from "react";
import { useGetTeacherQuery } from "../redux/services/teacher/teacherAPI";
import TeacherCard from "../TeacherCard";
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
    const { data: teachersData } = useGetTeacherQuery(); 
    const [filteredTeachers, setFilteredTeachers] = useState([]); 
    const [value, setValue] = useState(0);

    useEffect(() => { 
        if (teachersData) { 
            const filteredTeachersData = teachersData?.filter((teacher) => { 
                return teacher?.user?.branch === (value === 0 ? 1 : 2);
            }); 
            setFilteredTeachers(filteredTeachersData); 
        } 
    }, [teachersData, value]); 

    const handleChange = (event, newValue) => {
        setValue(newValue);  
    };

    function CustomTabPanel({ children, value, index, ...other }) {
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

    return (
      <div
        dir="rtl"
        className="max-w-[90%] m-auto relative  h-auto pt-[10rem] mb-32"
      >
        <Box sx={{ width: "100%" }}>
          <Box>
            <Tabs
              value={value}
              centered
              variant="fullWidth"
              classes={{
                indicator: classes.indicator,
                TabIndicatorProps: classes.TabIndicatorProps,
              }}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <Tab
                className={`${
                  value === 0 ? " bg-grey rounded-lg" : "  bg-gold rounded-md"
                } px-6 py-0 h-10 ml-2 my-3`}
                label={
                  <span
                    className={`${
                      value === 0
                        ? " text-gold font-Yekan-Bakh text-[1rem] font-semibold"
                        : " text-grey font-Yekan-Bakh text-[1rem] font-semibold"
                    }   `}
                  >
                    شعبه کیانشهر{" "}
                  </span>
                }
              />
              <Tab
                className={`${
                  value === 1 ? "bg-gold  rounded-md" : "bg-gold  rounded-md"
                } px-3 mx-1 my-3`}
                label={
                  <span
                    className={`${
                      value === 1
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
            <div
              dir="rtl"
              className=" pb-16 m-auto w-full overflow-hidden flex flex-wrap gap-16 justify-center"
            >
              {filteredTeachers?.map(
                (filterteacher) =>
                  filterteacher.user.main_img && (
                    <div
                      key={filterteacher.id}
                      className="flex pt-16 flex-wrap justify-between min-w-[10rem] gap-16 mb-4"
                    >
                      <TeacherCard teacher={filterteacher} />
                    </div>
                  )
              )}
            </div>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <div
              dir="rtl"
              className=" pb-16 m-auto w-full overflow-hidden flex flex-wrap gap-16 justify-center"
            >
              {filteredTeachers?.map(
                (filterteacher) =>
                  filterteacher.user.main_img && (
                    <div
                      key={filterteacher.id}
                      className="flex pt-16 flex-wrap justify-between min-w-[10rem] gap-16 mb-4"
                    >
                      <TeacherCard teacher={filterteacher} />
                    </div>
                  )
              )}
            </div>
          </CustomTabPanel>
        </Box>
      </div>
    )
}

export default TeacherList