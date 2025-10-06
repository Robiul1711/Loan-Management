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
import { useMutation } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";

import {
  showLoadingToast,
  updateToastError,
  updateToastSuccess,
} from "@/lib/utils";

const StepForm = () => {
  const axiosSecure = useAxiosSecure();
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

  // Mutation
  const LoanSubmitMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosSecure.post("/loans", data);
      return res.data;
    },
    onMutate: () => {
      const toastId = showLoadingToast("Requesting for loan...");
      return { toastId }; // ✅ Must return object with toastId
    },
    onSuccess: (response, _variables, context) => {
      // ✅ Use toast.update with correct ID
      if (context?.toastId) {
        updateToastSuccess(
          context.toastId,
          response?.message || "Request for loan successful!"
        );
      }
    },
    onError: (error, _variables, context) => {
      console.log(error);
      if (context?.toastId) {
        const errorMessage =
          error.response?.data?.message ||
          "Something went wrong, try again later!!";
        updateToastError(context.toastId, errorMessage);
      }
    },
  });

  // Submission handler
const onSubmit = (data) => {
  console.log("✅ Final Submitted Data:", data);

  const formData = new FormData();

  // Append normal fields
  Object.keys(data).forEach((key) => {
    if (key === "documents") {
      // Append each file individually
      data.documents.forEach((file) => {
        formData.append("documents[]", file);
      });
    } else {
      formData.append(key, data[key]);
    }
  });

  LoanSubmitMutation.mutate(formData);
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
