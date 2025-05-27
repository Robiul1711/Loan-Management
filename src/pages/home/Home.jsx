import HomeAboutUs from "@/components/homeComponents/HomeAboutUs";
import HomeBanner from "@/components/homeComponents/HomeBanner";
import HomeService from "@/components/homeComponents/HomeService";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <ScrollRestoration />
      <HomeBanner />
      <HomeService />
      <HomeAboutUs />
    </div>
  );
};

export default Home;
