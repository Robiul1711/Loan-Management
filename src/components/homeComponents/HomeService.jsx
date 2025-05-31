import React from "react";
import Title from "../common/Title";
import { Education, Emergency, Family, Food, Gas } from "../common/icon";
import { motion } from "framer-motion";
import { SlideDown, SlideRight, SlideUp } from "@/animation/animation";
import { Link } from "react-router-dom";

const HomeService = () => {
  return (
    <div
      style={{ background: "linear-gradient(to bottom, #F0F6EE, #8D908C)" }}
      className="section-padding-x section-padding-y"
    >
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
          Our Service
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32" className="">
            Borrow Smarter, Live Better
          </Title>
        </motion.div>
      </div>
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-wrap justify-center items-stretch gap-6 mt-12"
      >
        <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300 flex flex-col justify-between">
          <Gas className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

          <Title
            level="title24"
            className="text-xl font-bold text-[#4B4B4B] mb-2"
          >
            Gas
          </Title>

          <Title
            level="title16"
            className="w-full md:w-[80%] mx-auto leading-relaxed mb-4"
          >
            Keep moving without the stress. Our gas loans help cover rising fuel
            costs so you can commute, travel, or deliver without interruption.
          </Title>

          <Link to={"/step-form"} className="mt-auto">
            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full  cursor-pointer hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </Link>
        </div>
        <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300 flex flex-col justify-between">
          <Education className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

          <Title
            level="title24"
            className="text-xl font-bold text-[#4B4B4B] mb-2"
          >
            Education
          </Title>

          <Title
            level="title16"
            className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
          >
            Invest in your future with flexible loans for tuition,
            certifications, or online courses—no collateral or long waits
            required
          </Title>
          <Link to={"/step-form"} className="mt-auto">
            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full  cursor-pointer hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </Link>
        </div>
        <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300 flex flex-col justify-between">
          <Food className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

          <Title
            level="title24"
            className="text-xl font-bold text-[#4B4B4B] mb-2"
          >
            Food
          </Title>

          <Title
            level="title16"
            className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
          >
            Everyone deserves a full table. Get quick financial support to cover
            groceries and essentials when money is tight
          </Title>

          <Link to={"/step-form"} className="mt-auto">
            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full  cursor-pointer hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </Link>
        </div>
        <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300 flex flex-col justify-between">
          <Family className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

          <Title
            level="title24"
            className="text-xl font-bold text-[#4B4B4B] mb-2"
          >
            Family
          </Title>

          <Title
            level="title16"
            className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
          >
            Caring for your "family", baby supplies, and other family matters.
          </Title>

          <Link to={"/step-form"} className="mt-auto">
            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full  cursor-pointer hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </Link>
        </div>
        <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300 flex flex-col justify-between">
          <Emergency className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

          <Title
            level="title24"
            className="text-xl font-bold text-[#4B4B4B] mb-2"
          >
            Emergency
          </Title>

          <Title
            level="title16"
            className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
          >
            Unexpected expenses happen. Whether it’s a medical bill or urgent
            repair, get fast access to funds when you need them most
          </Title>

          <Link to={"/step-form"} className="mt-auto">
            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full  cursor-pointer hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default HomeService;
