import React from "react";
import image from "../../assets/images/about.png";
import Title from "../common/Title";

const HomeAboutUs = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="w-full md:w-[40%]">
          <img src={image} alt="" />
        </div>
        <div className="w-full md:w-[50%]">
          <button className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1">
            About Us
          </button>
          <Title level="title32" className="!text-[#1F3C37] my-3">
            Empowering You with Smarter Financial Choices
          </Title>
          <Title level="title18">
            We're a mission-driven lending platform created to make personal
            loans more accessible, transparent, and tailored to real life. By
            combining smart technology with a human-first approach, we help
            people get the funds they need—without the stress or complexity of
            traditional lending.
          </Title>
        </div>
      </div>
    </div>
  );
};

export default HomeAboutUs;
