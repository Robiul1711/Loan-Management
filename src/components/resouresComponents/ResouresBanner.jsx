import React from "react";
import { ImageProvider } from "../common/ImageProvider";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";

const ResouresBanner = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full py-12 gap-y-8 lg:gap-0">
      {/* Left Image */}
      <motion.img
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        src={ImageProvider.resoures2}
        alt="left image"
        className="w-full lg:w-auto md:max-w-[200px] lg:max-w-[300px] object-cover"
        style={{ marginLeft: 0 }}
      />

      {/* Center Text Section */}
      <div className="flex flex-col items-center justify-center w-full px-4 max-w-screen-xl mx-auto">
        <motion.div
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title
            level="title48"
            className="leading-14 md:leading-24 text-center"
          >
            Tools & Tips to Support Your Financial Journey
          </Title>
        </motion.div>

        <motion.div
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full md:max-w-[60%] lg:max-w-[40%] my-8"
        >
          <button className="bg-Secondary rounded-4xl w-full text-white p-2 cursor-pointer">
            Check your rate
          </button>
        </motion.div>
      </div>

      {/* Right Image */}
      <motion.img
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        src={ImageProvider.resoures1}
        alt="right image"
        className="w-full lg:w-auto md:max-w-[200px] lg:max-w-[300px] object-cover"
        style={{ marginRight: 0 }}
      />
    </div>
  );
};

export default ResouresBanner;
