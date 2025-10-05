import React from "react";
import DueDates from "./DueDates";
import { RecycleIcon } from "../common/adminIcon/DashboardIcons";
import UpcommingInstallment from "./UpcommingInstallment";
import MyTotalLoans from "./MyTotalLoans";
import { useLoadManagementDataHook } from "@/hooks/CMSHooks";

const LoanManagementTools = () => {
  const { data: loanManagement } = useLoadManagementDataHook();
  // console.log(loanManagement);

  return (
    <div className="h-screen bg-[#F9FCF8] rounded-2xl sm:p-6 overflow-auto">
      <UpcommingInstallment data={loanManagement?.upcoming_installment} />
      <div className="flex flex-col lg:flex-row justify-between gap-6  w-full">
        <div className="w-full lg:w-1/2">
          <DueDates data={loanManagement?.due_dates} />
        </div>
        <div className="w-full lg:w-1/2">
          <MyTotalLoans data={loanManagement?.my_total_loans} />
        </div>
      </div>
      <div className="flex justify-between w-full p-4 rounded-2xl mt-6 bg-[#BCDDB0]">
        <p className="text-lg font-bold text-Primary"> Auto payment system</p>
        <RecycleIcon />
      </div>
    </div>
  );
};

export default LoanManagementTools;
