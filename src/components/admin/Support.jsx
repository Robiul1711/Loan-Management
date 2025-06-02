import React from "react";
import Title from "../common/Title";
import AsnwerQustion from "./AsnwerQustion";

const Support = () => {
  return (
    <div className="py-6 px-0 sm:px-6 md:p-10 bg-[#F9FCF8] min-h-screen rounded-2xl w-full">
      <Title level="title32">Contact us</Title>

      <div className="mt-6 flex flex-col lg:flex-row gap-6">
        {/* Form Section */}
        <form className="w-full lg:w-1/2 bg-white border rounded-2xl p-6 text-Primary space-y-5">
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
                placeholder="Enter first name"
              />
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
                placeholder="Enter last name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-base font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary"
              placeholder="Enter your email"
            />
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
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-Primary resize-none"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-Secondary text-white font-semibold text-lg py-3 rounded-full hover:bg-opacity-90 transition"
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
