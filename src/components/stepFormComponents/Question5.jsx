import React, { useState, useEffect } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { Select } from "antd";
import { useFormContext } from "react-hook-form";
import { useEmail } from "@/hooks/useEmail";

const months = [
  { value: "January", label: "January" },
  { value: "February", label: "February" },
  { value: "March", label: "March" },
  { value: "April", label: "April" },
  { value: "May", label: "May" },
  { value: "June", label: "June" },
  { value: "July", label: "July" },
  { value: "August", label: "August" },
  { value: "September", label: "September" },
  { value: "October", label: "October" },
  { value: "November", label: "November" },
  { value: "December", label: "December" },
];

const years = [
  { value: 2023, label: "2023" },
  { value: 2024, label: "2024" },
  { value: 2025, label: "2025" },
  { value: 2026, label: "2026" },
  { value: 2027, label: "2027" },
  { value: 2028, label: "2028" },
  { value: 2029, label: "2029" },
  { value: 2030, label: "2030" },
  { value: 2031, label: "2031" },
  { value: 2032, label: "2032" },
  { value: 2033, label: "2033" },
  { value: 2034, label: "2034" },
  { value: 2035, label: "2035" },
  { value: 2036, label: "2036" },
  { value: 2037, label: "2037" },
  { value: 2038, label: "2038" },
  { value: 2039, label: "2039" },
  { value: 2040, label: "2040" },
];

const Question5 = ({ onNext, onPrevious }) => {
  const { isincomeSource } = useEmail();
  const { setValue, register, watch } = useFormContext();

  // 🔹 Watch income_source from form
  const watchedIncomeSource = watch("income_source");

  // 🔹 Local state for incomes
  const [incomes, setIncomes] = useState([
    {
      type: isincomeSource || "",
      job_title: "",
      company: "",
      start_month: "January",
      year: 2023,
      annual_income: "",
      additional_compensation: "",
    },
  ]);

  // 🔹 Register field once
  useEffect(() => {
    register("income_source");
  }, [register]);

  // 🔹 Restore data when user navigates back
  useEffect(() => {
    if (watchedIncomeSource) {
      try {
        const parsed = JSON.parse(watchedIncomeSource);
        if (Array.isArray(parsed)) {
          setIncomes(parsed);
        }
      } catch {
        console.warn("Invalid income_source data in form");
      }
    }
  }, []); // run only once when component mounts

  // 🔹 Keep form value synced with incomes
  useEffect(() => {
    setValue("income_source", JSON.stringify(incomes), {
      shouldValidate: true,
    });
  }, [incomes, setValue]);

  // 🔹 Add new income
  const addIncomeSource = () => {
    setIncomes((prev) => [
      ...prev,
      {
        type: isincomeSource || "",
        job_title: "",
        company: "",
        start_month: "January",
        year: 2023,
        annual_income: "",
        additional_compensation: "",
      },
    ]);
  };

  // 🔹 Handle input change
  const handleInputChange = (index, field, value) => {
    const updated = [...incomes];
    updated[index][field] = value;
    setIncomes(updated);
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

      {/* Main Type Display */}
      <div className="my-6">
        <input
          type="text"
          value={incomes[0]?.type || ""}
          readOnly
          className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
        />
      </div>

      {/* Income Forms */}
      {incomes.map((income, index) => (
        <form
          key={index}
          className="my-6 space-y-4 pt-6 border-t border-[#DADADA]"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Job Title"
              value={income.job_title}
              onChange={(e) =>
                handleInputChange(index, "job_title", e.target.value)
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
          </div>

          <div className="flex flex-col md:flex-row gap-6 w-full">
            <Select
              className="custom-select w-full"
              value={income.start_month}
              onChange={(val) => handleInputChange(index, "start_month", val)}
              options={months}
            />
            <Select
              className="custom-select w-full "
              value={income.year}
              onChange={(val) => handleInputChange(index, "year", val)}
              options={years}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="number"
              placeholder="Annual income"
              value={income.annual_income}
              onChange={(e) =>
                handleInputChange(index, "annual_income", e.target.value)
              }
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="number"
              placeholder="Additional compensation"
              value={income.additional_compensation}
              onChange={(e) =>
                handleInputChange(
                  index,
                  "additional_compensation",
                  e.target.value
                )
              }
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
        </form>
      ))}

      {/* Info Box */}
      <div className="my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4">
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            Include bonuses, commissions, or other non-regular compensation paid
            by this employer annually.
          </p>
        </div>
      </div>

      {/* Add New Income */}
      <div
        className="my-6 text-center pt-4 md:pt-12 cursor-pointer"
        onClick={addIncomeSource}
      >
        <p className="text-base md:text-lg font-semibold text-Primary">
          + I have another source of income
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-6 w-full mt-4 md:mt-12">
        <button
          onClick={onPrevious}
          type="button"
          className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          type="button"
          className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Question5;
