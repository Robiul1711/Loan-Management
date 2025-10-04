import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import "react-day-picker/dist/style.css";
import CalendarModal from "../common/adminIcon/CalenderModal";
import { Select } from "antd";

const Question3 = ({ onNext, onPrevious }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        3/9
      </p>

      <div className="my-4">
        <Title level="title44">Applicant Information</Title>
      </div>

      <form className="my-6 space-y-5 text-Primary">
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="First Name"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="Email Address"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>

        <CalendarModal
          label="Start Date"
          selectedDate={startDate}
          setSelectedDate={setStartDate}
          placeholder="Birth Date"
        />

        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="Street Address"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="City"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          <Select
            className="custom-select"
            style={{ width: "100%", height: "62px" }}
            defaultValue="State"
            onChange={handleChange}
            options={[
              { value: "Ariz", label: "Ariz" },
              { value: "Calif", label: "Calif" },
              { value: "uk", label: "Uk" },
              { value: "us", label: "Us" },
              { value: "ind", label: "Ind" },
              { value: "ban", label: "Ban" },
              { value: "pak", label: "Pak" },
            ]}
          />
          <input
            type="text"
            placeholder="ZIP Code"
            className="px-4 lg:px-6 py-3.5 lg:py-5 h-[62px] border border-[#9292924D] rounded-lg w-full"
          />
        </div>
      </form>

      <div className="my-6 pt-4 md:pt-12">
        <div className="my-4 md:mt-12">
          <Title level="title44">Secondary contact information</Title>
        </div>
        <div className="my-4 md:mt-12">
          <Title level="title18">
            This person will not be contacted nor held responsible for your
            loan.
          </Title>
        </div>

        <form className="my-6 space-y-5 text-Primary">
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="First Name"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Email Address"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>

          <CalendarModal
            label="End Date"
            selectedDate={endDate}
            setSelectedDate={setEndDate}
            placeholder="Birth Date"
          />

          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Street Address"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="City"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6">
            <Select
              className="custom-select"
              style={{ width: "100%", height: "62px" }}
              defaultValue="State"
              onChange={handleChange}
              options={[
                { value: "Ariz", label: "Ariz" },
                { value: "Calif", label: "Calif" },
                { value: "uk", label: "Uk" },
                { value: "us", label: "Us" },
                { value: "ind", label: "Ind" },
                { value: "ban", label: "Ban" },
                { value: "pak", label: "Pak" },
              ]}
            />
            <input
              type="text"
              placeholder="ZIP Code"
              className="px-4 lg:px-6 py-3.5 lg:py-5 h-[62px] border border-[#9292924D] rounded-lg w-full"
            />
          </div>
        </form>
      </div>

      <div className="flex justify-between items-center gap-6 w-full">
        <button
          onClick={onPrevious}
          className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Question3;
