import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideDown, SlideLeft, SlideRight, SlideUp } from "@/animation/animation";
import Title from "../common/Title";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";

const Question4 = ({ onNext }) => {
  const [selected, setSelected] = useState();
  const [selected1, setSelected1] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);

  const handleDateSelect = (date) => {
    setSelected(date);
    setIsOpen(false);
  };

  const handleDateSelect1 = (date) => {
    setSelected1(date);
    setIsOpen1(false);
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
        4/10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4">
          Applicant Information
        </Title>
      </motion.div>

      <motion.form
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="my-6 space-y-5 text-Primary"
      >
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="First Name"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="Email Address"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>
        {/* date picker */}
        <div className="relative">
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full flex justify-between items-center cursor-pointer bg-white"
          >
            <span className="text-gray-700">
              {selected ? format(selected, "dd/MM/yyyy") : "Birth Date"}
            </span>
            <span className="text-gray-400 text-sm">DD / MM / YYYY</span>
          </div>

          {isOpen && (
            <div className="absolute top-full left-0 mt-1 mb-4 z-50 bg-white shadow-lg border rounded-xl w-[320px]">
              <DayPicker
                mode="single"
                selected={selected}
                onSelect={handleDateSelect}
              />
            </div>
          )}
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="Street Address"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="City"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <input
            type="text"
            placeholder="State"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            type="text"
            placeholder="ZIP Code"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>
      </motion.form>

      <div className="my-6 pt-4 md:pt-12">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          {" "}
          <Title level="title44" className="my-4 md:mt-12">
            Secondary contact information
          </Title>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title18" className="my-4 md:mt-12">
            This person will not be contacted nor held responsible for your
            loan.
          </Title>
        </motion.div>
        <motion.form
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="my-6 space-y-5 text-Primary"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="First Name"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Email Address"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
          {/* date picker */}
          <div className="relative">
            <div
              onClick={() => setIsOpen1(!isOpen)}
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full flex justify-between items-center cursor-pointer bg-white"
            >
              <span className="text-gray-700">
                {selected1 ? format(selected1, "dd/MM/yyyy") : "Birth Date"}
              </span>
              <span className="text-gray-400 text-sm">DD / MM / YYYY</span>
            </div>

            {isOpen1 && (
              <div className="absolute top-full left-0 mt-1 mb-4 z-50 bg-white shadow-lg border rounded-xl w-[320px]">
                <DayPicker
                  mode="single"
                  selected={selected1}
                  onSelect={handleDateSelect1}
                />
              </div>
            )}
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Street Address"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="City"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="State"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              type="text"
              placeholder="ZIP Code"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>
        </motion.form>
      </div>
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-between items-center gap-6 w-full"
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

export default Question4;
