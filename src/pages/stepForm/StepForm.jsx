import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { ScrollRestoration, useParams } from "react-router-dom";
import { ImageProvider } from "@/components/common/ImageProvider";

import Question1 from "@/components/stepFormComponents/Question1";
import Question2 from "@/components/stepFormComponents/Question2";
import Question3 from "@/components/stepFormComponents/Question3";
import Question4 from "@/components/stepFormComponents/Question4";
import Question5 from "@/components/stepFormComponents/Question5";
import Question6 from "@/components/stepFormComponents/Question6";
import Question7 from "@/components/stepFormComponents/Question7";
import Question8 from "@/components/stepFormComponents/Question8";
import Question9 from "@/components/stepFormComponents/Question9";

const StepForm = () => {
  const { title } = useParams();

const methods = useForm({
  mode: "onChange",
  defaultValues: {
    loan_purpose: title, // set default from URL
  },
});

  const [step, setStep] = useState(1);

const onNext = async () => {
  const isValid = await methods.trigger(); // validates current step
  if (isValid) setStep((prev) => prev + 1);
};

  const onPrevious = () => setStep((prev) => prev - 1);

  const onSubmit = (data) => {
    console.log("✅ Final Submitted Data:", data);

  };

  return (
    <FormProvider {...methods}>
      <ScrollRestoration />
      <div className="flex justify-between items-end">
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="w-full lg:w-[55%]"
        >
          {step === 1 && <Question1 onNext={onNext} />}
          {step === 2 && <Question2 onNext={onNext} onPrevious={onPrevious} />}
          {step === 3 && <Question3 onNext={onNext} onPrevious={onPrevious} />}
          {step === 4 && <Question4 onNext={onNext} onPrevious={onPrevious} />}
          {step === 5 && <Question5 onNext={onNext} onPrevious={onPrevious} />}
          {step === 6 && <Question6 onNext={onNext} onPrevious={onPrevious} />}
          {step === 7 && <Question7 onNext={onNext} onPrevious={onPrevious} />}
          {step === 8 && <Question8 onNext={onNext} onPrevious={onPrevious} />}
          {step === 9 && <Question9 onPrevious={onPrevious} />}
        </form>

        <div className="hidden lg:block sticky bottom-0 right-0 z-[-1]">
          <img src={ImageProvider.halftree} alt="" />
        </div>
      </div>
    </FormProvider>
  );
};

export default StepForm;
