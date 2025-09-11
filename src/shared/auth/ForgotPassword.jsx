import React, { useState } from "react";
import { useForm } from "react-hook-form";
import image from "@/assets/images/authbanner.png";
import icon from "@/assets/images/mainicon.png";
import { Link, ScrollRestoration, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideRight } from "@/animation/animation";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useEmail } from "@/hooks/useEmail";
import { useMutation } from "@tanstack/react-query";
import { BeatLoader } from "react-spinners";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { setEmail } = useEmail();

  const axiosPublic = useAxiosPublic();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const forgotPasswordMutation = useMutation({
    mutationFn: async (body) => {
      const res = await axiosPublic.post(`/forget-password`, body);
      return res.data;
    },
    onSuccess: (response) => {
      toast.success(response?.message);
      navigate(`/reset-otp`);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  const onSubmit = async (data) => {
    setEmail(data?.email);
    forgotPasswordMutation.mutate(data);
  };

  return (
    <div className="relative w-full  section-padding-y">
      <ScrollRestoration />
      {/* Background Image */}
      <img
        src={image}
        alt="Background"
        className="absolute inset-0 w-full h-full object-fill z-0"
      />

      {/* Overlay with form */}
      <div className="relative z-10 flex justify-center items-center w-full h-full">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="bg-[#FFF] py-6 px-10 mx-2 rounded-lg max-w-2xl w-full shadow-lg "
        >
          <div className="text-center">
            <Link to={"/"}>
              <img src={icon} alt="icon" className="mx-auto mb-2 mt-8" />
              <p className="text-sm text-[#823D06] font-medium">
                We Understand
              </p>
            </Link>

            <h2 className="text-[32px] md:text-[52px] font-semibold text-Primary mt-6">
              Forgot Password
            </h2>
            <p className="text-sm text-Light mt-1 w-full md:w-[90%] mx-auto">
              Enter your email address below. We'll send a verification code to
              reset your password.
            </p>
          </div>

          <form className="space-y-6 mt-10" onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-base md:text-[20px] font-bold text-Primary mb-1"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary"
                {...register("email", { required: "Email is required" })}
                disabled={loading}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={forgotPasswordMutation.isPending}
              className="w-full bg-Secondary text-white py-2.5 px-4 rounded-3xl hover:bg-PrimaryDark transition duration-300 cursor-pointer disabled:opacity-50"
            >
              {forgotPasswordMutation.isPending ? (
                <BeatLoader size={16} color="white" />
              ) : (
                "Send Verification Code"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Remembered your password?{" "}
            <Link to="/login" className="text-Secondary font-medium underline">
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPassword;
