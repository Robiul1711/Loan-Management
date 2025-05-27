import React from "react";
import footer from "../../assets/icon/footer.png";
import { Instragram } from "@/components/common/icon";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-Primary w-full section-padding-x section-padding-y h-full md:h-[570px]">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:justify-between gap-10">
        {/* Left: Logo & Description */}
        <div className="md:w-[40%]">
          <Link to={"/"}>
            <img src={footer} alt="icon" className="mb-4 text-white cursor-pointer" />
          </Link>

          <p className="text-[#D5D5D5] leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. <br /> Orci amet blandit
            nunc amet quam sit.
          </p>
        </div>

        {/* Right: Links */}
        <div className="md:w-[60%] grid grid-cols-2 lg:grid-cols-3 gap-8">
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
            <ul className="text-[#D5D5D5] space-y-3 cursor-pointer">
              <li>Gas</li>
              <li>Education</li>
              <li>Food</li>
              <li>Family</li>
              <li>Emergency</li>
            </ul>
          </div>

          {/* Tools and Resources */}
          <div>
            <p className="text-white text-[20px] font-semibold mb-5">
              Tools and <br /> resources
            </p>
            <ul className="text-[#D5D5D5] space-y-3 cursor-pointer">
              <li>Learn</li>
              <li>Credit Score</li>
              <li>Loan Calculator</li>
              <li>Payment Calculator</li>
              <li>Interest Calculator</li>
              <li>Inflation Calculator</li>
              <li>Help center</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-[#D5D5D5]/40" />

      {/* Bottom Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
        {/* Left Text */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 text-[#D5D5D5] md:text-[16px]">
          <p>© 2025 RipeTwig. All rights reserved.</p>
          <p className="underline cursor-pointer">Privacy Policy</p>
          <p className="underline cursor-pointer"> Terms of Service</p>
          <p className="underline cursor-pointer">Cookies Settings</p>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center text-white gap-3 mr-32 cursor-pointer">
          <Instragram />
        </div>
      </div>
    </div>
  );
};

export default Footer;
