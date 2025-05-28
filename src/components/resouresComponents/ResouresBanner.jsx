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
    <div className="flex items-center justify-between w-full py-12">
      {/* Left Image */}
      <motion.img
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        src={ImageProvider.resoures2}
        alt="left image"
        className="w-auto h-auto max-w-none object-cover"
        style={{ marginLeft: 0 }}
      />

      {/* Center Text Section */}
      <div className="flex flex-col items-center justify-center w-full min-w-[890px] px-4">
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
          className="w-full md:w-[40%] my-8"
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
        className="w-auto h-auto max-w-none object-cover"
        style={{ marginRight: 0 }}
      />
    </div>
  );
};

export default ResouresBanner;
