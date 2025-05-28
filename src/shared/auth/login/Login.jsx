import React from "react";
import image from "../../../assets/images/authbanner.png";
import icon from "../../../assets/images/mainicon.png";
import google from "../../../assets/icon/google.png";
import { Link, ScrollRestoration } from "react-router-dom";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { SlideRight } from "@/animation/animation";

const Login = () => {
  return (
    <div className="relative w-full h-full md:min-h-[1170px] section-padding-y">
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
          className="bg-[#FFF] py-6 px-10 mx-2 rounded-lg max-w-2xl w-full shadow-lg md:min-h-[980px]"
        >
          <div className="text-center">
            <Link to={"/"}>
              <img src={icon} alt="icon" className="mx-auto mb-2  mt-8" />
              <p className="text-sm text-[#823D06] font-medium">
                We Understand
              </p>
            </Link>

            <h2 className="text-[32px] md:text-[52px] font-semibold text-Primary mt-6">
              Welcome to RipeTwig
            </h2>
            <p className="text-sm text-Light mt-1 w-full md:w-[90%] mx-auto">
              Join RipeTwig and take your first step toward stress-free,
              transparent, and interest-free microloans.
            </p>
          </div>
          <form className="space-y-6 mt-10">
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
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-base md:text-[20px] font-bold text-Primary mb-1"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-Primary"
              />
            </div>

            <div className="flex flex-col md:flex-row justify-between md:items-center py-2">
              <div className="flex items-center gap-2 pb-3 md:pb-0">
                <label className="relative cursor-pointer flex items-center  gap-2">
                  <input
                    type="checkbox"
                    className="peer appearance-none w-5 h-5 border border-gray-300 rounded-sm transition duration-200 checked:bg-Secondary checked:border-transparent"
                  />

                  {/* Show Check icon only when checked */}
                  <Check className="absolute w-5 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />

                  <p className="text-[#424242]">Remember me</p>
                </label>
              </div>

              <p className="text-Secondary underline">Forgot Your password</p>
            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="w-full  bg-Secondary text-white py-2.5 px-4 rounded-3xl hover:bg-PrimaryDark transition duration-300 cursor-pointer"
            >
              Login
            </button>
            <div className="flex justify-center items-center gap-4 my-8">
              <hr className=" w-full" />
              <p>or</p>
              <hr className="w-full" />
            </div>

            {/* Google Signup */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2.5 px-4 my-2 rounded-3xl hover:bg-gray-50 transition duration-300 cursor-pointer"
            >
              <img src={google} alt="Google" className="w-5 h-5" />
              <p className="text-Secondary">Sign up with Google</p>
            </button>

            {/* Sign-in Redirect Text */}
            <p className="text-center text-sm text-gray-600 mt-8">
              Don't have an account?{" "}
              <Link to={"/register"}>
                <a
                  href="/signin"
                  className="text-Secondary font-medium underline"
                >
                  Register
                </a>
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
