import React from "react";
import image from "../../assets/images/about.png";
import Title from "../common/Title";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";

const HomeAboutUs = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="w-full md:w-[40%]"
        >
          <img className="h-[390px] md:h-auto" src={image} alt="image" />
        </motion.div>
        <div className="w-full md:w-[50%]">
          <motion.button
            variants={SlideDown(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
          >
            About Us
          </motion.button>
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title level="title32" className="!text-[#1F3C37] my-3">
              Empowering You with Smarter Financial Choices
            </Title>
          </motion.div>
          <motion.div
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title level="title16">
              We're a mission-driven lending platform created to make personal
              loans more accessible, transparent, and tailored to real life. By
              combining smart technology with a human-first approach, we help
              people get the funds they need—without the stress or complexity of
              traditional lending.
            </Title>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HomeAboutUs;
