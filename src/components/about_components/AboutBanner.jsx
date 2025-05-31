import React from "react";
import { motion } from "framer-motion";
import Title from "../common/Title";
import aboutBanner from "../../assets/images/aboutBanner.png";
import { Link } from "react-router-dom";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const AboutBanner = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-20 section-padding-x pt-10 pb-10 lg:pb-0">
      {/* Left Text Content with staggered motion */}
      <motion.div
        className="w-full lg:w-[60%] flex flex-col items-start gap-4 text-center lg:text-left"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.p
          variants={itemVariants}
          className="text-Primary px-5 py-2.5 rounded-full border mx-auto lg:mx-0"
        >
          Our story
        </motion.p>

        <motion.div variants={itemVariants}>
          <Title
            level="title56"
            className="max-w-[660px] w-full mx-auto lg:mx-0"
          >
            Discover the Journey of Our Brand
          </Title>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Title
            level="title18"
            className="text-[#7E7E7E] max-w-[798px] w-full mx-auto lg:mx-0"
          >
            We started with a simple mission — to offer fast, fair, and
            transparent loans to everyday people. Built on the belief that
            financial help should be accessible and honest, our journey began
            with the goal of supporting communities through life’s unexpected
            moments. Every loan we offer is backed by our promise of no
            interest, clear fees, and a commitment to helping you grow — not
            hold you back.
          </Title>
        </motion.div>

        <Link to={"/step-form"}>
          <motion.button
            variants={itemVariants}
            className="bg-Secondary text-white px-10 py-2.5 rounded-full mx-auto lg:mx-0 cursor-pointer"
          >
            Check your rate
          </motion.button>
        </Link>
      </motion.div>

      {/* Right Image Content */}
      <motion.div
        className="w-full lg:w-[40%] flex justify-center"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <img
          src={aboutBanner}
          alt="About Banner"
          className="w-full max-w-[500px] h-auto"
        />
      </motion.div>
    </div>
  );
};

export default AboutBanner;
