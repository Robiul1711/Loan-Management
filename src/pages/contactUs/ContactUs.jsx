import { Call, Location, Mail, Message } from "@/components/common/icon";
import Title from "@/components/common/Title";
import { Check } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight, SlideUp } from "@/animation/animation";
import { ScrollRestoration } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { showLoadingToast, updateToastError, updateToastSuccess } from "@/lib/utils";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useAxiosPublic from "@/hooks/useAxiosPublic";

const ContactUs = () => {

  const axiosPublic = useAxiosPublic();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  // Mutation
  const ContactMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPublic.post("/contact-support-message/sent", data);
      return res.data;
    },
    onMutate: () => {
      const toastId = showLoadingToast("Messaging sending...");
      return { toastId }; // ✅ Must return object with toastId
    },
    onSuccess: (response, _variables, context) => {
      // ✅ Use toast.update with correct ID
      if (context?.toastId) {
        updateToastSuccess(
          context.toastId,
          response?.message || "Message sent successfully!"
        );
      }
    },
    onError: (error, _variables, context) => {
      console.log(error?.response?.data?.message);
      if (context?.toastId) {
        const errorMessage =
          error.response?.data?.message ||
          "Something went wrong, try again later!!";
        updateToastError(context.toastId, errorMessage);
      }
    },
  });
  const onSubmit = (data) => {
    console.log(data);
    ContactMutation.mutate(data);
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
          <Title level="title18">Need help? We're here for you.</Title>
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
          {/* First & Last Name */}
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row gap-6"
          >
            {/* First Name */}
            <div className="w-full">
              <label
                htmlFor="first_name"
                className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
              >
                First Name
              </label>
              <input
                type="text"
                id="first_name"
                {...register("first_name", { required: "First name is required" })}
                className={`px-4 lg:px-6 py-3.5 lg:py-5 border rounded-lg w-full ${
                  errors.first_name ? "border-red-500" : "border-[#9292924D]"
                }`}
              />
              {errors.first_name && (
                <p className="text-red-500 text-sm mt-1">{errors.first_name.message}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="w-full">
              <label
                htmlFor="last_name"
                className="block mb-2 text-[16px] md:text-[22px] text-Primary font-semibold"
              >
                Last Name
              </label>
              <input
                type="text"
                id="last_name"
                {...register("last_name", { required: "Last name is required" })}
                className={`px-4 lg:px-6 py-3.5 lg:py-5 border rounded-lg w-full ${
                  errors.last_name ? "border-red-500" : "border-[#9292924D]"
                }`}
              />
              {errors.last_name && (
                <p className="text-red-500 text-sm mt-1">{errors.last_name.message}</p>
              )}
            </div>
          </motion.div>

          {/* Email & Phone */}
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col md:flex-row gap-4 my-6"
          >
            {/* Email */}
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
                {...register("email", { required: "Email is required" })}
                className={`px-4 lg:px-6 py-3.5 lg:py-5 border rounded-lg w-full ${
                  errors.email ? "border-red-500" : "border-[#9292924D]"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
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
                {...register("phone", { required: "Phone number is required" })}
                className={`px-4 lg:px-6 py-3.5 lg:py-5 border rounded-lg w-full ${
                  errors.phone ? "border-red-500" : "border-[#9292924D]"
                }`}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
          </motion.div>

          {/* Message */}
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
              {...register("message", { required: "Message is required" })}
              className={`px-4 lg:px-6 py-3.5 lg:py-5 border rounded-lg w-full ${
                errors.message ? "border-red-500" : "border-[#9292924D]"
              }`}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
            )}
          </motion.div>

          {/* Checkbox */}
          <motion.div
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView={"animate"}
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-start gap-2"
          >
            <label className="relative cursor-pointer flex items-center gap-2">
              <input
                type="checkbox"
                className="peer appearance-none w-5 h-5 border cursor-pointer border-gray-300 rounded-sm transition duration-200 checked:bg-Secondary checked:border-transparent"
              />
              <Check className="absolute w-5 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
              <p className="text-[#424242]">I accept the terms</p>
            </label>
          </motion.div>

          {/* Submit Button */}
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
