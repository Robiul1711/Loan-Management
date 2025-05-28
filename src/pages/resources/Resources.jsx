import FAQ from "@/components/common/FAQ";
import CreditTracker from "@/components/resouresComponents/CreditTracker";
import LoanCalculator from "@/components/resouresComponents/LoanCalculator";
import PaymentCard from "@/components/resouresComponents/PaymentCard";
import PoliciePrivecy from "@/components/resouresComponents/PoliciePrivecy";
import ResouresBanner from "@/components/resouresComponents/ResouresBanner";
import ResouresBlog from "@/components/resouresComponents/ResouresBlog";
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
      <PoliciePrivecy />
      <FAQ />
      <ResouresBlog />
    </div>
  );
};

export default Resources;
