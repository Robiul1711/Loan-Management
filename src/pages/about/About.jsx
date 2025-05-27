import AboutBanner from "@/components/about_components/AboutBanner";
import HeroAbout from "@/components/about_components/HeroAbout";
import LetsBuild from "@/components/about_components/LetsBuild";
import Principles from "@/components/about_components/Principles";
import Simple from "@/components/about_components/Simple";
import React from "react";

const About = () => {
  return (
    <div className="">
      <AboutBanner />
      <HeroAbout />
      <Principles />
      <Simple />
      <LetsBuild />
    </div>
  );
};

export default About;
