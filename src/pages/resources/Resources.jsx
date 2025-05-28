import LoanCalculator from "@/components/resouresComponents/LoanCalculator";
import ResouresBanner from "@/components/resouresComponents/ResouresBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Resources = () => {
  return (
    <div>
      <ScrollRestoration />
      <ResouresBanner />
      <LoanCalculator />
    </div>
  );
};

export default Resources;
