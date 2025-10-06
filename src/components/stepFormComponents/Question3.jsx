import React, { useEffect } from "react";
import { ScrollRestoration } from "react-router-dom";
import Title from "../common/Title";
import "react-day-picker/dist/style.css";
import CalendarModal from "../common/adminIcon/CalenderModal";
import { Select } from "antd";
import { useFormContext, Controller } from "react-hook-form";

const stateOptions = [
  { value: "Calif", label: "Calif" },
  { value: "Uk", label: "UK" },
  { value: "Us", label: "US" },
  { value: "Ind", label: "India" },
  { value: "Ban", label: "Bangladesh" },
  { value: "Pak", label: "Pakistan" },
];

const Question3 = ({ onNext, onPrevious }) => {
  const {
    control,
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const handleChange = (value, field) => {
    let formattedValue = value;
    if (value instanceof Date) {
      formattedValue = value.toISOString().split("T")[0]; // Format Date
    }
    setValue(field, formattedValue, { shouldValidate: true });
  };

  const inputClass =
    "px-4 lg:px-6 py-3.5 lg:py-5 border border-[#9292924D] rounded-lg w-full";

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
        {/* First Name / Last Name */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              {...register("first_name", { required: "First name is required" })}
              type="text"
              placeholder="First Name"
              className={inputClass}
            />
            {errors.first_name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.first_name.message}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              {...register("last_name", { required: "Last name is required" })}
              type="text"
              placeholder="Last Name"
              className={inputClass}
            />
            {errors.last_name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.last_name.message}
              </p>
            )}
          </div>
        </div>

        {/* Email / Phone */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Email Address"
              className={inputClass}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              {...register("phone", { required: "Phone is required" })}
              type="text"
              placeholder="Phone Number"
              className={inputClass}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Birthday */}
        <div>
          <CalendarModal
            label="Birth Date"
            selectedDate={watch("birthday")}
            setSelectedDate={(date) => handleChange(date, "birthday")}
            placeholder="Birth Date"
          />
          {errors.birthday && (
            <p className="text-red-500 text-sm mt-1">
              {errors.birthday.message}
            </p>
          )}
        </div>

        {/* Address / City */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <input
              {...register("street_address", {
                required: "Street address is required",
              })}
              type="text"
              placeholder="Street Address"
              className={inputClass}
            />
            {errors.street_address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.street_address.message}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              {...register("city", { required: "City is required" })}
              type="text"
              placeholder="City"
              className={inputClass}
            />
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">
                {errors.city.message}
              </p>
            )}
          </div>
        </div>

        {/* ✅ State / ZIP (with Controller) */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <Controller
              name="state"
              control={control}
              rules={{ required: "State is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  className="w-full"
                  style={{ height: "62px" }}
                  placeholder="State"
                  options={stateOptions}
                  value={field.value || undefined}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state.message}
              </p>
            )}
          </div>
          <div className="w-full">
            <input
              {...register("zip_code", { required: "ZIP code is required" })}
              type="text"
              placeholder="ZIP Code"
              className={inputClass}
            />
            {errors.zip_code && (
              <p className="text-red-500 text-sm mt-1">
                {errors.zip_code.message}
              </p>
            )}
          </div>
        </div>
      </form>

      {/* Secondary Contact Section */}
      <div className="my-6 pt-4 md:pt-12">
        <Title level="title44">Secondary contact information</Title>
        <Title level="title18" className="mt-2">
          This person will not be contacted nor held responsible for your loan.
        </Title>

        <form className="my-6 space-y-5 text-Primary">
          {/* Secondary First / Last Name */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <input
                {...register("secondary_first_name", {
                  required: "First name is required",
                })}
                type="text"
                placeholder="First Name"
                className={inputClass}
              />
              {errors.secondary_first_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.secondary_first_name.message}
                </p>
              )}
            </div>
            <div className="w-full">
              <input
                {...register("secondary_last_name", {
                  required: "Last name is required",
                })}
                type="text"
                placeholder="Last Name"
                className={inputClass}
              />
              {errors.secondary_last_name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.secondary_last_name.message}
                </p>
              )}
            </div>
          </div>

          {/* Secondary Email / Phone */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <input
                {...register("secondary_email", {
                  required: "Email is required",
                })}
                type="email"
                placeholder="Email Address"
                className={inputClass}
              />
              {errors.secondary_email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.secondary_email.message}
                </p>
              )}
            </div>
            <div className="w-full">
              <input
                {...register("secondary_phone", {
                  required: "Phone is required",
                })}
                type="text"
                placeholder="Phone Number"
                className={inputClass}
              />
              {errors.secondary_phone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.secondary_phone.message}
                </p>
              )}
            </div>
          </div>

          {/* Secondary Birth Date */}
          <div>
            <CalendarModal
              label="Birth Date"
              selectedDate={watch("secondary_birthday")}
              setSelectedDate={(date) =>
                handleChange(date, "secondary_birthday")
              }
              placeholder="Birth Date"
            />
            {errors.secondary_birthday && (
              <p className="text-red-500 text-sm mt-1">
                {errors.secondary_birthday.message}
              </p>
            )}
          </div>

          {/* ✅ Secondary State / ZIP (with Controller) */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <Controller
                name="secondary_state"
                control={control}
                rules={{ required: "State is required" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    className="w-full"
                    style={{ height: "62px" }}
                    placeholder="State"
                    options={stateOptions}
                    value={field.value || undefined}
                    onChange={(val) => field.onChange(val)}
                  />
                )}
              />
              {errors.secondary_state && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.secondary_state.message}
                </p>
              )}
            </div>
            <div className="w-full">
              <input
                {...register("secondary_zip_code", {
                  required: "ZIP code is required",
                })}
                type="text"
                placeholder="ZIP Code"
                className={inputClass}
              />
              {errors.secondary_zip_code && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.secondary_zip_code.message}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 w-full mt-6">
        <button
          onClick={onPrevious}
          className="text-base md:text-lg font-semibold border border-Secondary px-4 py-3 rounded-4xl text-Secondary w-full md:w-[48%] cursor-pointer"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          className="text-base md:text-lg font-semibold bg-Secondary px-4 py-3 rounded-4xl text-white w-full md:w-[48%] cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Question3;
