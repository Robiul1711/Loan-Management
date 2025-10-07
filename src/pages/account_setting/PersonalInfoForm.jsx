import { useProfileHook } from "@/hooks/CMSHooks";
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const PersonalInfoForm = () => {
  const { user, logout } = useAuth();
  console.log(user);
  const axiosSecure = useAxiosSecure();


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Reset form when user data loads
  useEffect(() => {
    if (user) {
      reset({
        first_name: user?.first_name || "",
        last_name: user?.last_name || "",
        email: user?.email || "",
        phone: user?.phone || "",
        city: user?.city || "",
        state: user?.state || "",
        zip_code: user?.zip_code || "",
        gender: user?.gender || "",
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    console.log("Form data:", data);
    try {
      const res = await axiosSecure.post('/update-profile', data);
      if (res) {
        toast.success(res?.data?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong');
    }
  };

  return (
    <div className="max-w-xl sm:p-6 bg-[#fff] rounded-2xl sm:shadow-md">
      <form onSubmit={handleSubmit(onSubmit)} className="text-Secondary">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="text"
              placeholder="Andrew"
              {...register("first_name", { required: "First name is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.first_name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.first_name.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Sebastian"
              {...register("last_name", { required: "Last name is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.last_name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.last_name.message}
              </p>
            )}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            readOnly
            placeholder="michelle.rivera@example.com"
            {...register("email", { required: "Email is required" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="number"
            placeholder="(270)555-0117"
            {...register("phone", {
              required: "Phone number is required",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
          {errors.phone && ( // Fixed: was errors.phoneNumber
            <p className="text-red-500 text-sm mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              type="text"
              placeholder="Korbach"
              {...register("city", { required: "City is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              State
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              {...register("state", { required: "State is required" })}
            >
              <option value="">Select State</option>
              <option value="Musterstrabe Berline">Musterstrabe Berline</option>
              <option value="Calif">Calif</option>
              <option value="pak">Pak</option>
              <option value="ind">Ind</option>
              <option value="ban">Ban</option>
            </select>
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Zip Code
            </label>
            <input
              type="text"
              placeholder="45314"
              {...register("zip_code", { required: "Zip code is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.zip_code && (
              <p className="text-red-500 text-sm mt-1">
                {errors.zip_code.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              {...register("gender", { required: "Gender is required" })}
            >
              <option value="">Select gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
            )}
          </div>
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

export default PersonalInfoForm;