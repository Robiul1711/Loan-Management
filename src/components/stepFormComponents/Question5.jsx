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
import OTPInput from "react-otp-input";

const Question5 = ({ onNext, onPrevious }) => {
  const [OTP, setOTP] = useState("");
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
        5/10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4 md:mt-12">
          Verify OTP
        </Title>
      </motion.div>

      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title18" className="my-4">
          Enter the ETP code that we sent your email m******y@gmail.com, Be
          careful not to share code with anyone
        </Title>
      </motion.div>
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title18" className="my-4 md:mt-8">
          We've sent a 6-digit verification code to your email. Check your spam
          folder in case you didn't receive the code.
        </Title>
      </motion.div>

      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="my-6 pb-6"
      >
        <div className="flex items-center gap-6 w-full">
          <OTPInput
            value={OTP}
            onChange={setOTP}
            numInputs={5}
            inputStyle={{
              width: "calc(14vw)",
              maxWidth: "165px",
              minWidth: "50px",
              height: "calc(15vw)",
              maxHeight: "120px",
              marginRight: "18px",
              boxSizing: "border-box",
            }}
            renderInput={(props) => (
              <input
                {...props}
                className=" border border-[#9292924D] rounded-lg text-[28px] text-[#3F6534] text-center outline-none"
              />
            )}
          />
        </div>
      </motion.div>

      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-between items-center gap-6 w-full"
      >
        <button
          onClick={onPrevious}
          className="text-base md:text-xl font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer"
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

export default Question5;
