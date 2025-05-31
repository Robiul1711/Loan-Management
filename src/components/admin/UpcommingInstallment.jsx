import React, { useState, useEffect } from "react";
import { InstallmentIcon } from "../common/adminIcon/DashboardIcons";

const UpcommingInstallment = () => {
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
    <div className="bg-[#FFC400] rounded-xl px-6 py-4 flex items-center justify-between w-full mb-6">
      {/* Left: Text and Info */}
      <div className="flex items-center gap-6">
        <div className="font-semibold text-[#2F2F2F] text-2xl min-w-[110px]">
          Upcoming<br />Installment
        </div>

        <div className="h-10 border-l border-white opacity-30"></div>

        <div>
          <div className="text-[#2F2F2F] font-semibold text-lg">Gas Loan - $100</div>
          <div className="text-[#3D3D3D] text-xs opacity-70 mt-1">2nd installment</div>
        </div>

        {/* Current Time Display */}
        <div className="flex items-center gap-2 ml-4">
          <div className="bg-white text-[#3D3D3D] text-lg font-medium px-2.5 py-1.5 rounded-md text-center">
            <div>{formatTimeUnit(currentTime.getHours())}</div>
            <div className="text-[10px] opacity-60">HH</div>
          </div>
          <div className="bg-white text-[#3D3D3D] text-lg font-medium px-2.5 py-1.5 rounded-md text-center">
            <div>{formatTimeUnit(currentTime.getMinutes())}</div>
            <div className="text-[10px] opacity-60">MM</div>
          </div>
          <div className="bg-white text-[#3D3D3D] text-lg font-medium px-2.5 py-1.5 rounded-md text-center">
            <div>{formatTimeUnit(currentTime.getSeconds())}</div>
            <div className="text-[10px] opacity-60">SS</div>
          </div>
        </div>
      </div>

      {/* Right: Icon */}
      <div className="">
        <InstallmentIcon />
      </div>
    </div>
  );
};

export default UpcommingInstallment;
