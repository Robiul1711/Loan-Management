import React from "react";
import image from "../../../assets/images/authbanner.png";
import icon from "../../../assets/images/mainicon.png";
import google from "../../../assets/icon/google.png";
import { Link, ScrollRestoration } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideLeft } from "@/animation/animation";
import { useForm } from "react-hook-form";

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    // TODO: call your API here
  };

  return (
    <div className="relative w-full min-h-screen py-6">
      <ScrollRestoration />

      {/* Background Image */}
      <img
        src={image}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Overlay with form */}
      <div className="relative z-10 flex justify-center items-center w-full min-h-screen">
        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView={"animate"}
          viewport={{ once: true, amount: 0.2 }}
          className="bg-white py-10 px-8 sm:px-12 rounded-2xl max-w-2xl w-full shadow-xl"
        >
          {/* Logo + Heading */}
          <div className="text-center">
            <Link to={"/"}>
              <img src={icon} alt="icon" className="mx-auto mb-3 w-14 h-14" />
              <p className="text-sm text-[#823D06] font-medium">We Understand</p>
            </Link>
            <h2 className="text-3xl md:text-4xl font-semibold text-Primary mt-6">
              Welcome to RipeTwig
            </h2>
            <p className="text-sm text-Light mt-2 w-full md:w-[85%] mx-auto">
              Join RipeTwig and take your first step toward stress-free,
              transparent, and interest-free microloans.
            </p>
          </div>

          {/* Form Start */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
            {/* First and Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-Primary mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  {...register("firstName", { required: "First name is required" })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary transition"
                />
                {errors.firstName && (
                  <span className="text-red-500 text-xs">{errors.firstName.message}</span>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-Primary mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  {...register("lastName", { required: "Last name is required" })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary transition"
                />
                {errors.lastName && (
                  <span className="text-red-500 text-xs">{errors.lastName.message}</span>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-Primary mb-1">
                Email Address
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary transition"
              />
              {errors.email && (
                <span className="text-red-500 text-xs">{errors.email.message}</span>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-Primary mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10,15}$/,
                    message: "Invalid phone number",
                  },
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary transition"
              />
              {errors.phone && (
                <span className="text-red-500 text-xs">{errors.phone.message}</span>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-Primary mb-1">
                Password
              </label>
              <input
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" },
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary transition"
              />
              {errors.password && (
                <span className="text-red-500 text-xs">{errors.password.message}</span>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-Primary mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                {...register("confirmPassword", {
                  required: "Please confirm password",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary transition"
              />
              {errors.confirmPassword && (
                <span className="text-red-500 text-xs">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-Secondary text-white py-3 rounded-full text-lg font-medium hover:bg-PrimaryDark transition"
            >
              Register
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-4">
              <hr className="flex-1 border-gray-300" />
              <span className="text-gray-500 text-sm">or</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            {/* Google Signup */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-full hover:bg-gray-50 transition"
            >
              <img src={google} alt="Google" className="w-5 h-5" />
              <span className="text-Secondary font-medium">Sign up with Google</span>
            </button>

            {/* Sign-in Redirect Text */}
            <p className="text-center text-sm text-gray-600 pt-4">
              Already have an account?{" "}
              <Link to={"/login"} className="text-Secondary font-medium underline">
                Sign in
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
