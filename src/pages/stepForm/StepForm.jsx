import { SlideDown } from "@/animation/animation";
import { ImageProvider } from "@/components/common/ImageProvider";
import Question1 from "@/components/stepFormComponents/Question1";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Question2 from "@/components/stepFormComponents/Question2";
import { ScrollRestoration } from "react-router-dom";
import Question3 from "@/components/stepFormComponents/Question3";
import Question4 from "@/components/stepFormComponents/Question4";
import Question5 from "@/components/stepFormComponents/Question5";
import Question6 from "@/components/stepFormComponents/Question6";
import Question7 from "@/components/stepFormComponents/Question7";
import Question8 from "@/components/stepFormComponents/Question8";
import Question9 from "@/components/stepFormComponents/Question9";
import Question10 from "@/components/stepFormComponents/Question10";

const StepForm = () => {
  const [step, setStep] = useState(1);
  return (
    <div className="flex justify-between items-end">
      <ScrollRestoration />
      <div className="w-full lg:w-[55%]">
        {step === 1 && <Question1 onNext={() => setStep(2)} />}
        {step === 2 && <Question2 onNext={() => setStep(3)} />}
        {step === 3 && <Question3 onNext={() => setStep(4)} />}
        {step === 4 && <Question4 onNext={() => setStep(5)} />}
        {step === 5 && <Question5 onNext={() => setStep(6)} />}
        {step === 6 && <Question6 onNext={() => setStep(7)} />}
        {step === 7 && <Question7 onNext={() => setStep(8)} />}
        {step === 8 && <Question8 onNext={() => setStep(9)} />}
        {step === 9 && <Question9 onNext={() => setStep(10)} />}
        {step === 10 && <Question10 onNext={() => setStep(11)} />}
      </div>

      <motion.div
        variants={SlideDown(0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className="hidden lg:block"
      >
        <img src={ImageProvider.halftree} alt="" />
      </motion.div>
    </div>
  );
};

export default StepForm;
