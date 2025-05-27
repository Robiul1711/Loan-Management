import FAQ from "@/components/common/FAQ";
import CheckPreview from "@/components/homeComponents/CheckPreview";
import HomeAboutUs from "@/components/homeComponents/HomeAboutUs";
import HomeBanner from "@/components/homeComponents/HomeBanner";
import HomeService from "@/components/homeComponents/HomeService";
import HomeWorkProcess from "@/components/homeComponents/HomeWorkProcess";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <ScrollRestoration />
      <HomeBanner />
      <HomeService />
      <HomeAboutUs />
      <CheckPreview />
      <HomeWorkProcess />
      <FAQ />
    </div>
  );
};

export default Home;
