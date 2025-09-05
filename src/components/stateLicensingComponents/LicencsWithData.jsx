import React from "react";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animation";
import Title from "../common/Title";

const LicencsWithData = ({ stateData }) => {
  console.log(stateData);
  return (
    <div className="section-padding-x section-padding-y border-t text-center">
      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView={"animate"}
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title32" className="!text-[#1F3C37] pb-6">
         {stateData?.section_title}
        </Title>
      </motion.div>

      <div className="w-full lg:w-[54%] mx-auto my-6 space-y-4">
        {
          stateData?.contents?.map((item, index) => (
     <motion.div
          key={index}
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            {item?.title}
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg">
            <p className="text-[#7E7E7E] pb-1" dangerouslySetInnerHTML={{ __html: item?.description }}>
             
            </p>
      
          </div>
        </motion.div>
          ))
        }
   
        {/* <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Arizona
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg">
            <p className="text-[#7E7E7E] pb-1">
              Finance Lender License No:{" "}
              <span className="text-[#4294FF] underline">1236485</span>
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Colorado
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg">
            <p className="text-[#7E7E7E] pb-1">
              Supervised Lenders License No No. CL-0945473
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Connecticut
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">Connecticut Small Loan License No: 0945473</p>
            <p className="">
              Lorem ipsum dolor sit amet consectetur. Libero at elementum
              molestie venenatis non. Nec elit et elementum vitae tortor
              ultrices tristique id et. Faucibus penatibus non viverra imperdiet
              consectetur pulvinar mauris consequat tincidunt. Cursus arcu enim
              lectus cursus enim sollicitudin.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            District of Columbia
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg">
            <p className="text-[#7E7E7E] pb-1">
              Money Lender License No. CL-0945473
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Illinois
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg">
            <p className="text-[#7E7E7E] pb-1">
              Consumer Installment Loan License No. H-0945473
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Iowa
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg">
            <p className="text-[#7E7E7E] pb-1">
              Regulated Loan Act License No -0945473
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Maine
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">Connecticut Small Loan License No: 0945473</p>
            <p className="">
              As required by Maine law, Upstart Network, Inc. has secured a bond
              by The Hanover Insurance Company, a surety authorized to do
              business in Maine.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Maryland
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Installment Loan License <br /> Collection Agency License
            </p>
            <p className="text-[#4294FF] underline">
              Can be verified at the Can be verified at the
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Michigan
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Minnesota
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p>
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            New Hampshire
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            New Jersey
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            North Carolina
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            North Dakota
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Oklahoma
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Oregon
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Pennsylvania
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            South Carolina
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Texas
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="text-start"
        >
          <h2 className="text-[22px] md:text-[32px] text-Primary font-medium mb-2">
            Wyoming
          </h2>
          <div className="bg-[#F0F6EE] p-5 rounded-lg text-[#7E7E7E]">
            <p className="pb-2">
              Regulatory Loan License No. RL-0018470, Effective 10/21/2019
            </p>
            <p className="">
              Upstart is licensed and regulated by the Department of Insurance
              and Financial Services, 530 W. Allegan Street, 7th Floor, Lansing,
              MI 48933. Consumers may contact the Department by calling (877)
              999-6642.
            </p>
          </div>
        </motion.div> */}
      </div>
    </div>
  );
};

export default LicencsWithData;
