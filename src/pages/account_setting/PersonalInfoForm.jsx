import { Select } from "antd";
import { useForm } from "react-hook-form";

const PersonalInfoForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm(); // No defaultValues

  const onSubmit = (data) => {
    console.log(data);
  };
  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };
  return (
    <div className="max-w-xl sm:p-6 bg-[#fff] rounded-2xl sm:shadow-md">
      {/* <div className="flex gap-10 items-center mb-6">
        <h1 className="text-xl font-semibold text-Primary border-b-2 border-Primary ">
          Personal Info
        </h1>
        <h1 className="text-xl font-semibold text-Primary">Security</h1>
      </div> */}

      <form onSubmit={handleSubmit(onSubmit)} className="text-Secondary">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="text"
              placeholder="Andrew"
              {...register("firstName", { required: "First name is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.firstName.message}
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
              {...register("lastName", { required: "Last name is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.lastName.message}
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
            type="tel"
            placeholder="(270)555-0117"
            {...register("phoneNumber", {
              required: "Phone number is required",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
          {errors.phoneNumber && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phoneNumber.message}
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
            <Select
              className="w-full custom-select-xl"
              defaultValue="Musterstrabe Berline"
              onChange={handleChange}
              options={[
                {
                  value: "Musterstrabe Berline",
                  label: "Musterstrabe Berline",
                },
                { value: "Calif", label: "Calif" },
                { value: "pak", label: "Pak" },
                { value: "Calif", label: "Calif" },
                { value: "ind", label: "Ind" },
                { value: "ban", label: "Ban" },
                { value: "Calif", label: "Calif" },
                { value: "pak", label: "Pak" },
              ]}
            />
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state.message}
              </p>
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
              {...register("zipCode", { required: "Zip code is required" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {errors.zipCode && (
              <p className="text-red-500 text-sm mt-1">
                {errors.zipCode.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <Select
              className="w-full custom-select-xl"
              defaultValue="Female"
              onChange={handleChange}
              options={[
                { value: "Female", label: "Female" },
                { value: "Male", label: "Male" },
              ]}
            />
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1">
                {errors.gender.message}
              </p>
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
