import AboutBanner from "@/components/about_components/AboutBanner";
import AboutTextDetails from "@/components/about_components/AboutTextDetails";
import HeroAbout from "@/components/about_components/HeroAbout";
import LetsBuild from "@/components/about_components/LetsBuild";
import Principles from "@/components/about_components/Principles";
import Simple from "@/components/about_components/Simple";
import FAQ from "@/components/common/FAQ";
import Testimonial from "@/components/common/Testimonial";
import TextDetails from "@/components/common/TextDetails";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const About = () => {
  return (
    <div className="">
      <ScrollRestoration />
      <AboutBanner />
      <HeroAbout />
      <Principles />
      <Simple />
      <LetsBuild />
      <FAQ />
      <Testimonial />
      <AboutTextDetails />
    </div>
  );
};

export default About;
