import React from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideLeft, SlideRight } from "@/animation/animation";
import Title from "../common/Title";
import { ImageProvider } from "../common/ImageProvider";
import { Link } from "react-router-dom";

const PaymentCard = () => {
  return (
    <div className="section-padding-x section-padding-y bg-[#F0F6EE]">
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] font-medium border-Secondary border rounded-2xl mb-1"
        >
          RePayment Options
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="!text-Primary">
            Flexible Plans That Fit Your Pay Schedule
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title16" className="py-2 w-full md:w-[50%] mx-auto">
            Pay back your loan based on your pay schedule — with flexibility and
            transparency. Select weekly or biweekly based on how you get paid.
            All terms shown up front — no surprises.
          </Title>
        </motion.div>
      </div>
      <div className="flex flex-wrap justify-center items-stretch gap-8 mt-12">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="border border-[#a3a0a0] p-8 rounded-lg w-full max-w-[420px] h-auto md:h-[580px] flex flex-col justify-between"
        >
          <div>
            <img
              className="border border-[#929292] py-3 px-4 rounded-full"
              src={ImageProvider.tree}
              alt="tree image"
            />
            <p className="my-2 pt-6 text-Primary">For</p>
            <p className="text-Primary text-lg font-medium leading-tight">
              $50 Loan /
              <span className="ml-2 text-[28px] md:text-[40px] font-bold">
                $72 Total
              </span>
            </p>
            <hr className="my-3 border-Primary" />
            <div className="flex items-start gap-x-3 mt-6 mb-3">
              <span className="text-xl leading-none text-Primary">•</span>
              <Title level="title16" className="mb-0">
                <span className="font-semibold text-Primary">1 Cycle:</span> 1
                payment of $72
              </Title>
            </div>
            <div className="flex items-start gap-x-3 my-3">
              <span className="text-xl leading-none text-Primary">•</span>
              <Title level="title16" className="mb-0">
                <span className="font-semibold text-Primary">2 Cycle:</span> 2
                payments of $36
              </Title>
            </div>
            <div className="flex items-start gap-x-3">
              <span className="text-xl leading-none text-Primary">•</span>
              <Title level="title16" className="mb-0">
                <span className="font-semibold text-Primary">3 Cycle:</span> 3
                payments of $24
              </Title>
            </div>
          </div>

          <Link to={"/step-form"}>
            <button className="mt-6 bg-Secondary rounded-4xl w-full text-white px-2 py-2 md:py-3.5 cursor-pointer">
              Get Started
            </button>
          </Link>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="border border-[#a3a0a0] p-8 rounded-lg w-full max-w-[420px] h-auto md:h-[580px] flex flex-col justify-between"
        >
          <div>
            <img
              className="border border-[#929292] py-3 px-4 rounded-full"
              src={ImageProvider.tree}
              alt="tree image"
            />
            <p className="my-2 pt-6 text-Primary">For</p>
            <p className="text-Primary text-lg font-medium leading-tight">
              $100 Loan /
              <span className="ml-2 text-[28px] md:text-[40px] font-bold">
                $145 Total
              </span>
            </p>
            <hr className="my-3 border-Primary" />
            <div className="flex items-start gap-x-3 mt-6 mb-3">
              <span className="text-xl leading-none text-Primary">•</span>
              <Title level="title16" className="mb-0">
                <span className="font-semibold text-Primary">1 Cycle:</span> 1
                payment of $145
              </Title>
            </div>
            <div className="flex items-start gap-x-3 my-3">
              <span className="text-xl leading-none text-Primary">•</span>
              <Title level="title16" className="mb-0">
                <span className="font-semibold text-Primary">2 Cycle:</span> 2
                payments of $72.50
              </Title>
            </div>
            <div className="flex items-start gap-x-3">
              <span className="text-xl leading-none text-Primary">•</span>
              <Title level="title16" className="mb-0">
                <span className="font-semibold text-Primary">3 Cycle:</span> 3
                payments of $48.33
              </Title>
            </div>
          </div>
          <Link to={"/step-form"}>
            <button className="mt-6 bg-Secondary rounded-4xl w-full text-white px-2 py-2 md:py-3.5 cursor-pointer">
              Get Started
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentCard;
