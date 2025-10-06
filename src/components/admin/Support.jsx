import React from "react";
import Title from "../common/Title";
import AsnwerQustion from "./AsnwerQustion";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAxiosPublic from "@/hooks/useAxiosPublic";

const Support = () => {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const axiosPublic = useAxiosPublic();

  const onSubmit = async (data) => {

    try {
      const res = await axiosPublic.post('/contact-support-message/sent', data);
      if (res) {
        toast.success("Your message has been sent successfully")

      }
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong')
    }
  }

  return (
    <div className="py-6 px-0 sm:px-6 md:p-10 bg-[#F9FCF8] min-h-screen rounded-2xl w-full">
      <Title level="title32">Contact us</Title>

      <div className="mt-6 flex flex-col lg:flex-row gap-6">
        {/* Form Section */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full lg:w-1/2 bg-white border rounded-2xl p-6 text-Primary space-y-5">
          <h2 className="text-xl font-medium mb-4">
            Please provide your information
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <label
                htmlFor="firstName"
                className="block text-base font-medium mb-2"
              >
                First name
              </label>
              <input
                type="text"
                id="firstName"
                {...register("first_name", { required: true })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
                placeholder="Enter first name"
              />
              {
                errors.first_name && <span className="text-red-500">First name is required</span>
              }
            </div>

            <div className="w-full">
              <label
                htmlFor="lastName"
                className="block text-base font-medium mb-2"
              >
                Last name
              </label>
              <input
                type="text"
                id="lastName"
                {...register("last_name", { required: true })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
                placeholder="Enter last name"
              />
              {
                errors.last_name && <span className="text-red-500">Last name is required</span>
              }
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-base font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              {...register("email", { required: true })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
              placeholder="Enter your email"
            />
            {
              errors.email && <span className="text-red-500">Email is required</span>
            }
          </div>

          <div>
            <label htmlFor="phone" className="block text-base font-medium mb-2">
              Phone
            </label>
            <input
              type="text"
              id="phone"
              {...register("phone", { required: true })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
              placeholder="Enter your phone"
            />
            {
              errors.phone && <span className="text-red-500">Phone is required</span>
            }
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-base font-medium mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="6"
              {...register("message", { required: true })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary resize-none"
              placeholder="Write your message..."
            ></textarea>
            {
              errors.message && <span className="text-red-500">Message is required</span>
            }
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer bg-Secondary text-white font-semibold text-lg py-3 rounded-full hover:bg-opacity-90 transition"
          >
            Submit
          </button>
        </form>

        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex ">
          <AsnwerQustion />
        </div>
      </div>
    </div>
  );
};

export default Support;
