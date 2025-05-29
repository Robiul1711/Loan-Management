import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";
import { ScrollRestoration } from "react-router-dom";
import { DownDrop, UpDrop } from "../common/icon";
const options = ["Income Type", "Income Type1", "Income Type2"];

const Question6 = ({ onNext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Income Type");

  const handleSelect = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };
  return (
    <div className="section-padding-x section-padding-y h-auto lg:h-[85vh]">
      <ScrollRestoration />
      <motion.p
        variants={SlideDown(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]"
      >
        6/10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4 md:mt-12">
          What’s your primary source of income?
        </Title>
      </motion.div>

      {/* dropdown */}
      <motion.div
        onClick={() => setIsOpen(!isOpen)}
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center"
      >
        <p>{selectedOption}</p>
        {isOpen ? <UpDrop /> : <DownDrop />}
      </motion.div>
      {isOpen && (
        <div className="px-[16px] md:px-[24px] py-4 mb-6 bg-[#F0F6EE] rounded-lg border border-t-0 border-[#9292924D] space-y-2">
          {options.map((option) => (
            <p
              key={option}
              className="cursor-pointer hover:underline"
              onClick={() => handleSelect(option)}
            >
              {option}
            </p>
          ))}
        </div>
      )}

      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-between items-center gap-6 w-full mt-4 md:mt-12"
      >
        <button className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer">
          Previous
        </button>
        <button
          onClick={onNext}
          className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer"
        >
          Next
        </button>
      </motion.div>
    </div>
  );
};

export default Question6;
