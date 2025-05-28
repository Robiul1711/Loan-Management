import React from "react";
import { ImageProvider } from "../common/ImageProvider";
import Title from "../common/Title";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";

const HomeBanner = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-8 section-padding-x pt-12 md:pt-6">
      {/* Left Side */}
      <div className="w-full lg:w-[45%] h-auto lg:h-[45vh]">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title48" className="leading-14 md:leading-20">
            Get The Money You Need - Stress Free!
          </Title>
        </motion.div>

        <motion.div
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="w-full sm:w-[80%] lg:w-[45%] my-6"
        >
          <button className="bg-Secondary rounded-4xl w-full text-white p-2 cursor-pointer">
            Check your rate
          </button>
        </motion.div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:flex-1 lg:relative mt-2 lg:mt-0">
        <motion.img
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          src={ImageProvider.homebanner}
          alt="image"
          className="w-full h-[500px] lg:h-auto object-contain"
        />
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="lg:absolute w-[90%] lg:w-[40%] -right-6 bottom-4 lg:bottom-18 px-2 py-4 lg:p-0"
        >
          <Title level="title16">
            Check your rate in minutes with no impact on your credit score.
            Apply online, get approved quickly, and receive funds directly to
            your bank.
          </Title>
          <Title level="title16" className="text-[18px] pt-4">
            No Credit Checks EVER!
          </Title>
        </motion.div>
      </div>
    </div>
  );
};

export default HomeBanner;
