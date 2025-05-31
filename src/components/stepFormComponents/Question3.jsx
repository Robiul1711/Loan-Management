import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { ScrollRestoration } from "react-router-dom";
import { Select } from "antd";
import { Calendar } from "primereact/calendar";

const Question3 = ({ onNext, onPrevious }) => {
  const [date, setDate] = useState(null);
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
        3 / 10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4">
          Select your pay schedule
        </Title>
      </motion.div>

      {/* calender */}
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="card flex justify-content-center my-6">
          <Calendar value={date} onChange={(e) => setDate(e.value)} inline />
        </div>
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
          <p className="text-lg">
            There will be a $5 late fee 48 hours after EACH due date.
          </p>
        </div>
      </motion.div>
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4 pt-8">
          When will you get the money?
        </Title>
      </motion.div>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Select
          className="custom-select"
          style={{ width: "100%", height: "62px" }}
          defaultValue="Weekly"
          onChange={handleChange}
          options={[
            { value: "Weekly", label: "Weekly" },
            { value: "Monthly", label: "Monthly" },
            { value: "Yearly", label: "Yearly" },
          ]}
        />
      </motion.div>

      <Title level="title18">Pay cycle for the weekly:</Title>

      <div className="border border-[#9292924D] p-8 rounded-xl space-y-4 my-6">
        <div className="flex items-center justify-between text-lg text-Primary">
          <p>1 pay cycle:</p>
          <p>$72 payment</p>
        </div>
        <div className="flex items-center justify-between text-lg text-Primary">
          <p>2 pay cycle:</p>
          <p>$42 payment</p>
        </div>
        <div className="flex items-center justify-between text-lg text-Primary">
          <p>3 pay cycle:</p>
          <p>$24 payment</p>
        </div>
      </div>
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-between items-center gap-6 w-full"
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

export default Question3;
