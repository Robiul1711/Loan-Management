import { useForm } from "react-hook-form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { toast } from "react-toastify";

const Security = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const axiosSecure = useAxiosSecure();

  const newPassword = watch("newPassword");

  // Toggle states
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const onSubmit = async (data) => {

    const payload = {
      current_password: data.currentPassword,
      new_password: data.newPassword,
      new_password_confirmation: data.confirmPassword,
    }
    console.log(payload);
    try {
      const res = await axiosSecure.post('/update-password', payload);
      if (res) {
        toast.success(res?.data?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const toggleVisibility = (setter) => setter((prev) => !prev);

  const passwordInputClass =
    "w-full px-3 py-2 pr-10 border border-gray-300 rounded-md";

  return (
    <div className="max-w-xl sm:p-6 bg-[#fff] rounded-2xl sm:shadow-md">
      {/* <div className="flex gap-10 items-center mb-6">
        <h1 className="text-xl font-semibold text-Primary">Personal Info</h1>
        <h1 className="text-xl font-semibold text-Primary border-b-2 border-Primary">
          Security
        </h1>
      </div> */}

      <form onSubmit={handleSubmit(onSubmit)} className="text-Secondary space-y-4">
        {/* Current Password */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Current Password
          </label>
          <input
            type={showCurrent ? "text" : "password"}
            placeholder="Enter current password"
            {...register("currentPassword", {
              required: "Current password is required",
            })}
            className={passwordInputClass}
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => toggleVisibility(setShowCurrent)}
          >
            {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
          </span>
          {errors.currentPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        {/* New Password */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <input
            type={showNew ? "text" : "password"}
            placeholder="Enter new password"
            {...register("newPassword", {
              required: "New password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            className={passwordInputClass}
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => toggleVisibility(setShowNew)}
          >
            {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
          </span>
          {errors.newPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Re-enter new password"
            {...register("confirmPassword", {
              required: "Please confirm your new password",
              validate: (value) =>
                value === newPassword || "Passwords do not match",
            })}
            className={passwordInputClass}
          />
          <span
            className="absolute right-3 top-9 cursor-pointer text-gray-500"
            onClick={() => toggleVisibility(setShowConfirm)}
          >
            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
          </span>
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-full bg-Primary text-white py-2 hover:bg-Secondary transition duration-300 ease-in-out"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Security;
