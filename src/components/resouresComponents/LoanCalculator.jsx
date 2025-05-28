import React from "react";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";

const LoanCalculator = () => {
  return (
    <div
      style={{ background: "linear-gradient(to bottom, #F0F6EE, #8D908C)" }}
      className="section-padding-x section-padding-y"
    >
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] font-medium border-Secondary border rounded-2xl mb-1"
        >
          Loan Calculator
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="!text-Primary">
            Know Your Costs Before You Commit
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title16" className="py-2 w-full md:w-[50%] mx-auto">
            Use our interactive calculator to choose your loan and view your
            full repayment breakdown — no guesswork. We Never Charge Interest.
            Ever.
          </Title>
        </motion.div>
      </div>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-wrap justify-center items-stretch gap-6 mt-12"
      >
        <div className="bg-[#F0F6EE] p-6 rounded-2xl w-full max-w-[620px] shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300">
          <Title level="title24" className="!text-Primary mb-4">
            Choose Loan Amount
          </Title>
          <div className="flex items-start gap-x-3 mb-3">
            <span className="text-xl leading-none text-[#7E7E7E]">•</span>
            <Title level="title16" className="mb-0">
              $50 Loan: $10 Origination + $12 Service Fee = $72 Total Repayment
            </Title>
          </div>
          <div className="flex items-start gap-x-3">
            <span className="text-xl leading-none text-[#7E7E7E]">•</span>
            <Title level="title16" className="mb-0">
              $100 Loan: $10 Origination + $35 Service Fee = $145 Total
              Repayment
            </Title>
          </div>
        </div>
        <div className="bg-[#F0F6EE] p-6 rounded-2xl w-full max-w-[620px] shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300">
          <Title level="title24" className="!text-Primary mb-4">
            Repayment Options
          </Title>
          <div className="flex items-start gap-x-3 mb-3">
            <span className="text-xl leading-none text-[#7E7E7E]">•</span>
            <Title level="title16" className="mb-0">
              Weekly: 1 to 3 week payback
            </Title>
          </div>
          <div className="flex items-start gap-x-3">
            <span className="text-xl leading-none text-[#7E7E7E]">•</span>
            <Title level="title16" className="mb-0">
              Biweekly: 2 to 6 week payback
            </Title>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoanCalculator;
