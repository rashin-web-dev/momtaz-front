import { useEffect, useRef, useState, useContext } from "react";
import {
    Container,
    SearchInput,
    IconRightArrow,
    IconMagnifyingGlass
} from "./styles";
import { SearchContext } from "../SearchContext";
import { useGetCourseQuery } from "../../redux/services/course/courseAPI"
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';



function Search() {
    const { searchTerm, setSearchTerm } = useContext(SearchContext);
    console.log(searchTerm);
    const { data: courses } = useGetCourseQuery();
    const navigate = useNavigate();

    const handleSearch = async () => {
        await setSearchTerm(targetRef.current.value);
    };
    let filteredCourse = (courses ?? []).filter((course) => {

        return course.course_name.toLowerCase().includes(searchTerm?.toLowerCase())
    });

    // useEffect(()=>{
    //     console.log(searchTerm)
    // })
    useEffect(() => {
        console.log(filteredCourse);
        console.log(searchTerm);
        if (searchTerm !== '') {
            if (searchTerm.includes('کیانشهر')) {
                navigate(`/branch/1`);
            } else if (searchTerm.includes('کمپلو')) {
                navigate(`/branch/2`);
            }
            else if (filteredCourse.length > 0) {
                navigateToCourse(filteredCourse[0]?.id);
            }
            else {
                // navigate(`/notFind`);
                Swal.fire({
                    icon: 'warning',
                    // title: 'Yes...',
                    text: '!دوره ای با این عنوان یافت نشد',
                })
            }

        }

    }, [searchTerm]);


    const navigateToCourse = async (courseId) => {
        // Perform any necessary async navigation logic here
        navigate(`/course/${courseId}`);
    };
    const targetRef = useRef('');
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const showSearchInput = isHovered || isFocused;

    useEffect(() => {
        targetRef.current.value = "";
    }, [showSearchInput]);

    return (
        <div className="md:border-solid md:border-l-2 md:border-[#264247] w-64 md:pl-4    border-black">
            <Container
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                hover={showSearchInput}
            >
                <SearchInput onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleSearch()
                    }
                }} onMouseEnter={handleSearch} onPointerEnter={handleSearch} ref={targetRef} showSearchInput={showSearchInput} />
                {showSearchInput ? <IconRightArrow onClick={handleSearch} /> : <IconMagnifyingGlass />}
            </Container>
        </div>
    );
}

export default Search;
