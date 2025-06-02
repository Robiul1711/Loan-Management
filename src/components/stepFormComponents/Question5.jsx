import React, { useEffect, useState } from "react";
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
  const [seconds, setSeconds] = useState(56);
  const [resendAvailable, setResendAvailable] = useState(false);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setResendAvailable(true);
    }
  }, [seconds]);

  const handleResend = () => {
    setOTP("");
    setSeconds(56);
    setResendAvailable(false);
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
          We'e sent a 6-digit verification code to your m*****y@gmail.com email.
          Check your spam/junk folder in case you didn't receive the code.
          Please do not share this code with anyone.
        </Title>
      </motion.div>

      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="my-6 pb-6"
      >
        <div className="flex flex-col items-center gap-6 w-full lg:ml-20">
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
                className=" border border-[#9292924D] rounded-lg text-[38px] text-[#3F6534] text-center outline-none"
              />
            )}
          />
          <div className="py-8">
            {!resendAvailable ? (
              <p className="">
                You can resend the code in{" "}
                <span className="text-[#3F6534] font-medium">{seconds}</span>{" "}
                Seconds
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="text-[#3F6534] underline hover:text-[#3F6534] transition-all duration-150"
              >
                Resend Code
              </button>
            )}
          </div>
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
