import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import { Check } from "../common/icon";
import Title from "../common/Title";

const Question2 = ({ onNext }) => {
  const [isLeft, setIsLeft] = useState(true);
  const progress = 60;
  return (
    <div className="section-padding-x section-padding-y">
      <motion.p
        variants={SlideDown(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[55px]"
      >
        2/10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4">
          How much would you like to borrow?
        </Title>
      </motion.div>

      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center"
      >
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
      </motion.div>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className=" my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4"
      >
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
      </motion.div>

      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="border border-[#9292924D] p-8 rounded-xl  mt-16"
      >
        <p className="text-lg text-[#1F3C3799] py-2 text-center">
          payment Amount
        </p>
        <Title level="title44" className="text-center">
          $679
        </Title>
        {/* Progress Bar */}
        <div className="w-full h-4 mt-6 bg-[#E9E9E9] rounded-full relative">
          {/* Filled Progress */}
          <div
            className="h-full bg-Secondary transition-all duration-500 rounded-full"
            style={{ width: `${progress}%` }}
          />

          {/* End Ball */}
          <div
            className="absolute -top-1 w-6 h-6  border-2 border-white  bg-Secondary rounded-full shadow-md transition-all duration-500 z-10"
            style={{ left: `calc(${progress}% - 16px)` }}
          />
        </div>

        <p className="text-[#1F3C3799] text-lg my-6">15 days remaining</p>
        <div className="text-Primary text-lg mt-4 space-y-2">
          <div className="flex justify-between items-center">
            <p>Origination fee</p>
            <p>$10</p>
          </div>
          <div className="flex justify-between items-center">
            <p>Service fee</p>
            <p>$12</p>
          </div>
          <hr className="my-4" />

          <div className="flex justify-between items-center font-semibold">
            <p>Total fees:</p>
            <p>$22</p>
          </div>
          <div className="flex justify-between items-center">
            <p>Original amount</p>
            <p>$55</p>
          </div>
          <hr className="my-4" />
          <div className="flex justify-between items-center font-semibold">
            <p>Total payment:</p>
            <p>$10</p>
          </div>
          <button
            onClick={onNext}
            className="text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer"
          >
            Next
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Question2;
