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
import { Link } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const HomeBanner = () => {
  const axiosPublic = useAxiosPublic();
  const { data: heroSection } = useQuery({
    queryKey: ["hero-section"],
    queryFn: () => axiosPublic.get("/cms/home-page/hero-section"),
  });
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-8 section-padding-x  md:pt-6">
      {/* Left Side */}
      <div className="w-full lg:w-[45%] h-auto lg:h-[75vh] my-4 lg:my-0">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title48" className="leading-14 lg:leading-20">
            {heroSection?.data?.data?.title}
          </Title>
        </motion.div>

        <motion.div
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-[70%] md:max-w-[50%] lg:min-w-[40%] my-6 mx-auto lg:mx-0"
        >
          <Link to={"/step-form"}>
            <button className="bg-Secondary rounded-4xl w-full text-white px-2 py-2 md:py-3.5 cursor-pointer">
              {heroSection?.data?.data?.button_text}
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Right Side */}
      <div className="hidden lg:block w-full lg:flex-1 lg:relative mt-2 lg:mt-0">
        <motion.img
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          src={heroSection?.data?.data?.image || ImageProvider.homebanner}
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
          <Title level="title16">{heroSection?.data?.data?.description}</Title>
          {/* <Title level="title16" className="text-[18px] pt-4">
            No Credit Checks EVER!
          </Title> */}
        </motion.div>
      </div>
    </div>
  );
};

export default HomeBanner;
