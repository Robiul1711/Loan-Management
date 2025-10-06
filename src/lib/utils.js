import { clsx } from "clsx";
import { toast } from "react-toastify";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
// Toast helpers
export const showLoadingToast = (message = "Loading...") => {
  return toast.loading(message); // returns toastId
};

export const updateToastSuccess = (toastId, message = "Success!") => {
  toast.update(toastId, {
    render: message,
    type: "success",
    isLoading: false,
    autoClose: 3000,
  });
};

export const updateToastError = (toastId, message = "Something went wrong!") => {
  toast.update(toastId, {
    render: message,
    type: "error",
    isLoading: false,
    autoClose: 3000,
  });
};
