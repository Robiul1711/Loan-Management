import {
  SlideDown,
  SlideLeft,
  SlideRight,
  SlideUp,
} from "@/animation/animation";
import React from "react";
import { motion } from "framer-motion";
import { ImageProvider } from "../common/ImageProvider";
import Title from "../common/Title";
import { Link } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const LicencsBanner = () => {
            const axiosPublic = useAxiosPublic();

  const { data: StateLicensingHero } = useQuery({
    queryKey: ["StateLicensingHero"],
    queryFn: () => axiosPublic.get("/cms/state-licensing-page/hero-section"),
  });
  console.log(StateLicensingHero?.data?.data);
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full py-12 gap-y-8 md:gap-0">
      {/* Left Image */}
      <motion.img
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        src={ImageProvider.resoures2}
        alt="left image"
        className="hidden md:block w-full md:w-auto md:max-w-[200px] lg:max-w-[300px] object-cover"
      />

      {/* Center Text Section */}
      <div className="flex flex-col items-center justify-center w-full px-4 sm:px-6 md:px-8 text-center">
        <motion.div
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title48" className="leading-[48px] md:leading-[60px]">
           {StateLicensingHero?.data?.data?.title}
          </Title>
        </motion.div>

        <motion.div
          variants={SlideUp(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="min-w-[65%] lg:min-w-[35%] my-6 md:my-12  mx-auto"
        >
          <Link to={"/step-form"}>
            <button className="bg-Secondary rounded-4xl w-full text-white px-2 py-2 md:py-3.5 cursor-pointer text-base md:text-lg">
           {StateLicensingHero?.data?.data?.button_text}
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
        className="hidden md:block w-full md:w-auto md:max-w-[200px] lg:max-w-[300px] object-cover"
      />
    </div>
  );
};

export default LicencsBanner;
