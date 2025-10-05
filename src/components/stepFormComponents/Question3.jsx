import React from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import "react-day-picker/dist/style.css";
import CalendarModal from "../common/adminIcon/CalenderModal";
import { Select } from "antd";
import { useFormContext } from "react-hook-form";

const Question3 = ({ onNext, onPrevious }) => {
  const { register, setValue, watch } = useFormContext();
// console.log(
//   watch([
//     "first_name",
//     "last_name",
//     "email",
//     "phone",
//     "birthday",
//     "street_address",
//     "city",
//     "state",
//     "zip_code",
//     "secondary_first_name",
//     "secondary_last_name",
//     "secondary_email",
//     "secondary_phone",
//     "secondary_birthday",
//     "secondary_street_address",
//     "secondary_city",
//     "secondary_state",
//     "secondary_zip_code",
//   ])
// );

  const handleChange = (value, field) => {
    setValue(field, value);
  };

  return (
    <div className="section-padding-x section-padding-y">
      <ScrollRestoration />

      <p className="bg-[#DFECDA] text-[#3F6534] py-2 px-3 rounded-lg w-[75px]">
        3 / 9
      </p>

      <div className="my-4">
        <Title level="title44">Applicant Information</Title>
      </div>

      <form className="my-6 space-y-5 text-Primary">
        {/* ✅ First Name / Last Name */}
        <div className="flex flex-col md:flex-row gap-6">
          <input
            {...register("first_name")}
            type="text"
            placeholder="First Name"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            {...register("last_name")}
            type="text"
            placeholder="Last Name"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>

        {/* ✅ Email / Phone */}
        <div className="flex flex-col md:flex-row gap-6">
          <input
            {...register("email")}
            type="email"
            placeholder="Email Address"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            {...register("phone")}
            type="text"
            placeholder="Phone Number"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>

        {/* ✅ Birthday */}
        <CalendarModal
          label="Birth Date"
          selectedDate={watch("birthday")}
          setSelectedDate={(date) => setValue("birthday", date)}
          placeholder="Birth Date"
        />

        {/* ✅ Address / City */}
        <div className="flex flex-col md:flex-row gap-6">
          <input
            {...register("street_address")}
            type="text"
            placeholder="Street Address"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
          <input
            {...register("city")}
            type="text"
            placeholder="City"
            className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
          />
        </div>

        {/* ✅ State / ZIP */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <Select
            className="custom-select"
            style={{ width: "100%", height: "62px" }}
            placeholder="State"
            onChange={(value) => handleChange(value, "state")}
            options={[
              { value: "Ariz", label: "Ariz" },
              { value: "Calif", label: "Calif" },
              { value: "Uk", label: "UK" },
              { value: "Us", label: "US" },
              { value: "Ind", label: "India" },
              { value: "Ban", label: "Bangladesh" },
              { value: "Pak", label: "Pakistan" },
            ]}
          />
          <input
            {...register("zip_code")}
            type="text"
            placeholder="ZIP Code"
            className="px-4 lg:px-6 py-3.5 lg:py-5 h-[62px] border border-[#9292924D] rounded-lg w-full"
          />
        </div>
      </form>

      {/* ✅ Secondary Contact Section */}
      <div className="my-6 pt-4 md:pt-12">
        <div className="my-4 md:mt-12">
          <Title level="title44">Secondary contact information</Title>
        </div>
        <div className="my-4 md:mt-12">
          <Title level="title18">
            This person will not be contacted nor held responsible for your loan.
          </Title>
        </div>

        <form className="my-6 space-y-5 text-Primary">
          {/* ✅ Secondary First / Last Name */}
          <div className="flex flex-col md:flex-row gap-6">
            <input
              {...register("secondary_first_name")}
              type="text"
              placeholder="First Name"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              {...register("secondary_last_name")}
              type="text"
              placeholder="Last Name"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>

          {/* ✅ Secondary Email / Phone */}
          <div className="flex flex-col md:flex-row gap-6">
            <input
              {...register("secondary_email")}
              type="email"
              placeholder="Email Address"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              {...register("secondary_phone")}
              type="text"
              placeholder="Phone Number"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>

          {/* ✅ Secondary Birthday */}
          <CalendarModal
            label="Birth Date"
            selectedDate={watch("secondary_birthday")}
            setSelectedDate={(date) => setValue("secondary_birthday", date)}
            placeholder="Birth Date"
          />

          {/* ✅ Secondary Address / City */}
          <div className="flex flex-col md:flex-row gap-6">
            <input
              {...register("secondary_street_address")}
              type="text"
              placeholder="Street Address"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
            <input
              {...register("secondary_city")}
              type="text"
              placeholder="City"
              className="px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full"
            />
          </div>

          {/* ✅ Secondary State / ZIP */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Select
              className="custom-select"
              style={{ width: "100%", height: "62px" }}
              placeholder="State"
              onChange={(value) => handleChange(value, "secondary_state")}
              options={[
                { value: "Ariz", label: "Ariz" },
                { value: "Calif", label: "Calif" },
                { value: "Uk", label: "UK" },
                { value: "Us", label: "US" },
                { value: "Ind", label: "India" },
                { value: "Ban", label: "Bangladesh" },
                { value: "Pak", label: "Pakistan" },
              ]}
            />
            <input
              {...register("secondary_zip_code")}
              type="text"
              placeholder="ZIP Code"
              className="px-4 lg:px-6 py-3.5 lg:py-5 h-[62px] border border-[#9292924D] rounded-lg w-full"
            />
          </div>
        </form>
      </div>

      {/* ✅ Buttons */}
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

export default Question3;
