import React from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideRight } from "@/animation/animation";
import { Star } from "lucide-react";

const Testimonial = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView={"animate"}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
          testimonials
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
        >
          <Title level="title32" className="">
            What our customers say about uss
          </Title>
        </motion.div>
      </div>

      <div>
        <div>
          <Star />
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
