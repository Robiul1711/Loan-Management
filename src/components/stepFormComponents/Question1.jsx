import React, { useEffect } from "react";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const Question1 = ({ onNext }) => {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext(); // ✅ get errors for validation feedback
  const axiosSecure = useAxiosSecure();

  const { data: loanPackages } = useQuery({
    queryKey: ["loan-packages"],
    queryFn: async () => {
      const res = await axiosSecure.get(`/loan-packages`);
      return res.data;
    },
  });

  const selectedPackageId = watch("package_id");
  const loanAmount = watch("loanAmount");

  useEffect(() => {
    if (loanPackages?.data?.length && !selectedPackageId) {
      const firstPackage = loanPackages.data[0];
      setValue("package_id", firstPackage.id, { shouldValidate: true });
      setValue("loanAmount", `$${firstPackage.amount}`, { shouldValidate: true });
    }
  }, [loanPackages, selectedPackageId, setValue]);

  const handleToggle = () => {
    if (!loanPackages?.data) return;
    const packages = loanPackages.data;
    const currentIndex = packages.findIndex((p) => p.id === selectedPackageId);
    const nextPackage = packages[(currentIndex + 1) % packages.length];
    setValue("package_id", nextPackage.id, { shouldValidate: true });
    setValue("loanAmount", `$${nextPackage.amount}`, { shouldValidate: true });
  };

  const selectedPackage = loanPackages?.data?.find(
    (p) => p.id === selectedPackageId
  );

  return (
    <div className="section-padding-x section-padding-y">
      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[55px]">
        1/9
      </p>

      <div className="my-4">
        <Title level="title44">How much would you like to borrow?</Title>
      </div>

      {/* ✅ Loan purpose input with validation */}
      <div className="my-4 w-full">
        <p className="text-lg text-Primary font-bold">Loan purpose</p>
        <input
          type="text"
          placeholder="Enter your loan purpose"
          {...register("loan_purpose", {
            required: "Loan purpose is required",
          })}
          className={`py-6 mt-2 px-4 border w-full rounded-lg ${
            errors.loan_purpose
              ? "border-red-500 focus:ring-red-400"
              : "border-[#9292924D]"
          }`}
        />
        {errors.loan_purpose && (
          <p className="text-red-500 text-sm mt-1">
            {errors.loan_purpose.message}
          </p>
        )}
      </div>

      {/* Hidden inputs */}
      <input type="hidden" {...register("package_id")} />
      <input type="hidden" {...register("loanAmount")} />

      {/* Toggle Section */}
      {loanPackages?.data?.length >= 2 && (
        <div className="px-[16px] md:px-[24px] py-[18px] md:py-[22px] border border-[#9292924D] rounded-lg my-6 flex justify-between items-center bg-[#F0F6EE]">
          {/* Left Option */}
          <p
            className={`font-semibold text-lg cursor-pointer ${
              selectedPackageId === loanPackages.data[0].id
                ? "text-[#3F6534]"
                : "text-[#d1e3cb]"
            }`}
            onClick={() => {
              setValue("package_id", loanPackages.data[0].id);
              setValue("loanAmount", `$${loanPackages.data[0].amount}`);
            }}
          >
            ${loanPackages.data[0].amount}
          </p>

          {/* Toggle Switch */}
          <div
            onClick={handleToggle}
            className="cursor-pointer w-22 h-10 flex items-center px-1 rounded-full bg-white border border-[#B8D5AF] transition-all duration-300"
          >
            <div
              className={`h-8 w-8 rounded-full bg-Secondary transition-all duration-300 ${
                selectedPackageId === loanPackages.data[0].id
                  ? "translate-x-0"
                  : "translate-x-12"
              }`}
            />
          </div>

          {/* Right Option */}
          <p
            className={`font-semibold text-lg cursor-pointer ${
              selectedPackageId === loanPackages.data[1].id
                ? "text-[#3F6534]"
                : "text-[#B8D5AF]"
            }`}
            onClick={() => {
              setValue("package_id", loanPackages.data[1].id);
              setValue("loanAmount", `$${loanPackages.data[1].amount}`);
            }}
          >
            ${loanPackages.data[1].amount}
          </p>
        </div>
      )}

      {/* Description area */}
      {selectedPackage && (
        <div className="my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4">
          <div className="flex items-start gap-3 text-Primary">
            <Check />
            <p className="text-lg whitespace-pre-line">
              {selectedPackage.descriptions}
            </p>
          </div>

          <div className="mt-4 text-sm text-gray-600 space-y-1">
            <p>Origination Fee: ${selectedPackage.origination_fee}</p>
            <p>Service Fee: ${selectedPackage.service_fee}</p>
          </div>
        </div>
      )}

      <button
        onClick={onNext}
        className="text-lg font-semibold bg-Secondary px-2 py-2 md:py-5 rounded-4xl text-white w-full my-6 lg:mt-12 cursor-pointer"
      >
        Next
      </button>
    </div>
  );
};

export default Question1;
