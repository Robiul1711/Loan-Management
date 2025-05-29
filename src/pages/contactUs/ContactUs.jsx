import { Call, Location, Mail, Message } from "@/components/common/icon";
import Title from "@/components/common/Title";
import { Check } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight, SlideUp } from "@/animation/animation";
import { ScrollRestoration } from "react-router-dom";

const ContactUs = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div className="section-padding-x section-padding-y flex flex-col lg:flex-row justify-between gap-10">
      <ScrollRestoration />
      {/* Contact Info */}
      <div className="w-full md:w-[40%]">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title48" className="!text-Primary mb-2">
            Contact us
          </Title>
        </motion.div>
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title18">Need help? We're here for you. </Title>
        </motion.div>

        <div className="space-y-6 mt-12">
          <motion.div
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2"
          >
            <Mail />
            <span>support@ripetwig.com</span>
          </motion.div>
          <motion.div
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2"
          >
            <Call />
            <span>(XXX) XXX-XXXX</span>
          </motion.div>
          <motion.div
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2"
          >
            <Location />
            <span>4140 Parker Rd. Allentown, New Mexico 31134</span>
          </motion.div>
          <motion.div
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2"
          >
            <Message />
            <span>Live Chat: Available Mon–Fri 9AM–6PM EST</span>
          </motion.div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="flex-1">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row gap-6"
          >
            <div className="w-full">
              <label
                htmlFor="firstName"
                className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                {...register("firstName", { required: true })}
                className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
              />
            </div>
            <div className="w-full">
              <label
                htmlFor="lastName"
                className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                {...register("lastName", { required: true })}
                className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
              />
            </div>
          </motion.div>

          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row gap-4 my-6"
          >
            <div className="w-full">
              <label
                htmlFor="email"
                className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                {...register("email", { required: true })}
                className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
              />
            </div>
            <div className="w-full">
              <label
                htmlFor="phone"
                className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                {...register("phone", { required: true })}
                className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
              />
            </div>
          </motion.div>

          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <label
              htmlFor="message"
              className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              {...register("message", { required: true })}
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            ></textarea>
          </motion.div>

          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-start gap-2"
          >
            <label className="relative cursor-pointer flex items-center  gap-2">
              <input
                type="checkbox"
                className="peer appearance-none w-5 h-5 border cursor-pointer border-gray-300 rounded-sm transition duration-200 checked:bg-Secondary checked:border-transparent"
              />
              <Check className="absolute w-5 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />

              <p className="text-[#424242]"> I accept the terms</p>
            </label>
          </motion.div>

          <motion.button
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            type="submit"
            className="bg-Secondary text-white px-28 py-3 lg:py-4 rounded-4xl mt-2 md:mt-12 cursor-pointer"
          >
            Submit
          </motion.button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
