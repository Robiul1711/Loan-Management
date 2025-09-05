import React from "react";
import sun from "../../assets/images/sun.png";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const Simple = () => {
          const axiosPublic = useAxiosPublic();

  const { data: serviceSection } = useQuery({
    queryKey: ["service-section"],
    queryFn: () => axiosPublic.get("/cms/about-page/our-services-section"),
  });
  console.log(serviceSection?.data?.data);
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div 
      ref={ref}
      style={{ backgroundImage: `url(${serviceSection?.data?.data?.image})` }}
      className="relative  sm:w-full h-[100vh] md:h-[120vh] lg:h-[150vh] bg-cover bg-center  bg-no-repeat"
    >
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-black/10"></div>
      
      <motion.div 
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
        className="flex flex-col absolute w-full top-[3%] sm:top-[4%] md:top-[7%] items-center justify-center gap-4 z-10 px-4"
      >
        <motion.p 
          className="text-Primary px-3 py-1 md:px-5 md:py-2.5 rounded-full border inline-flex items-center bg-white/90 backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {serviceSection?.data?.data?.title}
        </motion.p>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Title level="title56" className="w-full text-center  drop-shadow-md">
            {serviceSection?.data?.data?.description}
          </Title>
        </motion.div>
      </motion.div>

      {/* Optional floating elements that could be added */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="w-8 h-8"
        >
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </motion.div>
    </div>
  );
};

export default Simple;