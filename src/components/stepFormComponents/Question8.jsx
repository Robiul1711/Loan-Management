import React, { useState } from "react";
import { motion } from "framer-motion";
import { ScrollRestoration } from "react-router-dom";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";
import { Check, DownDrop, UpDrop } from "../common/icon";
const options = [
  "Employed - Hourly",
  "Employed - Hourly1",
  "Employed - Hourly2",
];
const options1 = ["Start-Month", "Start-Month1", "Start-Month2"];
const options2 = ["Year", "Year1", "Year2"];
const options3 = [
  "Paycheck frequency",
  "Paycheck frequency1",
  "Paycheck frequency2",
];

const Question8 = ({ onNext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Employed - Hourly");
  const [selectedOption1, setSelectedOption1] = useState("Start-Month");
  const [selectedOption2, setSelectedOption2] = useState("Year");
  const [selectedOption3, setSelectedOption3] = useState("Paycheck frequency");

  const handleSelect = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };
  const handleSelect1 = (option) => {
    setSelectedOption1(option);
    setIsOpen1(false);
  };
  const handleSelect2 = (option) => {
    setSelectedOption2(option);
    setIsOpen2(false);
  };
  const handleSelect3 = (option) => {
    setSelectedOption3(option);
    setIsOpen3(false);
  };
  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />
      <motion.p
        variants={SlideDown(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]"
      >
        8/10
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

      <form className=" my-6 space-y-4 pt-4 md:pt-12">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <input
            type="text"
            placeholder="Job Title"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <input
            type="text"
            placeholder="Company"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </motion.div>
        <div className="flex flex-col md:flex-row gap-6 w-full">
          <div className="w-full">
            {/* dropdown 1 */}
            <motion.div
              onClick={() => setIsOpen1(!isOpen1)}
              variants={SlideRight(0.2)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center w-full"
            >
              <p>{selectedOption1}</p>
              {isOpen1 ? <UpDrop /> : <DownDrop />}
            </motion.div>
            {isOpen1 && (
              <div className="px-[16px] md:px-[24px] py-4 mb-6 bg-[#F0F6EE] rounded-lg border border-t-0 border-[#9292924D] space-y-2 w-full">
                {options1.map((option) => (
                  <p
                    key={option}
                    className="cursor-pointer hover:underline"
                    onClick={() => handleSelect1(option)}
                  >
                    {option}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="w-full">
            {/* dropdown 2 */}
            <motion.div
              onClick={() => setIsOpen2(!isOpen2)}
              variants={SlideLeft(0.2)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center w-full"
            >
              <p>{selectedOption2}</p>
              {isOpen2 ? <UpDrop /> : <DownDrop />}
            </motion.div>
            {isOpen2 && (
              <div className="px-[16px] md:px-[24px] py-4 mb-6 bg-[#F0F6EE] rounded-lg border border-t-0 border-[#9292924D] space-y-2 w-full">
                {options2.map((option) => (
                  <p
                    key={option}
                    className="cursor-pointer hover:underline"
                    onClick={() => handleSelect2(option)}
                  >
                    {option}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row gap-6"
        >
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
        </motion.div>
        <div className="w-full">
          {/* dropdown */}
          <motion.div
            onClick={() => setIsOpen3(!isOpen3)}
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center"
          >
            <p>{selectedOption3}</p>
            {isOpen3 ? <UpDrop /> : <DownDrop />}
          </motion.div>
          {isOpen3 && (
            <div className="px-[16px] md:px-[24px] py-4 mb-6 bg-[#F0F6EE] rounded-lg border border-t-0 border-[#9292924D] space-y-2">
              {options3.map((option) => (
                <p
                  key={option}
                  className="cursor-pointer hover:underline"
                  onClick={() => handleSelect3(option)}
                >
                  {option}
                </p>
              ))}
            </div>
          )}
        </div>
      </form>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className=" my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4"
      >
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            Include bonuses, commissions, or other non regular compensation paid
            by this employer annually.
          </p>
        </div>
      </motion.div>
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="my-6 text-center pt-4 md:pt-12"
      >
        <p className="text-base md:text-lg font-semibold text-Primary">
          + I have another source of income
        </p>
      </motion.div>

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

export default Question8;
