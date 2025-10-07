import React from "react";
import footer from "../../assets/icon/footer.png";
import { Instragram } from "@/components/common/icon";
import { Link } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const Footer = () => {
  const axiosPublic = useAxiosPublic();

  const { data: Footer } = useQuery({
    queryKey: ["footer"],
    queryFn: () => axiosPublic.get("/cms/system-info"),
  });
  return (
    <div className="bg-Primary w-full section-padding-x pt-10 md:pt-[70px] pb-5 md:pb-10 ">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:justify-between gap-10">
        {/* Left: Logo & Description */}
        <div className="lg:w-[40%]">
          <Link to={"/"}>
            <img
              src={Footer?.data?.data?.logo || footer}
              alt="icon"
              className="mb-4 text-white cursor-pointer w-[80px] sm:w-[100px] md:w-[120px] lg:w-[140px] object-contain"
            />
          </Link>
        </div>

        {/* Right: Links */}
        <div className="lg:w-[60%] grid grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company */}
          <div>
            <p className="text-white text-[20px] font-semibold mb-5">Company</p>
            <ul className="text-[#D5D5D5] space-y-3">
              <li>
                <a href="/" className="cursor-pointer">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="cursor-pointer">
                  About
                </a>
              </li>
              <li>
                <a href="/resources" className="cursor-pointer">
                  Resources
                </a>
              </li>
              <li>
                <a href="/contact" className="cursor-pointer">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Service */}
          <div>
            <p className="text-white text-[20px] font-semibold mb-5">Service</p>
            <ul className="text-[#D5D5D5] space-y-3 flex flex-col items-start">
              <li className=" cursor-pointer">Gas</li>
              <li className=" cursor-pointer">Education</li>
              <li className="cursor-pointer">Food</li>
              <li className="cursor-pointer">Family</li>
              <li className=" cursor-pointer">Emergency</li>
            </ul>
          </div>

          {/* Tools and Resources */}
          <div>
            <p className="text-white text-[20px] font-semibold mb-5">
              Tools and resources
            </p>
            <ul className="text-[#D5D5D5] space-y-3  flex flex-col items-start">
              <li className="cursor-pointer">Learn</li>
              <li className="cursor-pointer">Loan Calculator</li>
              <li className="cursor-pointer">Payment Calculator</li>
              <Link to={"/contact"}>
                <li className="cursor-pointer">Help center</li>
              </Link>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="lg:my-8 my-5 border-[#D5D5D5]/40" />

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-center lg:justify-between items-center gap-5 text-center">
        {/* Left Text */}
        <div className="flex flex-col  sm:flex-row flex-wrap items-center gap-4 text-[#D5D5D5] md:text-[16px]">
          <p>{Footer?.data?.data?.copyright_text}</p>
          <Link to={"/privacy-policy"} className="underline cursor-pointer">Privacy Policy</Link>
          <Link  to={"/terms-and-conditions"} className="underline cursor-pointer"> Terms of Service</Link>
          <Link to={"/cookies-policy"} className="underline cursor-pointer">Cookies Settings</Link>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center mx-auto lg:mx-0 text-white lg:gap-3  cursor-pointer">
          <Instragram />
        </div>
      </div>
    </div>
  );
};

export default Footer;
