import axios from "axios";
import { useContext, useMemo } from "react";
import { AuthContext } from "@/context";

const useAxiosSecure = () => {
  const { token, saveAuthData, logout, user } = useContext(AuthContext);
  // console.log(token);

  const axiosSecure = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
      timeout: 30000,
    });

    // Attach token to all requests
    instance.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle 401 errors (expired or invalid token)
    instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true; // prevent infinite loop
          try {
            const refreshRes = await axios.post(
              `${import.meta.env.VITE_API_URL}/refresh-token`,
              {},
              { headers: { Authorization: `Bearer ${token}` } }
            );

            if (refreshRes.data?.token) {
              // Save new token
              saveAuthData(
                refreshRes.data?.token,
                // refreshRes.data.expires_in,
                user
              );

              // Update header and retry original request
              originalRequest.headers.Authorization = `Bearer ${refreshRes.data.access_token}`;
              return instance(originalRequest);
            } else {
              logout();
            }
          } catch (err) {
            console.error("Refresh token failed", err);
          }
        }

        return Promise.reject(error);
      }
    );

    return instance;
  }, [token, saveAuthData, logout, user]);

  return axiosSecure;
};

export default useAxiosSecure;
