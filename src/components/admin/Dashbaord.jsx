import React, { Suspense, useEffect } from "react";
import Title from "../common/Title";
import { GoArrowUpRight } from "react-icons/go";
import {
  DollarIcon,
  Schedule,
  Warning,
} from "../common/adminIcon/DashboardIcons";
import LoanStatus from "../dashboard_components/LoanStatus";
import UpcomingDates from "../dashboard_components/UpcomingDates";
import HistoryOfPastLoans from "../dashboard_components/HistoryOfPastLoans";
import { Link } from "react-router-dom";
import { useDashboardHook } from "@/hooks/CMSHooks";



const Dashbaord = () => {
  const { data: dashboardData, isLoading } = useDashboardHook();



  const data = [
    {
      title: "Total loan balance",
      count: `$ ${dashboardData?.total_loan_card?.total_loan_balance}`,
      loan: "",
      date: `${dashboardData?.total_loan_card?.difference_on_last_month_percentage}% increase from last month`,
      icon: <DollarIcon />,
    },
    {
      title: "Repayment schedule",
      count: dashboardData?.repayment_schedule_card?.upcoming_repayment?.due_date,
      loan: `for ${dashboardData?.repayment_schedule_card?.loan_purpose} loan`,
      date: ` $ ${dashboardData?.repayment_schedule_card?.this_month_total_repayment_amount} This month total repayment amount`,
      icon: <Schedule />,
    },
    {
      title: "Payment due date",
      count: dashboardData?.payment_due_date_card?.last_overdue_date,
      loan: `for ${dashboardData?.payment_due_date_card?.loan_purpose} loan`,
      date: `$ ${dashboardData?.payment_due_date_card?.total_overdue_amount} total overdue amount`,
      icon: <Warning />,
    },
  ];

  return (
    <div className="text-Primary sm:bg-[#F9FCF8] py-6 px-0 sm:px-6">
      <div className="flex items-center flex-wrap gap-4 justify-between">
        <div>
          <h1 className="md:text-[32px] text-xl sm:text-2xl font-bold">
            Hi Andrew!
          </h1>
          <p>Welcome back.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-5">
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
          <button className="text-lg font-semibold border-2 bg-Secondary text-white rounded-full px-8 py-2 sm:py-4 h-[40px] sm:h-[60px] w-[230px] sm:w-[250px] md:w-xs cursor-pointer  inline-flex items-center justify-center">
            Make Payment
          </button>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {data.map((item, index) => {
          return (
            <div
              key={index}
              className="sm:p-6 p-4 bg-[#BCDDB0] rounded-2xl relative overflow-hidden"
            >
              <p className="text-lg">{item.title}</p>
              <div className="flex items-baseline gap-1 mt-2.5">
                <h1 className="text-[32px] font-bold">{item.count}</h1>
                <Title level="title12">{item.loan}</Title>
              </div>
              <div className="flex items-center justify-between mt-10 sm:mt-16">
                <p className="text-sm flex items-center gap-1 ">
                  <GoArrowUpRight /> {item.date}
                </p>
              </div>
              <div className="absolute -bottom-4 -right-4 size-18 md:size-22 lg:size-28 aspect-square rounded-full bg-Primary flex justify-center items-center text-center">
                {item.icon}
              </div>
            </div>
          );
        })}
      </div>
      <div className="my-8 gap-4 flex flex-col xl:flex-row items-center w-full justify-between rounded-2xl">
        <LoanStatus loanData={dashboardData?.loan_status_card} />
        <UpcomingDates loanData={dashboardData?.upcoming_dates_card} />
      </div>
      <HistoryOfPastLoans loanData={dashboardData?.history_of_past_loans_and_payments_card} />
    </div>
  );
};

export default Dashbaord;
