import React, { useState, useEffect } from "react";
import { InstallmentIcon } from "../common/adminIcon/DashboardIcons";

const UpcommingInstallment = ({ data }) => {

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTimeUnit = (unit) => {
    return unit < 10 ? `0${unit}` : unit;
  };

  return (
    <div className="bg-[#FFC400] rounded-xl px-4 md:px-6 py-4 flex  items-center justify-between w-full mb-6 gap-4 md:gap-0">
      {/* Left: Text and Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full">
        <div className="font-semibold text-[#2F2F2F] text-xl sm:text-2xl min-w-[110px]">
          Upcoming
          <br />
          Installment
        </div>

        <div className="hidden sm:block h-10 border-l border-white opacity-30"></div>

        <div>
          <div className="text-[#2F2F2F] font-semibold text-base sm:text-lg">
            {data?.loan?.loan_purpose} - ${data?.amount}
          </div>
          <div className="text-[#3D3D3D] text-xs opacity-70 mt-1">
            {data?.installment_no} installment
          </div>
          <div className="text-[#3D3D3D] text-xs opacity-70 mt-1">
           Due date {data?.due_date} 
          </div>
        </div>

        {/* Current Time Display */}
        <div className="flex items-center gap-2">
          <div className="bg-white text-[#3D3D3D] text-base sm:text-lg font-medium px-2.5 py-1.5 rounded-md text-center">
            <div>{formatTimeUnit(currentTime.getHours())}</div>
            <div className="text-[10px] opacity-60">HH</div>
          </div>
          <div className="bg-white text-[#3D3D3D] text-base sm:text-lg font-medium px-2.5 py-1.5 rounded-md text-center">
            <div>{formatTimeUnit(currentTime.getMinutes())}</div>
            <div className="text-[10px] opacity-60">MM</div>
          </div>
          <div className="bg-white text-[#3D3D3D] text-base sm:text-lg font-medium px-2.5 py-1.5 rounded-md text-center">
            <div>{formatTimeUnit(currentTime.getSeconds())}</div>
            <div className="text-[10px] opacity-60">SS</div>
          </div>
        </div>
      </div>

      {/* Right: Icon */}
      <div className="self-end md:self-auto">
        <InstallmentIcon />
      </div>
    </div>
  );
};

export default UpcommingInstallment;
