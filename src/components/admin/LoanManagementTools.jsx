import React from "react";
import HistoryData from "../dashboard_components/HistoryData";
import DueDates from "./DueDates";
import { RecycleIcon } from "../common/adminIcon/DashboardIcons";
import UpcommingInstallment from "./UpcommingInstallment";

const LoanManagementTools = () => {
  return (
    <div className="h-screen bg-[#F9FCF8] rounded-2xl p-6">
      <UpcommingInstallment />
      <div className="flex justify-between gap-6  w-full">
        <div className="w-1/2">
          <DueDates />
        </div>
        <div className="w-1/2">
        <DueDates />
        </div>
      </div>
      <div className="flex justify-between w-full p-4 rounded-2xl mt-5 bg-[#BCDDB0]">
        <p className="text-lg font-bold text-Primary"> Auto payment system</p>
        <RecycleIcon />
      </div>
    </div>
  );
};

export default LoanManagementTools;
