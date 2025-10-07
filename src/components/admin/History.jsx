import React from "react";
import { Link } from "react-router-dom";
import HistoryData from "../dashboard_components/HistoryData";

const History = () => {
  return (
    <div className="text-Primary sm:bg-[#F9FCF8] h-screen py-6 px-0 sm:px-6">
      <div className="flex items-center justify-between ">
        <div>
          <h1 className="text-lg sm:text-[32px] font-bold">Account History</h1>
        </div>
        <Link
          to={"/dashboard/request-a-loan"}
          className="relative overflow-hidden group bg-transparent text-lg font-semibold border-2 border-Primary rounded-full px-8 py-2 sm:py-4 h-[40px] sm:h-[60px] w-[250px] sm:w-[270px] md:w-xs cursor-pointer  hover:bg-Secondary/10   inline-flex items-center justify-center"
        >
          <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:translate-y-[-100%] whitespace-nowrap">
            + Request a new loan
          </span>
          <span className="absolute inset-0 flex items-center justify-center transition-transform duration-300 translate-y-full group-hover:translate-y-0 whitespace-nowrap">
            + Request a new loan
          </span>
        </Link>
      </div>

      <div className="my-8 gap-4 flex items-center w-full justify-between rounded-2xl">
        <HistoryData />
      </div>
    </div>
  );
};

export default History;
