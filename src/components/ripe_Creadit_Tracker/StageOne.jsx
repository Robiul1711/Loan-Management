import React from "react";
import stage1 from "../../assets/images/stage1.png";
import { FaCheck } from "react-icons/fa";
const StageOne = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full gap-6 justify-between">
      <div className="w-full lg:w-[40%] flex flex-col items-center justify-center bg-white rounded-2xl py-12">
        <img src={stage1} alt="" />
        <h1 className="text-[32px] font-bold">Seeding</h1>
        <p className="text-3xl font-bold">0-34</p>
        <h4 className="text-sm font-medium mt-5 text-[#823D06]">
          Access to $50 loans only
        </h4>
      </div>
      <div className="w-full lg:w-[60%]  bg-white rounded-2xl p-6">
        <p className="text-lg px-4 font-medium mt-5 bg-[#BCDDB0] text-Primary rounded-3xl py-2">
          Access: $50 loans only
        </p>
        <h1 className="text-[24px] font-bold mt-8">Requirements:</h1>
        <div className="space-y-3.5">
          <p className="text-lg flex items-center gap-2 font-medium mt-3">
            <FaCheck className="p-1 bg-Primary text-white rounded-full text-xl" />
            Basic ID and partial documentation submitted
          </p>
          <p className="text-lg flex items-center gap-2 font-medium mt-3">
            <FaCheck className="p-1 bg-Primary text-white rounded-full text-xl" />
            New client or unverified income pattern
          </p>
        </div>
        <h1 className="text-[24px] font-bold mt-8">Rewards:</h1>
        <div className="space-y-3.5">
          <p className="text-lg flex items-center gap-2 font-medium mt-3">
            <FaCheck className="p-1 bg-Primary text-white rounded-full text-xl" />
            None (entry-level)
          </p>
        </div>
      </div>
    </div>
  );
};

export default StageOne;
