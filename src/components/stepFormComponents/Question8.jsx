import React from "react";
import { motion } from "framer-motion";
import { ScrollRestoration } from "react-router-dom";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { Select } from "antd";

const Question8 = ({ onNext, onPrevious }) => {
  const handleChange = (value) => {
    console.log(`selected ${value}`);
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
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Select
          className="custom-select"
          style={{ width: "100%", height: "62px" }}
          defaultValue="Employed - Salary"
          onChange={handleChange}
          options={[
            { value: "Employed - Salary", label: "Employed - Salary" },
            { value: "Employed - Salary1", label: "Employed - Salary1" },
            { value: "Employed - Salary2", label: "Employed - Salary2" },
          ]}
        />
      </motion.div>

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
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row gap-6 w-full"
        >
          <div className="w-full">
            {/* dropdown 1 */}
            <Select
              className="custom-select"
              style={{ width: "100%", height: "62px" }}
              defaultValue="Start-Month"
              onChange={handleChange}
              options={[
                { value: "Start-Month", label: "Start-Month" },
                { value: "End-Month", label: "End-Month" },
                { value: "Middle-Month", label: "Middle-Month" },
              ]}
            />
          </div>
          <div className="w-full">
            {/* dropdown 2 */}
            <Select
              className="custom-select"
              style={{ width: "100%", height: "62px" }}
              defaultValue="Year"
              onChange={handleChange}
              options={[
                { value: "Year", label: "Year" },
                { value: "Monthly", label: "Monthly" },
                { value: "Weekly", label: "Weekly" },
              ]}
            />
          </div>
        </motion.div>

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
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full"
        >
          {/* dropdown */}
          <Select
            className="custom-select"
            style={{ width: "100%", height: "62px" }}
            defaultValue="Paycheck frequency"
            onChange={handleChange}
            options={[
              { value: "Paycheck frequency", label: "Paycheck frequency" },
              { value: "Paycheck frequency1", label: "Paycheck frequency1" },
              { value: "Paycheck frequency2", label: "Paycheck frequency2" },
            ]}
          />
        </motion.div>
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
      </motion.div>
    </div>
  );
};

export default Question8;
