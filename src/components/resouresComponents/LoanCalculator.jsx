import React from "react";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
} from "@/animation/animation";
import Title from "../common/Title";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const LoanCalculator = () => {
          const axiosPublic = useAxiosPublic();

  const { data: loanCalculate } = useQuery({
    queryKey: ["loan-calculator-section"],
    queryFn: () => axiosPublic.get("/cms/resource-page/loan-calculator-section"),
  });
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
          {loanCalculate?.data?.data?.section_title}
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="!text-Primary">
         {loanCalculate?.data?.data?.title}
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title16" className="py-2 w-full md:w-[50%] mx-auto">
      {loanCalculate?.data?.data?.description}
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
  {loanCalculate?.data?.data?.contents?.map((item) => (
    <div
      key={item.id}
      className="bg-[#F0F6EE] p-6 rounded-2xl w-full max-w-[620px] shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300"
    >
      {/* Title */}
      <Title level="title24" className="!text-Primary mb-4">
        {item.title}
      </Title>

      {/* Description (HTML list from API) */}
      <div
        className="space-y-2"
        dangerouslySetInnerHTML={{ __html: item.description }}
      />
    </div>
  ))}
</motion.div>

    </div>
  );
};

export default LoanCalculator;
