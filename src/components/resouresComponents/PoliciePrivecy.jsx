import React from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideLeft, SlideRight } from "@/animation/animation";
import { ImageProvider } from "../common/ImageProvider";
import Title from "../common/Title";

const PoliciePrivecy = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <div className="section-padding-x mt-6 md:mt-18 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <motion.img
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full md:w-[38%]"
            src={ImageProvider.Fees}
            alt="image"
          />
          <div className="w-full md:w-[50%] mt-6 md:mt-0">
            <motion.h3
              variants={SlideDown(0.2)}
              initial="initial"
              whileInView={"animate"}
              viewport={{ once: true, amount: 0.2 }}
              className="text-Primary text-[34px] md:text-[44px] lg:text-[56px] mb-6 font-semibold"
            >
              Fees & Policies
            </motion.h3>
            <motion.div
              variants={SlideLeft(0.2)}
              initial="initial"
              whileInView={"animate"}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Title level="title16" className="mt-3 w-full md:w-[90%]">
                All fees are fixed. Nothing changes once you’re approved. We
                Keep It Simple:
              </Title>
            </motion.div>

            <div className="my-4 font-semibold">
              <motion.div
                variants={SlideLeft(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 mb-2"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  $10 Loan Origination Fee (applies to every loan)
                </Title>
              </motion.div>
              <motion.div
                variants={SlideLeft(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 mb-2"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  $12 Service Fee for $50 Loans
                </Title>
              </motion.div>
              <motion.div
                variants={SlideLeft(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 mb-"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  $35 Service Fee for $100 Loans
                </Title>
              </motion.div>
              <motion.div
                variants={SlideLeft(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  $5 Late Fee if payment is 48+ hours late
                </Title>
              </motion.div>
              <motion.div
                variants={SlideLeft(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  $0 Interest. Always.
                </Title>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <div className="w-full md:w-[50%] mt-6 md:mt-0">
            <motion.h3
              variants={SlideDown(0.2)}
              initial="initial"
              whileInView={"animate"}
              viewport={{ once: true, amount: 0.2 }}
              className="text-Primary text-[34px] md:text-[44px] lg:text-[56px] mb-6 font-semibold"
            >
              Security & Privacy
            </motion.h3>
            <motion.div
              variants={SlideLeft(0.2)}
              initial="initial"
              whileInView={"animate"}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Title level="title16" className="mt-3 w-full md:w-[90%]">
                Your safety matters. RipeTwig uses bank-level encryption and
                secure verification:
              </Title>
            </motion.div>

            <div className="my-4 font-semibold">
              <motion.div
                variants={SlideRight(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 mb-2"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  2-Factor Authentication for accounts
                </Title>
              </motion.div>
              <motion.div
                variants={SlideRight(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 mb-2"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  Facial/photo ID verification
                </Title>
              </motion.div>
              <motion.div
                variants={SlideRight(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 mb-2"
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  Fully encrypted communication and data storage
                </Title>
              </motion.div>
              <motion.div
                variants={SlideRight(0.2)}
                initial="initial"
                whileInView={"animate"}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-start gap-x-3 "
              >
                <span className="text-xl leading-none text-[#7E7E7E]">•</span>
                <Title level="title16" className="mb-0">
                  We NEVER sell your data
                </Title>
              </motion.div>
            </div>
          </div>
          <motion.img
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full md:w-[38%]"
            src={ImageProvider.Security}
            alt="image"
          />
        </div>
      </div>
    </div>
  );
};

export default PoliciePrivecy;
