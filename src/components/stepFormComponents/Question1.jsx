import React from "react";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { useFormContext } from "react-hook-form";

const Question1 = ({ onNext }) => {
  const { register, watch, setValue } = useFormContext();

  // Watch the selected loan amount
  const loanAmount = watch("loanAmount", "$50"); // default is $50

  return (
    <div className="section-padding-x section-padding-y ">
      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[55px]">
        1/9
      </p>

      <div className="my-4">
        <Title level="title44">How much would you like to borrow?</Title>
      </div>

      <div className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center">
        {/* Left Text */}
        <p
          className={`font-semibold text-lg ${
            loanAmount === "$50" ? "text-[#B8D5AF]" : "text-black"
          }`}
        >
          $50
        </p>

        {/* Toggle Switch */}
        <div
          onClick={() => setValue("loanAmount", loanAmount === "$50" ? "$100" : "$50")}
          className="cursor-pointer w-22 h-10 flex items-center px-1 rounded-full bg-[#F0F6EE] transition-all duration-300"
        >
          <div
            className={`h-8 w-8 rounded-full bg-Secondary transition-all duration-300 ${
              loanAmount === "$50" ? "translate-x-0" : "translate-x-12"
            }`}
          />
        </div>

        {/* Right Text */}
        <p
          className={`font-semibold text-lg ${
            loanAmount === "$100" ? "text-[#B8D5AF]" : "text-black"
          }`}
        >
          $100
        </p>
      </div>

      <button
        onClick={onNext}
        className="text-lg font-semibold bg-Secondary px-2 py-2 md:py-5 rounded-4xl text-white w-full my-6 lg:mt-12 cursor-pointer"
      >
        Next
      </button>

      <div className="my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4">
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">All loans have a $10 origination fee.</p>
        </div>
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">No interest EVER.</p>
        </div>
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">Fees don’t change after approval.</p>
        </div>
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            For the $50 loan choice, there is a $12 service fee for all loans.
          </p>
        </div>
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            For the $100 loan choice, there is a $35 service fee for all loans.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Question1;
