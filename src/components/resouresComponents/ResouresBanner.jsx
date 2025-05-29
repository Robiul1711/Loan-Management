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
import { Link } from "react-router-dom";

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
        className="hidden md:block w-full lg:w-auto md:max-w-[200px] lg:max-w-[300px] object-cover"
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
            className="leading-14 lg:leading-24 text-center"
          >
            Tools & Tips to Support Your Financial Journey
          </Title>
        </motion.div>

        <motion.div
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="min-w-[65%] lg:min-w-[35%] my-6 md:my-12 "
        >
          <Link to={"/step-form"}>
            <button className="bg-Secondary rounded-4xl w-full text-white px-2 py-2 md:py-3.5 cursor-pointer">
              Check your rate
            </button>
          </Link>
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
        className="hidden md:block w-full lg:w-auto md:max-w-[200px] lg:max-w-[300px] object-cover"
        style={{ marginRight: 0 }}
      />
    </div>
  );
};

export default ResouresBanner;
