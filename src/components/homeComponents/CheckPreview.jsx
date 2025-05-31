import React from "react";
import image from "../../assets/images/banner.png";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { SlideDown, SlideLeft, SlideUp } from "@/animation/animation";
import CountUp from "react-countup";
import { Link } from "react-router-dom";

const CheckPreview = () => {
  return (
    <div className="bg-[#A0DAF7]">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-5">
        <div className="section-padding-x pt-12">
          <motion.div
            variants={SlideDown(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title level="title32" className="w-full lg:w-[60%] leading-15">
              No credit checks EVER. No Hidden Fees, Just the help you need.
            </Title>
          </motion.div>

          <motion.div
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <Title
              level="title16"
              className="!text-[#424242] my-4 w-full lg:w-[60%]"
            >
              Get the funds you need with a simple, secure, and transparent
              process. Checking your rate takes just minutes and won’t affect
              your credit score. Let’s make your goals a reality—start your
              application today.
            </Title>
            <Link to={"/step-form"}>
              <button className="px-18 text-center py-2 md:py-3.5 bg-Secondary text-[14px] rounded-2xl mt-3 text-white cursor-pointer">
                Check your rate
              </button>
            </Link>
          </motion.div>
        </div>
        <div>
          <img src={image} alt="image" />
        </div>
      </div>

      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col md:flex-row justify-between items-center  px-6 lg:px-[215px]  py-14 gap-6 md:gap-0"
      >
        {[
          {
            value: "10x",
            label: "Increase in productivity",
          },
          {
            value: "300%",
            label: "Return on investment",
          },
          {
            value: "5k+",
            label: "Happy customers",
          },
          {
            value: "100+",
            label: "5-star reviews",
          },
        ].map((item, index, arr) => (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <CountUp
                start={0}
                end={parseInt(item.value.replace(/\D/g, ""))}
                suffix={item.value.replace(/\d+/g, "")}
                duration={2.5}
              >
                {({ countUpRef, start }) => (
                  <motion.p
                    className="text-[#1F3C37] text-[40px] md:text-[64px] font-medium m-0"
                    whileInView={() => start()}
                    viewport={{ once: true, amount: 0.5 }}
                    ref={countUpRef}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      type: "tween",
                      ease: "easeOut",
                      duration: 0.8,
                    }}
                  />
                )}
              </CountUp>

              <p className="text-[#424242] text-sm -mt-2">{item.label}</p>
            </div>

            {/* Dot Separator */}
            {index < arr.length - 1 && (
              <>
                {/* For desktop (horizontal row) */}
                <div className="hidden md:flex items-center mx-6">
                  <span className="text-[#1F3C37] text-[10px] font-bold">
                    ●
                  </span>
                </div>

                {/* For mobile (vertical column) */}
                <div className="flex md:hidden justify-center my-2">
                  <span className="text-[#1F3C37] text-[10px] font-bold">
                    ●
                  </span>
                </div>
              </>
            )}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};

export default CheckPreview;
