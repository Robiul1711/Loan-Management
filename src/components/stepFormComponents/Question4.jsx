import React, { useEffect } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Select } from "antd";
import { useFormContext } from "react-hook-form";

const Question4 = ({ onNext, onPrevious }) => {
  const { register, setValue, watch } = useFormContext();

  // Watch current value
  const incomeSource = watch("income_source");

  // Optional: register the field initially
  useEffect(() => {
    register("income_source");
  }, [register]);

  const handleChange = (value) => {
    setValue("income_source", value, {
      shouldValidate: true,
      shouldDirty: true,
    });
    console.log("Selected income source:", value);
  };

  return (
    <div className="section-padding-x section-padding-y h-auto lg:h-[85vh]">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        4/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">What’s your primary source of income?</Title>
      </div>

      {/* dropdown */}
      <div className="my-6">
        <Select
          className="custom-select"
          style={{ width: "100%", height: "62px" }}
          placeholder="Select income source"
          value={incomeSource}
          onChange={handleChange}
          options={[
            { value: "Employed - Salary", label: "Employed - Salary" },
            { value: "Employed - Hourly", label: "Employed - Hourly" },
      
          ]}
        />
      </div>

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

export default Question4;
