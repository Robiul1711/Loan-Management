import React from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";

const Question6 = ({ onNext, onPrevious }) => {
  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        6/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">Select Preferred Repayment Method</Title>
      </div>

      <div className="flex items-center gap-2 w-full border border-Secondary p-6 mt-5 rounded-3xl">
        <input type="checkbox" className="checkbox-round" />
        <p className="text-lg">ACH</p>
      </div>
      <div className="flex items-center gap-2 w-full border border-Secondary p-6 mt-5 rounded-3xl">
        <input type="checkbox" className="checkbox-round" />
        <p className="text-lg">Debit Card</p>
      </div>
      <div className="flex items-center gap-2 w-full border border-Secondary p-6 mt-5 rounded-3xl">
        <input type="checkbox" className="checkbox-round" />
        <p className="text-lg">Bkash Account</p>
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

export default Question6;
