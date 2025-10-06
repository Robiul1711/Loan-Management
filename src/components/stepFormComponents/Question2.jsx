import React, { useEffect } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import { Select } from "antd";
import { Calendar } from "primereact/calendar";
import { Check } from "../common/icon";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { useFormContext } from "react-hook-form";
import dayjs from "dayjs";

const Question2 = ({ onNext, onPrevious }) => {
  const {
    setValue,
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const packageId = watch("package_id");
  const selectedRepaymentId = watch("repayment_type_id");
  const paySchedule = watch("pay_schedule"); // stored as "YYYY-MM-DD"

  const axiosSecure = useAxiosSecure();

  const { data: repayment } = useQuery({
    queryKey: ["repayment", packageId],
    enabled: !!packageId,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/loan-packages-repayment-types/${packageId}`
      );
      return res.data;
    },
  });

  // Register fields with validation
  useEffect(() => {
    register("pay_schedule", { required: "Please select your pay schedule" });
    register("repayment_type_id", {
      required: "Please select a repayment type",
    });
  }, [register]);

  // Handle repayment type selection
  const handleRepaymentChange = (value) => {
    setValue("repayment_type_id", value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  // Handle calendar selection using dayjs
  const handleDateChange = (e) => {
    const selectedDate = e.value;
    if (selectedDate) {
      const formattedDate = dayjs(selectedDate).format("YYYY-MM-DD");
      setValue("pay_schedule", formattedDate, {
        shouldValidate: true,
        shouldDirty: true,
      });
    } else {
      setValue("pay_schedule", null, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const selectedRepaymentType = repayment?.data?.repayment_types?.find(
    (type) => type.id === selectedRepaymentId
  );

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        2 / 9
      </p>

      <div className="my-4">
        <Title level="title44">Select your pay schedule</Title>
      </div>

      {/* Calendar */}
      <div className="card flex justify-content-center">
        <Calendar
          value={paySchedule ? dayjs(paySchedule).toDate() : null}
          onChange={handleDateChange}
          inline
        />
      </div>
      {errors.pay_schedule && (
        <p className="text-red-500 text-sm mt-1">{errors.pay_schedule.message}</p>
      )}

      <div className="my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4">
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            There will be a $5 late fee 48 hours after EACH due date.
          </p>
        </div>
      </div>

      <div className="pb-6">
        <Title level="title44">When will you get the money?</Title>
      </div>

      {/* Repayment type dropdown */}
      <Select
        style={{ width: "100%", height: "62px" }}
        placeholder="Select repayment type"
        onChange={handleRepaymentChange}
        value={selectedRepaymentId || undefined}
        options={
          repayment?.data?.repayment_types?.map((type) => ({
            value: type.id,
            label: type.name,
          })) || []
        }
      />
      {errors.repayment_type_id && (
        <p className="text-red-500 text-sm">{errors.repayment_type_id.message}</p>
      )}

      {/* Dynamic section for selected type */}
      {selectedRepaymentType && (
        <>
          <Title level="title18" className="mt-6">
            Pay cycle for the {selectedRepaymentType.name}:
          </Title>

          <div className="border border-[#9292924D] p-8 rounded-xl space-y-4 my-6">
            {selectedRepaymentType.cycles?.map((cycle) => (
              <div
                key={cycle.installment_no}
                className="flex items-center justify-between text-lg text-Primary"
              >
                <p>{cycle.installment_no} pay cycle:</p>
                <p>${cycle.installment_amount} payment</p>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="flex justify-between items-center gap-6 w-full">
        <button
          onClick={onPrevious}
          className="text-base md:text-lg font-semibold border border-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-Secondary w-full cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          className="text-base md:text-lg font-semibold bg-Secondary px-2 py-2 md:py-4 mt-5 rounded-4xl text-white w-full cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Question2;
