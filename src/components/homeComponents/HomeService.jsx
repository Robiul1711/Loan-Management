import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { SlideDown, SlideRight, SlideUp } from "@/animation/animation";
import { Link } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const HomeService = () => {
  const axiosPublic = useAxiosPublic();

  const { data: serviceSection } = useQuery({
    queryKey: ["service-section"],
    queryFn: () => axiosPublic.get("/cms/home-page/service-section"),
  });

  const sectionData = serviceSection?.data?.data;

  return (
    <div
      style={{ background: "linear-gradient(to bottom, #F0F6EE, #8D908C)" }}
      className="section-padding-x section-padding-y"
    >
      <div className="text-center">
        <motion.button
          variants={SlideDown(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1"
        >
          {sectionData?.section_title}
        </motion.button>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title32">{sectionData?.title}</Title>
        </motion.div>
      </div>

      {/* Service Cards */}
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-wrap justify-center items-stretch gap-6 mt-12"
      >
        {sectionData?.contents?.map((service) => (
          <div
            key={service.id}
            className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md hover:shadow-xl hover:shadow-[#3F653460] transition-shadow duration-300 flex flex-col justify-between"
          >
            {/* Dynamic Image */}
            <img
              src={service.image}
              alt={service.title}
              className="h-16 w-16 object-contain mx-auto mb-4 rounded-full bg-Secondary p-3"
            />

            <Title
              level="title24"
              className="text-xl font-bold text-[#4B4B4B] mb-2"
            >
             
              {service.title}
            </Title>

            <Title
              level="title16"
              className="w-full md:w-[90%] mx-auto leading-relaxed mb-4 text-gray-700"
            >
              {service.description}
            </Title>

        <Link to={`/step-form/${encodeURIComponent(service.title)}`} className="mt-auto">

              <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full cursor-pointer hover:bg-Secondary hover:text-white transition-all duration-300">
                {service.button_text}
              </button>
            </Link>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default HomeService;
