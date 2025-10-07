import React, { useEffect } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Select } from "antd";
import { useFormContext, Controller } from "react-hook-form";
import { useEmail } from "@/hooks/useEmail";

const Question4 = ({ onNext, onPrevious }) => {
  const { isincomeSource, setIsIncomeSource } = useEmail();
  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  // ✅ Watch the correct field name
  const incomeSourceType = watch("income_source_type");


  // ✅ Keep synced with context
  useEffect(() => {
    if (isincomeSource && !incomeSourceType) {
      setValue("income_source_type", isincomeSource);
    }
  }, [isincomeSource, incomeSourceType, setValue]);

  // ✅ Sync to context
  useEffect(() => {
    if (incomeSourceType) {
      setIsIncomeSource(incomeSourceType);
    }
  }, [incomeSourceType, setIsIncomeSource]);

  return (
    <div className="section-padding-x section-padding-y h-auto lg:h-[85vh]">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        4/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">What's your primary source of income?</Title>
      </div>

      {/* ✅ Use income_source_type for the select */}
      <div className="my-6">
        <Controller
          name="income_source_type"
          control={control}
          rules={{ required: "Please select your primary income source" }}
          render={({ field }) => (
            <Select
              {...field}
              className=""
              style={{ width: "100%", height: "62px" }}
              placeholder="Select income source"
              options={[
                { value: "Employed - Salary", label: "Employed - Salary" },
                { value: "Employed - Hourly", label: "Employed - Hourly" },
              ]}
            />
          )}
        />

        {errors.income_source_type && (
          <p className="text-red-500 text-sm mt-1">
            {errors.income_source_type.message}
          </p>
        )}
      </div>

      {/* Navigation Buttons */}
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

export default Question4;
