import React, { useEffect } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { useFormContext } from "react-hook-form";

const Question6 = ({ onNext, onPrevious }) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  // Watch the selected repayment method
  const repaymentMethod = watch("repayment_method");

  // Register field with required validation
  useEffect(() => {
    register("repayment_method", { required: "Please select a repayment method" });
  }, [register]);

  // Handle selection
  const handleSelect = (method) => {
    setValue("repayment_method", method, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        6/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">Select Preferred Repayment Method</Title>
      </div>

      {/* ACH option */}
      <div
        onClick={() => handleSelect("ACH")}
        className={`flex items-center gap-2 w-full border p-6 mt-5 rounded-3xl cursor-pointer transition-all duration-200 ${
          repaymentMethod === "ACH"
            ? "border-Secondary bg-[#E7F2E4]"
            : "border-[#DADADA]"
        }`}
      >
        <input
          type="radio"
          name="repayment_method"
          checked={repaymentMethod === "ACH"}
          onChange={() => handleSelect("ACH")}
          className="checkbox-round"
        />
        <p className="text-lg">ACH</p>
      </div>

      {/* Debit Card option */}
      <div
        onClick={() => handleSelect("Debit Card")}
        className={`flex items-center gap-2 w-full border p-6 mt-5 rounded-3xl cursor-pointer transition-all duration-200 ${
          repaymentMethod === "Debit Card"
            ? "border-Secondary bg-[#E7F2E4]"
            : "border-[#DADADA]"
        }`}
      >
        <input
          type="radio"
          name="repayment_method"
          checked={repaymentMethod === "Debit Card"}
          onChange={() => handleSelect("Debit Card")}
          className="checkbox-round"
        />
        <p className="text-lg">Debit Card</p>
      </div>

      {/* Error message */}
      {errors.repayment_method && (
        <p className="text-red-500 text-sm mt-2">
          {errors.repayment_method.message}
        </p>
      )}

      {/* Navigation */}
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

export default Question6;
