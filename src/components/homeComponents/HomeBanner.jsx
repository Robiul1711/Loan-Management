import React from "react";
import { ImageProvider } from "../common/ImageProvider";

const HomeBanner = () => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <p>Get The Money You Need - Stress Free!</p>
      </div>
      <div>
        <img src={ImageProvider.homebanner} alt="image" />
      </div>
    </div>
  );
};

export default HomeBanner;
