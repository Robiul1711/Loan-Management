import React from "react";
import { motion } from "framer-motion";
import { Link, ScrollRestoration } from "react-router-dom";
import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import Title from "../common/Title";
import { Check } from "lucide-react";

const Question10 = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />
      <motion.p
        variants={SlideDown(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]"
      >
        10/10
      </motion.p>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
      >
        {" "}
        <Title level="title44" className="my-4 md:mt-12">
          Agree and check your rate
        </Title>
      </motion.div>
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="flex items-start gap-2 my-8"
      >
        <label className="relative cursor-pointer flex items-center  gap-2">
          <input
            type="checkbox"
            className="peer appearance-none w-5 h-5 border cursor-pointer border-gray-300 rounded-sm transition duration-200 checked:bg-Secondary checked:border-transparent"
          />
          <Check className="absolute w-5 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />

          <p className="text-Primary">
            {" "}
            By checking the box, clicking “agree and see your rate” below, you
            agree:
          </p>
        </label>
      </motion.div>
      <div className="my-6">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-3"
        >
          <div className="w-4 h-1.5 rounded-full mt-2.5 bg-Primary"></div>
          <Title level="title18">
            Lorem ipsum dolor sit amet consectetur.{" "}
            <span className="text-[#1FB4FF] underline">
              Mauris amet at velit iaculis
            </span>{" "}
            commodo faucibus facilisis volutpat. Diam iaculis consequat tellus
            purus molestie. Integer cursus phasellus a gravida sit{" "}
            <span className="text-[#1FB4FF] underline">
              tincidunt id eget vitae.
            </span>{" "}
            Venenatis vestibulum facilisis lacus diam pellentesque egestas.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-3"
        >
          <div className="w-4 h-1.5 rounded-full mt-2.5 bg-Primary"></div>
          <Title level="title18">
            Lorem ipsum dolor sit amet consectetur. Mauris amet at velit iaculis
            commodo faucibus facilisis volutpat.{" "}
            <span className="text-[#1FB4FF] underline">
              Diam iaculis consequat tellus purus molestie.
            </span>{" "}
            Integer cursus phasellus a gravida sit tincidunt id eget vitae.
            Venenatis vestibulum facilisis lacus diam pellentesque egestas.
          </Title>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-start gap-3"
        >
          <div className="w-4 h-1.5 rounded-full mt-2.5 bg-Primary"></div>
          <Title level="title18">
            Lorem ipsum dolor sit amet consectetur. Mauris amet at velit iaculis
            commodo faucibus facilisis volutpat. Diam iaculis consequat tellus
            purus molestie.{" "}
            <span className="text-[#1FB4FF] underline">
              Integer cursus phasellus
            </span>{" "}
            a gravida sit tincidunt id eget vitae. Venenatis vestibulum
            facilisis lacus diam pellentesque egestas.
          </Title>
        </motion.div>
      </div>

      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-between items-center gap-6 w-full mt-4 md:mt-12"
      >
        <button className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer">
          Previous
        </button>
        <Link to="/success" className="w-full">
          <button className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer">
            Next
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Question10;
