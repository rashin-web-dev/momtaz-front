import React, {useContext, useRef} from 'react';
import { Link } from "react-router-dom";
import { ImExit } from "react-icons/im";
import { UserContext } from '../UserContext';
import { ImProfile } from "react-icons/im";
import { FaUserEdit } from "react-icons/fa";
import { useGetPanelQuery } from '../redux/services/auth/Panel';
import { useUpdateUserProfileMutation } from '../redux/services/auth/registerAPI';
import Swal from 'sweetalert2';
import { IoLibrary } from "react-icons/io5";


function Dashboard() {
    const [updateUserProfile,] = useUpdateUserProfileMutation();

    const { LogoutUser, user } = useContext(UserContext);
    const { data, refetch } = useGetPanelQuery(user?.id);

    
    const handleSubmit = async (e) => {
        try {


            const response = await updateUserProfile({
                id: user?.user_id,
                main_img:e,
            });


            if (response.data) {
                Swal.fire({
                    icon: 'success',
                    text: response.data.message
                });
                refetch();
            } else {
                console.error('Error updating profile:', response.message);
                Swal.fire({
                    icon: 'error',
                    text: response.error.data.errors.main_img[0]
                });
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            Swal.fire({
                icon: 'error',
                text: 'An error occurred while updating the profile.'
            });
        }
    };

    const formRef = useRef(null);

    const handleFileChange = async (event) => {
        handleSubmit(event.target.files[0]);
    };




    return (
        <div className=" rounded-[0.28rem] shadow-md p-6 mb-4   bg-[black] text-white text-sm lg:text-md xl:text-lg">
            <div  className="  mb-6" >
                <>
                    {/* <form ref={formRef}>
                        <div>
                            <label htmlFor="fileInput">
                                {data?.User?.main_img ?
                                    (<img
                                        className=' cursor-pointer m-auto h-32 w-32 rounded-full border-gold border-4'
                                        src={`https://api.momtaz-academy.ir/${data?.User?.main_img}`}
                                        alt='profile'
                                    />)
                                    :
                                    (<img className=' cursor-pointer m-auto h-32 w-32   ' src={`../../media/images/avatar.png`} alt='avatar' />)
                                }
                            </label>
                            <input
                                id="fileInput"
                                type="file"
                                className='hidden'
                                name="myImage"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                        </div>
                    </form> */}
                    <label htmlFor="fileInput">
                        {data?.User?.main_img ?
                            (<img
                                className='  m-auto h-32 w-32 rounded-full border-gold border-4'
                                src={`${data?.User?.main_img}`}
                                alt='profile'
                            />)
                            :
                            (<img className='  m-auto h-32 w-32   ' src={`../../media/images/avatar.png`} alt='avatar' />)
                        }
                    </label>
                </>
            </div>
    
            <ul className=" text-md child:p-2 ">
                <li className="hover:text-gold">
                    <Link to='/panel' className=" flex items-center gap-2">
                        <ImProfile />
                        پروفایل
                    </Link>
                </li>

                <li className="hover:text-gold ">
                    <Link to='/user-course' className=" flex items-center gap-2">
                        <IoLibrary />
                        <span>دوره ها</span>
                    </Link>
                </li>
                <li className="hover:text-gold ">
                    <Link to='/user-update' className=" flex items-center gap-2">
                        <FaUserEdit />
                        <span>ویرایش اطلاعات</span>
                    </Link>
                </li>
                <li className="hover:text-gold ">
                    <Link onClick={LogoutUser} className=" flex items-center gap-2">
                    <ImExit />
                    <span>خروح</span>
                    </Link>
                </li>
                
            </ul>
        
        </div>
    );
}

export default Dashboard;