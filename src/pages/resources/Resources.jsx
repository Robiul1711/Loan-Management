import CreditTracker from "@/components/resouresComponents/CreditTracker";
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
      <CreditTracker />
    </div>
  );
};

export default Resources;
