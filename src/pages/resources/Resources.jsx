import CreditTracker from "@/components/resouresComponents/CreditTracker";
import LoanCalculator from "@/components/resouresComponents/LoanCalculator";
import PaymentCard from "@/components/resouresComponents/PaymentCard";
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
      <PaymentCard />
    </div>
  );
};

export default Resources;
