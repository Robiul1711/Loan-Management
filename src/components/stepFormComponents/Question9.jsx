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
import { ImageProvider } from "../common/ImageProvider";

const Question9 = ({ onNext, onPrevious }) => {
  const [fields, setFields] = useState([
    { id: 1, label: "Loan Amount", value: "$50" },
    { id: 2, label: "Loan Purpose", value: "Gas" },
    { id: 3, label: "Name", value: "Esther Howard" },
    { id: 4, label: "Birth Day", value: "Esther Howard" },
    { id: 5, label: "Address", value: "Esther Howard" },
    { id: 6, label: "Phone Number", value: "Esther Howard" },
    { id: 7, label: "Income", value: "Esther Howard" },
  ]);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleEditClick = (index, value) => {
    setEditIndex(index);
    setEditValue(value);
  };

  const handleBlur = (index) => {
    const updated = [...fields];
    updated[index].value = editValue;
    setFields(updated);
    setEditIndex(null);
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
        9/10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4 md:mt-12">
          Please review your information
        </Title>
      </motion.div>

      <form className=" my-6 space-y-4 pt-4 md:pt-12">
        {fields.map((field, index) => {
          const animation = index % 2 === 0 ? SlideLeft(0.2) : SlideRight(0.2);
          return (
            <motion.div
              key={field.id}
              variants={animation}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              <div className="w-full px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg flex justify-between items-center">
                <div className="flex flex-col text-left">
                  <span className="text-sm text-gray-400 pb-1">
                    {field.label}
                  </span>

                  {editIndex === index ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onBlur={() => handleBlur(index)}
                      autoFocus
                      className="text-base md:text-lg text-Primary font-medium bg-transparent border-b border-Primary outline-none"
                    />
                  ) : (
                    <span className="text-base md:text-lg text-Primary font-medium">
                      {field.value}
                    </span>
                  )}
                </div>

                <img
                  src={ImageProvider.edit}
                  alt="Edit"
                  className="w-6 h-6 cursor-pointer"
                  onClick={() => handleEditClick(index, field.value)}
                />
              </div>
            </motion.div>
          );
        })}
      </form>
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

export default Question9;
