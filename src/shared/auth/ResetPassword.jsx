import React, { useState } from "react";
import { useForm } from "react-hook-form";
import image from "@/assets/images/authbanner.png";
import icon from "@/assets/images/mainicon.png";
import { Link, ScrollRestoration, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideRight } from "@/animation/animation";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { toast } from "react-toastify";
import { useEmail } from "@/hooks/useEmail";
import { useMutation } from "@tanstack/react-query";
import { BeatLoader } from "react-spinners";

const ResetPassword = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const axiosPublic = useAxiosPublic();
  const [loading, setLoading] = useState(false);
  const { email, otpValue, resetToken } = useEmail();
  const navigate =useNavigate()

  const ResetPasswordMutation = useMutation({
    mutationFn: async (body) => {
      const res = await axiosPublic.post(`/reset-password`, body);
      return res.data;
    },
    onSuccess: (response) => {
      toast.success(response?.message);
      navigate(`/login`);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  const onSubmit = (data) => {
    const payload = {
      email,
      otp: otpValue,
      password: data.password,
      password_confirmation: data.password_confirmation,
      token: resetToken,
    };

    ResetPasswordMutation.mutate(payload);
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
          className="bg-[#FFF] py-6 px-10 mx-2 rounded-lg max-w-2xl w-full shadow-lg"
        >
          <div className="text-center">
            <Link to={"/"}>
              <img src={icon} alt="icon" className="mx-auto mb-2 mt-8" />
            </Link>

            <h2 className="text-[32px] md:text-[52px] font-semibold text-Primary mt-6">
              Reset Password
            </h2>
            <p className="text-sm text-Light mt-1 w-full md:w-[90%] mx-auto">
              Enter your new password below and confirm it to reset your
              password.
            </p>
          </div>

          <form className="space-y-6 mt-10" onSubmit={handleSubmit(onSubmit)}>
            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-base md:text-[20px] font-bold text-Primary mb-1"
              >
                New Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                disabled={loading}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-base md:text-[20px] font-bold text-Primary mb-1"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary"
                {...register("password_confirmation", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                disabled={loading}
              />
              {errors.password_confirmation && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password_confirmation.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-Secondary text-white py-2.5 px-4 rounded-3xl hover:bg-PrimaryDark transition duration-300 cursor-pointer disabled:opacity-50"
            >
              {ResetPasswordMutation.isPending ? (
                <BeatLoader color="white" size={16} />
              ) : (
                "Reset Password"
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ResetPassword;
