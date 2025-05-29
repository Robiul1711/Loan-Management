import React from "react";
import Title from "../common/Title";
import dummy from "../../assets/images/dummy.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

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
          Our Leadership
        </motion.p>
        
        <motion.div variants={cardVariants}>
          <Title level="title56" className="w-full text-center">
            Let's build our future, together
          </Title>
        </motion.div>
      </motion.div>

      <motion.div 
        initial="offscreen"
        animate={inView ? "onscreen" : "offscreen"}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10"
      >
        {data.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="flex flex-col group"
            whileHover={{ y: -5 }}
          >
            <div className="overflow-hidden rounded-lg">
              <motion.img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
              />
            </div>
            <motion.div className="mt-6 px-2">
              <Title level="title24" className="text-gray-900 group-hover:text-Primary transition-colors">
                {item.title}
              </Title>
              <p className="text-[#7E7E7E] mt-2 group-hover:text-gray-600 transition-colors">
                {item.degignation}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default LetsBuild;