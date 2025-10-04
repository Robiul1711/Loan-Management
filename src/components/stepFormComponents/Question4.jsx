import React from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Select } from "antd";

const Question4 = ({ onNext, onPrevious }) => {
  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

  return (
    <div className="section-padding-x section-padding-y h-auto lg:h-[85vh]">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        4/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">
          What’s your primary source of income?
        </Title>
      </div>

      {/* dropdown */}
      <div className="my-6">
        <Select
          className="custom-select"
          style={{ width: "100%", height: "62px" }}
          defaultValue="Income-type"
          onChange={handleChange}
          options={[
            { value: "Income-type", label: "Income-type" },
            { value: "Expese-type", label: "Expese-type" },
            { value: "Income-type", label: "Income-type" },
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
