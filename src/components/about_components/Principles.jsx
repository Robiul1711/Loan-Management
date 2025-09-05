import React from "react";
import Title from "../common/Title";
import principleLogo from "../../assets/images/pincipalLogo.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const Data = [
  {
    id: 1,
    img: principleLogo,
    title: "Use Our Loan Calculator",
    text: "Choose between a $50 or $100 loan. Instantly see your fees, repayment schedule, and payment options.",
  },
  {
    id: 2,
    img: principleLogo,
    title: "Apply Online",
    text: "Fill out a modern, secure application with your basic info, income verification, and ID.",
  },
  {
    id: 3,
    img: principleLogo,
    title: "Choose Repayment Terms",
    text: "Select weekly or biweekly repayment. You have up to 3 pay cycles to repay in full.",
  },
  {
    id: 4,
    img: principleLogo,
    title: "Get Approved & Funded",
    text: "If approved, funds are sent quickly via your chosen method (ACH, instant transfer, etc.",
  },
  {
    id: 5,
    img: principleLogo,
    title: "Track Your Loan",
    text: "Log into your portal to view loan status, payment due dates, and access your RipeCredit Tracker.",
  },
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

const Principles = () => {
          const axiosPublic = useAxiosPublic();

  const { data: HowItWorks } = useQuery({
    queryKey: ["how-it-works-section"],
    queryFn: () => axiosPublic.get("/cms/about-page/how-it-works-section"),
  });
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <div className="py-16 md:py-28 section-padding-x" ref={ref}>
      <motion.div 
        initial="offscreen"
        animate={inView ? "onscreen" : "offscreen"}
        transition={{ staggerChildren: 0.1 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.p 
          variants={cardVariants}
          className="text-Primary px-5 py-2.5 rounded-full border"
        >
         {HowItWorks?.data?.data?.title}
        </motion.p>
        
        <motion.div variants={cardVariants}>
          <Title level="title56" className="w-full text-center">
         {HowItWorks?.data?.data?.sub_title}
          </Title>
        </motion.div>
        
        <motion.div variants={cardVariants}>
          <Title
            level="title18"
            className="text-[#7E7E7E] max-w-[850px] w-full text-center"
          >
            {HowItWorks?.data?.data?.description}
          </Title>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6 mt-10">
        {HowItWorks?.data?.data?.contents?.map((item, index) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            custom={index}
            className="p-6 bg-[#F0F6EE] rounded-2xl flex flex-col items-center justify-center gap-4 hover:shadow-lg hover:shadow-[#3F653460] transition-shadow duration-300"
          >
            <div className="size-18 p-4 border rounded-full bg-white">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-contain"
              />
            </div>
            <Title level="title24" className="text-center">
              {item.title}
            </Title>
            <Title
              level="title18"
              className="text-center text-[#7E7E7E] max-w-[448px]"
            >
              {item.description}
            </Title>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Principles;