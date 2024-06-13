import React, { useContext, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { MdMobileFriendly } from "react-icons/md";
import { UserContext } from "../../UserContext";
import { useNavigate } from "react-router-dom";
import Dashboard from "../../components/dashboard";
import { useGetPanelQuery } from "../../redux/services/auth/Panel";
import { FaAddressBook } from "react-icons/fa";

function Profile() {
  const { user } = useContext(UserContext);
  const { data } = useGetPanelQuery(user?.id);
  const navigate = useNavigate();


  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  });

  return (
    <div
      dir="rtl"
      className=" h-auto max-w-[90%] m-auto font-Yekan-Bakh mb-20 pt-44 "
    >
      <div className=" mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-4  m-auto">
          <div className="md:w-[20%] xs:w-full">
            <Dashboard />
          </div>
          <div className="md:w-[78%]  ">
            <div className=" bg-[black]  w-full p-1 rounded-[0.28rem] flex justify-between h-[56.4px]">
              <h2 className=" text-[16px] p-[0.36rem] text-white font-semibold align-middle  m-auto">
                پروفایل
              </h2>
              
            </div>
            <div className=" flex items-center justify-start align-middle gap-2 p-2">
              <FaUserCircle />
              <span className=" ml-`">{data?.User?.name}</span>
              <span>{data?.User?.family}</span>
            </div>
            <div className="flex items-center justify-start align-middle gap-2 p-2">
              <MdMobileFriendly /> {data?.User?.mobile_number}
            </div>

            <div className="flex items-center justify-start align-middle gap-2 p-2">
              <FaAddressBook /> {data?.User?.address}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
