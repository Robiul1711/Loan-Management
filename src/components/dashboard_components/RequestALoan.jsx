import React, { useState } from "react";
import Title from "../common/Title";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";
import { Select } from "antd";
import { CheckIcon } from "../common/adminIcon/DashboardIcons";
import CalendarModal from "../common/adminIcon/CalenderModal";
const options = [
  { label: "gold", value: "gold" },
  { label: "lime", value: "lime" },
  { label: "green", value: "green" },
  { label: "cyan", value: "cyan" },
];
const labelRender = (props) => {
  const { label, value } = props;
  if (label) {
    return value;
  }
  return <span></span>;
};
const RequestALoan = () => {
  const [isLeft, setIsLeft] = useState(true);
  const [startDate, setStartDate] = useState(null);

  return (
    <div className="p-6 bg-[#F9FCF8] rounded-2xl w-full">
      <Title level="title32">Loan</Title>
      <div className="mt-4 flex flex-col lg:flex-row gap-4 w-full justify-between rounded-2xl ">
        <div className="p-6 bg-white border rounded-2xl w-full lg:w-[50%]">
          <Title level="title18" className="text-Primary !font-semibold">
            Fill your information
          </Title>
          <div className="mt-4 space-y-2 text-Primary">
            <label htmlFor="name" className="block text-lg font-medium ">
              Select your amount
            </label>
            <div className="px-[16px] md:px-[24px] py-[15px]  border  border-[#9292924D] rounded-lg  flex justify-between items-center">
              {/* Left Text */}
              <p
                className={`font-semibold text-lg ${
                  isLeft ? "text-[#B8D5AF]" : "text-black"
                }`}
              >
                $50
              </p>

              {/* Toggle Switch */}
              <div
                onClick={() => setIsLeft(!isLeft)}
                className={`cursor-pointer w-22 h-10 flex items-center px-1 rounded-full transition-all duration-300 ${
                  isLeft ? "bg-[#F0F6EE]" : "bg-[#F0F6EE]"
                }`}
              >
                <div
                  className={`h-8 w-8 rounded-full bg-Secondary transition-all duration-300 ${
                    isLeft ? "translate-x-0" : "translate-x-12"
                  }`}
                />
              </div>

              {/* Right Text */}
              <p
                className={`font-semibold text-lg ${
                  !isLeft ? "text-[#B8D5AF]" : "text-black"
                }`}
              >
                $100
              </p>
            </div>
            <label htmlFor="name" className="block text-lg font-medium pt-4">
              Select your pay schedule
            </label>
            <CalendarModal
              selectedDate={startDate}
              setSelectedDate={setStartDate}
              placeholder="Birth Date"
            />
            <div>
              <label
                htmlFor="name"
                className="block text-lg  mb-2 font-medium "
              >
                What is your pay cycle?
              </label>
              <Select
                labelRender={labelRender}
                defaultValue="1"
                style={{ width: "100%", height: "66px" }}
                options={options}
              />
            </div>
            <div className="">
              <label htmlFor="name" className="block text-lg mb-2 font-medium ">
                When will you get the money?
              </label>
              <Select
                labelRender={labelRender}
                defaultValue="1"
                style={{ width: "100%", height: "66px" }}
                options={options}
              />
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 w-full">
              <div className="w-full">
                <label
                  htmlFor="name"
                  className="block text-lg mb-2 font-medium "
                >
                  First name
                </label>
                <input
                  type="text"
                  className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] outline-none rounded-lg w-full"
                />
              </div>
              <div className="w-full">
                <label
                  htmlFor="name"
                  className="block text-lg mb-2 font-medium "
                >
                  Last name
                </label>
                <input
                  type="text"
                  className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] outline-none rounded-lg w-full"
                />
              </div>
            </div>
            <div>
              <label htmlFor="name" className="block text-lg mb-2 font-medium ">
                Email
              </label>
              <input
                type="text"
                className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] outline-none rounded-lg w-full"
              />
            </div>
            <button className="text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer">
              Submit
            </button>
          </div>
        </div>
        <div className=" w-full rounded-2xl lg:w-[50%] ">
          <div className="bg-[#F0F6EE] text-Primary p-8 rounded-2xl space-y-5">
            <p className="text-lg  flex items-center gap-2">
              {" "}
              <CheckIcon />
              All loans have a $10 origination fee.
            </p>
            <p className="text-lg  flex items-center gap-2">
              {" "}
              <CheckIcon />
              No interest EVER.
            </p>
            <p className="text-lg  flex items-center gap-2">
              {" "}
              <CheckIcon />
              Fees don’t change after approval.
            </p>
            <p className="text-lg  flex items-center gap-2">
              {" "}
              <CheckIcon />
              For the $50 loan choice, there is a $12 service fee for all loans.
            </p>
            <p className="text-lg  flex items-center gap-2">
              {" "}
              <CheckIcon />
              For the $100 loan choice, there is a $35 service fee for all
              loans.
            </p>
            <p className="text-lg  flex items-center gap-2">
              {" "}
              <CheckIcon />
              Upon Approval
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestALoan;
