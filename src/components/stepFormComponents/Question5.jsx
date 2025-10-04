import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { Select } from "antd";

const Question5 = ({ onNext, onPrevious }) => {
  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

  // State to hold additional income sources
  const [extraIncomes, setExtraIncomes] = useState([]);

  const addIncomeSource = () => {
    setExtraIncomes([
      ...extraIncomes,
      {
        jobTitle: "",
        company: "",
        startMonth: "Start-Month",
        startYear: "Year",
        annualIncome: "",
        additionalComp: "",
      },
    ]);
  };

  const handleInputChange = (index, field, value) => {
    const updated = [...extraIncomes];
    updated[index][field] = value;
    setExtraIncomes(updated);
  };

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        5/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">What’s your primary source of income?</Title>
      </div>

      {/* Main Income Dropdown */}
      <div className="my-6">
        <Select
          className="custom-select"
          style={{ width: "100%", height: "62px" }}
          defaultValue="Employed - Salary"
          onChange={handleChange}
          options={[
            { value: "Employed - Salary", label: "Employed - Salary" },
            { value: "Employed - Salary1", label: "Employed - Salary1" },
            { value: "Employed - Salary2", label: "Employed - Salary2" },
          ]}
        />
      </div>

      {/* Main Inputs */}
      <form className="my-6 space-y-4 pt-4 md:pt-12">
        <input
          type="text"
          placeholder="Job Title"
          className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
        />
        <input
          type="text"
          placeholder="Company"
          className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
        />

        <div className="flex flex-col md:flex-row gap-6 w-full">
          <div className="w-full">
            <Select
              className="custom-select"
              style={{ width: "100%", height: "62px" }}
              defaultValue="Start-Month"
              onChange={handleChange}
              options={[
                { value: "Start-Month", label: "Start-Month" },
                { value: "End-Month", label: "End-Month" },
                { value: "Middle-Month", label: "Middle-Month" },
              ]}
            />
          </div>
          <div className="w-full">
            <Select
              className="custom-select"
              style={{ width: "100%", height: "62px" }}
              defaultValue="Year"
              onChange={handleChange}
              options={[
                { value: "Year", label: "Year" },
                { value: "Monthly", label: "Monthly" },
                { value: "Weekly", label: "Weekly" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="Annual income"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="Additional compensation"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>
      </form>

      {/* Info Box */}
      <div className="my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4">
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            Include bonuses, commissions, or other non regular compensation paid
            by this employer annually.
          </p>
        </div>
      </div>

      {/* Add Another Source Button */}
      <div
        className="my-6 text-center pt-4 md:pt-12 cursor-pointer"
        onClick={addIncomeSource}
      >
        <p className="text-base md:text-lg font-semibold text-Primary">
          + I have another source of income
        </p>
      </div>

      {/* Extra Income Sources */}
      {extraIncomes.map((income, index) => (
        <form key={index} className="my-6 space-y-4 pt-4 md:pt-12 border-t ">
          <input
            type="text"
            placeholder="Job Title"
            value={income.jobTitle}
            onChange={(e) =>
              handleInputChange(index, "jobTitle", e.target.value)
            }
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="Company"
            value={income.company}
            onChange={(e) =>
              handleInputChange(index, "company", e.target.value)
            }
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />

          <div className="flex flex-col md:flex-row gap-6 w-full">
            <div className="w-full">
              <Select
                className="custom-select"
                style={{ width: "100%", height: "62px" }}
                value={income.startMonth}
                onChange={(value) => handleInputChange(index, "startMonth", value)}
                options={[
                  { value: "Start-Month", label: "Start-Month" },
                  { value: "End-Month", label: "End-Month" },
                  { value: "Middle-Month", label: "Middle-Month" },
                ]}
              />
            </div>
            <div className="w-full">
              <Select
                className="custom-select"
                style={{ width: "100%", height: "62px" }}
                value={income.startYear}
                onChange={(value) => handleInputChange(index, "startYear", value)}
                options={[
                  { value: "Year", label: "Year" },
                  { value: "Monthly", label: "Monthly" },
                  { value: "Weekly", label: "Weekly" },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Annual income"
              value={income.annualIncome}
              onChange={(e) =>
                handleInputChange(index, "annualIncome", e.target.value)
              }
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="Additional compensation"
              value={income.additionalComp}
              onChange={(e) =>
                handleInputChange(index, "additionalComp", e.target.value)
              }
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
        </form>
      ))}

      <div className="flex justify-between items-center gap-6 w-full mt-4 md:mt-12">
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

export default Question5;
