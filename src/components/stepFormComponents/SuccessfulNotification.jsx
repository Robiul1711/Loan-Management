import React from "react";
import { ImageProvider } from "../common/ImageProvider";
import Title from "../common/Title";
import { Link, ScrollRestoration } from "react-router-dom";
import { motion } from "framer-motion";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";

const SuccessfulNotification = () => {
  return (
    <div className="section-padding-x section-padding-y flex justify-center item text-center">
      <ScrollRestoration />
      <div>
        <div className="flex justify-center">
          <motion.img
            variants={SlideDown(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            src={ImageProvider.success}
            alt="image"
          />
        </div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="w-full md:w-[80%] mx-auto my-4"
        >
          <Title level="title44">Your application has been submitted!</Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="w-full md:w-[60%] mx-auto mb-4"
        >
          <Title level="title18">
            A confirmation email has been sent to you. Be assured that we will
            get back to you as soon as possible. Thank you.
          </Title>
        </motion.div>
        <Link to={"/"}>
          <motion.button
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="bg-Secondary rounded-4xl min-w-[50%] md:min-w-[30%] text-white px-2 py-2 md:py-3.5 cursor-pointer mt-4 md:mt-10"
          >
            Back To Home
          </motion.button>
        </Link>
      </div>
    </div>
  );
};

export default SuccessfulNotification;
