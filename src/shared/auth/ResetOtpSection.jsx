import React, { useState } from "react";
import image from "@/assets/images/authbanner.png";
import { ScrollRestoration, useNavigate } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useEmail } from "@/hooks/useEmail";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import OTPInput from "react-otp-input";
import { toast } from "react-toastify";
import { BeatLoader } from "react-spinners";

const ResetOtpSection = () => {
  const [otp, setOtp] = useState("");
  const axiosPublic = useAxiosPublic();
  const { email, setEmail, otpvalue, setOtpValue,setResetToken } = useEmail();
  const navigate = useNavigate();
  const { handleSubmit } = useForm();

  const verifyOtpMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await axiosPublic.post("/verify-otp", payload);
      return res.data;
    },
    onSuccess: (response) => {
      toast.success(response?.message || "OTP verified successfully!");
      setResetToken(response?.token)
      setOtp("");
      navigate("/reset-password");
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  const onSubmit = () => {
    if (otp.length !== 4) {
      setServerErrors(["Please enter a valid 4-digit OTP."]);
      return;
    }
    setOtpValue(otp);
    const payload = { email, otp };
    verifyOtpMutation.mutate(payload);
  };

  return (
    <div className="relative h-screen w-full flex justify-center items-center section-padding-y">
      <ScrollRestoration />

      {/* Background Image */}
      <img
        src={image}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0 brightness-75"
      />

      {/* OTP Form Container */}
      <div className="relative z-10 bg-white backdrop-blur-md shadow-lg rounded-xl max-w-md w-full p-8 flex flex-col items-center">
        <h2 className="text-2xl font-semibold text-Primary mb-6 text-center">
          Verify Your OTP
        </h2>
        <p className="text-Primary mb-4 text-center">
          Enter the 4-digit code sent to{" "}
          <span className="font-medium">{email}</span>
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          {/* OTP Input */}
          <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={4}
            inputStyle={{
              width: "3rem",
              height: "3rem",
              margin: "0 0.5rem",
              fontSize: "1.5rem",
              borderRadius: "0.5rem",
              border: "1px solid #4ADE80",
              background: "rgba(255, 255, 255, 0.8)",
              color: "#065F46",
              fontWeight: "500",
              outline: "none",
              transition: "all 0.3s",
            }}
            focusStyle={{
              border: "2px solid #16A34A",
              boxShadow: "0 0 8px rgba(22, 163, 74, 0.5)",
            }}
            containerStyle="flex justify-center"
            renderInput={(props) => <input {...props} />}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-Secondary hover:bg-green-700 transition-colors duration-300 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg w-full"
          >
            {verifyOtpMutation.isPending ? (
              <BeatLoader color="white" size={16} />
            ) : (
              "   Verify OTP"
            )}
          </button>
        </form>

        {/* <p className="text-green-900 mt-4 text-sm text-center">
          Didn't receive the code?{" "}
          <span className="font-medium underline cursor-pointer hover:text-green-700">
            Resend
          </span>
        </p> */}
      </div>
    </div>
  );
};

export default ResetOtpSection;
