import React, { useEffect } from "react";
import aboutLeft from "../../assets/images/aboutLeft.png";
import aboutRight from "../../assets/images/aboutRight.png";
import Title from "../common/Title";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const HeroAbout = () => {
          const axiosPublic = useAxiosPublic();

  const { data: ourVision } = useQuery({
    queryKey: ["our-vision-section"],
    queryFn: () => axiosPublic.get("/cms/about-page/our-vision-section"),
  });
  const { data: ourmission } = useQuery({
    queryKey: ["our-mission-section"],
    queryFn: () => axiosPublic.get("/cms/about-page/our-mission-section"),
  });
  console.log(ourmission?.data?.data);
  const controls = useAnimation();
  const [ref1, inView1] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });
  const [ref2, inView2] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  useEffect(() => {
    if (inView1 || inView2) {
      controls.start("visible");
    }
  }, [controls, inView1, inView2]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  return (
    <section className="bg-[#F0F6EE] py-16 md:py-28 section-padding-x">
      {/* First Row */}
      <motion.div 
        ref={ref1}
        initial="hidden"
        animate={inView1 ? "visible" : "hidden"}
        variants={containerVariants}
        className="flex flex-col lg:flex-row w-full items-center justify-between gap-10 lg:gap-20"
      >
        <motion.div 
          variants={imageVariants}
          className="w-full lg:w-1/2 flex items-center justify-center order-2 lg:order-1"
        >
          <img 
            src={ourVision?.data?.data?.image || aboutLeft} 
            alt="Our vision illustration" 
            className="max-w-full h-auto"
          />
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          className="w-full lg:w-1/2 flex flex-col items-start gap-4 order-1 lg:order-2"
        >
          <motion.p 
            variants={itemVariants}
            className="text-Primary px-5 py-2.5 rounded-full border flex items-start"
          >
           {ourVision?.data?.data?.title}
          </motion.p>
          
          <motion.div variants={itemVariants}>
            <Title level="title56" className="w-full">
              {ourVision?.data?.data?.sub_title}
            </Title>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Title level="title18" className="text-[#7E7E7E] w-full">
              {ourVision?.data?.data?.description}
            </Title>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Second Row */}
      <motion.div 
        ref={ref2}
        initial="hidden"
        animate={inView2 ? "visible" : "hidden"}
        variants={containerVariants}
        className="flex flex-col lg:flex-row w-full items-center justify-between gap-10 lg:gap-20 mt-16 lg:mt-20"
      >
        <motion.div 
          variants={containerVariants}
          className="w-full lg:w-1/2 flex flex-col items-start gap-4 order-2 lg:order-1"
        >
          <motion.p 
            variants={itemVariants}
            className="text-Primary px-5 py-2.5 rounded-full border flex items-start"
          >
           {ourmission?.data?.data?.title}
          </motion.p>
          
          <motion.div variants={itemVariants}>
            <Title level="title56" className="w-full">
            {ourmission?.data?.data?.sub_title}
            </Title>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Title level="title18" className="text-[#7E7E7E] w-full">
            {ourmission?.data?.data?.description}
            </Title>
          </motion.div>
        </motion.div>
        
        <motion.div 
          variants={imageVariants}
          className="w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2"
        >
          <img 
            src={ourmission?.data?.data?.image || aboutRight} 
            alt="Our mission illustration" 
            className="max-w-full h-auto"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroAbout;