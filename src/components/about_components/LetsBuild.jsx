import React from "react";
import Title from "../common/Title";
import dummy from "../../assets/images/dummy.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const data = [
  {
    title: "Jenny Wilson",
    degignation: "Executive Chairman of Mortgage Originations",
    img: dummy,
  },
  {
    title: "Robert Fox",
    degignation: "Chief Executive Officer",
    img: dummy,
  },
  {
    title: "Darlene Robertson",
    degignation: "Chief Technology Officer",
    img: dummy,
  },
  {
    title: "Albert Flores",
    degignation: "Chief Financial Officer",
    img: dummy,
  },
  {
    title: "Jane Cooper",
    degignation: "Head of Customer Success",
    img: dummy,
  },
  {
    title: "Wade Warren",
    degignation: "Head of Marketing",
    img: dummy,
  },
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

const LetsBuild = () => {
          const axiosPublic = useAxiosPublic();

  const { data: ourLeadership } = useQuery({
    queryKey: ["our-leadership-section"],
    queryFn: () => axiosPublic.get("/cms/about-page/leadership-teams-section"),
  });
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <div className="py-16 md:py-28 section-padding-x" ref={ref}>
      <motion.div 
        initial="offscreen"
        animate={inView ? "onscreen" : "offscreen"}
        transition={{ staggerChildren: 0.1 }}
        className="flex flex-col items-center justify-center gap-4"
      >
        <motion.p 
          variants={cardVariants}
          className="text-Primary px-5 py-2.5 rounded-full border inline-flex items-center bg-white"
        >
         {ourLeadership?.data?.data?.section_title}
        </motion.p>
        
        <motion.div variants={cardVariants}>
          <Title level="title56" className="w-full text-center">
            {ourLeadership?.data?.data?.title}
          </Title>
        </motion.div>
      </motion.div>

      <motion.div 
        initial="offscreen"
        animate={inView ? "onscreen" : "offscreen"}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10"
      >
{ourLeadership?.data?.data?.contents.map((item, index) => (
  <motion.div
    key={index}
    variants={cardVariants}
    className="flex flex-col bg-white rounded-xl shadow-sm hover:shadow-md border overflow-hidden group transition-all duration-300"
    whileHover={{ y: -5 }}
  >
    {/* Image */}
    <div className="relative w-full h-80 overflow-hidden">
      <motion.img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
      />
    </div>

    {/* Content */}
    <motion.div className="flex flex-col flex-grow px-4 py-6">
      <Title
        level="title24"
        className="text-gray-900 font-semibold group-hover:text-Primary transition-colors duration-300"
      >
        {item.title}
      </Title>

      <p className="text-[#7E7E7E] mt-3 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
        {item.description}
      </p>
    </motion.div>
  </motion.div>
))}

      </motion.div>
    </div>
  );
};

export default LetsBuild;