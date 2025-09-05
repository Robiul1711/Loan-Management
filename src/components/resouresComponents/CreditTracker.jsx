import React from "react";
import { motion } from "framer-motion";
import image from "../../assets/images/about.png";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "@/hooks/useAxiosPublic";

const CreditTracker = () => {
            const axiosPublic = useAxiosPublic();

  const { data: ripeCredit } = useQuery({
    queryKey: ["ripe-credit-tracker-section"],
    queryFn: () => axiosPublic.get("/cms/resource-page/ripe-credit-tracker-section"),
  });
  return (
    <div className="section-padding-x section-padding-y">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="w-full lg:w-[40%]"
        >
          <img className="h-[390px] md:h-auto" src={ ripeCredit?.data?.data?.image || image} alt="" />
        </motion.div>
        <div className="w-full lg:w-[50%]">
          <motion.button
            variants={SlideDown(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="px-2.5 py-1.5 text-sm text-[#1F3C37] font-medium border-Secondary border rounded-2xl mb-1"
          >
            {ripeCredit?.data?.data?.title}
          </motion.button>
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title level="title32" className="!text-[#1F3C37] my-3">
              {ripeCredit?.data?.data?.sub_title}
            </Title>
          </motion.div>
          <motion.div
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title level="title16">
              <span dangerouslySetInnerHTML={{ __html:     ripeCredit?.data?.data?.description }}>

          
              </span>
            </Title>
          </motion.div>
          {/* <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="my-6 !font-semibold"
          >
            <div className="flex items-start gap-x-3 mb-2">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                On-time Payments
              </Title>
            </div>
            <div className="flex items-start gap-x-3 mb-2">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                Early Payoffs
              </Title>
            </div>
            <div className="flex items-start gap-x-3 mb-2">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                Document Submission Quality
              </Title>
            </div>
            <div className="flex items-start gap-x-3">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                Stable Income Patterns
              </Title>
            </div>
          </motion.div>
          <motion.div
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title level="title16">
              Each client starts as a RipeTwig. Track your growth in your client
              portal. With consistent good actions, your twig becomes a RipeTree
              — unlocking:
            </Title>
          </motion.div>
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="my-6 !font-semibold"
          >
            <div className="flex items-start gap-x-3 mb-2">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                Priority funding for future loans
              </Title>
            </div>
            <div className="flex items-start gap-x-3 mb-2">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                Lower service fees
              </Title>
            </div>
            <div className="flex items-start gap-x-3 mb-2">
              <span className="text-xl leading-none text-[#7E7E7E]">•</span>
              <Title level="title16" className="mb-0">
                Early access to new tools and rewards
              </Title>
            </div>
          </motion.div> */}
        </div>
      </div>
    </div>
  );
};

export default CreditTracker;
