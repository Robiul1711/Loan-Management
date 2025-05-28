import { SlideLeft, SlideRight } from "@/animation/animation";
import React from "react";
import { motion } from "framer-motion";
import Title from "../common/Title";
import { ImageProvider } from "../common/ImageProvider";

const LicencsEmtyData = () => {
  return (
    <div className="section-padding-x section-padding-y border-t text-center">
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title32" className="!text-[#1F3C37] pb-6">
          Coming Soon
        </Title>
      </motion.div>
      <motion.div
        variants={SlideRight(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-center py-12"
      >
        <img src={ImageProvider.licencs} alt="image" />
      </motion.div>
    </div>
  );
};

export default LicencsEmtyData;
