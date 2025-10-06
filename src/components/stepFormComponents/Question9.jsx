import React from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Check } from "lucide-react";
import { useFormContext } from "react-hook-form";

const Question9 = ({ onPrevious }) => {
  const { setValue, watch, formState: { errors }, trigger } = useFormContext();

  const agreed_terms = watch("agreed_terms", 0);

  const handleCheckboxChange = () => {
    const newValue = agreed_terms === 1 ? 0 : 1; // toggle 1 <-> 0
    setValue("agreed_terms", newValue, { shouldValidate: true });
    trigger("agreed_terms"); // trigger validation immediately
  };

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        9/9
      </p>

      <div className="my-4 md:mt-12">
        <Title level="title44">Agree and check your rate</Title>
      </div>

      <div className="flex items-start gap-2 mt-8 mb-2">
        <label className="relative cursor-pointer flex items-center gap-2">
          <input
            type="checkbox"
            checked={agreed_terms === 1}
            onChange={handleCheckboxChange}
            className="peer appearance-none w-5 h-5 border cursor-pointer border-gray-300 rounded-sm transition duration-200 checked:bg-Secondary checked:border-transparent"
          />
          <Check className="absolute w-5 h-4 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
          <p className="text-Primary">
            By checking the box, clicking “agree and see your rate” below, you agree:
          </p>
        </label>
      </div>

      {errors.agreed_terms && (
        <p className="text-red-500 text-sm mt-1">{errors.agreed_terms.message}</p>
      )}

      {/* Agreement texts */}
      <div className="my-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-4 h-1.5 rounded-full mt-2.5 bg-Primary"></div>
          <Title level="title18">
            Lorem ipsum dolor sit amet consectetur.{" "}
            <span className="text-[#1FB4FF] underline">Mauris amet at velit iaculis</span>{" "}
            commodo faucibus facilisis volutpat. Diam iaculis consequat tellus purus
            molestie. Integer cursus phasellus a gravida sit{" "}
            <span className="text-[#1FB4FF] underline">tincidunt id eget vitae.</span>{" "}
            Venenatis vestibulum facilisis lacus diam pellentesque egestas.
          </Title>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-4 h-1.5 rounded-full mt-2.5 bg-Primary"></div>
          <Title level="title18">
            Lorem ipsum dolor sit amet consectetur. Mauris amet at velit iaculis commodo
            faucibus facilisis volutpat.{" "}
            <span className="text-[#1FB4FF] underline">
              Diam iaculis consequat tellus purus molestie.
            </span>{" "}
            Integer cursus phasellus a gravida sit tincidunt id eget vitae. Venenatis
            vestibulum facilisis lacus diam pellentesque egestas.
          </Title>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-4 h-1.5 rounded-full mt-2.5 bg-Primary"></div>
          <Title level="title18">
            Lorem ipsum dolor sit amet consectetur. Mauris amet at velit iaculis commodo
            faucibus facilisis volutpat. Diam iaculis consequat tellus purus molestie.{" "}
            <span className="text-[#1FB4FF] underline">Integer cursus phasellus</span>{" "}
            a gravida sit tincidunt id eget vitae. Venenatis vestibulum facilisis lacus
            diam pellentesque egestas.
          </Title>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center gap-6 w-full mt-4 md:mt-12">
        <button
          type="button"
          onClick={onPrevious}
          className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer"
        >
          Previous
        </button>

        <button
          type="submit"
          className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Question9;
