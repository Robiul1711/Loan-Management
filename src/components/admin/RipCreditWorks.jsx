import React from "react";

const steps = [
  {
    title: "Use Our Loan Calculator",
    description:
      "Choose between a $50 or $100 loan. Instantly see your fees, repayment schedule, and payment options.",
  },
  {
    title: "Apply Online",
    description:
      "Fill out a modern, secure application with your basic info, income verification, and ID.",
  },
  {
    title: "Choose Repayment Terms",
    description:
      "Select weekly or biweekly repayment. You have up to 3 pay cycles to repay in full.",
  },
  {
    title: "Get Approved & Funded",
    description:
      "If approved, funds are sent quickly via your chosen method (ACH, instant transfer, etc).",
  },
  {
    title: "Track Your Loan",
    description:
      "Log into your portal to view loan status, payment due dates, and access your RipeCredit Tracker.",
  },
];

const RipCreditWorks = () => {
  return (
    <div className="sm:bg-[#F9FCF8] h-screen py-6 px-0 sm:px-6  rounded-xl w-full">
      <div className="grid md:grid-cols-3 grid-cols-1 gap-y-8 text-center md:text-left  rounded-2xl p-10 relative bg-white">
        {steps.map((step, index) => (
          <div key={index} className="relative px-2">
            {/* Dashed line */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-4 right-0 w-full h-0.5 border-t border-dashed border-green-700 z-0"></div>
            )}

            {/* Number circle */}
            <div className="relative z-10 flex items-center justify-center w-8 h-8 mx-auto md:mx-0 text-white font-bold rounded-full bg-green-700">
              {index + 1}
            </div>

            {/* Title */}
            <h3 className="font-semibold mt-3 text-lg text-Secondary">
              {step.title}
            </h3>

            {/* Description */}
            <p className=" text-Secondary mt-1">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RipCreditWorks;
