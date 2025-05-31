import React from "react";
import stage1 from "../../assets/images/stage3.png";
import { FaCheck } from "react-icons/fa";
const StageThree = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full gap-6 justify-between">
      <div className="w-full lg:w-[40%] flex flex-col items-center justify-center bg-white rounded-2xl py-12">
        <img src={stage1} alt="" />
        <h1 className="text-[32px] font-bold">RipeTwing</h1>
        <p className="text-3xl font-bold">60-84</p>
        <h4 className="text-sm font-medium mt-5 text-[#823D06]">
          Faster re-application approval
        </h4>
      </div>
      <div className="w-full lg:w-[60%]  bg-white rounded-2xl p-6">
        <p className="text-lg px-4 font-medium mt-5 bg-[#BCDDB0] text-Primary rounded-3xl py-2">
          Access: $50 and $100 loans
        </p>
        <h1 className="text-[24px] font-bold mt-8">Requirements:</h1>
        <div className="space-y-3.5">
          <p className="text-lg flex items-center gap-2 font-medium mt-3">
            <FaCheck className="p-1 bg-Primary text-white rounded-full text-xl" />
            2–3 successful payments
          </p>
          <p className="text-lg flex items-center gap-2 font-medium mt-3">
            <FaCheck className="p-1 bg-Primary text-white rounded-full text-xl" />
            Reliable documentation and consistent pay frequency
          </p>
        </div>
        <h1 className="text-[24px] font-bold mt-8">Rewards:</h1>
        <div className="space-y-3.5">
          <p className="text-lg flex items-center gap-2 font-medium mt-3">
            <FaCheck className="p-1 bg-Primary text-white rounded-full text-xl" />
            Trust badge, eligibility for reminders and future incentives
          </p>
        </div>
      </div>
    </div>
  );
};

export default StageThree;
