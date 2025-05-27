import React from "react";
import Title from "../common/Title";
import { Education, Emergency, Family, Food, Gas } from "../common/icon";

const HomeService = () => {
  return (
    <div
      style={{ background: "linear-gradient(to bottom, #F0F6EE, #8D908C)" }}
      className="section-padding-x section-padding-y"
    >
      <div>
        <div className="text-center">
          <button className="px-2.5 py-1.5 text-sm text-[#1F3C37] border-Secondary border rounded-2xl mb-1">
            Our Service
          </button>

          <Title level="title32" className="">
            Borrow Smarter, Live Better
          </Title>
        </div>
        <div className="flex flex-wrap justify-center items-stretch gap-6 mt-12">
          <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md">
            <Gas className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

            <Title
              level="title24"
              className="text-xl font-bold text-[#4B4B4B] mb-2"
            >
              Gas
            </Title>

            <Title
              level="title18"
              className="w-full md:w-[80%] mx-auto leading-relaxed mb-4"
            >
              Keep moving without the stress. Our gas loans help cover rising
              fuel costs so you can commute, travel, or deliver without
              interruption.
            </Title>

            <button className="px-6 py-1 mt-2 border border-Secondary text-Secondary font-semibold rounded-full hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </div>
          <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md">
            <Education className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

            <Title
              level="title24"
              className="text-xl font-bold text-[#4B4B4B] mb-2"
            >
              Education
            </Title>

            <Title
              level="title18"
              className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
            >
              Invest in your future with flexible loans for tuition,
              certifications, or online courses—no collateral or long waits
              required
            </Title>

            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </div>
          <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md">
            <Food className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

            <Title
              level="title24"
              className="text-xl font-bold text-[#4B4B4B] mb-2"
            >
              Food
            </Title>

            <Title
              level="title18"
              className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
            >
              Everyone deserves a full table. Get quick financial support to
              cover groceries and essentials when money is tight
            </Title>

            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </div>
          <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md">
            <Family className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

            <Title
              level="title24"
              className="text-xl font-bold text-[#4B4B4B] mb-2"
            >
              Family
            </Title>

            <Title
              level="title18"
              className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
            >
              Caring for your "family", baby supplies, and other family matters.
            </Title>

            <button className="px-6 py-1 mt-8 border border-Secondary text-Secondary font-semibold rounded-full hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </div>
          <div className="bg-[#F0F6EE] max-w-md w-full p-6 rounded-2xl text-center shadow-md">
            <Emergency className="bg-Secondary p-3 h-16 w-16 rounded-full mx-auto mb-4 text-white" />

            <Title
              level="title24"
              className="text-xl font-bold text-[#4B4B4B] mb-2"
            >
              Emergency
            </Title>

            <Title
              level="title18"
              className="w-full md:w-[90%] mx-auto leading-relaxed mb-4"
            >
              Unexpected expenses happen. Whether it’s a medical bill or urgent
              repair, get fast access to funds when you need them most
            </Title>

            <button className="px-6 py-1 mt-2 border border-Secondary text-Secondary font-semibold rounded-full hover:bg-Secondary hover:text-white transition-all duration-300">
              Borrow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeService;
