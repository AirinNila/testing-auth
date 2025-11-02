import React from 'react';


import { RiEqualizer2Line } from "react-icons/ri";
import iphone from "../../../../public/images/others/iphone2.png"
import { TbCurrencyTaka } from "react-icons/tb";
import { IoIosArrowForward } from "react-icons/io";
import { FiDownload } from "react-icons/fi";

const ProfileOrderHistory = () => {
    return (
        <div className="py-7">
  {/* Header */}
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
    <h1 className="text-2xl font-semibold pl-2">Order History</h1>
    <div className="border border-[#D1D1D6] rounded-full py-2 px-4 w-fit mx-auto sm:mx-0">
      <p className="flex items-center gap-2 text-[#636366] text-sm sm:text-base">
        Sort by <RiEqualizer2Line />
      </p>
    </div>
  </div>

  {/* Order List */}
  <div className="border border-[#D1D1D6] rounded-2xl mt-5 py-5 px-5 space-y-5">
    {[1, 2].map((_, i) => (
      <div
        key={i}
        className="border border-[#D1D1D6] rounded-2xl flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 py-5 gap-4 sm:gap-10"
      >
        {/* Left section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-10 text-sm sm:text-base">
          <img src={iphone} className="w-20 mx-auto sm:mx-0" alt="product" />
          <p>iPhone 16e</p>
          <p className="orange-text orange-bg px-2 py-0.5 rounded-full w-fit text-center sm:text-left">
            Pending
          </p>
          <p className="flex items-center justify-center sm:justify-start">
            <TbCurrencyTaka /> 8,000
          </p>
          <p className="flex items-center justify-center sm:justify-start">
            <TbCurrencyTaka /> 8,000
          </p>
        </div>

        {/* Right section */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-end items-center gap-3">
          <button className="flex items-center justify-center gap-1 blue-text rounded-full px-4 py-1.5 blue-border w-full sm:w-auto text-sm">
            View <IoIosArrowForward />
          </button>
          <button className="flex items-center justify-center gap-1 primary-bg text-white px-4 py-1.5 rounded-full w-full sm:w-auto text-sm">
            Invoice <FiDownload />
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

    );
};

export default ProfileOrderHistory;