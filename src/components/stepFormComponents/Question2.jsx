import React, { useState } from "react";
import Title from "../common/Title";
import { Check } from "../common/icon";
import { ScrollRestoration } from "react-router-dom";
import { Select } from "antd";
import { Calendar } from "primereact/calendar";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { useFormContext } from "react-hook-form";

const Question2 = ({ onNext, onPrevious }) => {
  const { setValue, register, watch } = useFormContext();
  const packageId = watch("package_id");
  const selectedRepaymentId = watch("repayment_type_id");
  const paySchedule = watch("pay_schedule");

  const [date, setDate] = useState(null);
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

  // ✅ Handle repayment type selection
  const handleChange = (value) => {
    setValue("repayment_type_id", value); // <-- store repayment_type_id
    console.log("Selected repayment type ID:", value);
  };

  // ✅ Handle calendar selection
  const handleDateChange = (e) => {
    const selectedDate = e.value;
    setDate(selectedDate);
    setValue("pay_schedule", selectedDate); // <-- store pay_schedule
    console.log("Selected pay schedule:", selectedDate);
  };

  // ✅ Find selected repayment type
  const selectedRepaymentType = repayment?.data?.repayment_types?.find(
    (type) => type.id === selectedRepaymentId
  );
  console.log(paySchedule,selectedRepaymentId);

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        2 / 9
      </p>

      <div className="my-4">
        <Title level="title44">Select your pay schedule</Title>
      </div>

      {/* ✅ Calendar (registered as pay_schedule) */}
      <div className="card flex justify-content-center my-6">
        <Calendar
          {...register("pay_schedule")}
          value={date}
          onChange={handleDateChange}
          inline
        />
      </div>

      <div className="my-6 bg-[#F0F6EE] p-8 rounded-xl space-y-4">
        <div className="flex items-center gap-3 text-Primary">
          <Check />
          <p className="text-lg">
            There will be a $5 late fee 48 hours after EACH due date.
          </p>
        </div>
      </div>

      <div className="my-4 pt-8">
        <Title level="title44">When will you get the money?</Title>
      </div>

      {/* ✅ Repayment type dropdown */}
      <Select
        className="custom-select"
        style={{ width: "100%", height: "62px" }}
        placeholder="Select repayment type"
        onChange={handleChange}
        options={
          repayment?.data?.repayment_types?.map((type) => ({
            value: type.id,
            label: type.name,
          })) || []
        }
      />

      {/* ✅ Dynamic section for selected type */}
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
