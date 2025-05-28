import React from "react";
import { motion } from "framer-motion";
import { SlideDown, SlideLeft, SlideUp } from "@/animation/animation";
import Title from "../common/Title";
import { ImageProvider } from "../common/ImageProvider";
import { Link } from "react-router-dom";

const ResouresBlog = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
          Blogs
        </motion.button>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          {" "}
          <Title level="title32" className="!text-[#1F3C37]">
            Our Latest Blogs
          </Title>
        </motion.div>
      </div>
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView={"animate"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4 my-6"
      >
        <div className="border border-[#9292924D] rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300 bg-white">
          <img src={ImageProvider.blog1} alt="image" />
          <Title level="title24" className="mt-3 py-4 !text-Primary">
            Budget better on a tight income
          </Title>
          <Title level="title16">
            Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam
            condimentum turpis a...
          </Title>
          <Link to={"/blog-details"}>
            <button className="font-semibold underline mt-10 text-Secondary cursor-pointer">
              Learn More
            </button>
          </Link>
        </div>

        <div className="border border-[#9292924D] rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300 bg-white">
          <img src={ImageProvider.blog2} alt="image" />
          <Title level="title24" className="mt-3 py-4 !text-Primary">
            Understand small-dollar loans
          </Title>
          <Title level="title16">
            Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam
            condimentum turpis a...
          </Title>
          <Link to={"/blog-details"}>
            <button className="font-semibold underline mt-10 text-Secondary cursor-pointer">
              Learn More
            </button>
          </Link>
        </div>

        <div className="border border-[#9292924D] rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300 bg-white">
          <img src={ImageProvider.blog3} alt="image" />
          <Title level="title24" className="mt-3 py-4 !text-Primary">
            Avoid payday traps
          </Title>
          <Title level="title16">
            Lorem ipsum dolor sit amet consectetur. Tincidunt sit nam
            condimentum turpis a...
          </Title>
          <Link to={"/blog-details"}>
            <button className="font-semibold underline mt-10 text-Secondary cursor-pointer">
              Learn More
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ResouresBlog;
